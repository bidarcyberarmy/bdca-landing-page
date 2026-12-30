<div align="center">
  <img src="public/assets/bdca-full-footer.webp" alt="Bina Darma Cyber Army (BDCA)" width="240" />

  <h1>BDCA Landing Page &amp; Ecosystem Gateway</h1>

  <p>
    Official public website and ecosystem portal for <strong>Bina Darma Cyber Army (BDCA)</strong> — a student-led cybersecurity, software development, and research community at Universitas Bina Darma, Palembang, Indonesia.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Astro-7.4.7-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7.4.7" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Lighthouse-100%2F100%2F100%2F100-00C853?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse 100 across all categories" />
    <img src="https://img.shields.io/badge/i18n-EN%20%7C%20ID-164FC2?style=flat-square" alt="Bilingual English and Indonesian" />
    <img src="https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white" alt="Cloudflare Pages" />
  </p>

  <p>
    <a href="https://bidarcyberarmy.org">Main Site</a> ·
    <a href="https://cert.bidarcyberarmy.org/">Certification Portal</a> ·
    <a href="https://weare.bidarcyberarmy.org">We Are BDCA</a> ·
    <a href="https://github.com/bidarcyberarmy">GitHub</a> ·
    <a href="https://www.instagram.com/bidarcyberarmy/">Instagram</a>
  </p>
</div>

<br />

<p align="center">
  <img src="docs/images/preview-hero.png" alt="BDCA Landing Page — Caesar cipher hero" width="100%" />
</p>

---

## Highlights

- **Zero-framework static architecture:** Built with Astro and strict TypeScript, inlined CSS, one self-hosted font subset (30 KB), and one small browser script.
- **Full bilingual support (`EN` / `ID`):** All pages are pre-rendered in English and Indonesian with canonical URLs, `hreflang` alternates, and JSON-LD structured data.
- **Caesar cipher hero:** A wall of giant letters that solves itself into the BDCA name. Visitors can move the key to scramble it again. The solved name is in the static HTML, so it works without JavaScript.
- **Sharing Session archive:** Five event posters with attendance figures that expand on selection and link to `events.bidarcyberarmy.org`.
- **Core BDCA on one screen:** Five divisions and all 13 members, with division names and roles in English as on the official posters.
- **White and navy only:** Two colors plus pale tints of the navy.
- **Hardened security headers:** Strict Content Security Policy, HSTS, clickjacking protection, and immutable asset caching configured for Cloudflare Pages in `public/_headers`.

---

## Visual Preview

### BDCAHOOT & Certificates

<p align="center">
  <img src="docs/images/preview-showcases.png" alt="BDCAHOOT and Certificates section" width="100%" />
</p>

### Core BDCA (2026–2027)

<p align="center">
  <img src="docs/images/preview-structure.png" alt="All 13 Core BDCA members" width="100%" />
</p>

### Ecosystem Portal & Mobile Bilingual View

<table>
  <tr>
    <td width="72%" valign="top">
      <img src="docs/images/preview-ecosystem.png" alt="BDCA Ecosystem Portal" width="100%" />
      <p align="center"><sub><strong>Ecosystem Page (<code>/ecosystem/</code>)</strong> — Member directory, credential verification, knowledge base, and VulnLab</sub></p>
    </td>
    <td width="28%" valign="top">
      <img src="docs/images/preview-mobile.png" alt="BDCA Mobile Indonesian View" width="100%" />
      <p align="center"><sub><strong>Mobile View (<code>/id/</code>)</strong> — Indonesian locale with accessible <code>&lt;details&gt;</code> menu</sub></p>
    </td>
  </tr>
</table>

---

## Routes

| Route (English) | Route (Indonesian) | Content |
| --- | --- | --- |
| `/` | `/id/` | Cipher hero, About, Events, Collaborations, Results, Works (BDCAHOOT and Certificates), Core BDCA, coded message |
| `/ecosystem/` | `/id/ecosystem/` | Member showcase, certification verification, knowledge base, and VulnLab |
| `/activities/` | `/id/activities/` | BDCA's cybersecurity competition record |

---

## Lighthouse Performance

Verified with **Lighthouse v13.9.1** across all 6 static routes on both **Mobile** and **Desktop** presets on a local server that applies the response headers from `vercel.json`:

| Category | Mobile (All 6 Routes) | Desktop (All 6 Routes) |
| --- | :---: | :---: |
| **Performance** | **100** | **100** |
| **Accessibility** | **100** | **100** |
| **Best Practices** | **100** | **100** |
| **SEO** | **100** | **100** |

> Homepage Core Web Vitals: **LCP** `0.7 s` (mobile) / `0.2 s` (desktop) · **TBT** `0–40 ms` · **CLS** `0`. See [Lighthouse verification](docs/LIGHTHOUSE_OPTIMIZATION.md) for the full per-route breakdown.

---

## Project Structure

```text
.
├── docs/                   # Architecture, content, decisions, deployment & Lighthouse guides
│   └── images/             # README visual previews
├── public/
│   ├── _headers            # Cloudflare Pages CSP, HSTS & immutable cache rules
│   ├── robots.txt          # Crawl directives & sitemap reference
│   └── assets/             # Brand logos and the social preview image
└── src/
    ├── assets/             # Core photos, event posters & the Archivo font subset
    ├── components/         # Navbar, Hero, Fields, Events, Collaborations, Results, Works, Core, Message, Footer, etc.
    ├── data/               # Typed bilingual copy, Core roster, events, portals & achievements
    ├── layouts/            # Shared SEO, hreflang, Open Graph & JSON-LD layout
    ├── pages/              # Static catch-all route ([...path].astro)
    ├── scripts/            # Homepage interactions (home.ts)
    └── styles/             # Design tokens & global styles (global.css)
```

---

## Local Development

Requires **Node.js `22.23.4+`** (`24.22.1` pinned in `.node-version`).

```sh
npm ci
npm run dev        # Start local dev server
npm run check      # Run Astro & TypeScript diagnostics
npm run build      # Build static production site to dist/
npm run preview    # Preview built output from dist/
```

> Note: `npm run preview` serves `dist/` locally but does not apply the Cloudflare Pages header rules in `public/_headers`.

---

## Documentation

| Guide | Description |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Static bilingual routing, source map, and client-side behavior |
| [Content & Roster Management](docs/DATA_MANAGEMENT.md) | Updating Core photos, events, works, portals, and competition records |
| [Design & Implementation Decisions](docs/DECISIONS.md) | Palette, cipher hero, accessibility, and SEO choices |
| [Cloudflare Pages Deployment](docs/DEPLOYMENT_GUIDE.md) | Build settings, Node.js version, domain sync, and post-deploy checks |
| [Lighthouse Verification](docs/LIGHTHOUSE_OPTIMIZATION.md) | Audit methodology, v13.9.1 benchmark scores, and Core Web Vitals |

---

<p align="center">
  Maintained by <strong>Bina Darma Cyber Army (BDCA)</strong> · Universitas Bina Darma, Palembang
</p>
