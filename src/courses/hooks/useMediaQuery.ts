import { useEffect, useState } from 'react'

/**
 * Wide-screen (desktop) breakpoint: separates the side panel from the
 * mobile drawer.
 */
export const WIDE_SCREEN_QUERY = '(min-width: 1024px)'

/**
 * Track a media query and update when the window is resized. Replaces
 * `window.matchMedia` checks rewritten in many places.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}
