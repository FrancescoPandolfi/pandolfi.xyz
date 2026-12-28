# SEO, Domain & Entity Graph Log — `francescopandolfi.it`

> **For AI Agents:** This is the living source of truth for all SEO, domain migration, structured data, image metadata, search console, and off-page entity work done for **Francesco Pandolfi**. Per `AGENTS.md`, **always update this document** (current state + dated changelog) whenever making changes.

---

## 1. Objective

1. Rank **#1 on Google Search** for **"Francesco Pandolfi"** (including common typos like `francsco pandolfi`), outranking Italian namesakes (lawyer, martial-arts instructor, corporate executives, journalist, researchers).
2. Surface Francesco's **real portrait photo** (`https://francescopandolfi.it/francesco-pandolfi.jpg`) prominently in Google Search and Google Images.
3. Maintain a single, clean, authoritative canonical domain (`https://francescopandolfi.it/`) without altering the visual design of the website unless explicitly requested.

---

## 2. Canonical Domain & Redirect Architecture

- **Canonical Production Domain:** `https://francescopandolfi.it/` (IT default) & `https://francescopandolfi.it/en/` (EN).
- **Hosting:** Vercel project `pandolfi-xyz` (auto-deploys from `main`).
- **Consolidated 301 Redirects (all verified `Valid Configuration` on Vercel):**
  - `https://francescopandolfi.it/` → **200 Production**
  - `https://www.francescopandolfi.it/*` → **301** → `https://francescopandolfi.it/*`
  - `https://pandolfi.xyz/*` → **301** → `https://francescopandolfi.it/*`
  - `https://www.pandolfi.xyz/*` → **301** → `https://francescopandolfi.it/*`
  - `https://pandolfi-xyz.vercel.app/*` → **301** → `https://francescopandolfi.it/*`
- **DNS (`francescopandolfi.it`):** Apex `A` record (`216.198.79.1`), `www` `CNAME` (`ca89d43cb859fa72.vercel-dns-017.com`), and Google Search Console domain verification `TXT` record.

---

## 3. On-Page SEO & Structured Data

Key files: `astro.config.mjs`, `src/i18n/content.ts`, `src/components/LandingPage.astro`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`.

- **Heading hierarchy (zero visual change):**
  - Single `<h1>` on top identity micro-label: `FRANCESCO PANDOLFI — SOFTWARE ENGINEER & AI, FREELANCE` (EN equivalent on `/en/`).
  - Main hero display title uses `<p id="hero-title">` so `src/scripts/letter-drop.ts` continues working identically.
- **Hreflang & Canonical:**
  - `<link rel="canonical">` set per locale (`/` and `/en/`).
  - `hreflang="it"`, `hreflang="en"`, and `hreflang="x-default"` pointing to `https://francescopandolfi.it/`.
- **JSON-LD `@graph` (`src/components/LandingPage.astro`):**
  - `ImageObject` (`#portrait`) pointing to `/francesco-pandolfi.jpg` (`1024×1024`) with `contentUrl`, `caption`, `creditText`, `copyrightNotice`, `license`, `acquireLicensePage`, `creator`.
  - `Person` (`#person`) with `name`, `givenName`, `familyName`, `alternateName`, `jobTitle`, `description`, `url`, `mainEntityOfPage`, `image` (`#portrait`), `email`, `taxID` (`IT01480410552`), `nationality` (`Italy`), `sameAs`, `knowsLanguage`, `knowsAbout`.
  - `ProfessionalService` (`#service`) linked to `#person` and `#portrait`.
  - `WebSite` (`#website`) linked to `#person`.
  - `ProfilePage` (`#webpage`) with `mainEntity`, `about`, `primaryImageOfPage`, and **full ISO 8601 DateTime** `dateModified` (e.g. `"2026-12-27T20:35:00+01:00"` — required by Google `ProfilePage` validator).
- **Outbound Identity Links:** LinkedIn and GitHub anchors use `rel="me noopener noreferrer"`.
- **Sitemap & Crawl Directives:**
  - `public/sitemap.xml` includes `xmlns:xhtml` (`hreflang`) and `xmlns:image` entries for `francesco-pandolfi.jpg` and `og-image.jpg` (excluding the engraved hero artwork `francesco-pandolfi-ritratto.jpg`).
  - `public/robots.txt` allows all crawlers, points to `https://francescopandolfi.it/sitemap.xml`, and explicitly disallows `Googlebot-Image` from indexing `/francesco-pandolfi-ritratto.jpg` so Google Images and SERP thumbnails surface only the real color photo (`francesco-pandolfi.jpg`) while preserving the engraved duotone hero on the site.
  - `public/llms.txt` provides structured AI-search summary with canonical URLs, portrait URL, and official profiles.

