/**
 * Alamat halaman satu kursus.
 *
 * Kursus tinggal di bawah satu prefix (contoh `/cpp`), jadi semua alamat
 * dibentuk dari prefix itu. Tidak ada string alamat yang ditulis ulang di
 * komponen.
 */
export interface CourseRoutes {
  /** Prefix kursus, contoh: `/cpp`. */
  base: string
  /** Beranda kursus. */
  home: string
  /** Halaman contekan sintaks. */
  ringkasan: string
  /** Beranda + anchor peta bagian. */
  petaBagian: string
  /** Id elemen peta bagian (dipakai untuk scroll ke anchor). */
  petaAnchorId: string
  /** Alamat satu materi, contoh: `/cpp/materi/1-2-program-pertama`. */
  materi: (slug: string) => string
  /** Pola rute RELATIF untuk React Router di dalam prefix kursus. */
  patterns: {
    materi: string
    ringkasan: string
  }
}

export function createCourseRoutes(id: string): CourseRoutes {
  const base = `/${id}`
  return {
    base,
    home: base,
    ringkasan: `${base}/ringkasan`,
    petaBagian: `${base}#peta-bagian`,
    petaAnchorId: 'peta-bagian',
    materi: (slug: string) => `${base}/materi/${slug}`,
    patterns: {
      materi: 'materi/:slug',
      ringkasan: 'ringkasan',
    },
  }
}
