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
 * Semua bagian didaftarkan otomatis dari file `data/sections/sectionXX.ts`.
 * Menambah bagian baru cukup: buat `section09.ts` yang mengekspor `section`.
 */
const modules = import.meta.glob<SectionModule>('./data/sections/section*.ts', {
  eager: true,
  import: 'section',
})

const catalog = buildCatalog(Object.values(modules))

/** Satu kursus utuh: identitas, alamat, katalog, contekan, progres. */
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