---

## 4. Portrait & Open Graph Assets

All 3 JPEG assets in `public/` contain embedded **EXIF, IPTC, and XMP** metadata (`dc:creator`, `dc:title`, `dc:description`, `dc:rights`, `dc:subject`, `photoshop:Credit`, `photoshop:Source`, `photoshop:Headline`, `xmpRights:WebStatement`):

| File | Dimensions | Purpose |
| --- | --- | --- |
| `public/francesco-pandolfi.jpg` | `1024 × 1024` | Real portrait photo (fedora + beard). Primary `Person.image`, `ProfilePage.primaryImageOfPage`, `ImageObject`, image sitemap, and external profiles avatar. |
| `public/francesco-pandolfi-ritratto.jpg` | `640 × 640` | Original engraved hero artwork used in hero `<img>` (`loading="eager"`, `fetchpriority="high"`) to preserve visual design. |
| `public/og-image.jpg` | `1200 × 630` | Custom dark (`#121110` / `#f06962`) editorial Open Graph / social preview card combining site copy + real portrait. |

---

## 5. Search Engines Status

### Google Search Console
- **New property:** `sc-domain:francescopandolfi.it` — Verified via DNS `TXT`.
- **Old properties:** `sc-domain:pandolfi.xyz` and URL-prefix `https://www.pandolfi.xyz/` (auto-verified).
- **Change of Address:** `https://www.pandolfi.xyz/` → `francescopandolfi.it` — **Validation passed & confirmed** (`This site is currently moving`, started `2026-12-27`).
- **Sitemap:** `https://francescopandolfi.it/sitemap.xml` — **`Success`** (`2` discovered pages, last read `2026-12-27`).
- **Priority indexing requested:** `https://francescopandolfi.it/` and `https://francescopandolfi.it/en/` both passed live test and queued.
- **Enhancements (already detected by Google):**
  - **`Image Metadata`**: `2` valid, `0` invalid, `0` warnings.
  - **`Profile page`**: `2` valid, `0` invalid. Previously flagged non-critical warning (`Invalid datetime value for "dateModified"` when date-only `"2026-12-26"` was used) → fixed in commit `6e83dff` to full ISO 8601 DateTime `"2026-12-27T20:35:00+01:00"` → **`VALIDATE FIX` passed quick initial check (`Validation started` on `2026-12-27`)**.

### Bing Webmaster Tools
- **`https://francescopandolfi.it/`** imported and verified directly from Google Search Console (`2026-12-27`).
- Sitemap `https://francescopandolfi.it/sitemap.xml` submitted (`Success`, `0` errors/warnings).

---

## 6. Off-Page Entity Graph (`sameAs` Profiles)

All profiles below are wired into `src/i18n/content.ts`, `Person.sameAs` in `src/components/LandingPage.astro`, and `public/llms.txt`:

| Platform | URL | Status |
| --- | --- | --- |
| **LinkedIn** | `https://www.linkedin.com/in/francesco-pandolfi-dev/` | Real portrait live; `francescopandolfi.it` in Contact Info, **About**, and **Featured** (with `og-image.jpg` preview card, `2026-12-27`). **Pending:** swap cover banner to new minimal `1584×396` design if desired. |
| **GitHub** | `https://github.com/FrancescoPandolfi` | Real portrait avatar live; `francescopandolfi.it` in Website; clean English profile `README.md`; sidebar bio aligned + `Italy` location; author backlinks to `https://francescopandolfi.it/` added in READMEs of all 4 pinned repos (`rebasilisk`, `thrust`, `daily-ai-news`, `blade-arena`, `2026-12-27`). |
| **DEV Community** | `https://dev.to/francescopandolfi` | Created & fully configured (`2026-12-27`): exact handle `@francescopandolfi`, real portrait, bio, stack, `Rebasilisk`, `Italy`, Website `https://francescopandolfi.it/`. **2 articles live:** (1) *Rebasilisk* (`.../how-i-built-a-browser-git-client-in-1-python-file-and-1-html-file-no-deps-no-electron-1kc2`), (2) *B2B ERP AI* (`.../putting-ai-inside-a-b2b-erp-without-breaking-accounting-deterministic-checks-human-in-the-loop-47cb`). |
| **Gravatar** | `https://gravatar.com/francescopandolfi` | Completed (`2026-12-27`): exact handle `francescopandolfi`, real portrait avatar uploaded, custom theme matching `francescopandolfi.it` (`#121110` / `#1b1918` / `#f06962`), bio, role, `Italy`, official link `https://francescopandolfi.it/`. Optional: connect Verified Accounts (GitHub/LinkedIn). |
| **Medium** | `https://medium.com/@francescopandolfi` | Existing account with exact handle `@francescopandolfi`. **Pending:** update bio, portrait photo, and link to `https://francescopandolfi.it/` directly in browser (settings page hit Cloudflare block during automation). |

