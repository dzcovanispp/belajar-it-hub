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

/**
 * Semua bagian didaftarkan otomatis dari file `data/sections/sectionXX.ts`.
 * Menambah bagian baru cukup: buat `section09.ts` yang mengekspor `section`.
 */
const modules = import.meta.glob<SectionModule>('./data/sections/section*.ts', {
  eager: true,
  import: 'section',
})

const catalog = buildCatalog(Object.values(modules))

/** Satu kursus utuh: identitas, alamat, katalog, contekan, progres. */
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
