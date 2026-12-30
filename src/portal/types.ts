import type { CourseCardInfo, CourseCategory } from '../courses/course'

export type {
  CourseAccent,
  CourseCategory,
  CourseStatus,
} from '../courses/course'

/** Filter pill: semua kategori atau salah satu kategori. */
export type CourseFilter = 'Semua' | CourseCategory

export interface Course extends CourseCardInfo {
  /** Slug unik untuk key React dan anchor. */
  id: string
  /** Judul materi yang tampil di kartu. */
  title: string
  /** Alamat internal kursus, contoh `/cpp`. Kosong untuk yang belum siap. */
  path?: string
}
