# pandolfi.xyz

Personal website of **Francesco Pandolfi** — Senior Software Engineer focused on **Enterprise Architecture & AI Systems**.

- **Live (IT)**: https://www.pandolfi.xyz/
- **Live (EN)**: https://www.pandolfi.xyz/en/

## Stack

- [Astro 5](https://astro.build/) (static output) + [Tailwind CSS v4](https://tailwindcss.com/)
- Zero external runtime JS libraries (~2.95 kB gzipped total script)
- Bilingual static routes (`/` + `/en/`) with full SEO (`canonical`, `hreflang`, `JSON-LD`, `sitemap.xml`, `robots.txt`, `llms.txt`, `og-image.png`)
- Hardened HTTP security headers via `vercel.json`

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to ./dist/
npm run preview
```
