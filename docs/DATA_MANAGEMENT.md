# Managing BDCA Content

All site content lives in TypeScript modules under `src/data/`. Run `npm run check` after edits to verify that both English (`en`) and Indonesian (`id`) fields stay in sync.

## Core BDCA

Edit `src/data/core.ts`. Each division has its title, tagline, group photo, and members in left-to-right order. Division names, taglines, roles, and member names stay in English exactly as on the official posters; do not translate them. Group photos are background-free WebP files in `src/assets/core/`.

## Sharing Sessions

Edit `src/data/events.ts`, newest first. Save the poster as WebP in `src/assets/events/`, import it, and add the title, date, attendance, and archive URL. The attendance total in the heading is calculated; the number word ("Five" / "Lima") is in `events.title` in `src/data/copy.ts`, so update it when an event is added.

## Collaborations

Edit `src/data/collaborations.ts`, newest first. Add the partner name, `fit` (letter size in vw so the name fills the navy band; long names need a smaller number), activity, date, description in both languages, and a link to BDCA's announcement.

## Homepage copy

All other homepage text is in `src/data/copy.ts`, in both languages: navigation, hero, fields, results sentence, BDCAHOOT and Certificates, and the coded message. Links to the portals are in `src/data/site.ts`. The ecosystem list stays on `/ecosystem/`, not on the homepage.

## Ecosystem

Edit `src/data/subwebs.ts` to change a portal's title, description, category, or status. An `online` entry requires an HTTPS `url`. `maintenance` and `internal` entries render a localized status label instead of a link.

## Competition record

Edit `src/data/achievements.ts` to add results, and only add a result that BDCA has announced (each entry links its source in a comment). The homepage sentence is `results.sentence` in `src/data/copy.ts`. Provide `en` and `id` date labels, keep official event and team names in their original spelling, and include localized `rank` and `description` fields where available.

## Site information

Update `src/data/site.ts` for the organization name, localized description, official links, and social preview image. The canonical build origin comes from `site` in `astro.config.mjs`.
