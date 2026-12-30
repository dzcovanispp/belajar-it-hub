import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildRobots, buildSitemap } from './pages.mjs'

/**
 * Buat `sitemap.xml`, `robots.txt`, dan `404.html` di folder hasil build.
 *
 * Daftar alamat diambil dari data kursus (`scripts/pages.mjs`), jadi menambah
 * materi atau kursus tidak perlu menyunting berkas ini.
 *
 * Jalankan: `node scripts/seo.mjs dist`
 */

const OUT = resolve(import.meta.dirname, '..', process.argv[2] ?? 'dist')

const sitemap = await buildSitemap()
writeFileSync(resolve(OUT, 'sitemap.xml'), sitemap)
writeFileSync(resolve(OUT, 'robots.txt'), await buildRobots())

// Vercel menyajikan `404.html` dengan status 404 untuk alamat yang tidak dikenal.
// Isinya sama dengan index.html, jadi React langsung menampilkan halaman
// "tidak ditemukan" lengkap dengan tema dan navigasinya.
writeFileSync(resolve(OUT, '404.html'), readFileSync(resolve(OUT, 'index.html')))

const jumlah = (sitemap.match(/<url>/g) ?? []).length
console.log(`seo: ${jumlah} alamat di sitemap, robots.txt dan 404.html siap di ${OUT}`)
