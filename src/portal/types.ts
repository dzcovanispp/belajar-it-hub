import type { CourseCardInfo, CourseCategory } from '../courses/course'

export type {
  CourseAccent,
  CourseCategory,
  CourseStatus,
} from '../courses/course'

/** Filter pill: all categories, or one specific category. */
export type CourseFilter = 'Semua' | CourseCategory

export interface Course extends CourseCardInfo {
  /** Unique slug, used as React key and as an anchor. */
  id: string
  /** Course title shown on the card. */
  title: string
  /** Internal course route, e.g. `/cpp`. Empty for unreleased courses. */
  path?: string
}
