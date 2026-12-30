/**
 * Tipe contekan sintaks (dipakai data tiap kursus dan halaman Ringkasan).
 */
export interface CheatItem {
  /** Contoh kode singkat. */
  code: string
  /** Keterangan satu baris. */
  note: string
}

export interface CheatGroup {
  sectionId: number
  items: CheatItem[]
}
