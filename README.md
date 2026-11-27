# Muhammad Umer Iqbal — Portfolio

Personal portfolio site for Muhammad Umer Iqbal, AI Engineer.
Live at **<https://muhammadumeriqbal.com>**.

A multi-page React app, pre-rendered to static HTML at build time and hydrated
in the browser: Home, Experience, Skills, Education, Certifications, Projects
(with a detail page per project) and Contact, sharing a persistent navbar and
footer.

## Stack

| Concern   | Choice                                                           |
| --------- | ---------------------------------------------------------------- |
| Framework | React 19                                                         |
| Build     | Vite 8                                                           |
| Language  | TypeScript 5.9 (strict, project references)                      |
| Styling   | Tailwind CSS 4 — CSS-first `@theme`, **no `tailwind.config.js`** |
| Routing   | React Router 7 (`BrowserRouter`)                                 |
| Animation | Framer Motion                                                    |
| Icons     | Material Symbols (webfont) + lucide-react                        |
| Hosting   | Vercel                                                           |

## Getting started

```bash
npm install
npm run dev      # Vite dev server
npm run build    # tsc -b && vite build  ->  dist/
npm run preview  # serve the production build locally
npm run lint     # ESLint
```

`npm run build` typechecks before bundling, so a type error fails the build.

## Project structure

```text
.
├── index.html                  # Single HTML entry. Holds static SEO tags + JSON-LD
├── vite.config.ts              # React + Tailwind plugins; polling file-watcher (see Notes)
├── vercel.json                 # SPA rewrite: all paths -> /index.html
├── eslint.config.js
├── tsconfig.json               # Project refs -> tsconfig.app.json + tsconfig.node.json
├── memory.md                   # Working notes from the redesign (not user-facing docs)
│
├── scripts/
│   ├── vite-plugin-seo.ts      # Injects <head> tags; emits sitemap.xml + llms.txt
│   ├── prerender.mjs           # Writes one static HTML file per route
│   └── validate-seo.mjs        # `npm run validate:seo` — checks the build output
│
├── public/                     # Copied to the build root verbatim, served from /
│   ├── robots.txt              # Points crawlers at the sitemap
│   ├── favicon.png · logo.png
│   ├── 11.png                  # Hero portrait; doubles as the Open Graph image
│   ├── Education11.jpg
│   ├── Umer_Iqbal_AI_Engineer_CV.pdf
│   ├── certificates/           # Certificate images — README.txt lists expected filenames
│   └── projects/               # Project images — see README.txt
│
└── src/
    ├── main.tsx                # Browser entry: hydrates the pre-rendered HTML
    ├── entry-server.tsx        # Build-only entry used by scripts/prerender.mjs
    ├── App.tsx                 # Route table + persistent chrome (Seo, ScrollToTop, Navbar, Footer)
    ├── index.css               # Tailwind import, @theme design tokens, .ghost-border utility
    │
    ├── pages/                  # One file per route. Thin — they only compose sections
    │   ├── Home.tsx            # /               Hero + Expertise + Projects + CTA
    │   ├── Experience.tsx      # /experience     Header + Timeline
    │   ├── Skills.tsx          # /skills
    │   ├── Education.tsx       # /education
    │   ├── Certifications.tsx  # /certifications Header + Stats + Grid
    │   ├── Projects.tsx        # /projects       Header + Filters + Grid
    │   ├── ProjectDetail.tsx   # /projects/:slug (unknown slug -> NotFound)
    │   ├── Contact.tsx         # /contact        Header + Form
    │   └── NotFound.tsx        # any other path; pre-rendered as 404.html
    │
    ├── components/
    │   ├── layout/             # Site-wide chrome, rendered once in App.tsx
    │   │   ├── Navbar.tsx
    │   │   ├── Footer.tsx
    │   │   ├── ScrollToTop.tsx # Resets scroll on route change
    │   │   └── Seo.tsx         # Applies per-route metadata (see SEO below)
    │   ├── common/             # Shared across pages
    │   │   └── DrawUnderline.tsx  # Animated underline used by every page header
    │   ├── home/               # Hero · Expertise (+ StatsBar) · HomeProjects · ContactCta
    │   ├── experience/         # ExperienceHeader.tsx · ExperienceTimeline.tsx
    │   ├── skills/             # SkillsHeader.tsx · SkillsGrid.tsx
    │   ├── education/          # Header · Grid · DegreeCard · SemesterCourses · *.data.ts
    │   ├── certifications/     # CertificationsHeader.tsx · CertStats.tsx · CertificationsGrid.tsx
    │   ├── projects/           # Header · Filters · Grid · Card · Carousel · DetailView · data
    │   └── contact/            # ContactHeader.tsx · ContactForm.tsx
    │
    ├── hooks/
    │   ├── useTypewriter.ts    # Cycling typewriter effect in the hero headline
    │   └── useCountUp.ts       # Scroll-triggered number count-up for stat blocks
    │
    └── seo/                    # Plain data + pure functions, shared by browser and build
        ├── entity.ts           # Verified identity facts — the single source of truth
        ├── seo.config.ts       # Title + description for every static route
        ├── routes.ts           # Maps any pathname to its page / project / 404
        ├── structuredData.ts   # JSON-LD graph (Person, WebSite, WebPage, ...)
        ├── head.ts             # The full <head> model for a page
        ├── sitemap.ts          # sitemap.xml (with image entries)
        └── llms.ts             # llms.txt
```

