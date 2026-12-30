import type { CourseConfig } from './course'
import { cppConfig } from './cpp/config'
import { pythonConfig } from './python/config'

/** Course registry: identity only, no lesson content. */
export const courseConfigs: CourseConfig[] = [cppConfig, pythonConfig]

export interface CourseLink {
  id: string
  name: string
  shortName: string
  logo: string
  /** Course home route, e.g. `/cpp`. */
  home: string
}

export const courseLinks: CourseLink[] = courseConfigs.map((config) => ({
  id: config.id,
  name: config.name,
  shortName: config.shortName,
  logo: config.logo,
  home: `/${config.id}`,
}))

/** Other courses besides `id` (feeds the Navbar "Pindah kursus" menu). */
export function otherCourseLinks(id: string): CourseLink[] {
  return courseLinks.filter((link) => link.id !== id)
}
