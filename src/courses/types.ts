/** One code line with a one-sentence explanation. */
export interface CodeLine {
  code: string
  note: string
}

/** One code fragment and its job, e.g. `print(...)` or `if`. */
export interface CodePart {
  /** Code fragment, function name, or construct being discussed. */
  part: string
  /** What it does, one short sentence. */
  role: string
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

/** One step of a number-by-number trace of the example code. */
export interface TraceStep {
  /** Line or moment being followed, e.g. `baris 5: total = total + x`. */
  line: string
  /** What changes at that step, naming the real values. */
  detail: string
}

/** Long-form explanation: paragraphs a beginner can read top to bottom. */
export interface Walkthrough {
  /** 3–5 paragraphs of plain Indonesian; the first one restates the idea slowly. */
  paragraphs: string[]
  /** Optional worked trace with concrete values, one row per step. */
  trace?: TraceStep[]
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
  /** Long-form explanation with a worked trace, 3–5 paragraphs. */
  walkthrough?: Walkthrough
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
