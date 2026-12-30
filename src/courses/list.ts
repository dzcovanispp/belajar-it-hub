import type { CourseConfig } from './course'
import { cppConfig } from './cpp/config'
import { pythonConfig } from './python/config'

/**
 * Daftar kursus. Hanya berisi identitas (file `config.ts` tiap kursus),
 * bukan materi — jadi portal tetap ringan walau kursusnya banyak.
 *
 * Menambah kursus: buat `courses/<id>/config.ts`, impor di sini, lalu
 * tambahkan rutenya di `App.tsx`.
 */
export const courseConfigs: CourseConfig[] = [cppConfig, pythonConfig]

export interface CourseLink {
  id: string
  name: string
  shortName: string
  logo: string
  /** Alamat beranda kursus, contoh `/cpp`. */
  home: string
}

export const courseLinks: CourseLink[] = courseConfigs.map((config) => ({
  id: config.id,
  name: config.name,
  shortName: config.shortName,
  logo: config.logo,
  home: `/${config.id}`,
}))

/** Kursus lain selain `id` (dipakai menu "Pindah kursus" di Navbar). */
export function otherCourseLinks(id: string): CourseLink[] {
  return courseLinks.filter((link) => link.id !== id)
}
