import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Search,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCourse, useProgress } from '../../course'
import { useMediaQuery, WIDE_SCREEN_QUERY } from '../../hooks/useMediaQuery'
import { quickSearch } from '../../hooks/useQuickSearch'

/** List element id; referenced by the mobile toggle via aria-controls. */
export const SIDEBAR_ID = 'daftar-materi'

interface LessonSidebarProps {
  currentLessonId?: string
  /** Phone/tablet drawer only; wide screens always show the panel. */
  drawerOpen: boolean
  /** Called after picking a lesson or closing the phone drawer. */
  onDrawerClose: () => void
}

function sidebarStorageKey(courseId: string) {
  return `belajar-${courseId}-lesson-sidebar-v1`
}

function readCollapsed(courseId: string): boolean {
  try {
    return localStorage.getItem(sidebarStorageKey(courseId)) === 'collapsed'
  } catch {
    return false
  }
}

/** Lesson list: collapsible side panel on wide screens, drawer on phones. */
export default function LessonSidebar({
  currentLessonId,
  drawerOpen,
  onDrawerClose,
}: LessonSidebarProps) {
  const { catalog, config } = useCourse()
  const { completed } = useProgress()
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const isDrawer = !isWideScreen && drawerOpen
  const asideRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [collapsed, setCollapsed] = useState(() =>
    readCollapsed(config.id),
  )
  const [expanded, setExpanded] = useState<number | null>(() => {
    const current = catalog.sections.find((section) =>
      section.lessons.some((lesson) => lesson.id === currentLessonId),
    )
    return current ? current.id : (catalog.sections[0]?.id ?? null)
  })

  const doneCount = catalog.countCompletedLessons(completed)
  const totalLessons = catalog.totalLessons
  const percent =
    totalLessons === 0 ? 0 : Math.round((doneCount / totalLessons) * 100)

  // Persist the desktop collapse choice; blocked storage is not fatal.
  useEffect(() => {
    try {
      localStorage.setItem(
        sidebarStorageKey(config.id),
        collapsed ? 'collapsed' : 'open',
      )
    } catch {
      // Storage full or blocked: the toggle still works for this visit.
    }
  }, [collapsed, config.id])

  // Changing lesson auto-expands the section holding the current one.
  useEffect(() => {
    const current = catalog.sections.find((section) =>
      section.lessons.some((lesson) => lesson.id === currentLessonId),
    )
    if (current) setExpanded(current.id)
  }, [currentLessonId, catalog.sections])

  // Keep the active lesson visible inside the list's own scroll area.
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]')
    if (!active) return
    const frame = requestAnimationFrame(() => {
      const navRect = nav.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      if (activeRect.top < navRect.top) {
        nav.scrollTop -= navRect.top - activeRect.top + 8
      } else if (activeRect.bottom > navRect.bottom) {
        nav.scrollTop += activeRect.bottom - navRect.bottom + 8
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [currentLessonId, expanded, isWideScreen, drawerOpen, collapsed])

  // Drawer: focus trapped inside, Escape closes, body scroll locked.
  useEffect(() => {
    if (!isDrawer) return
    const aside = asideRef.current
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    aside?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDrawerClose()
        return
      }
      if (event.key !== 'Tab' || !aside) return
      const focusables = aside.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (event.shiftKey) {
        if (active === first || active === aside) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      // Focus returns to the element that opened the list.
      previousFocus?.focus()
    }
  }, [isDrawer, onDrawerClose])

  const openSearch = () => {
    if (!isWideScreen) onDrawerClose()
    quickSearch.open()
  }

  if (!isWideScreen && !drawerOpen) return null

  const lessonNav = (
    <nav
      ref={navRef}
      aria-label="Daftar materi"
      className="min-h-0 flex-1 overflow-y-auto p-2 scroll-soft"
    >
      {catalog.sections.map((section) => {
        const isOpen = expanded === section.id
        const done = section.lessons.filter((lesson) =>
          completed.includes(lesson.id),
        ).length

        return (
          <div key={section.id} className="mb-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setExpanded(isOpen ? null : section.id)}
              className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-soft/60"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-soft text-sm font-bold text-soft-ink">
                {section.id}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium leading-snug text-ink">
                  {section.title}
                </span>
                <span className="text-xs text-ink-muted">
                  {done}/{section.lessons.length} selesai
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <ul className="ml-4 mt-1 space-y-0.5 border-l border-line pl-2">
                {section.lessons.map((lesson) => (
                  <SidebarItem
                    key={lesson.id}
                    id={lesson.id}
                    slug={lesson.slug}
                    title={lesson.title}
                    active={lesson.id === currentLessonId}
                    done={completed.includes(lesson.id)}
                    onPick={isWideScreen ? undefined : onDrawerClose}
                  />
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </nav>
  )

  if (isWideScreen && collapsed) {
    return (
      <aside
        id={SIDEBAR_ID}
        aria-label="Daftar materi"
        className="sticky top-[57px] z-10 flex h-[calc(100vh-57px)] w-14 shrink-0 flex-col items-center gap-2 border-r border-line bg-surface px-2 py-3"
      >
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Buka daftar materi"
          title="Buka daftar materi"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft text-soft-ink transition-colors hover:bg-soft/70"
        >
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={openSearch}
          aria-label="Cari materi"
          title="Cari materi"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
        </button>
      </aside>
    )
  }

  if (isWideScreen) {
    return (
      <aside
        id={SIDEBAR_ID}
        tabIndex={-1}
        aria-label="Daftar materi"
        className="sticky top-[57px] z-10 flex h-[calc(100vh-57px)] w-72 shrink-0 flex-col border-r border-line bg-surface outline-none"
      >
        <div className="border-b border-line px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-base font-semibold text-ink">
              <BookOpen className="h-5 w-5 text-soft-ink" aria-hidden="true" />
              Daftar Materi
            </span>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Ciutkan daftar materi"
              title="Ciutkan daftar materi"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3">
            <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
              <span>Progres materi</span>
              <span>
                {doneCount}/{totalLessons}
              </span>
            </div>
            <div
              className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-soft"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalLessons}
              aria-valuenow={doneCount}
              aria-label="Progres belajar keseluruhan"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-hero-from to-hero-to transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={openSearch}
            className="mt-3 flex w-full items-center gap-2 rounded-xl border border-line bg-page px-3 py-2 text-left text-[15px] text-ink-muted transition-colors hover:border-hero-to/60 hover:bg-soft"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1">Cari materi</span>
            <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-ink-muted">
              /
            </kbd>
          </button>
        </div>

        {lessonNav}
      </aside>
    )
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onDrawerClose}
        className="fixed inset-0 z-40 bg-ink/40"
      />

      <aside
        id={SIDEBAR_ID}
        ref={asideRef}
        tabIndex={-1}
        aria-label="Daftar materi"
        className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-line bg-surface outline-none"
      >
        <div className="border-b border-line px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-base font-semibold text-ink">
              <BookOpen className="h-5 w-5 text-soft-ink" aria-hidden="true" />
              Daftar Materi
            </span>
            <button
              type="button"
              onClick={onDrawerClose}
              aria-label="Tutup daftar materi"
              title="Tutup daftar materi"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={openSearch}
            className="mt-3 flex w-full items-center gap-2 rounded-xl border border-line bg-page px-3 py-2 text-left text-[15px] text-ink-muted transition-colors hover:border-hero-to/60 hover:bg-soft"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0 flex-1">Cari materi</span>
            <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-ink-muted">
              /
            </kbd>
          </button>
        </div>

        {lessonNav}
      </aside>
    </>
  )
}

function SidebarItem({
  id,
  slug,
  title,
  active,
  done,
  onPick,
}: {
  id: string
  slug: string
  title: string
  active: boolean
  done: boolean
  onPick?: () => void
}) {
  const { routes } = useCourse()

  return (
    <li>
      <Link
        to={routes.lesson(slug)}
        onClick={onPick}
        aria-current={active ? 'page' : undefined}
        className={`flex items-start gap-2 rounded-xl px-2.5 py-2.5 text-[15px] transition-colors ${
          active
            ? 'bg-soft font-semibold text-soft-ink'
            : 'text-ink-muted hover:bg-soft/60 hover:text-ink'
        }`}
      >
        <span className="mt-0.5 w-8 shrink-0 text-[13px] font-medium">{id}</span>
        <span className="min-w-0 flex-1 leading-snug">{title}</span>
        {done && (
          <CheckCircle2
            className="mt-0.5 h-[18px] w-[18px] shrink-0 text-soft-ink"
            role="img"
            aria-label="Sudah selesai"
          />
        )}
      </Link>
    </li>
  )
}
