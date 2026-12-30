import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildRobots, buildSitemap } from './pages.mjs'

/**
 * Writes `sitemap.xml`, `robots.txt` and `404.html` into the build output folder.
 *
 * The URL list comes from the course data (`scripts/pages.mjs`), so adding
 * material or a course never requires editing this file.
 *
 * Run: `node scripts/seo.mjs dist`
 */

const OUT = resolve(import.meta.dirname, '..', process.argv[2] ?? 'dist')

const sitemap = await buildSitemap()
writeFileSync(resolve(OUT, 'sitemap.xml'), sitemap)
writeFileSync(resolve(OUT, 'robots.txt'), await buildRobots())

// Vercel serves `404.html` with status 404 for unknown URLs.
// Its contents match index.html, so React immediately renders the
// "not found" page with the right theme and navigation.
writeFileSync(resolve(OUT, '404.html'), readFileSync(resolve(OUT, 'index.html')))

const count = (sitemap.match(/<url>/g) ?? []).length
console.log(`seo: ${count} URLs in the sitemap, robots.txt and 404.html ready in ${OUT}`)
