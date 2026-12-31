# Belajar Hub

One web app for the IT learning portal **and** every course it publishes.

- `/` — portal (course catalogue)
- `/cpp` — C++ course (33 lessons, 8 sections)
- `/python` — Python course (35 lessons, 8 sections)

The three sites used to live in three repositories and on three domains. Now it
is one repository, one deploy, one domain: the portal and the courses share the
same components and differ only in theme, routes and lesson data.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # eslint (flat config, TS + react-hooks)
npm run typecheck  # tsc only, no output
npm run build      # tsc -b + vite build + SEO files + vercel.json sync check
npm run verify     # lesson data + build output + security header checks (needs dist/)
npm run preview    # serve the production build locally
npm run vercel:sync  # regenerate vercel.json after adding lessons or courses
```

`npm run build` and `npm run verify` must both pass before pushing: a single
deploy serves the portal and both courses, so a red build takes all three down.
GitHub Actions runs the same pipeline on every push and pull request
(`.github/workflows/periksa.yml`).

`npm run verify` **executes** every code example (34 C++ programs compiled with
`g++`, 37 Python scripts run with `python3`) and compares the real output with
the text written on the lesson page. It also validates lesson data shape,
`sitemap.xml`, `robots.txt`, `404.html`, `vercel.json` and the app routes. A
single typo in an expected output fails CI.

## Pages and metadata

| Address | Page |
| --- | --- |
| `/` | portal |
| `/cpp`, `/python` | course home |
| `/cpp/ringkasan`, `/python/ringkasan` | syntax cheat sheet |
| `/cpp/materi/<slug>` | one lesson |
| anything else | 404 page (HTTP 404, `noindex`) |

Page metadata (title, `description`, `canonical`, `og:*`, `twitter:*`) is
updated when a route opens, so a lesson link previews as that lesson instead of
the portal home. The production origin lives in one place, `src/site.ts`. The
same values are also written into `index.html` for crawlers that do not run
JavaScript.

`robots.txt`, `sitemap.xml` and `404.html` are **not** stored in the repository:
`scripts/seo.mjs` generates them after the build from the course data. Adding a
lesson adds a sitemap URL automatically.

`vercel.json` is **generated**, never hand-written: `npm run vercel:sync` emits
one rewrite rule per valid address from `scripts/pages.mjs`. Catch-all patterns
such as `/(.*)` or `/cpp/(.*)` are deliberately not used — they match every
path, so `404.html` is never served and unknown addresses answer 200 with a
"not found" page inside it (a soft 404, which search engines index). With one
rule per address, anything unlisted falls through to `404.html` with a real 404
status. Adding a lesson means running `npm run vercel:sync` and committing
`vercel.json`; `npm run build` and `npm run verify` fail if you forget.

## Lesson pages

Every lesson renders the same six blocks, in this order: `Intinya Apa?` (a
two-sentence summary), `Ini untuk apa?` (what each piece of the example does),
`Contoh Kode` (click a line to see its note), `Cara Kerjanya` (the long
explanation: 3–5 paragraphs plus a step-by-step trace with real values),
`Hati-hati!` (common mistakes) and `Tugas Praktik` (work done in the reader's own
editor).

`Cara Kerjanya` is what a beginner reads when the summary is not enough, so the
lesson data has a `walkthrough` field next to `summary`/`parts`/`examples`:

```ts
walkthrough: {
  paragraphs: ['...', '...', '...'],        // 3-5 plain-Indonesian paragraphs
  trace: [{ line: 'a / b  →  7 / 2', detail: 'hasilnya 3, koma dibuang' }],
}
```

`npm run verify` fails when a lesson has fewer than 3 or more than 5
paragraphs, or a trace row without `line`/`detail`, so the depth cannot quietly
shrink back to a couple of sentences.

## Project layout

```
scripts/
  seo.mjs                generate sitemap.xml, robots.txt, 404.html after build
  vercel.mjs             generate/verify vercel.json (one rewrite per address)
  pages.mjs              page address list derived from course data (shared)
  verify.mjs             lesson data + build output checks (npm run verify)

