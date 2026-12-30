import { readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/**
 * Daftar alamat halaman yang harus bisa dibuka.
 *
 * Dibentuk dari data kursus (folder `src/courses/<id>/config.ts` + slug di
 * `data/sections/section*.ts`), jadi menambah materi atau kursus otomatis ikut
 * masuk sitemap dan pemeriksaan tautan. Dipakai `scripts/seo.mjs` dan
 * `scripts/verify.mjs`.
 */

const ROOT = resolve(import.meta.dirname, '..')
const COURSES = join(ROOT, 'src/courses')

/** Semua id kursus: folder yang punya `config.ts`. */
export function daftarKursus() {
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

/** Semua slug materi satu kursus, urut sesuai nomor berkas bagiannya. */
export async function slugMateri(courseId) {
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

/** Semua alamat halaman, urut dari beranda lalu per kursus. */
export async function sitePages() {
  const { PORTAL_META } = await import(pathToFileURL(join(ROOT, 'src/site.ts')).href)

  const halaman = [{ path: PORTAL_META.path, priority: '1.0', changefreq: 'weekly' }]

  for (const id of daftarKursus()) {
    halaman.push({ path: `/${id}`, priority: '0.9', changefreq: 'weekly' })
    halaman.push({ path: `/${id}/ringkasan`, priority: '0.7', changefreq: 'monthly' })
    for (const slug of await slugMateri(id)) {
      halaman.push({
        path: `/${id}/materi/${slug}`,
        priority: '0.8',
        changefreq: 'monthly',
      })
    }
  }

  return halaman
}

/** Satu baris `<url>` untuk sitemap. */
export function urlEntry({ path, priority, changefreq }, siteUrl) {
  return `  <url><loc>${siteUrl}${path}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
}

/** Baca `SITE_URL` dari `src/site.ts` (satu sumber dengan komponen). */
export async function siteUrl() {
  const mod = await import(pathToFileURL(join(ROOT, 'src/site.ts')).href)
  return mod.SITE_URL
}

/** Isi lengkap `sitemap.xml`. */
export async function buildSitemap() {
  const base = await siteUrl()
  const urls = (await sitePages()).map((halaman) => urlEntry(halaman, base))

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

/** Isi `robots.txt`. */
export async function buildRobots() {
  const base = await siteUrl()
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n')
}
