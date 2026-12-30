/**
 * Tipe data mini editor di hero Beranda.
 * Isinya per kursus (lihat `courses/<id>/preview.ts`), komponennya satu.
 */
export interface PreviewLine {
  code: string
  note: string
}

export interface PreviewTab {
  id: string
  label: string
  lines: PreviewLine[]
  /** Output nyata program kalau tab ini dijalankan, satu baris per elemen. */
  output: string[]
}
