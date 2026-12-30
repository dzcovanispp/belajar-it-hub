import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { courseConfigs } from './src/courses/list'

/**
 * Prefix of every course, e.g. `/cpp,/python`.
 * Used by the theme script in `index.html` so the course list is not written twice.
 */
function coursePrefixes(): string {
  return courseConfigs.map((config) => `/${config.id}`).join(',')
}

/**
 * Fill `__KURSUS_PREFIX__` in `index.html` with the list of course prefixes.
 *
 * `sitemap.xml`, `robots.txt` and `404.html` are created by `scripts/seo.mjs`
 * after the build, because those files need to read all the material data.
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
