/** Hero mini-editor data; content is per course. */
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
