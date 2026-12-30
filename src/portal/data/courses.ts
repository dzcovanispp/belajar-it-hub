import { courseConfigs } from '../../courses/list'
import type { Course, CourseFilter } from '../types'

export const courseCategories: CourseFilter[] = [
  'Semua',
  'Pemrograman',
  'Teknologi & Hardware',
]

/**
 * Portal page contents.
 *
 * Finished courses are NOT rewritten here: their card is derived from the
 * own `config.ts` of each course, so name, logo and description change in
 * that one place only. Only courses that do not exist yet are written by hand.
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
