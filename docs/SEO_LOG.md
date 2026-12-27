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
  - `public/sitemap.xml` includes `xmlns:xhtml` (`hreflang`) and `xmlns:image` entries for all 3 key images (`francesco-pandolfi.jpg`, `francesco-pandolfi-ritratto.jpg`, `og-image.jpg`).
  - `public/robots.txt` allows all crawlers and points to `https://francescopandolfi.it/sitemap.xml`.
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
| **LinkedIn** | `https://www.linkedin.com/in/francesco-pandolfi-dev/` | Real portrait live; `francescopandolfi.it` in Contact Info. **Pending:** swap cover banner to new minimal `1584×396` design; add `francescopandolfi.it` to Featured & About. |
| **GitHub** | `https://github.com/FrancescoPandolfi` | Real portrait avatar live; `francescopandolfi.it` in Website; clean English profile `README.md` (no broken badges, no duplicate banner); sidebar bio aligned + `Italy` location set (`2026-12-27`). |
| **DEV Community** | `https://dev.to/francescopandolfi` | Created & fully configured (`2026-12-27`): exact handle `@francescopandolfi`, real portrait imported from GitHub, bio, stack, `Rebasilisk`, `Italy`, Website `https://francescopandolfi.it/`. |
| **Gravatar** | `https://gravatar.com/francescopandolfi` | Created & configured (`2026-12-27`): exact handle `francescopandolfi`, bio, role, `Italy`, official link `https://francescopandolfi.it/`. **Pending:** manual upload of `public/francesco-pandolfi.jpg` as avatar. |
| **Medium** | `https://medium.com/@francescopandolfi` | Existing account with exact handle `@francescopandolfi`. **Pending:** update bio, portrait photo, and link to `https://francescopandolfi.it/` directly in browser (settings page hit Cloudflare block during automation). |

---

## 7. Next High-Impact Actions (Backlog)

- [ ] Upload `public/francesco-pandolfi.jpg` on **Gravatar** (`gravatar.com/profile/avatars`).
- [ ] Update **Medium** (`@francescopandolfi`) avatar, bio, and About link to `https://francescopandolfi.it/`.
- [ ] Upload chosen minimal cover banner (`1584×396`) on **LinkedIn** + add `https://francescopandolfi.it/` in Featured & About.
- [ ] Publish 2–3 technical articles on **Dev.to** / **Medium** (e.g., *Rebasilisk* architecture, deterministic AI document extraction in B2B ERPs) linking back to `https://francescopandolfi.it/`.
- [ ] Optional extra `sameAs` profiles: **YouTube** (short *Rebasilisk* / AI ERP demo with portrait thumbnail & "Francesco Pandolfi" in title), **About.me**, **X / Twitter**, **Crunchbase**, **Sessionize**.
- [ ] Backlink & PR push: share *Rebasilisk* on `r/ItalyInformatica` / `r/git` / LinkedIn; pitch Italian tech podcasts (*Gitbar*, *PointerPodcast*, *Schrödinger Hat*).
- [ ] Monitor Search Console `Profile page` validation result and impressions/clicks on `francescopandolfi.it` after 2–4 weeks.

---

## 8. Changelog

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

### 2026-12-26
- **Image SEO assets:** Created `public/francesco-pandolfi.jpg` (`1024×1024`), `public/francesco-pandolfi-ritratto.jpg` (`640×640`), and `public/og-image.jpg` (`1200×630`) with embedded EXIF/IPTC/XMP metadata.
- **Domain migration & On-page SEO (`b47338b`):** Migrated Astro config, content, canonicals, `hreflang`, JSON-LD (`ProfilePage`, `ImageObject`, enriched `Person`), `robots.txt`, `sitemap.xml` (with `xmlns:image`), and `llms.txt` from `pandolfi.xyz` to `francescopandolfi.it` with zero visual change.
- **Vercel consolidation:** Configured all 5 domains (`francescopandolfi.it` Production; `www.francescopandolfi.it`, `pandolfi.xyz`, `www.pandolfi.xyz`, `pandolfi-xyz.vercel.app` → 301 to `francescopandolfi.it`), all verified `Valid Configuration`.
- **GSC setup:** Verified `sc-domain:francescopandolfi.it` via DNS TXT, submitted `sitemap.xml`, and requested priority indexing for `/` and `/en/`.

### 2026-12-25
- **Domain acquisition & DNS:** Purchased `francescopandolfi.it` and configured DNS (`A`, `www CNAME`, GSC `TXT`) pointing to Vercel.
