import { useEffect, useState } from 'react'

/** Wide-screen breakpoint: side panel vs phone drawer. */
export const WIDE_SCREEN_QUERY = '(min-width: 1024px)'

/** Track a media query through window resizes. */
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
