/**
 * Page addresses for a single course.
 *
 * Every course lives under one prefix (for example `/cpp`), so all addresses
 * are derived from that prefix. No component writes an address string itself.
 */
export interface CourseRoutes {
  /** Course prefix, for example `/cpp`. */
  base: string
  /** Course home page. */
  home: string
  /** Syntax cheat sheet page. */
  cheatSheet: string
  /** Course home page plus the section map anchor. */
  sectionsMap: string
  /** Element id of the section map (used to scroll to the anchor). */
  sectionsAnchorId: string
  /** Address of one lesson, for example `/cpp/materi/1-2-program-pertama`. */
  lesson: (slug: string) => string
  /** RELATIVE route patterns for React Router inside the course prefix. */
  patterns: {
    /** URL segment stays Indonesian because the public address is `/materi/`. */
    lesson: string
    /** URL segment stays Indonesian because the public address is `/ringkasan`. */
    cheatSheet: string
  }
}

export function createCourseRoutes(id: string): CourseRoutes {
  const base = `/${id}`
  return {
    base,
    home: base,
    cheatSheet: `${base}/ringkasan`,
    sectionsMap: `${base}#peta-bagian`,
    sectionsAnchorId: 'peta-bagian',
    lesson: (slug: string) => `${base}/materi/${slug}`,
    patterns: {
      lesson: 'materi/:slug',
      cheatSheet: 'ringkasan',
    },
  }
}
