# AGENTS.md — working rules for this repo

Notes for anyone (including an AI agent) changing code here. Deeper detail
(project layout, adding a course, security headers) lives in `README.md`; this
file keeps only what an agent tends to get wrong.

## Shape of the project

One Vite + React 19 + TypeScript + Tailwind v4 static app. It serves the portal
(`/`) and the courses under a path prefix (`/cpp`, `/python`). Each course is a
lazy chunk (`src/App.tsx` → `src/courses/<id>/Entry.tsx`), so opening the portal
does not pull in every lesson.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run typecheck  # tsc -b --noEmit
npm run build      # tsc -b + vite build + dist SEO files + vercel.json check
npm run verify     # needs dist/ AND g++ + python3 on PATH
npm run vercel:sync
```

CI (`.github/workflows/periksa.yml`) runs lint → typecheck → build → verify →
`npm audit --omit=dev`, in that order; run the same locally before pushing.
`npm run verify` inspects `dist/`, so it is meaningless without a fresh
`npm run build` first. A single deploy serves the portal and both courses, so a
red build takes all of them down.

`npm run verify` really compiles/runs every lesson example (`g++ -std=c++17`,
`python3`) and diffs stdout against the `output` written in the lesson data.

## Node-side TS

`vite.config.ts`, `scripts/pages.mjs`, `scripts/vercel.mjs` and
`scripts/verify.mjs` import `src/**/*.ts` **directly** under Node's type
stripping (hence `engines.node >= 22.18`). Therefore:

- `src/courses/list.ts`, `src/site.ts`, `src/courses/catalog.ts` and every
  `config.ts` / `preview.ts` / `data/**` file must stay React- and DOM-free
  (type-only imports from `.tsx` are fine, value imports are not).
- No TS runtime syntax that is not erasable: no `enum`, `namespace`, or
  constructor parameter properties in shared TS.
- `vite.config.ts` imports `courseConfigs` from `src/courses/list.ts` at config
  load, so a broken config module breaks `dev` before React starts.

## Non-negotiable rules

1. **One source of truth per fact.** Course identity only in
   `src/courses/<id>/config.ts`, exported as `<id>Config` (scripts look up
   `${id}Config` by name). Page addresses only from `createCourseRoutes()`
   (`src/courses/routes.ts`). Lesson content only in `src/courses/<id>/data/`.
   Never copy those values into components.
2. **Shared components do not know their course.**
   `src/courses/components/**` and `src/courses/pages/**` must not import
   `src/courses/<id>/**`. Everything arrives through `useCourse()`.
3. **No hard-coded colours in components.** Use semantic tokens (`bg-accent`,
   `text-ink`, `border-line`, `bg-hero-cta`). Colour values live only in
   `src/index.css`; a new colour means a new `--t-*` token in all three themes
   at once, plus its `--color-*` mapping inside `@theme inline`.
4. **No hard-coded addresses.** Internal links use `routes.*` from
   `useCourse()` or `<Link to>`. Cross-course links use `src/courses/list.ts`.
5. **Generated files are never hand-edited.** `vercel.json` and the build files
   `dist/sitemap.xml`, `dist/robots.txt`, `dist/404.html` come from
   `scripts/*.mjs`; `dist/` is gitignored and must not be committed.
6. **Language.** Code, comments, identifiers, CLI output and repo docs are in
   English. Everything a learner reads stays Indonesian: JSX text, `aria-label`,
   placeholders, `<title>`, meta descriptions and all lesson data. Do not
   translate the product. Comments stay short: one line saying what the code is,
   not an essay on why. Keep a comment only when it states a constraint that is
   not visible in the code (ordering, hashing, caching, browser quirk).

## Adding lesson content

Create `src/courses/<id>/data/sections/sectionNN.ts` exporting `section`; the
`import.meta.glob('./data/sections/section*.ts')` in `src/courses/<id>/index.ts`
picks it up. No registry to touch. Filename order and the `lessons` array order
define lesson order.

A section file holds lesson metadata and content separately: `lessons` is the
`{ id, slug, title, keywords }` list, `content` is a
`Record<lessonId, LessonContent>` (`types.ts`). A lesson with metadata but no
content entry renders empty.

Then run `npm run vercel:sync` and commit `vercel.json`; `npm run build` and
`npm run verify` fail until you do.

Lesson data limits enforced by `npm run verify` (a wrong value fails CI, not
just rendering):

- `summary` required, at most 2 sentences; `practice`, `cautions` and at least
  one `examples` entry required; every `examples[].output` required.
- Code lines must be non-blank and at most 80 characters.
- Every `parts[]` item needs a `role`.
- Slugs must match `[a-z0-9-]+` (lowercase, no punctuation) — the router and
  `vercel.json` rules assume it.
- Examples that read input are fed `17\nBudi Santoso\n`; output of examples
  without input must match exactly, including line count.
- Hero preview tabs (`src/courses/<id>/preview.ts`, exported as
  `<id>PreviewTabs`) are run too, so their `output` must be real.

## Theming

`@theme inline` in `src/index.css` is mandatory: without `inline` the values are
frozen at `:root` and per-page theming silently stops working.

The theme comes from two places that must agree: the inline script in
`index.html` (sets `data-theme` before paint) and `ThemeScope`
(`useLayoutEffect`, no colour flash) via `src/theme.tsx`. Adding a course means
a new `html[data-theme="<id>"]` block, widening `ThemeName` in
`src/theme.tsx`, and updating the `as 'cpp' | 'python'` cast in
`CourseShell.tsx`; miss the last two and TypeScript/theme selection lie.

## Adding a course (short form)

`src/courses/<id>/` (`config.ts`, `preview.ts`, `index.ts`, `Entry.tsx`,
`data/`) → add config to `courseConfigs` in `src/courses/list.ts` → add one
`lazy()` route in `src/App.tsx` → theme block + `ThemeName` → logos in
`public/brand/` and `public/logos/` → `npm run vercel:sync`. `README.md` has the
file-by-file checklist.

## Traps that already bit us

- `vercel.json` needs **one rewrite per valid address** generated by
  `scripts/vercel.mjs`. Never add a catch-all (`/(.*)`, `/cpp/(.*)`): it turns
  unknown addresses into soft 404s (HTTP 200 with a "not found" page).
- The CSP allows exactly one inline script by SHA-256 hash of the script in
  `index.html`. Adding a second inline script makes `scripts/vercel.mjs` throw;
  editing the existing one requires `npm run vercel:sync`. Never loosen
  `script-src` to `'unsafe-inline'`.
- HTML must keep `Cache-Control: must-revalidate`. Giving HTML the one-year
  immutable cache used for `/assets/*` leaves visitors on an old deploy.
- Lesson routes are relative (`materi/:slug`, `ringkasan`) inside `/cpp/*`. Do
  not make them absolute unless the parent route changes too. URL segments stay
  Indonesian even though the identifiers are English.
- Long code: lines use `w-max min-w-full` inside an `overflow-x-auto` wrapper so
  the highlight background spans the code, not the screen.
- Each course registers only its own highlight.js grammar
  (`createHighlighter`) and its own progress key
  (`belajar-<id>-progress-v1` in `index.ts`), so progress does not collide.
- `.gitignore` ignores `*.md` except `README.md` and `AGENTS.md`, plus
  `.archive/`, `revisi/`, `.vercel/`. New notes files will silently stay
  untracked unless you add a `!` exception.
