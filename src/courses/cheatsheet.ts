/**
 * Syntax cheat-sheet types (used by per-course data and the cheat-sheet page).
 */
export interface CheatItem {
  /** Short code snippet. */
  code: string
  /** One-line explanation. */
  note: string
}

export interface CheatGroup {
  sectionId: number
  items: CheatItem[]
}
