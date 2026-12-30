import { useCallback, useEffect, useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import ThemeScope from '../theme'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CourseCard from './components/CourseCard'
import Footer from './components/Footer'
import { courses } from './data/courses'
import type { CourseFilter } from './types'

const PORTAL_TITLE = 'Belajar IT — Portal belajar teknologi dari nol'

/**
 * Beranda portal: daftar kursus yang tersedia.
 *
 * Halaman ini tinggal di `/`, kursus tinggal di prefix masing-masing
 * (`/cpp`, `/python`), jadi tidak ada lompatan domain lagi.
 */
export default function PortalPage() {
  const [filter, setFilter] = useState<CourseFilter>('Semua')

  useEffect(() => {
    document.title = PORTAL_TITLE
  }, [])

  const resetView = useCallback(() => {
    setFilter('Semua')
  }, [])

  const filtered = useMemo(
    () =>
      courses.filter(
        (course) => filter === 'Semua' || course.category === filter,
      ),
    [filter],
  )

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <ThemeScope theme="portal" />
      <Navbar onResetView={resetView} />

      <main className="flex-1">
        <HeroSection filter={filter} onFilterChange={setFilter} />

        <section
          id="materi"
          aria-label="Daftar materi"
          className="shell scroll-mt-16 pb-12 pt-8 sm:pb-14 sm:pt-10"
        >
          <p className="sr-only" aria-live="polite">
            {filtered.length} materi ditemukan
          </p>

          {filtered.length > 0 ? (
            <div key={filter} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filtered.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          ) : (
            <div
              key={`kosong-${filter}`}
              className="fade-up mx-auto flex max-w-md flex-col items-center gap-2.5 rounded-2xl border border-dashed border-white/15 bg-card px-6 py-10 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-chip-ink">
                <SearchX className="h-5 w-5" strokeWidth={2} />
              </span>
              <p className="text-base font-semibold text-ink">
                Belum ada materi di kategori ini.
              </p>
              <button
                type="button"
                onClick={resetView}
                className="mt-1.5 rounded-xl bg-gold px-4 py-2 text-sm font-semibold text-page transition-colors duration-200 ease-out hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-page"
              >
                Lihat Semua
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
