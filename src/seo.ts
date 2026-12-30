import { useEffect } from 'react'
import { SITE_URL, ringkas } from './site'
import type { PageMeta } from './site'

export type { PageMeta }

/** Insert or update one <meta> tag in <head>. */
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

/** Insert or update <link rel="canonical">. */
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
 * Write the title, description, canonical and link-preview tags (og/twitter)
 * for the page currently open.
 *
 * Without this every page shares the metadata of the portal, so a material
 * link looks like a link to the home page when shared in chat or on social.
 */
export function applyPageMeta({ title, description, path, noindex }: PageMeta) {
  const url = `${SITE_URL}${path}`
  const summary = ringkas(description)

  document.title = title
  setMeta('name', 'description', summary)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', summary)
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', summary)

  if (noindex) {
    // A page that must not be indexed must not carry a canonical either:
    // search engines use canonical to pick the official version of an address.
    setMeta('name', 'robots', 'noindex, follow')
    document.head.querySelector('link[rel="canonical"]')?.remove()
  } else {
    setCanonical(url)
    document.head.querySelector('meta[name="robots"]')?.remove()
  }
}

/** Hook form: metadata is rewritten whenever its contents change. */
export function usePageMeta({ title, description, path, noindex }: PageMeta) {
  useEffect(() => {
    applyPageMeta({ title, description, path, noindex })
  }, [title, description, path, noindex])
}
