/**
 * Site identity: production address and home-page metadata.
 *
 * This file deliberately has no DOM and no React, so it can be imported from
 * `vite.config.ts` (at build time) as well as from components (in the browser).
 * Every page address is formed here, never restated inside a component.
 */

/** Production address. Used for `canonical`, `og:url`, and `sitemap.xml`. */
export const SITE_URL = 'https://belajar-hub.vercel.app'

/** Portal home metadata. One source, used by the page and by the build checker. */
export const PORTAL_META = {
  title: 'Belajar IT — Portal belajar teknologi dari nol',
  description:
    'Portal belajar IT dari nol: materi C++ dan Python yang ringkas, contoh kode siap salin, dan tugas praktik untuk dikerjakan sendiri.',
  path: '/',
} as const

/** Safe description length before search engines cut it off (~155 chars). */
const MAX_DESCRIPTION = 155

/** Metadata for one page. `path` starts with a slash, e.g. `/cpp/ringkasan`. */
export interface PageMeta {
  title: string
  description: string
  path: string
  /** Page that must stay out of search indexes (the 404 page). */
  noindex?: boolean
}

/** Collapse text to one line and truncate it when it is too long. */
export function ringkas(text: string, max = MAX_DESCRIPTION): string {
  const oneLine = text.replace(/\s+/g, ' ').trim()
  if (oneLine.length <= max) return oneLine
  const clipped = oneLine.slice(0, max - 1)
  const lastSpace = clipped.lastIndexOf(' ')
  return `${(lastSpace > 0 ? clipped.slice(0, lastSpace) : clipped).trimEnd()}…`
}