### How to Use Each Profile (SEO, Entity & Google Images Playbook)

**Golden consistency rules (every profile, current and future):**
- Always use exact display name **`Francesco Pandolfi`** (never initials or nicknames).
- Always upload the **same real portrait** (`public/francesco-pandolfi.jpg`) so Google Vision clusters the face across multiple high-authority domains and surfaces it in Google Images / Knowledge Panel.
- Always link back to the exact canonical URL **`https://francescopandolfi.it/`** (never `pandolfi.xyz`, never `www.`).
- Whenever creating a new profile, wire its URL into `src/i18n/content.ts` (`shared`), `src/components/LandingPage.astro` (`Person.sameAs`), `public/llms.txt`, and this table.

**Per-platform playbook:**
1. **DEV Community (`https://dev.to/francescopandolfi`) — Technical authority & fast Google indexing**
   - Best channel for publishing original technical posts (in English, and optionally Italian) — DEV has very high domain authority and Google indexes articles within hours.
   - Publish 2–4 deep, practical posts on your real work: e.g., *Rebasilisk* (`"Why I built a zero-dependency Git client in 1 Python file + 1 HTML file"`), deterministic AI document extraction for B2B ERPs, Angular/TypeScript enterprise patterns, Playwright automated checks.
   - Use targeted tags (`#ai`, `#opensource`, `#git`, `#typescript`, `#angular`, `#python`, `#showdev`).
   - End every article with a short author sign-off linking to **`https://francescopandolfi.it/`** (and/or GitHub repo) — natural contextual backlinks.
   - If you ever publish an article on your own site first, set `canonical_url` in DEV frontmatter to point to `francescopandolfi.it`.

2. **Medium (`https://medium.com/@francescopandolfi`) — Second high-DR domain + cross-posting**
   - First finish profile setup in browser: upload `public/francesco-pandolfi.jpg`, add short bio (`Freelance Software & AI Engineer — Business software & ERPs, with AI inside.`), and write an **About** page linking to `https://francescopandolfi.it/`, GitHub, and LinkedIn.
   - Cross-post the same articles you publish on DEV.to using Medium’s **"Import a story"** (or set Canonical Link in Story Settings) so there is zero duplicate-content penalty while you gain an extra indexed result on Google for *"Francesco Pandolfi"*.
   - Submit top articles to big dev publications (e.g., *Towards Data Science*, *Better Programming*, *ITNEXT*, *JavaScript in Plain English*) for strong referral traffic and authority.

3. **LinkedIn (`https://www.linkedin.com/in/francesco-pandolfi-dev/`) — #1 business identity & social proof**
   - Keep `francescopandolfi.it` in Contact Info, add a **Featured** link card to `https://francescopandolfi.it/` (displays our custom `og-image.jpg`), and mention `https://francescopandolfi.it/` at the end of the **About** section.
   - Use the crisp minimal `1584×396` cover banner so the profile matches `francescopandolfi.it` visually.
   - Whenever you ship a Dev.to article, a *Rebasilisk* release, or an AI-in-ERP case study, share a concise LinkedIn post summarizing the takeaway with the link in the post/first comment — drives branded searches (`"Francesco Pandolfi"`) which directly boost Google rankings.

4. **GitHub (`https://github.com/FrancescoPandolfi`) — Developer proof & open-source backlinks**
   - Keep profile README (`FrancescoPandolfi/FrancescoPandolfi`), sidebar bio, location (`Italy`), real avatar, and website (`https://francescopandolfi.it/`) aligned.
   - In pinned/public repos (especially `rebasilisk`, `thrust`, `daily-ai-news`, `blade-arena`), keep the author link pointing to `https://francescopandolfi.it/` in each repo’s `README.md` footer and fill the repo **Website** field when relevant.

5. **Gravatar (`https://gravatar.com/francescopandolfi`) — Global avatar & identity hub**
   - Real portrait (`public/francesco-pandolfi.jpg`) and custom `francescopandolfi.it` theme (`#121110` / `#1b1918` / `#f06962`) are live, so every WordPress blog comment, Disqus thread, Git/developer service, or newsletter tied to `francesco.pan@gmail.com` automatically displays your real portrait and links back to your profile.
   - Optionally connect verified accounts (GitHub, LinkedIn) inside Gravatar → *Account verificati* for extra `rel="me"` bidirectional trust signals.

