import { useState } from 'react'
import { ArrowRight, Clock, Cpu, Network, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Course } from '../types'

interface CourseCardProps {
  course: Course
  /** Card position, used to stagger the entrance animation. */
  index?: number
}

const fallbackIcons: Record<string, LucideIcon> = {
  NET: Network,
  IoT: Cpu,
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const [logoFailed, setLogoFailed] = useState(false)
  const isActive = course.status === 'active'
  const showLogo = Boolean(course.logoPath) && !logoFailed
  const FallbackIcon = fallbackIcons[course.fallbackLabel] ?? null
  const delay = `${index * 55}ms`

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${
            showLogo
              ? 'bg-white/95 p-2 shadow-[0_12px_26px_-16px_rgba(0,0,0,0.85)]'
              : 'border border-white/10 bg-white/[0.06]'
          }`}
        >
          {showLogo ? (
            <img
              src={course.logoPath}
              alt={`Logo ${course.title}`}
              width={96}
              height={96}
              className="h-full w-full object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : FallbackIcon ? (
            <FallbackIcon className="h-6 w-6 text-chip-ink" strokeWidth={2} />
          ) : (
            <span className="text-base font-extrabold tracking-tight text-chip-ink">
              {course.fallbackLabel}
            </span>
          )}
        </div>

        <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-chip-ink">
          {course.category}
        </span>
      </div>

      <div className="flex-1">
        <h2
          className={`text-lg font-bold tracking-tight ${
            isActive ? 'text-ink' : 'text-muted'
          }`}
        >
          {course.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {course.description}
        </p>
      </div>
    </>
  )

  if (isActive && course.path) {
    return (
      <Link
        to={course.path}
        data-accent={course.accent}
        style={{ animationDelay: delay }}
        className="fade-up course-card group flex h-full flex-col gap-4 rounded-2xl border border-white/12 bg-card p-5 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-page sm:p-6"
      >
        {body}

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-muted">{course.meta}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors duration-200 ease-out group-hover:text-gold-hover">
            Mulai Belajar
            <ArrowRight
              className="card-arrow h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              strokeWidth={2.4}
            />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <article
      data-accent={course.accent}
      aria-disabled="true"
      style={{ animationDelay: delay }}
      className="fade-up course-card flex h-full flex-col gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-5 opacity-75 sm:p-6"
    >
      {body}

      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          <Clock className="h-4 w-4" strokeWidth={2.2} />
          Segera Hadir
        </span>
      </div>
    </article>
  )
}
