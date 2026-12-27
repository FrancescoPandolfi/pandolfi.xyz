# francescopandolfi.it

Personal website of **Francesco Pandolfi** — freelance software engineer bringing **AI into B2B software**.

- **Live (IT)**: https://francescopandolfi.it/
- **Live (EN)**: https://francescopandolfi.it/en/

## Stack

- [Astro 5](https://astro.build/) (static output) + [Tailwind CSS v4](https://tailwindcss.com/)
- Zero external runtime JS libraries (~5.0 kB gzipped total script)
- Bilingual static routes (`/` + `/en/`) with full SEO (`canonical`, `hreflang`, `JSON-LD`, `sitemap.xml`, `robots.txt`, `llms.txt`, `og-image.jpg`)
- Hardened HTTP security headers via `vercel.json`

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to ./dist/
npm run preview
```
