import { useCallback, useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  List,
  Terminal,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CodeBlock from '../components/lesson/CodeBlock'
import CodePartsSection from '../components/lesson/CodePartsSection'
import PracticePanel, { PRACTICE_ID } from '../components/lesson/PracticePanel'
import LessonSidebar, { SIDEBAR_ID } from '../components/layout/LessonSidebar'
import type { CatalogLesson } from '../catalog'
import { useCourse, useCoursePageMeta, useProgress } from '../course'
import { useMediaQuery, WIDE_SCREEN_QUERY } from '../hooks/useMediaQuery'
import type { CodeExample } from '../types'

/** One code example: title, code block, and its on-screen output. */
function ExampleBlock({
  example,
  index,
  total,
}: {
  example: CodeExample
  index: number
  total: number
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <h3 className="text-lg font-semibold leading-snug text-ink xl:text-xl">
        <span className="mr-2 text-[13px] font-bold uppercase tracking-wide text-soft-ink">
          Contoh {index + 1}
          {total > 1 ? `/${total}` : ''}
        </span>
        {example.title}
      </h3>

      <div className="mt-3">
        <CodeBlock
          code={example.codeLines.map((line) => line.code).join('\n')}
          lines={example.codeLines}
        />
      </div>

      {example.output && (
        <div className="mt-3 rounded-xl border border-line bg-page p-3">
          <p className="flex items-center gap-1.5 text-[13px] font-semibold text-soft-ink">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Hasil di layar
          </p>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-ink scroll-soft">
            {example.output}
          </pre>
        </div>
      )}
    </div>
  )
}

export default function LessonPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { routes, catalog, progress } = useCourse()
  const lesson = slug ? catalog.findLessonBySlug(slug) : undefined
  const { isCompleted } = useProgress()
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  // Phone/tablet drawer state; wide screens always show the sidebar panel.
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Leaving the phone layout closes the drawer so it cannot reopen hidden.
  useEffect(() => {
    if (isWideScreen) setDrawerOpen(false)
  }, [isWideScreen])

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const { prev: prevLesson, next: nextLesson } = lesson
    ? catalog.lessonNeighbors(lesson.id)
    : {}

  // Metadata follows the open lesson; the summary alone keeps it untrimmed.
  useCoursePageMeta({
    title: lesson ? `${lesson.id} ${lesson.title}` : 'Materi tidak ditemukan',
    description: lesson
      ? (lesson.summary ?? lesson.title)
      : 'Materi yang kamu cari tidak ada di kursus ini.',
    path: lesson ? routes.lesson(lesson.slug) : routes.lesson(slug ?? ''),
    noindex: !lesson,
  })

  // Record the last opened lesson; it feeds the home resume link.
  useEffect(() => {
    if (lesson) progress.setLastLesson(lesson.id)
  }, [lesson])

  const examples = lesson?.examples ?? []
  const parts = lesson?.parts ?? []
  const practice = lesson?.practice ?? []
  const hasPractice = practice.length > 0
  const hasContent = Boolean(
    lesson?.summary || examples.length > 0 || parts.length > 0,
  )
  const lessonDone = lesson ? isCompleted(lesson.id) : false

  const finishAndNext = () => {
    if (!lesson) return
    progress.markComplete(lesson.id)
    navigate(nextLesson ? routes.lesson(nextLesson.slug) : routes.home)
  }

  const finishLabel = nextLesson
    ? lessonDone
      ? 'Lanjut'
      : 'Tandai Selesai & Lanjut'
    : lessonDone
      ? 'Kembali ke Beranda'
      : 'Tandai Selesai'

  const finishButton = (fullWidth = false) => (
    <button
      type="button"
      onClick={finishAndNext}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-accent-hover ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {finishLabel}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  )

  return (
    <div className="flex">
      <LessonSidebar
        currentLessonId={lesson?.id}
        drawerOpen={drawerOpen}
        onDrawerClose={closeDrawer}
      />

      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
        <div className="w-full">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls={drawerOpen ? SIDEBAR_ID : undefined}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:border-hero-to/60 hover:bg-soft lg:hidden"
            >
              <List className="h-4 w-4" aria-hidden="true" />
              Pilih Materi Lain
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[15px] text-ink-muted"
            >
              <Link to={routes.home} className="hover:text-soft-ink">
                Beranda
              </Link>
              {lesson && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>Bagian {lesson.sectionId}</span>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-ink">
                    {lesson.id} {lesson.title}
                  </span>
                </>
              )}
            </nav>
          </div>

          {!lesson ? (
            <div className="mt-6 max-w-2xl rounded-2xl border border-line bg-surface p-6">
              <h1 className="text-3xl font-bold text-ink">
                Materi tidak ditemukan
              </h1>
              <p className="mt-2 text-base text-ink-muted">
                Alamatnya mungkin salah atau materinya sudah diganti. Tekan{' '}
                <kbd className="rounded border border-line bg-page px-1.5 py-0.5 font-mono text-xs text-ink">
                  /
                </kbd>{' '}
                untuk mencari lewat kata kunci, atau kembali ke daftar bagian di
                Beranda.
              </p>
              <Link
                to={routes.home}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-base font-semibold text-white hover:bg-accent-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          ) : !hasContent ? (
            <EmptyLesson lesson={lesson} nextLesson={nextLesson} />
          ) : (
            <>
              <header className="mt-5">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-soft-ink">
                  Bagian {lesson.sectionId} · {lesson.sectionTitle}
                </p>
                <h1 className="mt-1 flex items-center gap-2 text-3xl font-bold text-ink sm:text-4xl">
                  {lesson.id} {lesson.title}
                  {lessonDone && (
                    <CheckCircle2
                      className="h-7 w-7 shrink-0 text-soft-ink"
                      role="img"
                      aria-label="Materi sudah selesai"
                    />
                  )}
                </h1>
                {lessonDone && (
                  <button
                    type="button"
                    onClick={() => progress.unmarkComplete(lesson.id)}
                    className="mt-1.5 text-sm font-medium text-ink-muted underline underline-offset-2 transition-colors hover:text-soft-ink"
                  >
                    Tandai belum selesai
                  </button>
                )}
                {hasPractice && (
                  <a
                    href={`#${PRACTICE_ID}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-base font-medium text-soft-ink underline underline-offset-2 transition-colors hover:text-accent xl:hidden"
                  >
                    Langsung ke tugas praktik
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </header>

              {lesson.summary && (
                <div className="mt-5 rounded-2xl border border-line bg-surface p-5">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-soft-ink">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                    Intinya Apa?
                  </h2>
                  <p className="mt-2 text-reading-sm text-ink lg:text-reading">
                    {lesson.summary}
                  </p>
                </div>
              )}

              <div
                className={`mt-6 grid items-start gap-6 ${
                  hasPractice
                    ? 'xl:grid-cols-[minmax(0,1fr)_380px] 2xl:grid-cols-[minmax(0,1fr)_440px]'
                    : ''
                }`}
              >
                <div className="min-w-0">
                  {parts.length > 0 && <CodePartsSection parts={parts} />}

                  {examples.length > 0 && (
                    <section
                      aria-label="Contoh kode"
                      className="mt-6 first:mt-0"
                    >
                      <h2 className="flex items-center gap-2 text-2xl font-semibold text-ink">
                        <Terminal
                          className="h-5 w-5 text-soft-ink"
                          aria-hidden="true"
                        />
                        Contoh Kode
                      </h2>
                      <p className="mt-1 text-base text-ink-muted">
                        Klik satu baris di dalam kode untuk melihat artinya.
                      </p>
                      <div className="mt-3 flex flex-col gap-4">
                        {examples.map((example, i) => (
                          <ExampleBlock
                            key={example.title}
                            example={example}
                            index={i}
                            total={examples.length}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {lesson.cautions && lesson.cautions.length > 0 && (
                    <div className="mt-6 rounded-2xl border border-warn-ink/15 bg-warn-soft p-4 first:mt-0">
                      <h2 className="flex items-center gap-2 text-lg font-semibold text-warn-ink">
                        <AlertTriangle
                          className="h-5 w-5"
                          aria-hidden="true"
                        />
                        Hati-hati!
                      </h2>
                      <ul className="mt-2 space-y-2">
                        {lesson.cautions.map((caution) => (
                          <li
                            key={caution}
                            className="flex gap-2.5 text-reading-sm text-warn-ink lg:text-reading"
                          >
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-warn-ink" />
                            {caution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {prevLesson && hasPractice && (
                    <nav
                      aria-label="Navigasi materi"
                      className="mt-8 hidden xl:flex"
                    >
                      <Link
                        to={routes.lesson(prevLesson.slug)}
                        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[15px] font-medium text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Materi Sebelumnya
                      </Link>
                    </nav>
                  )}
                </div>

                {hasPractice && (
                  <PracticePanel tasks={practice} footer={finishButton(true)} />
                )}
              </div>

              <nav
                aria-label="Navigasi materi"
                className={`sticky bottom-0 z-20 mt-8 items-center justify-between gap-3 border-t border-line bg-page/95 py-3 backdrop-blur ${
                  hasPractice ? 'flex xl:hidden' : 'flex'
                }`}
              >
                {prevLesson ? (
                  <Link
                    to={routes.lesson(prevLesson.slug)}
                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[15px] font-medium text-ink-muted transition-colors hover:bg-soft hover:text-soft-ink"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Materi Sebelumnya</span>
                    <span className="sm:hidden">Sebelumnya</span>
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}

                {finishButton()}
              </nav>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** A lesson with no content written yet (empty summary/code). */
function EmptyLesson({
  lesson,
  nextLesson,
}: {
  lesson: CatalogLesson
  nextLesson?: CatalogLesson
}) {
  const { routes } = useCourse()

  return (
    <div className="mt-6 max-w-2xl rounded-2xl border border-line bg-surface p-6">
      <p className="text-[13px] font-semibold uppercase tracking-wide text-soft-ink">
        Bagian {lesson.sectionId} · {lesson.sectionTitle}
      </p>
      <h1 className="mt-1 text-3xl font-bold text-ink">
        {lesson.id} {lesson.title}
      </h1>
      <p className="mt-2 max-w-md text-base leading-relaxed text-ink-muted">
        Materi ini belum ditulis. Sampai jumpa di bagian berikutnya.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          to={routes.home}
          className="inline-flex items-center gap-2 rounded-xl bg-soft px-4 py-2.5 text-base font-semibold text-soft-ink transition-colors hover:bg-soft/70"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
        {nextLesson && (
          <Link
            to={routes.lesson(nextLesson.slug)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Materi Berikutnya
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
