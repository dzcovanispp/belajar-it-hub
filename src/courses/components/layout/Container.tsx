import type { ReactNode } from 'react'

/** Shared content wrapper: one screen-edge padding, no max-width cap. */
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
