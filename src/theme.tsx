import { useLayoutEffect } from 'react'

/** Tema yang tersedia. Nilainya sama dengan blok `html[data-theme="..."]` di index.css. */
export type ThemeName = 'portal' | 'cpp' | 'python'

/**
 * Pasang tema pada <html> sebelum browser menggambar halaman, supaya tidak ada
 * kedip warna saat pindah dari portal (gelap) ke kursus (terang) atau sebaliknya.
 */
export default function ThemeScope({ theme }: { theme: ThemeName }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return null
}
