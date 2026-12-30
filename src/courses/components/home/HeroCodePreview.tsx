import { useEffect, useMemo, useState } from 'react'
import { useCourse } from '../../course'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import type { PreviewTab } from '../../preview'

const ROTATE_MS = 2500
/** Lama sorotan diam setelah satu baris diklik, sebelum jalan sendiri lagi. */
const LOCK_MS = 9000
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Mini editor kode di hero Beranda.
 *
 * Isi tab (kode + penjelasan) datang dari kursusnya (`previewTabs`); komponen
 * ini cuma mengurus tampilan: sorotan baris yang berjalan sendiri tiap ~2,5
 * detik, berhenti saat pengguna memakai keyboard atau mengklik satu baris.
 */
export default function HeroCodePreview() {
  const { config, previewTabs, highlightPerLine } = useCourse()
  const reduceMotion = useMediaQuery(REDUCE_MOTION_QUERY)
  const [tabId, setTabId] = useState(previewTabs[0].id)
  const [activeLine, setActiveLine] = useState(0)
  const [focused, setFocused] = useState(false)
  const [locked, setLocked] = useState(false)

  const tab: PreviewTab =
    previewTabs.find((item) => item.id === tabId) ?? previewTabs[0]
  const rendered = useMemo(
    () => highlightPerLine(tab.lines.map((line) => line.code).join('\n')),
    [tab, highlightPerLine],
  )

  // Sorotan berpindah sendiri terus, kecuali saat dipakai keyboard atau baris diklik.
  useEffect(() => {
    if (reduceMotion || focused || locked) return
    if (tab.lines.length < 2) return
    const timer = window.setInterval(() => {
      setActiveLine((index) => (index + 1) % tab.lines.length)
    }, ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion, focused, locked, tab])

  /**
   * Klik baris menahan sorotan supaya catatan bisa dibaca, tapi cuma sementara.
   * Di layar sentuh tidak ada `mouseleave`, jadi tanpa batas waktu sorotan akan
   * diam selamanya setelah satu ketukan.
   */
  useEffect(() => {
    if (!locked) return
    const timer = window.setTimeout(() => setLocked(false), LOCK_MS)
    return () => window.clearTimeout(timer)
  }, [locked])

  const pickTab = (id: string) => {
    setTabId(id)
    setActiveLine(0)
    setLocked(false)
  }

  const note = tab.lines[activeLine]?.note ?? ''

  return (
    <div className="relative">
      {/* Jejak PCB tipis tanpa animasi. Dirender sebelum kartu supaya berada di belakangnya.
          Pada viewBox 460x300, tepi kartu ada di sekitar x 32..428 dan y 29..271, jadi ujung jalur
          yang menyentuh x 8 / 452 dan y 6 / 292 menyembul keluar kartu (±25-30px di desktop). */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 300"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+56px)] w-[calc(100%+32px)] -translate-x-1/2 -translate-y-1/2 select-none sm:h-[calc(100%+76px)] sm:w-[calc(100%+72px)]"
      >
        {/* 4 jalur putih transparan (keluar kiri, kiri bawah, kanan atas, kanan bawah) */}
        <path
          d="M120 96 H56 V60 H8"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M118 204 H70 V238 H34 L8 264"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M330 100 H366 V72 H424 L452 44"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M340 210 H400 V248 H430 L452 270"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        {/* 2 jalur warna aksen kursus (keluar atas dan bawah) */}
        <path
          d="M206 108 V74 H246 V44 H168 V6"
          className="stroke-hero-cta"
          strokeOpacity="0.42"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M262 214 V246 H226 V292"
          className="stroke-hero-cta"
          strokeOpacity="0.42"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        {/* 4 titik solder di ujung jalur: 3 putih + 1 warna aksen */}
        <circle cx="8" cy="60" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle cx="8" cy="264" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle cx="452" cy="44" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle
          cx="168"
          cy="6"
          r="2.4"
          className="fill-hero-cta"
          fillOpacity="0.7"
        />
        {/* 2 via ring (stroke tanpa fill) di ujung dua jalur lainnya */}
        <circle
          cx="452"
          cy="270"
          r="3"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="226"
          cy="292"
          r="3"
          className="stroke-hero-cta"
          strokeOpacity="0.6"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-code shadow-[0_24px_50px_-24px_rgba(15,23,42,0.85)]"
        onMouseLeave={() => setLocked(false)}
        onFocus={(event) => {
          // Klik mouse juga memicu fokus; hanya fokus keyboard yang boleh menjeda.
          if ((event.target as HTMLElement).matches(':focus-visible')) {
            setFocused(true)
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setFocused(false)
        }}
      >
        {/* Bar judul + tab */}
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </span>
          <div
            role="tablist"
            aria-label={config.codeLabel}
            className="ml-auto flex gap-1"
          >
            {previewTabs.map((item) => {
              const selected = item.id === tab.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  // Hanya tab aktif yang bisa dijangkau Tab; panah kiri/kanan memindah.
                  tabIndex={selected ? 0 : -1}
                  onKeyDown={(event) => {
                    const index = previewTabs.findIndex(
                      (entry) => entry.id === item.id,
                    )
                    const last = previewTabs.length - 1
                    let next = -1
                    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
                    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
                    if (event.key === 'Home') next = 0
                    if (event.key === 'End') next = last
                    if (next < 0) return
                    event.preventDefault()
                    const target = previewTabs[next]
                    pickTab(target.id)
                    const buttons =
                      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                        '[role="tab"]',
                      )
                    buttons?.[next]?.focus()
                  }}
                  onClick={(event) => {
                    pickTab(item.id)
                    // Klik mouse bikin tombol ini dapat fokus (onFocus kartu -> pause).
                    // Lepas fokusnya supaya sorotan otomatis lanjut jalan setelah ganti tab.
                    // Klik keyboard (detail = 0) dibiarkan tetap fokus.
                    if (event.detail > 0) event.currentTarget.blur()
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-white ${
                    selected
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Baris kode yang bisa diklik. Tinggi tetap supaya kartu tidak melompat saat pindah tab
            (termasuk saat scrollbar horizontal muncul di layar sempit). */}
        <div
          role="tabpanel"
          aria-label={`Contoh kode ${tab.label}`}
          className="h-[196px] overflow-x-auto px-2 py-2 font-mono text-[12.5px] leading-6 scroll-soft"
        >
          {tab.lines.map((_line, index) => {
            const isActive = index === activeLine
            return (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveLine(index)
                  setLocked(true)
                }}
                aria-pressed={isActive}
                className={`flex w-max min-w-full items-baseline gap-2 rounded-lg px-1.5 py-0.5 text-left transition-colors focus-visible:outline-white ${
                  isActive ? 'bg-hero-to/25' : 'hover:bg-white/[0.06]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3 shrink-0 select-none text-right text-[10px] tabular-nums ${
                    isActive ? 'text-white' : 'text-white/65'
                  }`}
                >
                  {index + 1}
                </span>
                <code className="whitespace-pre text-white/90">
                  {(rendered[index] ?? []).map((segment, i) => (
                    <span key={i} className={segment.className}>
                      {segment.text}
                    </span>
                  ))}
                </code>
              </button>
            )
          })}
        </div>

        {/* Catatan 1 baris untuk baris yang disorot. Tinggi tetap 2 baris teks. */}
        <div className="flex h-12 items-center gap-2 border-t border-white/10 px-3 py-1.5 text-xs leading-snug text-hero-cta">
          <span className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
            baris {activeLine + 1}
          </span>
          <span className="line-clamp-2">{note}</span>
        </div>

        {/* Bar output terminal. Semua output tab menempati sel grid yang sama supaya tinggi kartu tidak loncat. */}
        <div className="grid border-t border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11.5px] leading-snug">
          {previewTabs.map((item) => {
            const selected = item.id === tab.id
            return (
              <div
                key={item.id}
                aria-hidden={!selected}
                className={`col-start-1 row-start-1 flex min-w-0 items-baseline gap-1.5 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  selected ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <span aria-hidden="true" className="shrink-0 text-hero-cta">
                  &gt;
                </span>
                <span className="min-w-0 whitespace-pre-line break-words text-white/85">
                  {item.output.join('\n')}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
