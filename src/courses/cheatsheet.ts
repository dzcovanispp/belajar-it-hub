/** Cheat-sheet types. */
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
