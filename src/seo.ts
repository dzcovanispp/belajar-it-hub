import { useEffect } from 'react'
import { SITE_URL, ringkas } from './site'
import type { PageMeta } from './site'

export type { PageMeta }

/** Pasang atau perbarui satu <meta> di <head>. */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

/** Pasang atau perbarui <link rel="canonical">. */
function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  )
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

/**
 * Tulis judul, deskripsi, canonical, dan tag pratinjau tautan (og/twitter)
 * sesuai halaman yang sedang dibuka.
 *
 * Tanpa ini semua halaman berbagi metadata portal, sehingga tautan materi
 * tampil seperti tautan beranda saat dibagikan ke chat atau media sosial.
 */
export function applyPageMeta({ title, description, path, noindex }: PageMeta) {
  const url = `${SITE_URL}${path}`
  const isi = ringkas(description)

  document.title = title
  setMeta('name', 'description', isi)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', isi)
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', isi)

  if (noindex) {
    // Halaman yang tidak boleh diindeks juga tidak boleh punya canonical:
    // canonical dipakai mesin pencari untuk memilih versi resmi sebuah alamat.
    setMeta('name', 'robots', 'noindex, follow')
    document.head.querySelector('link[rel="canonical"]')?.remove()
  } else {
    setCanonical(url)
    document.head.querySelector('meta[name="robots"]')?.remove()
  }
}

/** Versi hook: metadata diperbarui setiap kali isinya berubah. */
export function usePageMeta({ title, description, path, noindex }: PageMeta) {
  useEffect(() => {
    applyPageMeta({ title, description, path, noindex })
  }, [title, description, path, noindex])
}
