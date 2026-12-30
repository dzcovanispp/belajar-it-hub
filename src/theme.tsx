import { useLayoutEffect } from 'react'

/** Available themes. The values match the `html[data-theme="..."]` blocks in index.css. */
export type ThemeName = 'portal' | 'cpp' | 'python'

/** Set the theme on <html> before paint (no colour flash). */
export default function ThemeScope({ theme }: { theme: ThemeName }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return null
}
