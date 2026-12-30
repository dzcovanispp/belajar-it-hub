import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import type { Catalog } from './catalog'
import type { CheatGroup } from './cheatsheet'
import type { CodeSegment } from './highlight'
import type { PreviewTab } from './preview'
import type { ProgressApi, ProgressStore } from './progress'
import type { CourseRoutes } from './routes'
import { usePageMeta } from '../seo'

export type CourseCategory = 'Pemrograman' | 'Teknologi & Hardware'
export type CourseStatus = 'active' | 'coming-soon'
export type CourseAccent = 'cpp' | 'python' | 'neutral'

/** Data behind the course card on the portal. */
export interface CourseCardInfo {
  /** One short sentence. */
  description: string
  category: CourseCategory
  status: CourseStatus
  /** Border/glow colour while the card is hovered. */
  accent: CourseAccent
  /** One-line footer on an active card, e.g. "8 Bagian · Pemula". */
  meta?: string
  /** Card logo path (public/logos folder). */
  logoPath?: string
  /** Short label shown instead of the logo when the image is missing. */
  fallbackLabel: string
}

/**
 * Identity of one course. Single source of course data, used by the course
 * pages AND the portal card.
 */
export interface CourseConfig {
  /** URL prefix (e.g. `/cpp`), also the progress localStorage key. */
  id: string
  /** Course site name, e.g. "Belajar C++". */
  name: string
  /** Main hero title on the home page, e.g. "Belajar C++ dari Nol". */
  title: string
  /** Short name in the Navbar course switcher. */
  shortName: string
  /** Logo file under public/brand. */
  logo: string
  /** Small caption above code blocks. */
  codeLabel: string
  /** Sample keywords for the quick-search box. */
  searchPlaceholder: string
  /** Sample keywords on the cheat-sheet page: "cout atau getline". */
  cheatIntro: string
  /** Cheat-sheet search placeholder: "cout, const, getline...". */
  cheatSearchPlaceholder: string
  card: CourseCardInfo
}

/** Everything shared components need to serve one course. */
export interface CourseRuntime {
  config: CourseConfig
  routes: CourseRoutes
  catalog: Catalog
  cheatSheet: CheatGroup[]
  highlightPerLine: (code: string) => CodeSegment[][]
  previewTabs: PreviewTab[]
  progress: ProgressStore
}

const CourseContext = createContext<CourseRuntime | null>(null)

export function CourseProvider({
  course,
  children,
}: {
  course: CourseRuntime
  children: ReactNode
}) {
  return (
    <CourseContext.Provider value={course}>{children}</CourseContext.Provider>
  )
}

/** The course currently open. Must be called inside CourseProvider. */
export function useCourse(): CourseRuntime {
  const course = useContext(CourseContext)
  if (!course) {
    throw new Error('useCourse must be used inside a CourseProvider')
  }
  return course
}

/** Progress of the course currently open. */
export function useProgress(): ProgressApi {
  return useCourse().progress.useProgress()
}

/**
 * Full metadata for one course page (title, description, canonical,
 * og/twitter).
 *
 * The description derives from page content, so every lesson has its own
 * summary when its link is shared — not the portal's generic one.
 */
export function useCoursePageMeta({
  title,
  description,
  path,
  noindex,
}: {
  /** Omitted on the home page: the course main title is used instead. */
  title?: string
  description?: string
  /** Page address, built from `routes`. */
  path: string
  noindex?: boolean
}) {
  const { config, catalog } = useCourse()
  const pageTitle = title ? `${title} — ${config.name}` : config.title
  const pageDescription =
    description ??
    `${config.title}: ${catalog.totalLessons} materi dalam ${catalog.totalSections} bagian. ${config.card.description}`

  usePageMeta({ title: pageTitle, description: pageDescription, path, noindex })
}
