import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/**
 * Checker for the material contents and the build output.
 *
 * What it checks:
 * 1. the shape of every lesson's data (summary, examples, practice tasks, cautions);
 * 2. that every code example really runs, and that its output matches what the
 *    page says (C++ is compiled, Python is executed);
 * 3. that no code example contains a blank line (keeps the copyable snippet tidy);
 * 4. every URL in `sitemap.xml` has a matching page in the app;
 * 5. `dist/` contains `robots.txt`, `sitemap.xml`, `404.html`, and the images
 *    referenced by the components;
 * 6. `vercel.json` keeps the security headers (CSP with a hash that matches the
 *    inline theme script in `index.html`, HSTS, nosniff, DENY framing).
 *
 * Run: `npm run verify` (needs `npm run build` first for points 4-5).
 * Exits with code 1 when anything fails, so it works in CI.
 */

const ROOT = resolve(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const COURSES = join(ROOT, 'src/courses')
/** Check results are collected here. */
const failures = []
const notes = []

function report(kind, message) {
  if (kind === 'fail') failures.push(message)
  else notes.push(message)
}

/** Import a .ts file as-is (Node 22+ strips types on its own). */
async function importFile(path) {
  return import(pathToFileURL(path).href)
}

/** All course ids: `src/courses/<id>` folders that have a `config.ts`. */
function courseIds() {
  return readdirSync(COURSES)
    .filter((name) => {
      const dir = join(COURSES, name)
      try {
        return readdirSync(dir).includes('config.ts')
      } catch {
        return false
      }
    })
    .sort()
}

/** One course's data: identity, catalog, cheatsheet, and the hero example tabs. */
async function loadCourse(id) {
  const dir = join(COURSES, id)
  const modules = readdirSync(join(dir, 'data/sections'))
    .filter((name) => /^section\d+\.ts$/.test(name))
    .sort()

  const sections = []
  for (const file of modules) {
    const mod = await importFile(join(dir, 'data/sections', file))
    sections.push(mod.section)
  }

  const { buildCatalog } = await importFile(join(COURSES, 'catalog.ts'))
  const configMod = await importFile(join(dir, 'config.ts'))
  const cheatMod = await importFile(join(dir, 'data/cheatsheet.ts'))
  const previewMod = await importFile(join(dir, 'preview.ts'))

  const configKey = `${id}Config`
  return {
    id,
    config: configMod[configKey],
    catalog: buildCatalog(sections),
    cheatSheet: cheatMod.cheatSheet,
    previewTabs: previewMod[`${id}PreviewTabs`] ?? previewMod.previewTabs,
  }
}

/** Collapse extra whitespace so output comparison is not overly fussy. */
function tidy(text) {
  return String(text).replace(/\r/g, '').replace(/[ \t]+$/gm, '').trim()
}

/**
 * Normalise output produced through a pipe (not a terminal).
 *
 * Python's `input()` does not echo the typed text when stdin is a pipe, while
 * the material describes the terminal view (typing visible, newline included).
 * So the typed text is stripped from both sides and line separators are ignored
 * — only for examples that actually read input.
 */
function terminalForm(text, input) {
  return stripEcho(text, input)
    .replace(/\s*\n\s*/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}
function stripEcho(actual, input) {
  const typed = input
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
  if (!typed.length) return actual

  let result = actual
  for (const word of typed) {
    // Typed text only appears at the end of a line (after the prompt), not mid-sentence.
    result = result.replace(new RegExp(`^(.*?: )[ \\t]*${word}\\s*$`, 'm'), '$1')
  }
  return result
}

/** Sentence count (approximate: ./?/! followed by whitespace or end of text). */
function sentenceCount(text) {
  return tidy(text)
    .split(/(?<=[.!?])(\s|$)/)
    .filter((part) => part && part.trim().length > 0).length
}

/** Check the data shape of one lesson. */
function checkShape(course, lesson) {
  const prefix = `[${course.id} ${lesson.id}]`
  if (!lesson.summary) report('fail', `${prefix} empty summary`)
  else if (sentenceCount(lesson.summary) > 2)
    report('fail', `${prefix} summary has more than 2 sentences`)

  if (!lesson.examples?.length) report('fail', `${prefix} has no code example yet`)
  if (!lesson.practice?.length) report('fail', `${prefix} has no practice task yet`)
  if (!lesson.cautions?.length) report('fail', `${prefix} has no Hati-hati section yet`)

  for (const [i, example] of (lesson.examples ?? []).entries()) {
    if (!example.output) report('fail', `${prefix} example ${i + 1} has no output`)
    for (const line of example.codeLines) {
      if (!line.code.trim()) report('fail', `${prefix} example ${i + 1} has a blank line`)
      if (line.code.length > 80)
        report('fail', `${prefix} example ${i + 1} has a line of ${line.code.length} chars (>80)`)
    }
  }

  for (const part of lesson.parts ?? []) {
    if (!part.role) report('fail', `${prefix} part "${part.part}" has no explanation`)
  }
}

/** The code examples of one course, ready to run. */
function collectExamples(course) {
  const result = []
  for (const lesson of course.catalog.allLessons) {
    for (const [i, example] of (lesson.examples ?? []).entries()) {
      result.push({
        lessonId: lesson.id,
        title: `${lesson.id} ${lesson.title} — example ${i + 1}`,
        code: example.codeLines.map((line) => line.code).join('\n'),
        output: example.output,
      })
    }
  }
  return result
}

/** Input answers fed to the examples (only so programs do not hang). */
const EXAMPLE_INPUT = '17\nBudi Santoso\n'

/**
 * Special input for material whose order differs.
 * Python example 2.4 asks for the name first, then the age.
 */
const SPECIAL_INPUT = {
  'python:2.4': 'Budi\n17\n',
}

/** The input used by one example. */
function inputFor(courseId, lessonId) {
  return SPECIAL_INPUT[`${courseId}:${lessonId}`] ?? EXAMPLE_INPUT
}

/** Run one C++ program: compile then execute, compare the output. */
function runCpp(code, workDir, input = EXAMPLE_INPUT) {
  const src = join(workDir, 'main.cpp')
  const exe = join(workDir, 'a.out')
  writeFileSync(src, code)
  execFileSync('g++', ['-std=c++17', '-w', src, '-o', exe], {
    stdio: 'pipe',
    cwd: workDir,
    timeout: 90_000,
  })
  // `cwd` must be the temp folder: some material examples write files
  // (e.g. `open("catatan.txt", "w")`), and without this they land in the repo.
  return execFileSync(exe, [], {
    input,
    encoding: 'utf8',
    cwd: workDir,
    timeout: 20_000,
  })
}

/** Run one Python program, compare the output. */
function runPython(code, workDir, input = EXAMPLE_INPUT) {
  const src = join(workDir, 'main.py')
  writeFileSync(src, code)
  return execFileSync('python3', [src], {
    input,
    encoding: 'utf8',
    cwd: workDir,
    timeout: 20_000,
  })
}

/** Output whose parts change on every run (memory addresses). */
function matchOutput(actual, written) {
  const normal = (text) => tidy(text)
  if (normal(actual) === normal(written)) return { matches: true }

  // Memory addresses (`0x7ffd...`) always differ between runs.
  // The data may write an address with an ellipsis (`0x7ffd...`); that part is
  // replaced with whatever the real value was before comparing.
  if (!/0x[0-9a-f]*\.{2,}/i.test(written)) return { matches: false }
  const pattern = normal(written)
    .split(/0x[0-9a-f]*\.{2,}/i)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('0x[0-9a-f]+')
  return { matches: new RegExp(`^${pattern}$`, 'i').test(normal(actual)) }
}

/** Check every code example by actually running it. */
async function checkExamples(course) {
  const workDir = mkdtempSync(join(tmpdir(), `verify-${course.id}-`))
  let matched = 0
  let total = 0

  try {
    for (const example of collectExamples(course)) {
      total += 1
      body: {
        let actual
        try {
          const input = inputFor(course.id, example.lessonId)
          actual =
            course.id === 'cpp'
              ? runCpp(example.code, workDir, input)
              : runPython(example.code, workDir, input)
        } catch (error) {
          report(
            'fail',
            `${example.title}: failed to run — ${String(error).slice(0, 200)}`,
          )
          break body
        }

        const input = inputFor(course.id, example.lessonId)
        // Only examples that read input are compared in terminal form
        // (typed echo + line separators ignored). Other examples must match
        // exactly, including the number of lines.
        const readsInput = example.code.includes('input(') || example.code.includes('std::cin')
        const normalize = readsInput
          ? terminalForm
          : (text) => tidy(text)
        const { matches: same } = matchOutput(
          normalize(actual, input),
          normalize(example.output ?? '', input),
        )
        if (same) {
          matched += 1
        } else {
          report(
            'fail',
            `${example.title}: output differs.\n      data : ${JSON.stringify(tidy(example.output ?? ''))}\n      real : ${JSON.stringify(tidy(actual))}`,
          )
        }
      }
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true })
  }

  return { matched, total }
}

/**
 * Check the hero code-example tabs (used by the course home page).
 *
 * The hero tabs hold code fragments (not whole programs): `Fungsi` has no
 * `#include`, `Loop` has no `return 0`. So each fragment is wrapped into a
 * complete program before running, and the only requirement is "it runs".
 */
function checkPreview(course) {
  const workDir = mkdtempSync(join(tmpdir(), `verify-hero-${course.id}-`))
  try {
    for (const tab of course.previewTabs ?? []) {
      const raw = tab.lines.map((line) => line.code).join('\n')
      const code = course.id === 'cpp' ? wrapCpp(raw) : raw
      let actual
      try {
        actual =
          course.id === 'cpp'
            ? runCpp(code, workDir, '')
            : runPython(code, workDir, '')
      } catch (error) {
        report(
          'fail',
          `[${course.id}] hero tab "${tab.label}" cannot be run — ${String(error).slice(0, 160)}`,
        )
        continue
      }
      const expected = (tab.output ?? []).join('\n')
      if (tidy(actual) !== tidy(expected)) {
        report(
          'fail',
          `[${course.id}] hero tab "${tab.label}" output differs.\n      data : ${JSON.stringify(expected)}\n      real : ${JSON.stringify(tidy(actual))}`,
        )
      }
    }
  } finally {
    rmSync(workDir, { recursive: true, force: true })
  }
}

/** Complete a C++ fragment into a whole program so it can be compiled. */
function wrapCpp(code) {
  let full = code
  if (!/#include/.test(full)) full = `#include <iostream>\n${full}`
  if (!/int\s+main\s*\(/.test(full)) {
    full = `${full}\nint main() {\n    return 0;\n}`
  }

  // The hero tabs show fragments whose braces are not closed yet
  // (e.g. `for (...) {` without the closing `}` of main). Add the closers.
  const opened = (full.match(/\{/g) ?? []).length
  const closed = (full.match(/\}/g) ?? []).length
  return full + '\n'.repeat(1) + '}'.repeat(Math.max(0, opened - closed))
}

/** Check the build output files. */
async function checkBuild(urlList) {
  if (!existsSync(DIST)) {
    report('fail', 'dist/ is missing — run `npm run build` first')
    return
  }

  for (const file of ['robots.txt', 'sitemap.xml', '404.html', 'index.html', 'og-image.png']) {
    if (!existsSync(join(DIST, file))) report('fail', `dist/${file} is missing`)
  }

  // The sitemap contents must equal the URL list computed from the course data.
  if (existsSync(join(DIST, 'sitemap.xml'))) {
    const content = readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
    const urls = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    const expected = urlList.map((path) => `https://belajar-hub.vercel.app${path}`)
    const missing = expected.filter((url) => !urls.includes(url))
    const extra = urls.filter((url) => !expected.includes(url))
    if (missing.length) report('fail', `sitemap is missing ${missing.length} URLs: ${missing.slice(0, 3).join(', ')}`)
    if (extra.length) report('fail', `sitemap has ${extra.length} foreign URLs: ${extra.slice(0, 3).join(', ')}`)
    notes.push(`sitemap: ${urls.length} URLs, matching the course data`)
  }

  const robots = existsSync(join(DIST, 'robots.txt'))
    ? readFileSync(join(DIST, 'robots.txt'), 'utf8')
    : ''
  if (robots && !robots.includes('Sitemap:')) report('fail', 'robots.txt does not mention the sitemap')

  // The course prefixes in index.html must list every course.
  const index = existsSync(join(DIST, 'index.html'))
    ? readFileSync(join(DIST, 'index.html'), 'utf8')
    : ''
  const prefix = index.match(/name="kursus-prefix" content="([^"]*)"/)
  if (!prefix) {
    report('fail', 'index.html has no kursus-prefix meta')
  } else if (prefix[1].includes('__KURSUS_PREFIX__')) {
    report('fail', 'kursus-prefix is not filled in (still a placeholder)')
  } else {
    const missing = (await courseIdsOnDisk()).filter((id) => !prefix[1].includes(`/${id}`))
    if (missing.length) report('fail', `kursus-prefix does not include: ${missing.join(', ')}`)
  }

  // Images referenced by the components must be built too.
  const images = ['logo-nav-96.png', 'apple-touch-icon.png', 'favicon.png', 'og-image.png']
  for (const name of images) {
    if (!existsSync(join(DIST, name))) report('fail', `dist/${name} is missing`)
  }

  // `404.html` must really be served by the server, not shadowed by a rewrite.
  // On Vercel, the `/(.*)` rewrite makes every URL match, so 404.html is never
  // served and bogus URLs still get a 200.
  await checkVercelRewrites()

  // Routes used by the components must be in the URL list (no page that exists
  // but cannot be opened, and no page listed that the router does not know).
  await checkAppRoutes()
}

/** All course ids (used by the theme-prefix check). */
async function courseIdsOnDisk() {
  return readdirSync(COURSES).filter((name) => {
    try {
      return readdirSync(join(COURSES, name)).includes('config.ts')
    } catch {
      return false
    }
  })
}

/**
 * Make sure `vercel.json` is in sync with the course data and has no rule that
 * makes bogus URLs get a 200 (soft 404).
 *
 * The rules come from `scripts/vercel.mjs` (built on `scripts/pages.mjs`).
 * Here `vercel.json` is recomputed and compared with the one in the repo, so
 * adding material without running `npm run vercel:sync` is caught immediately:
 * the new lesson's deep link would 404 on refresh.
 */
async function checkVercelRewrites() {
  const path = join(ROOT, 'vercel.json')
  if (!existsSync(path)) {
    report('fail', 'vercel.json is missing (SPA rewrites and security headers gone)')
    return
  }

  const { buildVercel, checkRules, vercelText } = await importFile(join(ROOT, 'scripts/vercel.mjs'))
  const expected = await buildVercel()

  for (const line of checkRules(expected)) report('fail', line)

  if (readFileSync(path, 'utf8') !== (await vercelText())) {
    report(
      'fail',
      'vercel.json is out of sync with the course data — run `npm run vercel:sync`, then commit',
    )
  }

  // Every valid URL needs its own rewrite, otherwise that page 404s when opened
  // directly / refreshed.
  const { sitePages } = await importFile(join(ROOT, 'scripts/pages.mjs'))
  const sources = new Set(expected.rewrites.map((rule) => rule.source))
  const missing = (await sitePages())
    .map((page) => page.path)
    .filter((p) => p !== '/' && !sources.has(p))
  if (missing.length) {
    report('fail', `vercel.json has no rewrite yet for: ${missing.slice(0, 3).join(', ')}`)
  }

  notes.push(`vercel.json: ${expected.rewrites.length} URLs, one rule per page (no catch-all pattern)`)

  checkSecurityHeaders(expected)
}

/**
 * The security headers must stay in place and must be structurally valid: a CSP
 * with a typo in one directive silently drops that protection, and a missing
 * frame-ancestors or script-src turns it into decoration.
 */
function checkSecurityHeaders(config) {
  const all = (config.headers ?? []).flatMap((rule) =>
    (rule.headers ?? []).map((header) => ({ source: rule.source, ...header })),
  )

  const need = {
    'Content-Security-Policy': ["default-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'self'"],
    'Strict-Transport-Security': ['max-age=', 'includeSubDomains'],
    'X-Content-Type-Options': ['nosniff'],
    'X-Frame-Options': ['DENY'],
    'Referrer-Policy': ['strict-origin-when-cross-origin'],
  }

  for (const [key, fragments] of Object.entries(need)) {
    const header = all.find((item) => item.key === key)
    if (!header) {
      report('fail', `security header ${key} is missing from vercel.json`)
      continue
    }
    for (const fragment of fragments) {
      if (!header.value.includes(fragment)) {
        report('fail', `security header ${key} lost "${fragment}"`)
      }
    }
  }

  const csp = all.find((item) => item.key === 'Content-Security-Policy')
  const hash = csp?.value.match(/'sha256-[A-Za-z0-9+/=]+'/)
  if (csp && !hash) {
    report('fail', "CSP script-src has no sha256 hash for the inline theme script")
  }

  // The hash must match the inline script that index.html actually ships,
  // otherwise the browser blocks it and every page loads without a theme.
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8')
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
  if (inline.length === 1 && hash) {
    const actual = `'sha256-${createHash('sha256').update(inline[0][1], 'utf8').digest('base64')}'`
    if (actual !== hash[0]) {
      report('fail', 'CSP hash does not match the inline theme script in index.html')
    }
  }

  notes.push('security headers: CSP (hash-pinned inline script), HSTS, nosniff, DENY framing, referrer policy')
}

/** The app's routes must equal the published URL list. */
async function checkAppRoutes() {
  const { sitePages } = await importFile(join(ROOT, 'scripts/pages.mjs'))
  const pages = await sitePages()

  // Every page must have a shape the router recognises.
  const validPatterns = [/^\/$/, /^\/[a-z0-9-]+$/, /^\/[a-z0-9-]+\/ringkasan$/, /^\/[a-z0-9-]+\/materi\/[a-z0-9-]+$/]
  const odd = pages.filter(({ path }) => !validPatterns.some((pattern) => pattern.test(path)))
  if (odd.length) {
    report('fail', `URLs the router does not recognise: ${odd.slice(0, 3).map((h) => h.path).join(', ')}`)
  }

  notes.push(`routes: ${pages.length} URLs match the router patterns`)
}

/** Main section. */
async function main() {
  const ids = courseIds()
  if (!ids.length) {
    report('fail', 'no courses found in src/courses')
  }

  const courses = []
  for (const id of ids) {
    const data = await loadCourse(id)
    if (!data.config) report('fail', `[${id}] config not found (the export must be named ${id}Config)`)
    courses.push(data)
  }

  // 1-3. data shape + run the examples
  for (const course of courses) {
    for (const lesson of course.catalog.allLessons) checkShape(course, lesson)

    const { matched, total } = await checkExamples(course)
    notes.push(`[${course.id}] ${matched}/${total} code examples have matching output`)
    if (matched !== total) report('fail', `[${course.id}] ${total - matched} examples have differing output`)

    checkPreview(course)
    notes.push(
      `[${course.id}] ${course.catalog.totalLessons} lessons, ${course.catalog.totalSections} sections, ${course.cheatSheet.length} cheatsheet groups`,
    )
  }

  // 4-5. build
  const { sitePages } = await importFile(join(ROOT, 'scripts/pages.mjs'))
  const urlList = (await sitePages()).map((page) => page.path)
  await checkBuild(urlList)

  // Summary
  console.log('')
  for (const line of notes) console.log(`  ok   ${line}`)
  if (failures.length) {
    console.log('')
    for (const line of failures) console.log(`  FAIL ${line}`)
    console.log(`\n${failures.length} problems found.`)
    process.exit(1)
  }
  console.log('\nAll checks passed.')
}

await main()
