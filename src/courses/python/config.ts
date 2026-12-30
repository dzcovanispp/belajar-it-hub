import type { CourseConfig } from '../course'

/** Identitas kursus Python. Satu sumber untuk halaman kursus dan kartu portal. */
export const pythonConfig: CourseConfig = {
  id: 'python',
  name: 'Belajar Python',
  title: 'Belajar Python dari Nol',
  shortName: 'Python',
  logo: '/brand/logo-python.png',
  codeLabel: 'Contoh Kode Python',
  searchPlaceholder: 'Cari materi, misal: print atau def...',
  cheatIntro: 'print atau input',
  cheatSearchPlaceholder: 'Cari sintaks, misal: print, input, int...',
  card: {
    description:
      'Belajar bahasa Python yang simpel untuk logika, data, dan otomasi.',
    category: 'Pemrograman',
    status: 'active',
    accent: 'python',
    meta: '8 Bagian · Pemula',
    logoPath: '/logos/python.png',
    fallbackLabel: 'PY',
  },
}
