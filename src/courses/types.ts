/** One code line with a one-sentence explanation. */
export interface CodeLine {
  code: string
  note: string
}

/** One short labelled note under a code part, e.g. "Biasanya" / "Perhatikan". */
export interface CodePartNote {
  /** Short label shown before the text, one or two words. */
  label: string
  /** One to two sentences of plain Indonesian. */
  text: string
}

/** One code fragment and its job, e.g. `print(...)` or `if`. */
export interface CodePart {
  /** Code fragment, function name, or construct being discussed. */
  part: string
  /** What it does, one sentence a beginner can follow. */
  role: string
  /** Optional labelled notes, one short point each. */
  notes?: CodePartNote[]
}

/** Complete code example, ready to copy into an editor. */
export interface CodeExample {
  /** What the code is for, one sentence. */
  title: string
  /** Code lines with per-line notes. */
  codeLines: CodeLine[]
  /** Text shown on screen when the program runs. */
  output?: string
}

/** Hands-on task, done in the learner's own editor. */
export interface PracticeTask {
  title: string
  /** Main instruction, 1–2 sentences. */
  goal: string
  /** Steps in order, top to bottom. */
  steps: string[]
  /** Result that should appear when the program is correct. */
  expect?: string
  /** Optional extra challenge once the task works. */
  extra?: string
}

/** Full content of one lesson; every field may stay empty until written. */
export interface LessonContent {
  /** Core of the lesson, max 2 sentences. */
  summary?: string
  /** Extra keywords for quick search. */
  keywords?: string[]
  /** Code breakdown: what each piece does. */
  parts?: CodePart[]
  /** Complete code examples (at least one). */
  examples?: CodeExample[]
  practice?: PracticeTask[]
  /** Common pitfalls, max 3 bullets. */
  cautions?: string[]
}

/** Lesson skeleton: identity plus content that may not exist yet. */
export interface Lesson extends LessonContent {
  /** Lesson number, e.g. "1.2". */
  id: string
  /** URL segment, e.g. "1-2-program-pertama-print". */
  slug: string
  title: string
}

/** Material of one section: one file per section. */
export interface SectionModule {
  /** Section number, e.g. 1. */
  id: number
  title: string
  /** One-sentence overview of the section. */
  summary: string
  lessons: Array<Pick<Lesson, 'id' | 'slug' | 'title' | 'keywords'>>
  /** Full content of each lesson, keyed by lesson id. */
  content: Record<string, LessonContent | undefined>
}

export interface Section {
  /** 1 through 8. */
  id: number
  title: string
  /** One-sentence overview of the section. */
  summary: string
  lessons: Lesson[]
}

/** Learning progress persisted in localStorage. */
export interface ProgressState {
  /** Ids of lessons already completed. */
  completed: string[]
  /** Last lesson opened. */
  lastLessonId: string | null
}
