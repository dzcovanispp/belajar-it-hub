import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Resolve the URL hash to an element without throwing.
 * Hashes like `#123` or `#peta%20bagian` just yield null, never a blank page.
 */
function findTarget(hash: string): Element | null {
  try {
    const id = decodeURIComponent(hash.slice(1))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}

/** Upper bound on waiting for the target element to exist (course material is lazy-loaded). */
const WAIT_LIMIT_MS = 10_000

/**
 * Scroll to an anchor (#peta-bagian) after a navigation,
 * or to the top for a fresh page.
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (!hash) {
      // 'instant' so a new page opens at the top instead of gliding down slowly.
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    /**
     * Course pages are lazy chunks, so when a hashed link is opened directly
     * from the browser the target element does not exist on the first render.
     *
     * The deadline is wall-clock time, not a frame count: a first visit (cold
     * cache) can need >2s to download the course chunk, whereas a frame budget
     * stops early and the anchor never gets scrolled to.
     */
    let raf = 0
    let stopped = false
    const started = performance.now()

    // Once the visitor scrolls on their own, stop fighting for the viewport.
    const onScrollKey = (event: KeyboardEvent) => {
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
      if (scrollKeys.includes(event.key)) cleanup()
    }

    const cleanup = () => {
      stopped = true
      window.cancelAnimationFrame(raf)
      window.removeEventListener('wheel', cleanup)
      window.removeEventListener('touchstart', cleanup)
      window.removeEventListener('keydown', onScrollKey)
    }

    const attempt = () => {
      if (stopped) return
      const target = findTarget(hash)
      if (target) {
        cleanup()
        target.scrollIntoView({
          behavior: reduceMotion ? 'instant' : 'smooth',
          block: 'start',
        })
        return
      }
      if (performance.now() - started < WAIT_LIMIT_MS) {
        raf = window.requestAnimationFrame(attempt)
      } else {
        cleanup()
      }
    }

    window.addEventListener('wheel', cleanup, { passive: true, once: true })
    window.addEventListener('touchstart', cleanup, { passive: true, once: true })
    window.addEventListener('keydown', onScrollKey)

    raf = window.requestAnimationFrame(attempt)
    return cleanup
  }, [pathname, hash, key])

  return null
}
