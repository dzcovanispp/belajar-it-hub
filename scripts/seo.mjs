import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildRobots, buildSitemap } from './pages.mjs'

/** Writes `sitemap.xml`, `robots.txt` and `404.html` into the build output. */

const OUT = resolve(import.meta.dirname, '..', process.argv[2] ?? 'dist')

const sitemap = await buildSitemap()
writeFileSync(resolve(OUT, 'sitemap.xml'), sitemap)
writeFileSync(resolve(OUT, 'robots.txt'), await buildRobots())

// Served with status 404; the app renders the not-found page.
writeFileSync(resolve(OUT, '404.html'), readFileSync(resolve(OUT, 'index.html')))

const count = (sitemap.match(/<url>/g) ?? []).length
console.log(`seo: ${count} URLs in the sitemap, robots.txt and 404.html ready in ${OUT}`)
