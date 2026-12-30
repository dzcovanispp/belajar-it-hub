/**
 * Identitas situs: alamat produksi dan metadata beranda.
 *
 * Berkas ini sengaja tanpa DOM dan tanpa React, supaya bisa diimpor dari
 * `vite.config.ts` (saat build) maupun dari komponen (di browser).
 * Semua alamat halaman dibentuk di sini, tidak ditulis ulang di komponen.
 */

/** Alamat produksi. Dipakai untuk `canonical`, `og:url`, dan `sitemap.xml`. */
export const SITE_URL = 'https://belajar-hub.vercel.app'

/** Metadata beranda portal. Satu sumber, dipakai halaman dan pemeriksa build. */
export const PORTAL_META = {
  title: 'Belajar IT — Portal belajar teknologi dari nol',
  description:
    'Portal belajar IT dari nol: materi C++ dan Python yang ringkas, contoh kode siap salin, dan tugas praktik untuk dikerjakan sendiri.',
  path: '/',
} as const

/** Panjang deskripsi yang aman sebelum dipotong mesin pencari (±155 huruf). */
const MAX_DESCRIPTION = 155

/** Metadata satu halaman. `path` diawali garis miring, contoh `/cpp/ringkasan`. */
export interface PageMeta {
  title: string
  description: string
  path: string
  /** Halaman yang tidak boleh masuk indeks mesin pencari (halaman 404). */
  noindex?: boolean
}

/** Rapikan teks jadi satu baris dan potong kalau terlalu panjang. */
export function ringkas(text: string, max = MAX_DESCRIPTION): string {
  const satuBaris = text.replace(/\s+/g, ' ').trim()
  if (satuBaris.length <= max) return satuBaris
  const potong = satuBaris.slice(0, max - 1)
  const spasiTerakhir = potong.lastIndexOf(' ')
  return `${(spasiTerakhir > 0 ? potong.slice(0, spasiTerakhir) : potong).trimEnd()}…`
}
