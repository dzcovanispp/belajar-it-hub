import { Footprints } from 'lucide-react'
import type { Walkthrough } from '../../types'

/** Long-form explanation: paragraphs plus an optional step-by-step trace. */
export default function WalkthroughSection({ data }: { data: Walkthrough }) {
  const { paragraphs, trace } = data

  return (
    <section aria-label="Cara kerjanya" className="mt-6">
      <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
        <Footprints className="h-4 w-4 text-soft-ink" aria-hidden="true" />
        Cara Kerjanya
      </h2>

      <div className="mt-3 rounded-2xl border border-line bg-surface p-5">
        <div className="space-y-3.5">
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[15px] leading-[1.75] text-ink"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {trace && trace.length > 0 && (
          <div className="mt-5 rounded-xl border border-line bg-page p-4">
            <p className="text-sm font-semibold text-soft-ink">
              Ikuti angkanya baris demi baris
            </p>
            <ol className="mt-3 space-y-3">
              {trace.map((step, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-[11px] font-semibold text-soft-ink">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <code className="block whitespace-pre-wrap break-words font-mono text-[12.5px] font-semibold text-soft-ink">
                      {step.line}
                    </code>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  )
}
