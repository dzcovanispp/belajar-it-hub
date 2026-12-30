import type { CourseConfig } from '../course'

/** C++ course identity. Single source for the course page and the portal card. */
export const cppConfig: CourseConfig = {
  id: 'cpp',
  name: 'Belajar C++',
  title: 'Belajar C++ dari Nol',
  shortName: 'C++',
  logo: '/brand/logo-cpp.png',
  codeLabel: 'Contoh Kode C++',
  searchPlaceholder: 'Cari materi, misal: cout atau for...',
  cheatIntro: 'cout atau getline',
  cheatSearchPlaceholder: 'Cari sintaks, misal: cout, const, getline...',
  card: {
    description: 'Pahami dasar logika kode dan pondasi pemrograman C++ dari nol.',
    category: 'Pemrograman',
    status: 'active',
    accent: 'cpp',
    meta: '8 Bagian · Pemula',
    logoPath: '/logos/cpp.png',
    fallbackLabel: 'C++',
  },
}
