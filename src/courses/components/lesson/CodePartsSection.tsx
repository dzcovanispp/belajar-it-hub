import { Puzzle } from 'lucide-react'
import type { CodePart } from '../../types'

/** Syntax breakdown: one card per fragment, code block above, short notes below. */
export default function CodePartsSection({ parts }: { parts: CodePart[] }) {
  return (
    <section aria-label="Bedah kode" className="mt-6">
      <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
        <Puzzle className="h-4 w-4 text-soft-ink" aria-hidden="true" />
        Ini untuk apa?
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        Potongan kode yang selalu muncul, satu per satu.
      </p>

      <div className="mt-3 flex flex-col gap-4">
        {parts.map((part, index) => (
          <article
            key={part.part}
            className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5"
          >
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft text-xs font-semibold text-soft-ink">
                {index + 1}
              </span>

              <div className="min-w-0 flex-1">
                <div className="overflow-x-auto rounded-xl bg-code scroll-soft">
                  <pre className="w-max min-w-full px-3.5 py-2.5 font-mono text-[13px] font-semibold leading-6 text-white/90">
                    {part.part}
                  </pre>
                </div>

                <p className="mt-3 text-base leading-relaxed text-ink">
                  {part.role}
                </p>

                {part.notes && part.notes.length > 0 && (
                  <ul className="mt-3 space-y-2 border-t border-line pt-3">
                    {part.notes.map((note) => (
                      <li
                        key={note.label}
                        className="text-[15px] leading-relaxed text-ink"
                      >
                        <span className="font-semibold text-soft-ink">
                          {note.label}:{' '}
                        </span>
                        <span>{note.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
