# AGENTS.md — Repository Instructions for AI Agents

This repository powers the bilingual personal website of **Francesco Pandolfi** (`https://francescopandolfi.it/` and `https://francescopandolfi.it/en/`), built with Astro 5 + Tailwind CSS v4 and auto-deployed on Vercel from `main`.

## Mandatory Documentation Rule

1. **Before working on SEO, domain config, structured data, images, or external profile links**, read [`docs/SEO_LOG.md`](docs/SEO_LOG.md) (and `AGENTS.local.md` if it exists locally) to understand everything already configured and all active invariants.
2. **After every meaningful change** (SEO, structured data, domain/redirects, image metadata, copy/positioning, external `sameAs` profiles, Search Console / Bing updates, or infrastructure), **you MUST update [`docs/SEO_LOG.md`](docs/SEO_LOG.md)**:
   - Update the relevant current-state section(s) so they reflect reality.
   - Append a concise dated entry (`YYYY-MM-DD`) to the **Changelog** at the bottom of `docs/SEO_LOG.md`.
   - If `AGENTS.local.md` exists locally (gitignored), keep its operational notes in sync as well — **never commit `AGENTS.local.md` or `CLAUDE.local.md`**.

## Project Commands

```bash
npm install
npm run dev      # local dev server (http://localhost:4321)
npm run build    # static production build -> ./dist/
npm run preview  # preview ./dist/
```

Always run `npm run build` and verify zero errors (and zero unintended `pandolfi.xyz` references in `dist/`) before committing.

## Hard Technical & SEO Invariants

- **Canonical domain:** `https://francescopandolfi.it/` (IT) and `https://francescopandolfi.it/en/` (EN). Never reintroduce `pandolfi.xyz` URLs anywhere in code, sitemaps, `robots.txt`, `llms.txt`, or metadata.
- **Zero unrequested visual changes:** Do not change layout, styling, or visual assets unless the user explicitly asks for a visual change.
- **Typography:** Always use the typographic apostrophe `’` (U+2019) instead of straight ASCII `'` in user-facing copy (`src/i18n/content.ts`, `public/llms.txt`).
- **Hero animation hook:** `src/scripts/letter-drop.ts` animates the element with `id="hero-title"`. Keep `id="hero-title"` intact (`<p id="hero-title">`), and keep the single page `<h1>` on the top identity label (`FRANCESCO PANDOLFI — SOFTWARE ENGINEER & AI, FREELANCE`).
- **JSON-LD `ProfilePage.dateModified`:** Google Search Console requires a **full ISO 8601 DateTime with time and timezone offset** (e.g. `"2026-12-27T20:35:00+01:00"`). Never use a date-only string like `"2026-12-27"`. Update `dateModified` whenever page content changes meaningfully.
- **Image SEO metadata:** `public/francesco-pandolfi.jpg` (real portrait), `public/francesco-pandolfi-ritratto.jpg` (hero artwork), and `public/og-image.jpg` (Open Graph card) carry embedded EXIF, IPTC, and XMP metadata (`dc:creator`, `dc:title`, `dc:description`, `dc:rights`, `photoshop:Credit`, etc.). If regenerating any of these images, re-embed full IPTC/XMP metadata and keep `public/sitemap.xml` (`xmlns:image`) in sync.
- **Entity graph (`sameAs`):** When adding a new verified external profile, add its canonical URL to `shared` in `src/i18n/content.ts`, the `Person.sameAs` array in `src/components/LandingPage.astro`, and `public/llms.txt`.
- **Security headers:** Keep `vercel.json` headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) intact.
- **Git hygiene:** Never commit `AGENTS.local.md`, `CLAUDE.local.md`, or `.env*`. Keep commits atomic and verify git author email matches the owner's GitHub identity (check `AGENTS.local.md` if present).
