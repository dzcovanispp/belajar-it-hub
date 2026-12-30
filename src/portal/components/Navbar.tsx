import { useState } from 'react'

interface NavbarProps {
  /** Klik logo: reset filter/pencarian, lalu scroll mulus ke atas. */
  onResetView: () => void
}

export default function Navbar({ onResetView }: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-white/10 bg-[#18163B]/80 backdrop-blur-md">
      <nav className="shell flex h-full items-center">
        {/* Kiri: logo + nama situs */}
        <a
          href="#top"
          onClick={onResetView}
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-1">
            {logoFailed ? (
              <span className="text-sm font-extrabold tracking-tight text-page">
                IT
              </span>
            ) : (
              <img
                src="/logo-nav-96.png"
                alt="Logo Belajar IT"
                width={96}
                height={96}
                className="h-full w-full object-contain"
                onError={() => setLogoFailed(true)}
              />
            )}
          </span>
          <span className="hidden text-base font-bold tracking-tight text-ink min-[390px]:inline sm:text-[17px]">
            Belajar IT
          </span>
        </a>
      </nav>
    </header>
  )
}
