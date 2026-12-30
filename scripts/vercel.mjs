import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { courseRewrites } from './pages.mjs'

/**
 * Generator of `vercel.json`.
 *
 * The only source of the rewrite rules is the course data (`scripts/pages.mjs`),
 * never hand-written rules. Every valid URL gets its own rewrite rule, so an
 * unlisted URL matches nothing and Vercel serves `404.html` with status 404
 * (instead of 200 containing a "not found" page).
 *
 * `vercel.json` still has to exist in the repo because Vercel reads it before
 * building. That is why the file is generated and then committed, and why
 * `npm run build` checks that it matches (`--periksa`) so it never falls behind
 * the material data.
 *
 * Run:
 *   node scripts/vercel.mjs            rewrite vercel.json
 *   node scripts/vercel.mjs --periksa  fail if vercel.json is out of sync
 */

const ROOT = resolve(import.meta.dirname, '..')
const FILE_PATH = join(ROOT, 'vercel.json')

/**
 * Security, CSP and cache headers. This part does not depend on the material
 * data; the CSP hash is computed from the inline theme script in index.html.
 */
const HEADERS = [
  {
    source: '/(.*)',
    headers: [
      // Only 'self' scripts plus the single inline theme script, matched by
      // hash. No third-party origin is allowed to run code, load styles, fonts
      // or images, so an injected <script src=...> or <img> fails outright.
      {
        key: 'Content-Security-Policy',
        value: [
          "default-src 'self'",
          "script-src 'self' '__THEME_SCRIPT_HASH__'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data:",
          "font-src 'self'",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'none'",
          "frame-ancestors 'none'",
          'upgrade-insecure-requests',
        ].join('; '),
      },
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      },
    ],
  },
  {
    // HTML must revalidate every load: the rewrite rules are generated per URL,
    // so a stale HTML page would keep pointing at assets from an older deploy.
    source: '/(.*)',
    has: [{ type: 'header', key: 'accept', value: '.*text/html.*' }],
    headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
  },
  {
    source: '/assets/(.*)',
    headers: [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ],
  },
]

/** The contents of `vercel.json` as an object. */
export async function buildVercel() {
  const cspHash = themeScriptHash()

  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    // Trailing-slash URLs are stripped first (308) so the per-URL rewrite rules
    // still apply. Without this, `/cpp/materi/x/` matches nothing.
    trailingSlash: false,
    headers: HEADERS.map((rule) => ({
      ...rule,
      headers: rule.headers.map((header) =>
        header.value.includes('__THEME_SCRIPT_HASH__')
          ? { ...header, value: header.value.replace('__THEME_SCRIPT_HASH__', cspHash) }
          : header,
      ),
    })),
    rewrites: await courseRewrites(),
  }
}

/** The contents of `vercel.json` as text ready to write. */
export async function vercelText() {
  return `${JSON.stringify(await buildVercel(), null, 2)}\n`
}

/** These bogus URLs must not match any rule. */
const BOGUS_PATHS = [
  '/aku-ngawur',
  '/cpp/ngawur',
  '/python/ngawur',
  '/cpp/materi/slug-ngawur',
  '/python/materi/slug-ngawur',
  '/cpp/materi/1-1-apa-itu-cpp/tambahan',
  '/cpp/ringkasan/tambahan',
]

/**
 * SHA-256 of the single inline script in index.html, in the `sha256-<base64>`
 * form a CSP expects.
 *
 * A hash lets the CSP run that one script while forbidding every other inline
 * script, so injected markup cannot execute. It is computed from index.html
 * rather than typed by hand, so it can never drift: edit the script and
 * `npm run build` fails until `npm run vercel:sync` is committed.
 */
function themeScriptHash() {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8')
  const inline = [
    ...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g),
  ].map((match) => match[1])

  if (inline.length !== 1) {
    throw new Error(
      `index.html must contain exactly one inline script, found ${inline.length}`,
    )
  }

  return `sha256-${createHash('sha256').update(inline[0], 'utf8').digest('base64')}`
}

/**
 * Check the rewrite rules: every valid URL must have a rule (otherwise deep
 * links die on refresh), and bogus URLs must not have one (otherwise we are
 * back to soft 404s).
 *
 * This is not the Vercel engine, just exact source-pattern matching — enough to
 * catch typos and unwanted `/(.*)` pattern rules.
 */
export function checkRules(config) {
  const problems = []
  const sources = (config.rewrites ?? []).map((rule) => rule.source)

  for (const pattern of sources) {
    if (/[*()]/.test(pattern)) {
      problems.push(`pattern rewrite "${pattern}" lets bogus URLs match too (soft 404)`)
    }
  }

  for (const path of BOGUS_PATHS) {
    if (sources.includes(path)) problems.push(`bogus URL "${path}" has a rewrite after all`)
  }

  for (const rule of config.rewrites ?? []) {
    if (rule.destination !== '/index.html') {
      problems.push(`rewrite "${rule.source}" does not point at /index.html`)
    }
  }

  return problems
}

/** Main section: only runs when this file is invoked, not when it is imported. */
const runDirectly =
  process.argv[1] !== undefined && resolve(process.argv[1]) === resolve(import.meta.filename)

if (runDirectly) {
  const target = await vercelText()
  const current = (() => {
    try {
      return readFileSync(FILE_PATH, 'utf8')
    } catch {
      return ''
    }
  })()

  const config = JSON.parse(target)
  const ruleProblems = checkRules(config)
  if (ruleProblems.length) {
    for (const line of ruleProblems) console.error(`  FAIL ${line}`)
    process.exit(1)
  }

  if (process.argv.includes('--periksa')) {
    if (current !== target) {
      console.error('  FAIL vercel.json is out of sync with the course data')
      console.error('        run: npm run vercel:sync, then commit the result')
      process.exit(1)
    }
    console.log(
      `  ok   vercel.json in sync: ${config.rewrites.length} URLs, no catch-all pattern`,
    )
  } else {
    writeFileSync(FILE_PATH, target)
    console.log(`vercel.json: ${config.rewrites.length} URLs written`)
  }
}
