import type { ReactNode } from 'react'

/**
 * Content-width wrapper used by Navbar, hero, Beranda, lesson and summary
 * views, so all of them share the same screen-edge padding.
 * No max-w cap: full-bleed on wide screens, no empty space at the sides.
 */
export default function Container({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div id={id} className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 ${className}`}>
      {children}
    </div>
  )
}
