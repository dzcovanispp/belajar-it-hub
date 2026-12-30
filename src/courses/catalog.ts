import type { Lesson, Section, SectionModule } from './types'

/** A lesson plus its section info (used by search and navigation). */
export interface CatalogLesson extends Lesson {
  sectionId: number
  sectionTitle: string
}

/** Catalog of one course: the only place lesson lists are computed. */
export interface Catalog {
  sections: Section[]
  /** All lessons in learning order (1.1 → 8.x). */
  allLessons: CatalogLesson[]
  totalLessons: number
  totalSections: number
  countCompletedLessons: (completed: string[]) => number
  findLessonBySlug: (slug: string) => CatalogLesson | undefined
  lessonNeighbors: (lessonId: string) => {
    prev?: CatalogLesson
    next?: CatalogLesson
  }
  firstUnfinishedLesson: (completed: string[]) => CatalogLesson
  isCourseComplete: (completed: string[]) => boolean
  resumeLesson: (
    completed: string[],
    lastLessonId: string | null,
  ) => CatalogLesson
}

function mergeKeywords(
  metaKeywords: string[] | undefined,
  contentKeywords: string[] | undefined,
): string[] {
  return [...new Set([...(metaKeywords ?? []), ...(contentKeywords ?? [])])]
}

/** Build a catalog from the section modules of one course. */
export function buildCatalog(modules: SectionModule[]): Catalog {
  const sectionModules = [...modules].sort((a, b) => a.id - b.id)

  const sections: Section[] = sectionModules.map((section) => ({
    id: section.id,
    title: section.title,
    summary: section.summary,
    lessons: section.lessons.map((lesson) => {
      const content = section.content[lesson.id] ?? {}
      const merged: Lesson = {
        ...content,
        id: lesson.id,
        slug: lesson.slug,
        title: lesson.title,
        keywords: mergeKeywords(lesson.keywords, content.keywords),
      }
      return merged
    }),
  }))

  const allLessons: CatalogLesson[] = sections.flatMap((section) =>
    section.lessons.map((lesson) => ({
      ...lesson,
      sectionId: section.id,
      sectionTitle: section.title,
    })),
  )

  const countCompletedLessons = (completed: string[]): number => {
    const done = new Set(completed)
    return allLessons.filter((lesson) => done.has(lesson.id)).length
  }

  const findLessonBySlug = (slug: string): CatalogLesson | undefined =>
    allLessons.find((lesson) => lesson.slug === slug)

  const lessonNeighbors = (lessonId: string) => {
    const index = allLessons.findIndex((lesson) => lesson.id === lessonId)
    if (index < 0) return {}
    return {
      prev: index > 0 ? allLessons[index - 1] : undefined,
      next:
        index < allLessons.length - 1 ? allLessons[index + 1] : undefined,
    }
  }

  const firstUnfinishedLesson = (completed: string[]): CatalogLesson =>
    allLessons.find((lesson) => !completed.includes(lesson.id)) ?? allLessons[0]

  const isCourseComplete = (completed: string[]): boolean =>
    allLessons.every((lesson) => completed.includes(lesson.id))

  /** Lesson for the resume button: last unfinished, else first unfinished. */
  const resumeLesson = (
    completed: string[],
    lastLessonId: string | null,
  ): CatalogLesson => {
    const last = lastLessonId
      ? allLessons.find((lesson) => lesson.id === lastLessonId)
      : undefined
    if (last && !completed.includes(last.id)) return last
    return firstUnfinishedLesson(completed)
  }

  return {
    sections,
    allLessons,
    totalLessons: allLessons.length,
    totalSections: sections.length,
    countCompletedLessons,
    findLessonBySlug,
    lessonNeighbors,
    firstUnfinishedLesson,
    isCourseComplete,
    resumeLesson,
  }
}
