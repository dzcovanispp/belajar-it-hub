import HeroVisual from './HeroVisual'
import { courseCategories } from '../data/courses'
import type { CourseFilter } from '../types'

interface HeroSectionProps {
  filter: CourseFilter
  onFilterChange: (filter: CourseFilter) => void
}

export default function HeroSection({
  filter,
  onFilterChange,
}: HeroSectionProps) {
  return (
    <section className="hero-ambient relative overflow-hidden">
      {/* Subtle dot grid yang memudar mulus ke latar halaman */}
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid items-center gap-8 pb-4 pt-10 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-12 lg:pb-6">
        {/* Sisi kiri: fokus aksi */}
        <div className="min-w-0">
          <h1 className="heading-glow text-[32px] font-extrabold leading-[1.1] tracking-tight sm:text-[42px] lg:text-[52px]">
            Belajar IT dari Nol
          </h1>

          <p
            className="fade-up mt-3 text-[15px] text-muted sm:text-base"
            style={{ animationDelay: '70ms' }}
          >
            Pilih materi, baca singkat, langsung latihan.
          </p>

          {/* Pill filter kategori */}
          <div
            className="fade-up mt-6 flex flex-wrap items-center gap-2"
            style={{ animationDelay: '140ms' }}
          >
            {courseCategories.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onFilterChange(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-[color,background-color,border-color,box-shadow] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    active
                      ? 'bg-gold text-page shadow-[0_10px_24px_-14px_rgba(247,201,72,0.9)] hover:bg-gold-hover'
                      : 'border border-white/15 bg-white/[0.07] text-pill-idle hover:border-gold/60 hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sisi kanan: visual ekosistem IT */}
        <HeroVisual />
      </div>

      {/* Wave divider mulus menyatu ke latar #161436 */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="relative block h-12 w-full fill-page sm:h-16"
        aria-hidden="true"
      >
        <path d="M0,44 C180,80 360,14 560,30 C760,46 900,90 1120,66 C1260,51 1370,48 1440,58 L1440,90 L0,90 Z" />
      </svg>
    </section>
  )
}
