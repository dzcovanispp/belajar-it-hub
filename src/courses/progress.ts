import { useSyncExternalStore } from 'react'
import type { ProgressState } from './types'

/** Progress data read by components. */
export interface ProgressApi {
  completed: string[]
  lastLessonId: string | null
  isCompleted: (lessonId: string) => boolean
  completedCount: number
  /** Stored progress exists (a lesson was completed or opened before). */
  hasProgress: boolean
}

/** Progress API of one course. */
export interface ProgressStore {
  markComplete: (lessonId: string) => void
  unmarkComplete: (lessonId: string) => void
  setLastLesson: (lessonId: string) => void
  reset: () => void
  useProgress: () => ProgressApi
}

/** Progress store for one course, with its own localStorage key. */
export function createProgressStore(
  storageKey: string,
  knownLessonIds: Set<string>,
): ProgressStore {
  const EMPTY: ProgressState = { completed: [], lastLessonId: null }

  /** Keep only known lesson ids, without duplicates. */
  function cleanCompleted(value: unknown): string[] {
    if (!Array.isArray(value)) return []
    const ids = value.filter(
      (id): id is string => typeof id === 'string' && knownLessonIds.has(id),
    )
    return [...new Set(ids)]
  }

  function cleanLastLesson(value: unknown): string | null {
    return typeof value === 'string' && knownLessonIds.has(value) ? value : null
  }

  function load(): ProgressState {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return EMPTY
      const parsed = JSON.parse(raw) as Partial<ProgressState>
      return {
        completed: cleanCompleted(parsed.completed),
        lastLessonId: cleanLastLesson(parsed.lastLessonId),
      }
    } catch {
      return EMPTY
    }
  }

  let state: ProgressState = load()
  const listeners = new Set<() => void>()

  function save(next: ProgressState) {
    state = next
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // Full or blocked localStorage is not fatal: progress stays in memory.
    }
    listeners.forEach((listener) => listener())
  }

  let listeningToTabs = false

  /** Follow localStorage writes from other tabs. */
  function listenToOtherTabs() {
    if (listeningToTabs || typeof window === 'undefined') return
    listeningToTabs = true
    window.addEventListener('storage', (event) => {
      if (event.key !== storageKey && event.key !== null) return
      state = event.key === null ? EMPTY : load()
      listeners.forEach((listener) => listener())
    })
  }

  function subscribe(listener: () => void) {
    listenToOtherTabs()
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  const getSnapshot = () => state

  function useProgress(): ProgressApi {
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

    return {
      completed: snapshot.completed,
      lastLessonId: snapshot.lastLessonId,
      isCompleted: (lessonId: string) => snapshot.completed.includes(lessonId),
      completedCount: snapshot.completed.length,
      hasProgress:
        snapshot.completed.length > 0 || snapshot.lastLessonId !== null,
    }
  }

  return {
    markComplete(lessonId: string) {
      const completed = state.completed.includes(lessonId)
        ? state.completed
        : [...state.completed, lessonId]
      save({ ...state, completed })
    },

    unmarkComplete(lessonId: string) {
      save({
        ...state,
        completed: state.completed.filter((id) => id !== lessonId),
      })
    },

    setLastLesson(lessonId: string) {
      save({ ...state, lastLessonId: lessonId })
    },

    reset() {
      save({ completed: [], lastLessonId: null })
    },

    useProgress,
  }
}
