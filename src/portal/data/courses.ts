import { courseConfigs } from '../../courses/list'
import type { Course, CourseFilter } from '../types'

export const courseCategories: CourseFilter[] = [
  'Semua',
  'Pemrograman',
  'Teknologi & Hardware',
]

/**
 * Isi halaman portal.
 *
 * Kursus yang sudah jadi TIDAK ditulis ulang di sini: kartunya dibentuk dari
 * `config.ts` masing-masing kursus, jadi nama, logo, dan deskripsi cukup
 * diubah di satu tempat itu. Yang ditulis manual cuma kursus yang belum ada.
 */
export const courses: Course[] = [
  ...courseConfigs.map((config) => ({
    id: config.id,
    title: config.name,
    path: `/${config.id}`,
    ...config.card,
  })),
  {
    id: 'dasar-jaringan-komputer',
    title: 'Dasar Jaringan Komputer',
    description:
      'Mengenal cara kerja internet, IP address, dan jaringan dari awal.',
    category: 'Teknologi & Hardware',
    status: 'coming-soon',
    accent: 'neutral',
    fallbackLabel: 'NET',
  },
  {
    id: 'dasar-elektronika-iot',
    title: 'Dasar Elektronika & IoT',
    description:
      'Kenalan dengan mikrokontroler, sensor, dan logika perangkat pintar.',
    category: 'Teknologi & Hardware',
    status: 'coming-soon',
    accent: 'neutral',
    fallbackLabel: 'IoT',
  },
]
