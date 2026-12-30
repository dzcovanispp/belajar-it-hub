import cppLanguage from 'highlight.js/lib/languages/cpp'
import { buildCatalog } from '../catalog'
import type { CourseRuntime } from '../course'
import { createHighlighter } from '../highlight'
import { createProgressStore } from '../progress'
import { createCourseRoutes } from '../routes'
import type { SectionModule } from '../types'
import { cppConfig } from './config'
import { cppPreviewTabs } from './preview'
import { cheatSheet } from './data/cheatsheet'

/** Sections register themselves via import.meta.glob. */
const modules = import.meta.glob<SectionModule>('./data/sections/section*.ts', {
  eager: true,
  import: 'section',
})

const catalog = buildCatalog(Object.values(modules))

/** Complete course runtime; registers only its own grammar. */
export const cppCourse: CourseRuntime = {
  config: cppConfig,
  routes: createCourseRoutes(cppConfig.id),
  catalog,
  cheatSheet,
  highlightPerLine: createHighlighter('cpp', cppLanguage),
  previewTabs: cppPreviewTabs,
  progress: createProgressStore(
    'belajar-cpp-progress-v1',
    new Set(catalog.allLessons.map((lesson) => lesson.id)),
  ),
}
