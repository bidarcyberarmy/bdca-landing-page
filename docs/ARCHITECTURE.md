# BDCA Site Architecture

Astro renders all three pages in both English and Indonesian at build time via a single static catch-all route. English uses the root URLs, and Indonesian uses the `/id/` prefix. All content is typed and stored in `src/data/` — no database or application server is required to serve the build.

## Static routes

| Route (EN) | Route (ID) | Component | Content |
| --- | --- | --- | --- |
| `/` | `/id/` | `Home.astro` | Cipher hero, About, Events, Collaborations, Results, Works, Core BDCA, and coded message |
| `/ecosystem/` | `/id/ecosystem/` | `ResourcePage.astro` + `SubWebHub.astro` | Member showcase, certification portal, knowledge base, and internal VulnLab |
| `/activities/` | `/id/activities/` | `ResourcePage.astro` + `Achievements.astro` | Cybersecurity competition record |

## Source map

| Source | Responsibility |
| --- | --- |
| `src/pages/[...path].astro` | Generates all 6 static routes (`en` and `id`) and resolves localized metadata |
| `src/layouts/Layout.astro` | `<html lang>`, canonical URLs, `hreflang` alternates, Open Graph, Twitter cards, JSON-LD, and skip link |
| `src/data/locales.ts` | Locale definitions (`en`, `id`), page registry, and `pagePath()` URL builder |
| `src/data/copy.ts` | Shared interface and localized copy for navigation, hero, sections, showcases, and resource pages |
| `src/data/site.ts` | Organization metadata, official links, and social preview image |
| `src/data/core.ts` | 2026–2027 Core BDCA: 5 divisions, 13 members, English roles, and group photo imports |
| `src/data/events.ts` | Sharing Session posters, attendance, and archive links |
| `src/data/collaborations.ts` | Collaborations with other campuses and communities, with links to the announcements |
| `src/data/cipher.ts` | Caesar shift helper shared by the static render and the browser script |
| `src/data/subwebs.ts` | Ecosystem portals, localized categories, and `online` / `internal` / `maintenance` statuses |
| `src/data/achievements.ts` | Localized competition record entries |
| `src/components/` | `Navbar`, `Home`, `Hero`, `Fields`, `Events`, `Collaborations`, `Results`, `Works`, `Core`, `Message`, `ResourcePage`, `SubWebHub`, `Achievements`, `Arrow`, `Footer` |
| `src/assets/core/`, `src/assets/events/` | Core group cutouts and event posters processed by Astro `<Image>` |
| `src/assets/fonts/` | Archivo variable font subset (OFL license alongside) |
| `src/styles/global.css` | Shared design tokens, layout utilities, focus states, and base typography |
| `src/scripts/home.ts` | Cipher slider, selectable fields and posters, and coded message |
| `public/` | Brand logos, social preview image, `robots.txt`, and Cloudflare Pages `_headers` |

## Client-side behavior

The site ships static HTML with inlined CSS (`build.inlineStylesheets: 'always'`) and minimal browser modules:

- **Mobile navigation (`Navbar.astro`):** native `<details>` drawer with click-to-close on link selection and `Escape` key focus restoration.
- **Homepage (`src/scripts/home.ts`):** scrambles and solves the hero name, opens one field or poster at a time, switches collaboration partners, and decodes the closing message. The solved name and all content are in the static HTML; the opening animation is skipped when the visitor prefers reduced motion.

Production assets, optimized images, `_headers`, and sitemap files are emitted to `dist/`.
