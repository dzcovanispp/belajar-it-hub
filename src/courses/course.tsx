import { createContext, useContext, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { Catalog } from './catalog'
import type { CheatGroup } from './cheatsheet'
import type { CodeSegment } from './highlight'
import type { PreviewTab } from './preview'
import type { ProgressApi, ProgressStore } from './progress'
import type { CourseRoutes } from './routes'
import { usePageMeta } from '../seo'

export type CourseCategory = 'Pemrograman' | 'Teknologi & Hardware'
export type CourseStatus = 'active' | 'coming-soon'
export type CourseAccent = 'cpp' | 'python' | 'neutral'

/** Info yang dipakai kartu kursus di portal. */
export interface CourseCardInfo {
  /** Satu kalimat pendek saja. */
  description: string
  category: CourseCategory
  status: CourseStatus
  /** Warna border/glow saat kartu di-hover. */
  accent: CourseAccent
  /** Info ringkas 1 baris di footer kartu aktif, misal "8 Bagian · Pemula". */
  meta?: string
  /** Path logo versi kartu (folder public/logos). */
  logoPath?: string
  /** Label singkat pengganti logo kalau gambarnya belum ada. */
  fallbackLabel: string
}

/**
 * Identitas satu kursus. Ini satu-satunya tempat data kursus ditulis,
 * dipakai halaman kursus DAN kartu di portal.
 */
export interface CourseConfig {
  /** Dipakai di URL (contoh `/cpp`) sekaligus kunci localStorage progres. */
  id: string
  /** Nama situs kursus, contoh "Belajar C++". */
  name: string
  /** Judul utama di hero Beranda, contoh "Belajar C++ dari Nol". */
  title: string
  /** Nama pendek di Course Switcher Navbar. */
  shortName: string
  /** Logo di public/brand. */
  logo: string
  /** Judul kecil di atas blok kode. */
  codeLabel: string
  /** Contoh kata kunci di kotak cari cepat. */
  searchPlaceholder: string
  /** Contoh kata kunci di halaman Ringkasan: "cout atau getline". */
  cheatIntro: string
  /** Placeholder kotak cari Ringkasan: "cout, const, getline...". */
  cheatSearchPlaceholder: string
  /** Info untuk kartu di portal. */
  card: CourseCardInfo
}

/** Semua yang dibutuhkan komponen bersama untuk melayani satu kursus. */
export interface CourseRuntime {
  config: CourseConfig
  routes: CourseRoutes
  catalog: Catalog
  cheatSheet: CheatGroup[]
  highlightPerLine: (code: string) => CodeSegment[][]
  previewTabs: PreviewTab[]
  progress: ProgressStore
}

const CourseContext = createContext<CourseRuntime | null>(null)

export function CourseProvider({
  course,
  children,
}: {
  course: CourseRuntime
  children: ReactNode
}) {
  return (
    <CourseContext.Provider value={course}>{children}</CourseContext.Provider>
  )
}

/** Ambil data kursus yang sedang dibuka. Wajib dipakai di dalam CourseProvider. */
export function useCourse(): CourseRuntime {
  const course = useContext(CourseContext)
  if (!course) {
    throw new Error('useCourse dipakai di luar CourseProvider')
  }
  return course
}

/** Progres belajar kursus yang sedang dibuka. */
export function useProgress(): ProgressApi {
  return useCourse().progress.useProgress()
}

/**
 * Samakan judul tab browser dengan halaman yang sedang dibuka.
 * Tanpa `title`, judul kembali ke nama utama kursus (Beranda).
 *
 * Untuk metadata lengkap (deskripsi + canonical), pakai `useCoursePageMeta`.
 */
export function usePageTitle(title?: string) {
  const { config } = useCourse()

  useEffect(() => {
    document.title = title ? `${title} — ${config.name}` : config.title
  }, [title, config.name, config.title])
}

/**
 * Metadata lengkap satu halaman kursus (judul, deskripsi, canonical, og/twitter).
 *
 * Deskripsi diturunkan dari isi halaman, jadi tiap materi punya ringkasan
 * sendiri saat tautannya dibagikan — bukan deskripsi portal yang seragam.
 */
export function useCoursePageMeta({
  title,
  description,
  path,
  noindex,
}: {
  /** Tanpa judul: judul utama kursus (Beranda). */
  title?: string
  description?: string
  /** Alamat halaman, dibentuk dari `routes`. */
  path: string
  noindex?: boolean
}) {
  const { config, catalog } = useCourse()
  const judul = title ? `${title} — ${config.name}` : config.title
  const isi =
    description ??
    `${config.title}: ${catalog.totalLessons} materi dalam ${catalog.totalSections} bagian. ${config.card.description}`

  usePageMeta({ title: judul, description: isi, path, noindex })
}