src/
  index.css              the whole theme system (see Theming)
  App.tsx                routes: / , /cpp/* , /python/* , 404
  NotFoundPage.tsx       unknown address page (noindex)
  site.ts                production origin + portal metadata (no DOM)
  seo.ts                 per-page title/description/canonical/og
  theme.tsx              sets <html data-theme="...">
  ScrollToHash.tsx       scroll to #anchor after navigation

  portal/                portal pages (dark indigo theme)
    PortalPage.tsx
    components/          Navbar, HeroSection, HeroVisual, CourseCard, Footer
    data/courses.ts      course cards; live courses come from course config
    types.ts

  courses/               code shared by EVERY course
    course.tsx           CourseConfig types + provider + useCourse/useProgress/useCoursePageMeta
    catalog.ts           buildCatalog(): lesson list, lookup, navigation
    progress.ts          createProgressStore(): per-course localStorage progress
    highlight.ts         createHighlighter(): per-language syntax highlighting
    routes.ts            createCourseRoutes(): /cpp, /cpp/ringkasan, /cpp/materi/:slug
    cheatsheet.ts        cheat sheet types
    preview.ts           hero mini editor types
    list.ts              course list (course switcher + portal cards)
    CourseShell.tsx      one course: theme + Navbar + pages + quick search
    components/          Navbar, LessonSidebar, QuickSearch, CodeBlock, ...
    pages/               HomePage, LessonPage, CheatSheetPage
    hooks/               useMediaQuery, useQuickSearch
    cpp/                 config, preview, index (runtime), Entry, data/
    python/              same shape
```

Hard rule: **components in `courses/components` and `courses/pages` must not
know which course is open.** Everything arrives through `useCourse()`
(`config`, `routes`, `catalog`, `cheatSheet`, `highlightPerLine`, `previewTabs`,
`progress`). The only thing that differs between courses is the content of
`courses/<id>/`.

## Adding a course

Example: a "Linux" course at `/linux`.

1. `src/courses/linux/config.ts` — copy `cpp/config.ts`, change `id`, `name`,
   `title`, `shortName`, `logo`, `codeLabel`, `searchPlaceholder`,
   `cheatIntro`, `cheatSearchPlaceholder` and `card`.
2. `src/courses/linux/preview.ts` — three hero editor tabs.
3. `src/courses/linux/data/sections/section01.ts` … — lesson data, one file per
   section exporting `section`. No registry to update.
4. `src/courses/linux/data/cheatsheet.ts` — syntax cheat sheet per section.
5. `src/courses/linux/index.ts` + `Entry.tsx` — copy from Python, change the
   highlight.js grammar and the progress storage key.
6. `src/courses/list.ts` — add the config to `courseConfigs`.
7. `src/App.tsx` — add one route, e.g.
   `const LinuxCourse = lazy(() => import('./courses/linux/Entry'))` and
   `<Route path="/linux/*" element={<LinuxCourse />} />`.
8. `src/index.css` — add an `html[data-theme="linux"] { ... }` block with its
   `--t-*` values (copy from `python`, change the accent).
9. Put the logo in `public/brand/` (navbar) and `public/logos/` (card).

The portal card appears automatically because it is built from `config.ts`.
Then run `npm run vercel:sync` so the new addresses get rewrite rules.

## Theming

Every colour has a semantic name (`--t-page`, `--t-accent`, `--t-hero-from`,
`--t-soft`, …), never a colour name. Values are swapped per page through
`<html data-theme="portal|cpp|python">`. The `@theme inline` block in
`index.css` maps those tokens to Tailwind utilities, so components write
`bg-accent`, `text-ink`, `border-line` and never a raw colour.

`inline` on `@theme` is mandatory: without it the values are frozen at `:root`
and per-page theming stops working.

Syntax colours are per theme too: `html[data-theme="cpp"] .hljs-*`. A new
language means a new block, never an override of another course.

## Progress

Stored in localStorage with one key per course (`belajar-cpp-progress-v1`,
`belajar-python-progress-v1`), so C++ and Python progress never overwrite each
other on the same origin. Progress from the old separate domains does not carry
over: different origin, different localStorage.

## Security

`vercel.json` ships the security headers for every route:

| Header | Value |
| --- | --- |
| `Content-Security-Policy` | `default-src 'self'`, `script-src 'self' 'sha256-…'` (the one inline theme script, hashed), `object-src 'none'`, `frame-ancestors 'none'` |
| `Strict-Transport-Security` | 2 years, `includeSubDomains` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | camera, microphone, geolocation disabled |

The CSP hash is computed by `scripts/vercel.mjs` from the inline script in
`index.html`, so it can never drift: change that script and
`npm run vercel:sync` rewrites the header, while `npm run build` fails until it
is committed. HTML is served with `must-revalidate` so a new deploy is visible
immediately; `/assets/*` is cached for a year because the filenames are hashed.

There is no backend, no user input reaches the DOM as HTML, no third-party
script, font or image is loaded, and `npm audit` reports no known
vulnerabilities. `npm ci` + typecheck + build + verify run on every push.

## Deploy

Vercel, fully static.

```bash
npm run build
npx vercel deploy --prod
```

Domain redirects from the old separate sites (`belajar-cpp-woad`,
`belajar-python-delta`) should 301 to `/cpp` and `/python` so old links keep
working.

## Conventions

- Code, comments and identifiers are in English; lesson content and every
  user-visible string stay Indonesian (the audience is Indonesian learners).
- One source of truth per fact: course identity in `courses/<id>/config.ts`,
  addresses in `createCourseRoutes()`, lesson content in `courses/<id>/data/`.
- No raw colours in components; add a `--t-*` token to all three themes instead.
- No hard-coded addresses; use `routes.*` from `useCourse()` or `<Link to>`.
