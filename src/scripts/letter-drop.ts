// Hidden toy: the hero title collapses into letters you can throw around.
// Small Verlet rigid bodies (4 corners + rigid edges) with box-vs-box collisions, no library.

interface Point {
  x: number;
  y: number;
  px: number;
  py: number;
}

interface Letter {
  el: HTMLElement;
  /** Corners, clockwise from top-left */
  pts: Point[];
  /** Rest length of each pair in LINKS */
  rest: number[];
  /** Glyph centre inside the element box: also its transform origin */
  ox: number;
  oy: number;
  homeX: number;
  homeY: number;
  /** Simulation step at which the letter lets go */
  release: number;
}

const LINKS = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]] as const;
const STEP = 1 / 120;
const GRAVITY = 2600 * STEP * STEP;
const ITERATIONS = 10;
const MAX_SPEED = 26;
const REST_CHECK = 40;

export function createLetterDrop(title: HTMLElement, stage: HTMLElement, ledge: HTMLElement | null) {
  let layer: HTMLElement | null = null;
  let letters: Letter[] = [];
  let returning = false;
  let raf = 0;
  let lastTime = 0;
  let debt = 0;
  let step = 0;
  let resting = false;
  let awake = 0;
  let lastLook: number[] = [];
  let width = 0;
  let floor = 0;
  let ledgeBox: Point[] | null = null;
  let grab: { letter: Letter; weights: number[]; x: number; y: number; id: number } | null = null;

  const still = (x: number, y: number): Point => ({ x, y, px: x, py: y });
  const box = (x: number, y: number, w: number, h: number) => [
    still(x, y),
    still(x + w, y),
    still(x + w, y + h),
    still(x, y + h),
  ];

  const centre = (pts: Point[]) => ({
    x: (pts[0].x + pts[1].x + pts[2].x + pts[3].x) / 4,
    y: (pts[0].y + pts[1].y + pts[2].y + pts[3].y) / 4,
  });

  const pose = (l: Letter) => {
    const c = centre(l.pts);
    const angle = Math.atan2(l.pts[1].y - l.pts[0].y, l.pts[1].x - l.pts[0].x);
    return { x: c.x - l.ox, y: c.y - l.oy, angle };
  };

  const toTransform = (p: { x: number; y: number; angle: number }) =>
    `translate(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px) rotate(${p.angle.toFixed(4)}rad)`;

  // ---- Setup: one copy per glyph, exactly over the title. The layer is fixed like the
  // pinned title, so every coordinate here is a viewport coordinate.
  const build = () => {
    title.getAnimations({ subtree: true }).forEach((a) => a.finish());
    width = document.documentElement.clientWidth;
    floor = window.innerHeight;

    layer = document.createElement("div");
    layer.className = "letter-layer";
    layer.setAttribute("aria-hidden", "true");
    const ctx = document.createElement("canvas").getContext("2d")!;
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const range = document.createRange();

    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      const style = getComputedStyle(node.parentElement!);
      ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      for (let i = 0; i < node.data.length; i++) {
        const char = node.data[i];
        if (!char.trim()) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        const m = ctx.measureText(char.toUpperCase());
        const { left, top } = r;
        const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
        const h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
        const ox = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
        const oy = m.fontBoundingBoxAscent + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2;

        const el = document.createElement("span");
        el.className = "letter-piece cursor-lens";
        el.textContent = char;
        el.style.font = ctx.font;
        el.style.lineHeight = `${r.height}px`;
        el.style.transformOrigin = `${ox}px ${oy}px`;
        layer.appendChild(el);

        // Slightly smaller than the ink: neighbours overlap in the title
        const bw = Math.max(6, w * 0.88);
        const bh = Math.max(6, h * 0.94);
        const pts = box(left + ox - bw / 2, top + oy - bh / 2, bw, bh);
        letters.push({
          el,
          pts,
          rest: LINKS.map(([a, b]) => Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y)),
          ox,
          oy,
          homeX: left,
          homeY: top,
          release: 0,
        });
      }
    }

    // Random order, with a small kick so they tumble instead of dropping flat
    letters.forEach((l) => {
      l.release = Math.round(Math.random() * 70);
      const spin = (Math.random() - 0.5) * 2.4;
      const push = (Math.random() - 0.5) * 2.4;
      l.pts.forEach((p, i) => {
        p.px = p.x - push - (i < 2 ? spin : -spin);
      });
    });

    stage.appendChild(layer);
    render();
    title.classList.add("is-dropped");
  };

  // ---- Physics
  const separate = (a: Point[], b: Point[], bFixed: boolean) => {
    let depth = Infinity;
    let nx = 0;
    let ny = 0;
    let edgeOwner = a;
    let edge = 0;
    for (const owner of [a, b]) {
      for (let i = 0; i < 4; i++) {
        const p = owner[i];
        const q = owner[(i + 1) % 4];
        const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        // Outward normal for clockwise corners (y grows downwards)
        const ax = (q.y - p.y) / len;
        const ay = -(q.x - p.x) / len;
        const face = p.x * ax + p.y * ay;
        const other = owner === a ? b : a;
        let min = Infinity;
        for (const o of other) min = Math.min(min, o.x * ax + o.y * ay);
        const overlap = face - min;
        if (overlap <= 0) return;
        if (overlap < depth) {
          depth = overlap;
          nx = ax;
          ny = ay;
          edgeOwner = owner;
          edge = i;
        }
      }
    }

    const vertexOwner = edgeOwner === a ? b : a;
    let v = vertexOwner[0];
    let deepest = Infinity;
    for (const o of vertexOwner) {
      const d = o.x * nx + o.y * ny;
      if (d < deepest) {
        deepest = d;
        v = o;
      }
    }
    const e1 = edgeOwner[edge];
    const e2 = edgeOwner[(edge + 1) % 4];
    const ex = e2.x - e1.x;
    const ey = e2.y - e1.y;
    const t = Math.min(1, Math.max(0, ((v.x - e1.x) * ex + (v.y - e1.y) * ey) / (ex * ex + ey * ey || 1)));

    const vertexFixed = bFixed && vertexOwner === b;
    const edgeFixed = bFixed && edgeOwner === b;
    const vShare = vertexFixed ? 0 : edgeFixed ? 1 : 0.5;
    const eShare = (1 - vShare) / (t * t + (1 - t) * (1 - t));
    // Tolerate a sliver of overlap, otherwise resting piles never stop correcting themselves
    const push = Math.max(0, depth - 0.6) * 0.8;

    if (vShare) shift(v, nx * push * vShare, ny * push * vShare);
    if (eShare) {
      shift(e1, -nx * push * eShare * (1 - t), -ny * push * eShare * (1 - t));
      shift(e2, -nx * push * eShare * t, -ny * push * eShare * t);
    }

    // Friction between the two surfaces, on their relative speed
    const slide =
      (v.x - v.px - (e1.x - e1.px) * (1 - t) - (e2.x - e2.px) * t) * -ny +
      (v.y - v.py - (e1.y - e1.py) * (1 - t) - (e2.y - e2.py) * t) * nx;
    const grip = slide * 0.16;
    v.px += -ny * grip * vShare;
    v.py += nx * grip * vShare;
    e1.px -= -ny * grip * eShare * (1 - t);
    e1.py -= nx * grip * eShare * (1 - t);
    e2.px -= -ny * grip * eShare * t;
    e2.py -= nx * grip * eShare * t;
  };

  /** Moves a corner out of a contact, turning only part of the push into speed (no popping) */
  const shift = (p: Point, dx: number, dy: number) => {
    p.x += dx;
    p.y += dy;
    p.px += dx * 0.55;
    p.py += dy * 0.55;
  };

  /** Friction against the floor */
  const rub = (p: Point, nx: number, ny: number) => {
    const along = (p.x - p.px) * -ny + (p.y - p.py) * nx;
    p.px += -ny * along * 0.12;
    p.py += nx * along * 0.12;
  };

  const simulate = () => {
    step++;
    awake = grab ? 0 : awake + 1;
    const active = letters.filter((l) => l.release <= step);

    for (const l of active) {
      for (const p of l.pts) {
        let vx = p.x - p.px;
        let vy = p.y - p.py;
        const speed = Math.hypot(vx, vy);
        // Air drag, stronger when a letter is barely moving
        const drag = speed < 0.4 ? 0.93 : 0.996;
        vx *= drag;
        vy *= drag;
        if (speed > MAX_SPEED) {
          vx *= MAX_SPEED / speed;
          vy *= MAX_SPEED / speed;
        }
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }
    }

    for (let n = 0; n < ITERATIONS; n++) {
      if (grab) {
        const { letter, weights, x, y } = grab;
        const gx = letter.pts.reduce((s, p, i) => s + p.x * weights[i], 0);
        const gy = letter.pts.reduce((s, p, i) => s + p.y * weights[i], 0);
        const norm = weights.reduce((s, w) => s + w * w, 0);
        letter.pts.forEach((p, i) => {
          p.x += ((x - gx) * weights[i] * 0.12) / norm;
          p.y += ((y - gy) * weights[i] * 0.12) / norm;
        });
      }
      for (const l of active) {
        LINKS.forEach(([a, b], i) => {
          const p = l.pts[a];
          const q = l.pts[b];
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const len = Math.hypot(dx, dy) || 1;
          const k = (len - l.rest[i]) / len / 2;
          p.x += dx * k;
          p.y += dy * k;
          q.x -= dx * k;
          q.y -= dy * k;
        });
      }
      for (let i = 0; i < active.length; i++) {
        for (let j = i + 1; j < active.length; j++) separate(active[i].pts, active[j].pts, false);
        if (ledgeBox) separate(active[i].pts, ledgeBox, true);
      }
      for (const l of active) {
        for (const p of l.pts) {
          if (p.y > floor) {
            const vy = p.y - p.py;
            p.y = floor;
            // Bounce once per step, and only on real impacts
            if (n === 0 && vy > 2) p.py = floor + vy * 0.32;
            rub(p, 0, -1);
          }
          if (p.x < 0) p.x = 0;
          else if (p.x > width) p.x = width;
        }
      }
    }

    // At rest = no corner really went anywhere since the last look. Speed is no use here:
    // piled boxes keep trembling by a fraction of a pixel forever.
    if (step % REST_CHECK === 0) {
      const now = letters.flatMap((l) => l.pts.flatMap((p) => [p.x, p.y]));
      const moved = lastLook.length ? Math.max(...now.map((v, i) => Math.abs(v - lastLook[i]))) : Infinity;
      lastLook = now;
      // After 3 seconds get less picky, so a slow creep can't keep the page busy
      const limit = 1.5 + Math.max(0, awake * STEP - 3) * 2;
      if (moved < limit && !grab && active.length === letters.length) {
        resting = true;
        letters.forEach((l) =>
          l.pts.forEach((p) => {
            p.px = p.x;
            p.py = p.y;
          })
        );
      }
    }
  };

  const render = () => {
    for (const l of letters) l.el.style.transform = toTransform(pose(l));
  };

  const frame = (now: number) => {
    raf = 0;
    if (!layer || returning) return;
    // The portrait is a ledge the letters can land on
    if (ledge) {
      const r = ledge.getBoundingClientRect();
      ledgeBox = box(r.left, r.top, r.width, r.height + 400);
    }
    debt = Math.min(debt + (now - lastTime) / 1000, 0.05);
    lastTime = now;
    while (debt >= STEP && !resting) {
      simulate();
      debt -= STEP;
    }
    render();
    // Everything at rest: stop working until someone touches a letter
    if (!resting) raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    resting = false;
    awake = 0;
    lastLook = [];
    if (raf || returning) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(frame);
  };

  // ---- Drag and throw
  const onDown = (e: PointerEvent) => {
    const letter = letters.find((l) => l.el === e.target);
    if (!letter || returning || grab) return;
    e.preventDefault();
    const { clientX: x, clientY: y } = e;
    const [a, b, , d] = letter.pts;
    const unit = (px: number, py: number, qx: number, qy: number) => {
      const dx = qx - px;
      const dy = qy - py;
      return Math.min(1, Math.max(0, ((x - px) * dx + (y - py) * dy) / (dx * dx + dy * dy || 1)));
    };
    const u = unit(a.x, a.y, b.x, b.y);
    const v = unit(a.x, a.y, d.x, d.y);
    letter.release = 0;
    grab = { letter, weights: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v], x, y, id: e.pointerId };
    letter.el.classList.add("is-held");
    wake();
  };

  const onMove = (e: PointerEvent) => {
    if (grab?.id !== e.pointerId) return;
    grab.x = e.clientX;
    grab.y = e.clientY;
  };

  const onUp = (e: PointerEvent) => {
    if (grab?.id !== e.pointerId) return;
    grab.letter.el.classList.remove("is-held");
    grab = null;
  };

  // ---- Public API
  const reset = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    layer?.remove();
    layer = null;
    letters = [];
    grab = null;
    returning = false;
    title.classList.remove("is-dropped");
  };

  const drop = () => {
    if (layer) return;
    step = 0;
    debt = 0;
    build();
    layer!.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    wake();
  };

  const restore = async () => {
    if (!layer || returning) return;
    returning = true;
    grab = null;
    const current = layer;
    current.classList.add("is-returning");
    await Promise.allSettled(
      letters.map(
        (l, i) =>
          l.el.animate(
            [
              { transform: toTransform(pose(l)) },
              { transform: toTransform({ x: l.homeX, y: l.homeY, angle: 0 }) },
            ],
            { duration: 850, delay: i * 14, easing: "cubic-bezier(0.19, 1, 0.22, 1)", fill: "both" }
          ).finished
      )
    );
    if (layer === current) reset();
  };

  return {
    get isDropped() {
      return layer !== null;
    },
    drop,
    restore,
    reset,
  };
}
