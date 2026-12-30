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
    const target = findTarget(hash)
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: reduceMotion ? 'instant' : 'smooth',
      block: 'start',
    })
  }, [pathname, hash, key])

  return null
}
