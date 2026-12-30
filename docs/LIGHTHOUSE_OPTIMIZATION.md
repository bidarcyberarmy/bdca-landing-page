# Lighthouse Verification

Build the site with `npm run build` and serve `dist/` through a server that applies the response headers in `vercel.json` or `public/_headers`. In a clean Chrome profile, run Lighthouse with both the mobile and desktop presets across all 6 routes (`/`, `/ecosystem/`, `/activities/`, and their `/id/` equivalents).

## Latest verified results

Recorded on **Lighthouse v13.9.1** on 2026-12-30 against the production build in `dist/`, served locally with gzip and the `vercel.json` headers. The Vercel Analytics script exists only on Vercel, so it was an empty stub in these runs:

| Preset | Route | Performance | Accessibility | Best Practices | SEO |
| --- | --- | :---: | :---: | :---: | :---: |
| Mobile | `/` | 100 | 100 | 100 | 100 |
| Mobile | `/id/` | 100 | 100 | 100 | 100 |
| Mobile | `/ecosystem/` | 100 | 100 | 100 | 100 |
| Mobile | `/id/ecosystem/` | 100 | 100 | 100 | 100 |
| Mobile | `/activities/` | 100 | 100 | 100 | 100 |
| Mobile | `/id/activities/` | 100 | 100 | 100 | 100 |
| Desktop | `/` | 100 | 100 | 100 | 100 |
| Desktop | `/id/` | 100 | 100 | 100 | 100 |
| Desktop | `/ecosystem/` | 100 | 100 | 100 | 100 |
| Desktop | `/id/ecosystem/` | 100 | 100 | 100 | 100 |
| Desktop | `/activities/` | 100 | 100 | 100 | 100 |
| Desktop | `/id/activities/` | 100 | 100 | 100 | 100 |

Homepage Core Web Vitals:

- **Mobile (`/` / `/id/`):** LCP `0.7 s` · TBT `40 ms` / `0 ms` · CLS `0`
- **Desktop (`/` / `/id/`):** LCP `0.2 s` · TBT `0 ms` · CLS `0`

## Audit pillars

- **Performance:** Inlined CSS, one preloaded 30 KB font subset, responsive lazy-loaded WebP images, and one small script. Watch LCP, TBT, and CLS after layout or asset edits.
- **Accessibility:** Single `<h1>` per route, keyboard skip link, 44×44 px touch targets, accessible names, contrast ratios, and `alt` attributes. Test the mobile `<details>` menu, cipher slider, fields, and posters with the keyboard.
- **Best Practices:** Zero console errors, `rel="noopener noreferrer"` on external links, strict CSP, and security headers. Check dependency advisories separately with `npm audit`.
- **SEO:** Per-page titles and descriptions, canonical URLs, `hreflang` (`en`, `id`, `x-default`), valid JSON-LD structured data, and matching `robots.txt` + `sitemap-index.xml`.

Scores depend on browser version, hardware, and hosting environment; compare results under matching conditions.
