# brycequinton.com

Personal portfolio of Bryce Quinton, aerospace engineer. It's a static site built with [Astro](https://astro.build) and deployed to GitHub Pages at **https://www.brycequinton.com**.

## Quick start

Requires Node 22+.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output in dist/
npm run preview      # serve dist/ locally
npm run check:links  # after a build: fail on broken internal links
```

## Structure

```
public/                 copied as-is to the site root
  CNAME                 custom domain (www.brycequinton.com), do not remove
  assets/pdf/           resume and project reports (URLs unchanged from the old site)
  about.html, profile.html, projects/*.html   redirect stubs for old URLs
  og.jpg, favicon.svg, robots.txt
src/
  data/                 all site content lives here
    site.ts             name, email, social links, resume path, Formspree endpoint, nav
    projects.ts         every project page (sections, figures, equations, docs)
    experience.ts       roles, leadership, capabilities
    journey.ts          homepage timeline milestones
    fitness.ts          lifts, training, gallery, future modules
    hikes.json          hike map entries (schema in its $comment)
    whoop.json          WHOOP panel privacy gate
  assets/images/        source images (optimized to AVIF/WebP at build)
  components/           Nav, Footer, ProjectCard, Timeline, HikeMap, WhoopPanel, ...
  layouts/Base.astro    <head>, SEO/Open Graph, JSON-LD, nav and footer
  pages/                one file per route; projects/[slug].astro renders each project
  styles/global.css     design tokens and shared utilities
scripts/check-links.mjs
.github/workflows/deploy.yml
```

## Editing content

Most updates are data edits, so you rarely need to touch a component.

### Add or update a project
Add an entry to `src/data/projects.ts`. Its `slug` becomes `/projects/<slug>/`, and the page, card, filters, sitemap and Open Graph image are generated automatically. Put images in `src/assets/images/<project>/` and import them at the top of the file. PDFs go in `public/assets/pdf/`.

- Use the `status` field honestly: `In development` / `Ongoing` / `Complete` / `Planned`.
- Only list results that have actually happened. If a result is pending, say so.
- The homepage's three featured projects are the slugs listed in `featuredProjects` at the bottom of `projects.ts`.
- Equations are TeX strings rendered to MathML at build time, so the browser loads no math JavaScript.

### Add a hike
Add an object to `src/data/hikes.json`. Coordinates are `[lat, lng]`.

- Set `"approximate": true` when the pin marks a region, not a trailhead. It draws with a dashed ring.
- Leave `distance_mi`, `elevation_gain_ft` and `route` as `null` until you have real values from a GPS track. The UI shows "To be added" instead of guessing.
- `photo` is a filename under `src/assets/images/` (see `fitness.ts` for the import map).

### Update lifts
Edit `lifts` in `src/data/fitness.ts`. They are labeled on the page as historical bests.

## WHOOP panel and privacy

The Fitness page has a WHOOP section, but **it shows illustrative sample data only**. It is generated deterministically in the browser and labeled "Illustrative data only" / "Sample", with a watermark. No WHOOP account is connected and no health data is published.

`src/data/whoop.json` controls it:

```json
{ "mode": "illustrative", "approved": false }
```

To publish real numbers later, export only the summary values you're comfortable sharing (for example weekly averages) into a static JSON file. Set `mode: "published"` and `approved: true`. Never put WHOOP OAuth tokens or API keys in this repo or in client-side code. A live integration needs a server-side job that writes the approved summary file.

## Contact form

The form posts to Formspree (endpoint in `src/data/site.ts`) over `fetch`. It has client-side validation, a `_gotcha` honeypot field, and an inline success or error state. If JavaScript is off, it falls back to a normal form POST.

## Deployment

`.github/workflows/deploy.yml` builds the site and runs the link check on every push and pull request to `main`. It deploys to GitHub Pages only on pushes to `main`.

> **One-time setting:** in the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The old site was served straight from the branch; until this is switched, Pages will keep serving the raw branch, which no longer contains a built `index.html`.

The custom domain comes from `public/CNAME`, which is copied into the build.

## Redirects from the old site

GitHub Pages has no server-side redirects, so each old URL has a small HTML stub. The stub uses a meta refresh plus a JS redirect, a canonical link to the new page, and `noindex`.

| Old | New |
| --- | --- |
| `/about.html` | `/#about` |
| `/profile.html` | `/projects/` |
| `/projects/tvc.html` | `/projects/thrust-vector-control/` |
| `/projects/L1cert.html` | `/projects/level-1-certification/` |
| `/projects/L2cert.html` | `/projects/level-2-certification/` |
| `/projects/STD.html` | `/projects/space-trash-deorbiter/` |
| `/projects/WiSP.html` | `/projects/wisconsin-space-program/` |
| `/projects/launch_latch.html` | `/projects/launch-latch/` |
| `/projects/collins_aerospace.html`, `secondCollins_Aerospace.html` | `/projects/collins-aerospace/` |

`/assets/pdf/*` (including the resume) keeps its original paths.

## Content guardrails

This is a public site. Keep it free of anything proprietary, export-controlled, or employer-sensitive. For Boeing work, describe only the role and general responsibilities. Don't publish invented results, measurements or hikes, or private contact details such as a phone number or address.
