import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Element for a URL hash, or null when it does not resolve. */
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

/** Scroll to the anchor after navigation, or to the top on a fresh page. */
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

    // The target may not exist yet: course chunks are lazy. Wait on wall-clock
    // time, not frames, so a cold-cache visit still reaches the anchor.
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
