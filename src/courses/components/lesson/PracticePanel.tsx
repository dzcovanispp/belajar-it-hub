import type { ReactNode } from 'react'
import { PenLine } from 'lucide-react'
import PracticeCard from './PracticeCard'
import type { PracticeTask } from '../../types'

/** Anchor id used by the mobile jump link. */
export const PRACTICE_ID = 'praktik'

interface PracticePanelProps {
  tasks: PracticeTask[]
  /** Desktop-only footer (the main action), kept visible below the tasks. */
  footer?: ReactNode
}

/** Practice tasks: stacked on small screens, sticky side panel on wide screens. */
export default function PracticePanel({ tasks, footer }: PracticePanelProps) {
  return (
    <aside
      id={PRACTICE_ID}
      aria-label="Tugas praktik"
      className="min-w-0 scroll-mt-20 xl:sticky xl:top-20 xl:flex xl:max-h-[calc(100dvh-6rem)] xl:flex-col xl:rounded-2xl xl:border xl:border-line xl:bg-page xl:p-4 2xl:p-5"
    >
      <h2 className="flex items-center gap-2 text-xl font-semibold text-ink">
        <PenLine className="h-5 w-5 text-soft-ink" aria-hidden="true" />
        Tugas Praktik
      </h2>
      <p className="mt-1 text-base text-ink-muted">
        Kerjakan di editor kode kamu sendiri. Web ini tidak menilai jawaban;
        hasilnya langsung kelihatan saat program dijalankan.
      </p>

      <div className="mt-3 flex flex-col gap-4 scroll-soft xl:min-h-0 xl:flex-1 xl:overflow-y-auto xl:pr-1">
        {tasks.map((task, i) => (
          <PracticeCard key={task.title} task={task} index={i} />
        ))}
      </div>

      {footer && (
        <div className="mt-4 hidden shrink-0 border-t border-line pt-4 xl:block">
          {footer}
        </div>
      )}
    </aside>
  )
}
