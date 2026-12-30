import { ArrowLeft, Compass, Home } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { courseLinks } from './courses/list'
import { usePageMeta } from './seo'

/**
 * Halaman yang ditampilkan kalau alamatnya tidak dikenal.
 *
 * Dua jalur sampai ke sini:
 * - pembukaan langsung alamat asing: server membalas `404.html` (status 404);
 * - klik tautan rusak di dalam app: React Router memakai halaman ini.
 *
 * Warnanya hanya memakai token yang ada di ketiga tema (page/surface/line/ink/
 * ink-muted), jadi tampilannya tetap benar di portal gelap maupun kursus terang.
 * Halaman ini sengaja tidak masuk indeks mesin pencari (`noindex`).
 *
 * `embedded` dipakai saat halaman ini tampil DI DALAM kerangka kursus (yang
 * sudah punya `<main>` sendiri), supaya tidak ada dua `<main>` bersarang.
 */
export default function NotFoundPage({ embedded = false }: { embedded?: boolean } = {}) {
  const { pathname } = useLocation()
  const Wrapper = embedded ? 'div' : 'main'

  usePageMeta({
    title: 'Halaman tidak ditemukan — Belajar IT',
    description:
      'Alamat yang kamu buka tidak ada. Kembali ke portal untuk memilih materi C++ atau Python.',
    path: pathname,
    noindex: true,
  })

  return (
    <Wrapper
      className={
        embedded
          ? 'flex min-h-[70vh] items-center justify-center px-4 py-16'
          : 'flex min-h-screen items-center justify-center bg-page px-4 py-16'
      }
    >
      <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-6 text-center sm:p-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-line">
          <Compass className="h-6 w-6 text-ink-muted" aria-hidden="true" />
        </span>

        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Error 404
        </p>
        <h1 className="mt-1 text-2xl font-bold text-ink">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Alamat{' '}
          <code className="break-all font-mono text-[13px] text-ink">
            {pathname}
          </code>{' '}
          tidak ada. Mungkin salah ketik, atau halamannya sudah dipindah.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-page transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Kembali ke Portal
          </Link>
          {courseLinks.map((link) => (
            <Link
              key={link.id}
              to={link.home}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-80"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-ink-muted">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Daftar semua materi ada di halaman portal.
        </p>
      </div>
    </Wrapper>
  )
}
