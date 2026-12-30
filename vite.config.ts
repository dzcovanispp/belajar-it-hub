import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { courseConfigs } from './src/courses/list'

/**
 * Prefix semua kursus, contoh `/cpp,/python`.
 * Dipakai script tema di `index.html` supaya daftar kursus tidak ditulis dua kali.
 */
function coursePrefixes(): string {
  return courseConfigs.map((config) => `/${config.id}`).join(',')
}

/**
 * Isi `__KURSUS_PREFIX__` di `index.html` dengan daftar prefix kursus.
 *
 * `sitemap.xml`, `robots.txt`, dan `404.html` dibuat oleh `scripts/seo.mjs`
 * sesudah build, karena berkas itu butuh membaca seluruh data materi.
 */
function hubMeta() {
  return {
    name: 'belajar-hub:meta',
    transformIndexHtml(html: string) {
      return html.replace('__KURSUS_PREFIX__', coursePrefixes())
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), hubMeta()],
})
