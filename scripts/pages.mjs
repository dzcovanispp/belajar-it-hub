import { readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/** Page URLs derived from the course data. */

const ROOT = resolve(import.meta.dirname, '..')
const COURSES = join(ROOT, 'src/courses')

/** All course ids: folders that have a `config.ts`. */
export function courseIds() {
  return readdirSync(COURSES)
    .filter((name) => {
      try {
        return readdirSync(join(COURSES, name)).includes('config.ts')
      } catch {
        return false
      }
    })
    .sort()
}

/** All lesson slugs of one course, ordered by their section file number. */
export async function lessonSlugs(courseId) {
  const dir = join(COURSES, courseId, 'data/sections')
  const files = readdirSync(dir)
    .filter((name) => /^section\d+\.ts$/.test(name))
    .sort()

  const slugs = []
  for (const file of files) {
    const mod = await import(pathToFileURL(join(dir, file)).href)
    for (const lesson of mod.section.lessons) slugs.push(lesson.slug)
  }
  return slugs
}

/** All page URLs: home page first, then course by course. */
export async function sitePages() {
  const { PORTAL_META } = await import(pathToFileURL(join(ROOT, 'src/site.ts')).href)

  const pages = [{ path: PORTAL_META.path, priority: '1.0', changefreq: 'weekly' }]

  for (const id of courseIds()) {
    pages.push({ path: `/${id}`, priority: '0.9', changefreq: 'weekly' })
    pages.push({ path: `/${id}/ringkasan`, priority: '0.7', changefreq: 'monthly' })
    for (const slug of await lessonSlugs(id)) {
      pages.push({
        path: `/${id}/materi/${slug}`,
        priority: '0.8',
        changefreq: 'monthly',
      })
    }
  }

  return pages
}

/** SPA rewrite rules for `vercel.json`: one per valid URL, no catch-all. */
export async function courseRewrites() {
  return (await sitePages())
    .map((page) => page.path)
    .filter((path) => path !== '/')
    .map((path) => ({ source: path, destination: '/index.html' }))
}

/** One `<url>` line for the sitemap. */
export function urlEntry({ path, priority, changefreq }, siteUrl) {
  return `  <url><loc>${siteUrl}${path}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
}

/** `SITE_URL` from `src/site.ts`. */
export async function siteUrl() {
  const mod = await import(pathToFileURL(join(ROOT, 'src/site.ts')).href)
  return mod.SITE_URL
}

/** Full contents of `sitemap.xml`. */
export async function buildSitemap() {
  const base = await siteUrl()
  const urls = (await sitePages()).map((page) => urlEntry(page, base))

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

/** Contents of `robots.txt`. */
export async function buildRobots() {
  const base = await siteUrl()
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n')
}