### Conventions

- **Pages are composition only.** A file in `src/pages/` sets the page's layout
  container and renders section components; all content and markup live in
  `src/components/<page>/`. Adding a section means adding a component there, not
  growing the page file.
- **Content is colocated with its component.** There is no CMS or data layer —
  the timeline entries, skill lists, certifications, and projects are `const`
  arrays at the top of the component that renders them. Edit content there.
  Projects are the exception: the grid, detail pages and SEO share
  `src/components/projects/projects.data.ts`.
- **One component per file**, named export, matching the filename.

## Adding a project

Add an entry to `projects.data.ts` with a unique `slug` and at least one
category, and put its cover in `public/projects/`. The sitemap, llms.txt and
page metadata pick it up automatically. The `role`, `problem`, `highlights` and `screenshots`
fields are optional and appear on the detail page when filled in.

## Contact form

The form posts to the URL in `VITE_CONTACT_ENDPOINT` (for example a Formspree
endpoint). Copy [`.env.example`](.env.example) to `.env.local`, and set the same
variable in Vercel. Without it, the send button is disabled and visitors are
pointed to LinkedIn.

## Design system

"Alexandria — High-End Editorial": light, serif headlines, tonal surface
layering, no hard borders.

All tokens live in the `@theme` block of [`src/index.css`](src/index.css) as
Material-style semantic colors (`--color-primary`, `--color-surface-container-*`,
`--color-on-surface-variant`, …), which Tailwind 4 exposes as utilities —
`bg-surface-container-low`, `text-on-surface-variant`, and so on. Tailwind 4 is
configured entirely in CSS; there is no `tailwind.config.js` to look for.

Boundaries use the `.ghost-border` utility (a low-opacity outline) rather than a
hard 1px line. Font roles map to `font-headline`, `font-body`, and `font-label`.

## SEO

Identity facts live once in [`src/seo/entity.ts`](src/seo/entity.ts). Only
verified facts go there; its PENDING note lists what is deliberately left out
until confirmed. Everything crawler-facing is generated from it plus
[`seo.config.ts`](src/seo/seo.config.ts) and `projects.data.ts`:

- **`<head>`**: `buildHead()` in [`head.ts`](src/seo/head.ts) produces the title,
  description, robots, canonical, Open Graph, Twitter Card and JSON-LD for a
  path. The build writes it into the HTML (via
  [`scripts/vite-plugin-seo.ts`](scripts/vite-plugin-seo.ts)), and
  [`Seo.tsx`](src/components/layout/Seo.tsx) applies the same model on
  client-side navigation. Tags are upserted in place, never rendered as JSX, so
  there is exactly one of each.
- **JSON-LD**: one `@graph` per page. The `Person` (`/#person`) and `WebSite`
  (`/#website`) nodes are identical on every page; page nodes reference them
  by `@id`. Unknown URLs get `noindex`, no canonical and no JSON-LD.
- **`/sitemap.xml` and `/llms.txt`**: emitted by the build. Do not add them to
  `public/`.

The canonical origin is `https://muhammadumeriqbal.com` (no `www`). Run
`npm run build && npm run validate:seo` after any SEO change.

**Adding a route** means touching three places: the `<Route>` in `App.tsx`, the
page in `src/pages/`, and an entry in `seo.config.ts`.

### Pre-rendering

`npm run build` runs four steps: typecheck, the client build, a server build of
[`src/entry-server.tsx`](src/entry-server.tsx) into `dist-ssr/`, and
[`scripts/prerender.mjs`](scripts/prerender.mjs), which renders every route to
its own HTML file with its own `<head>`, then deletes `dist-ssr/`. Crawlers and
link unfurlers that don't run JavaScript get the full page content and the
right metadata for each URL.

The browser then hydrates that markup (see `src/main.tsx`). Anything rendered
must therefore be the same on the server and on first client render: keep
`window`, `document`, timers and random values inside effects. Two exceptions
render from scratch instead of hydrating: the dev server (empty `#root`) and URLs
with a query string such as `/projects?type=ai`.

## Deployment

Vercel, building with `npm run build` and serving `dist/`.
[`vercel.json`](vercel.json) has no SPA rewrite: every route is a real file.

- `cleanUrls` serves `/projects` from `projects.html` and redirects `*.html` URLs.
- `trailingSlash: false` redirects `/skills/` to `/skills`.
- Unknown paths get `404.html` with a real 404 status.
- `*.vercel.app` hosts (previews and the default alias) get
  `X-Robots-Tag: noindex`, so only the custom domain is indexed.

## Notes

- **Windows dev server.** `vite.config.ts` sets `server.watch.usePolling` because
  Windows `fs.watch` throws `EBUSY` and kills the dev server when a file in
  `public/` is briefly locked by an image editor, cloud sync, or antivirus. A
  public image added while the server runs may still need a hard refresh.
- **Adding a certificate or project image**: drop the file in
  `public/certificates/` or `public/projects/` and reference it from the matching
  grid component or `projects.data.ts`. `public/certificates/README.txt` lists the expected filenames.
  A card whose image is missing hides the image rather than erroring.