6. **Future high-leverage additions (when ready):**
   - **YouTube** (`@francescopandolfi`): 1–2 short 2–5 min screen-recorded demos (e.g., *Rebasilisk* demo or AI document extraction in an ERP) with `"Francesco Pandolfi"` in channel name + video description link to `https://francescopandolfi.it/` + thumbnail featuring your portrait. YouTube videos frequently grab top Google SERP & Image slots.
   - **About.me / X / Crunchbase / Sessionize**: fast extra `sameAs` nodes if needed to push remaining namesake results down page 1.

---

## 7. Next High-Impact Actions (Backlog)

- [x] Upload `public/francesco-pandolfi.jpg` on **Gravatar** (`gravatar.com/profile/avatars`) and apply matching custom theme.
- [ ] Optional: connect GitHub & LinkedIn under **Gravatar** *Account verificati* (`rel="me"`).
- [ ] Update **Medium** (`@francescopandolfi`) avatar, bio, and About link to `https://francescopandolfi.it/`.
- [x] Add `https://francescopandolfi.it/` in **LinkedIn** Featured (with `og-image.jpg` card) & About (`2026-12-27`).
- [x] Add `Francesco Pandolfi` → `https://francescopandolfi.it/` author backlinks to all 4 pinned GitHub repos (`rebasilisk`, `thrust`, `daily-ai-news`, `blade-arena`, `2026-12-27`).
- [ ] Upload chosen minimal cover banner (`1584×396`) on **LinkedIn** (if not already uploaded).
- [x] Publish 1st technical article on **DEV.to** (`Rebasilisk` deep dive, `2026-12-27`, linking to `https://francescopandolfi.it/`).
- [x] Publish 2nd technical article on **DEV.to** (deterministic AI + human-in-the-loop in B2B ERPs, `2026-12-28`, linking to `https://francescopandolfi.it/`).
- [ ] Optional extra `sameAs` profiles: **YouTube** (short *Rebasilisk* / AI ERP demo with portrait thumbnail & "Francesco Pandolfi" in title), **About.me**, **X / Twitter**, **Crunchbase**, **Sessionize**.
- [ ] Backlink & PR push: share *Rebasilisk* on `r/ItalyInformatica` / `r/git` / LinkedIn; pitch Italian tech podcasts (*Gitbar*, *PointerPodcast*, *Schrödinger Hat*).
- [ ] Monitor Search Console `Profile page` validation result and impressions/clicks on `francescopandolfi.it` after 2–4 weeks.

---

## 8. Changelog

### 2026-12-28
- **Contact email updated to `ciao@francescopandolfi.it`:** Updated `shared.email` and `shared.emailLines` (`["CIAO@", "FRANCESCO", "PANDOLFI.IT"]`) in `src/i18n/content.ts` (updating all `mailto:` CTAs, copy button, and JSON-LD `Person.email` / `ProfessionalService.email`), updated `public/llms.txt`, and bumped `ProfilePage.dateModified` to `"2026-12-28T10:42:00+01:00"`.
- **Google Images / SERP thumbnail consolidation (zero visual change):** Kept the original engraved coral hero (`francesco-pandolfi-ritratto.jpg`) untouched on the site, disallowed `Googlebot-Image` from indexing `/francesco-pandolfi-ritratto.jpg` in `public/robots.txt`, and removed it from `public/sitemap.xml` so Google Images and Search thumbnails show only the real color portrait (`francesco-pandolfi.jpg`, already indexed with Google’s `Su licenza` badge).
- **Second DEV.to article published:** Published *"Putting AI inside a B2B ERP without breaking accounting: deterministic checks + human-in-the-loop"* at `https://dev.to/francescopandolfi/putting-ai-inside-a-b2b-erp-without-breaking-accounting-deterministic-checks-human-in-the-loop-47cb` with tags `#ai #architecture #python #typescript` and natural backlinks `[Francesco Pandolfi](https://francescopandolfi.it/)` + `francescopandolfi.it`.

