/**
 * Mini-editor data shown on the home hero. Content is per course (see
 * `courses/<id>/preview.ts`); the component itself is shared.
 */
export interface PreviewLine {
  code: string
  note: string
}

export interface PreviewTab {
  id: string
  label: string
  lines: PreviewLine[]
  /** Real program output for this tab, one line per element. */
  output: string[]
}
