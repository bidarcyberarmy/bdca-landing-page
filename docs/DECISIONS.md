# BDCA Design & Implementation Decisions

The site uses two colors: white (`#ffffff`) and the navy of the official BDCA posters (`#15213b`), plus pale tints of that navy. Type is Archivo, expanded and heavy for display text. Tokens live in `src/styles/global.css`.

- **Caesar cipher hero:** The first screen is the BDCA name as a working cipher instead of a logo or a photo. The solved name is rendered in static HTML and is the page `<h1>`; the browser script only scrambles and solves it.
- **No ecosystem list on the homepage:** Portals come and go, so they stay on `/ecosystem/`. The homepage only features BDCAHOOT and Certificates.
- **Core BDCA:** All 13 members are visible at once, without tabs. Division names, taglines, roles, and names follow the official posters in English in both locales.
- **No join call to action:** Registration is not open. Discord, LinkedIn, and CTFtime links are left out until they exist.
- **Logo on white:** The logo artwork is not legible on navy, so the header and footer are white.
- **Zero-framework static output:** Static HTML, scoped CSS inlined at build time (`inlineStylesheets: 'always'`), one preloaded font subset, and one small script on the homepage.
- **Accessibility:** One `<h1>` per route, skip link, 44×44 px minimum touch targets, visible `:focus-visible` outlines, keyboard-operable controls, and reduced-motion support.
- **SEO & host security:** `@astrojs/sitemap` generates the sitemap from `site` in `astro.config.mjs`. `Layout.astro` emits canonical URLs, `hreflang` alternates, Open Graph/Twitter tags, and JSON-LD. CSP, HSTS, and caching rules are in `public/_headers` (Cloudflare Pages) and `vercel.json` (Vercel).