### 2026-12-27
- **GSC Change of Address:** Retried and confirmed `https://www.pandolfi.xyz/` → `francescopandolfi.it` (`Validation passed`, `This site is currently moving`).
- **GSC Sitemap & Enhancements:** Verified `sitemap.xml` `Success` (`2` pages) and confirmed `Image Metadata` (`2` valid, `0` issues) + `Profile page` (`2` valid, `0` invalid).
- **Fixed `ProfilePage.dateModified` warning (`6e83dff`):** Changed `"2026-12-26"` to full ISO 8601 DateTime `"2026-12-27T20:35:00+01:00"` in `src/components/LandingPage.astro`; triggered GSC `VALIDATE FIX` (`Validation started`).
- **Bing Webmaster Tools:** Imported & verified `https://francescopandolfi.it/` from GSC and submitted `https://francescopandolfi.it/sitemap.xml`.
- **GitHub profile:** Updated `FrancescoPandolfi/FrancescoPandolfi` `README.md` (`426660e`: clean English, no broken badges, no duplicate banner) and aligned sidebar bio + `Italy` location.
- **New `sameAs` profiles (`86e02ff`):** Set up `https://dev.to/francescopandolfi` and `https://gravatar.com/francescopandolfi`, mapped `https://medium.com/@francescopandolfi`, and added all three to `src/i18n/content.ts`, `src/components/LandingPage.astro` (`Person.sameAs`), and `public/llms.txt`.
- **LinkedIn banners:** Generated 3 minimal `1584×396` cover banner variants matching `francescopandolfi.it` palette (Editorial, Ultra-minimal Swiss, Abstract architectural) awaiting user selection.
- **Docs & Repo housekeeping:** Added `AGENTS.md` (with mandatory log-update rule) and `docs/SEO_LOG.md`; updated `README.md` and local `AGENTS.local.md` to `francescopandolfi.it`; removed legacy unused `public/og-image.png`.
- **Typography polish:** Converted all user-facing straight apostrophes `'` to typographic `’` (U+2019) across IT/EN copy (`src/i18n/content.ts`) and `public/llms.txt`, and documented the rule in `AGENTS.md`.
- **Profile playbook:** Expanded `docs/SEO_LOG.md` Section 6 with concrete usage playbooks for DEV Community, Medium, LinkedIn, GitHub, Gravatar, and future `sameAs` channels.
- **First DEV.to article published:** Published *"How I built a browser Git client in 1 Python file and 1 HTML file (no deps, no Electron)"* at `https://dev.to/francescopandolfi/how-i-built-a-browser-git-client-in-1-python-file-and-1-html-file-no-deps-no-electron-1kc2` with tags `#showdev #git #python #opensource`, native GitHub repo embed, and natural backlink `[Francesco Pandolfi](https://francescopandolfi.it/)`.
- **LinkedIn & GitHub backlinks:** Added `https://francescopandolfi.it/` (and GitHub link) to LinkedIn **About** and created a **Featured** card for `https://francescopandolfi.it/` (showing `og-image.jpg`). Added clean `[Francesco Pandolfi](https://francescopandolfi.it/)` author footers to the `README.md` of all 4 pinned GitHub repos (`rebasilisk` `4fafdfb`, `thrust` `0e64637`, `daily-ai-news`, `blade-arena` `f37b391`). Note: Medium publish returned HTTP 403/Cloudflare block — skipped for now.
- **Gravatar completed:** Verified real portrait avatar live on `https://gravatar.com/francescopandolfi` and applied custom theme matching `francescopandolfi.it` (`#121110` background, `#1b1918` surface, `#f06962` coral accent).

### 2026-12-26
- **Image SEO assets:** Created `public/francesco-pandolfi.jpg` (`1024×1024`), `public/francesco-pandolfi-ritratto.jpg` (`640×640`), and `public/og-image.jpg` (`1200×630`) with embedded EXIF/IPTC/XMP metadata.
- **Domain migration & On-page SEO (`b47338b`):** Migrated Astro config, content, canonicals, `hreflang`, JSON-LD (`ProfilePage`, `ImageObject`, enriched `Person`), `robots.txt`, `sitemap.xml` (with `xmlns:image`), and `llms.txt` from `pandolfi.xyz` to `francescopandolfi.it` with zero visual change.
- **Vercel consolidation:** Configured all 5 domains (`francescopandolfi.it` Production; `www.francescopandolfi.it`, `pandolfi.xyz`, `www.pandolfi.xyz`, `pandolfi-xyz.vercel.app` → 301 to `francescopandolfi.it`), all verified `Valid Configuration`.
- **GSC setup:** Verified `sc-domain:francescopandolfi.it` via DNS TXT, submitted `sitemap.xml`, and requested priority indexing for `/` and `/en/`.

### 2026-12-25
- **Domain acquisition & DNS:** Purchased `francescopandolfi.it` and configured DNS (`A`, `www CNAME`, GSC `TXT`) pointing to Vercel.
