import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Cari elemen berdasarkan id dari hash URL tanpa melempar error.
 * Hash seperti `#123` atau `#peta%20bagian` cuma menghasilkan null, tidak bikin halaman blank.
 */
function findTarget(hash: string): Element | null {
  try {
    const id = decodeURIComponent(hash.slice(1))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}

/** Batas menunggu elemen tujuan muncul (materi kursus dimuat terpisah/lazy). */
const BATAS_TUNGGU_MS = 10_000

/**
 * Scroll ke anchor (#peta-bagian) setelah pindah halaman,
 * atau ke atas untuk halaman baru.
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      // 'instant' supaya halaman baru langsung terlihat dari atas, tidak meluncur pelan.
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    /**
     * Halaman kursus dimuat terpisah (lazy), jadi saat tautan ber-hash dibuka
     * langsung dari browser, elemen tujuannya belum ada pada render pertama.
     *
     * Patokannya waktu, bukan jumlah frame: kunjungan pertama (cache kosong)
     * bisa butuh >2 detik untuk mengunduh chunk kursus, sedangkan hitungan
     * frame berhenti lebih awal dan anchor tidak pernah tergulir.
     */
    let raf = 0
    let berhenti = false
    const mulai = performance.now()

    // Kalau pengunjung sudah menggulir sendiri, jangan rebut kendali layar.
    const saatTombolDitekan = (event: KeyboardEvent) => {
      const tombolGulir = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (tombolGulir.includes(event.key)) bersihkan()
    }

    const bersihkan = () => {
      berhenti = true
      window.cancelAnimationFrame(raf)
      window.removeEventListener('wheel', bersihkan)
      window.removeEventListener('touchstart', bersihkan)
      window.removeEventListener('keydown', saatTombolDitekan)
    }

    const attempt = () => {
      if (berhenti) return
      const target = findTarget(hash)
      if (target) {
        bersihkan()
        target.scrollIntoView({
          behavior: reduceMotion ? 'instant' : 'smooth',
          block: 'start',
        })
        return
      }
      if (performance.now() - mulai < BATAS_TUNGGU_MS) {
        raf = window.requestAnimationFrame(attempt)
      } else {
        bersihkan()
      }
    }

    window.addEventListener('wheel', bersihkan, { passive: true, once: true })
    window.addEventListener('touchstart', bersihkan, { passive: true, once: true })
    window.addEventListener('keydown', saatTombolDitekan)

    raf = window.requestAnimationFrame(attempt)
    return bersihkan
  }, [pathname, hash, key])

  return null
}