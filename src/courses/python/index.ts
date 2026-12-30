import pythonLanguage from 'highlight.js/lib/languages/python'
import { buildCatalog } from '../catalog'
import type { CourseRuntime } from '../course'
import { createHighlighter } from '../highlight'
import { createProgressStore } from '../progress'
import { createCourseRoutes } from '../routes'
import type { SectionModule } from '../types'
import { pythonConfig } from './config'
import { pythonPreviewTabs } from './preview'
import { cheatSheet } from './data/cheatsheet'

/**
 * All sections register themselves automatically from `data/sections/sectionXX.ts`
 * via import.meta.glob. Adding a section only means creating `section09.ts`
 * that exports `section`.
 */
const modules = import.meta.glob<SectionModule>('./data/sections/section*.ts', {
  eager: true,
  import: 'section',
})

const catalog = buildCatalog(Object.values(modules))

/**
 * One complete course: identity, routes, catalog, cheatsheet, progress.
 * Registers only its own highlight.js grammar, so the bundle carries one
 * language instead of all of them. The Set of known lesson ids lets the
 * progress store drop stale ids from localStorage rather than count them.
 */
export const pythonCourse: CourseRuntime = {
  config: pythonConfig,
  routes: createCourseRoutes(pythonConfig.id),
  catalog,
  cheatSheet,
  highlightPerLine: createHighlighter('python', pythonLanguage),
  previewTabs: pythonPreviewTabs,
  progress: createProgressStore(
    'belajar-python-progress-v1',
    new Set(catalog.allLessons.map((lesson) => lesson.id)),
  ),
}
