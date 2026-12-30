import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { courseConfigs } from './src/courses/list'

/** Prefix of every course, e.g. `/cpp,/python`. */
function coursePrefixes(): string {
  return courseConfigs.map((config) => `/${config.id}`).join(',')
}

/** Fill `__KURSUS_PREFIX__` in `index.html` with the course prefixes. */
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
