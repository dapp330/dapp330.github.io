import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Link, useRouterState } from '@tanstack/react-router'

import { handleSectionLink } from '../hooks/useSectionHash'

export default function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const isHome = pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMenuOpen(false), [pathname])

  const [isScrolled, setIsScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Header entrance animation
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!headerRef.current || !navRef.current) return

    const navChildren = Array.from(navRef.current.children) as HTMLElement[]
    if (navChildren.length > 0) {
      gsap.fromTo(
        navChildren,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.3,
          immediateRender: false,
        }
      )
    }
  }, [])

  const fontFamily =
    "'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
  const navLink =
    'text-sm font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-zinc-900 hover:underline'
  const brandLink =
    'flex items-center gap-2.5 rounded-lg outline-offset-4 transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600'
  const brand = (
    <>
      <img
        src="/lukre_logo.png"
        alt=""
        className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
        width={40}
        height={40}
      />
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold tracking-tight text-zinc-900 sm:text-base">
          Lumina <span className="font-normal text-zinc-500">Kreasi</span>
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-400">Technology</span>
      </span>
    </>
  )
  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 border-b border-zinc-200/80 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white/70 backdrop-blur-sm'}`}
    >
      <nav
        ref={navRef}
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4"
        style={{ fontFamily }}
      >
        {isHome ? (
          <a
            href="#home"
            onClick={(event) => handleSectionLink(event, 'home')}
            className={brandLink}
            aria-label="Lumina Kreasi Technology — home"
          >
            {brand}
          </a>
        ) : (
          <Link to="/" className={brandLink} aria-label="Lumina Kreasi Technology — home">
            {brand}
          </Link>
        )}
        <div className="hidden items-center gap-6 sm:flex">
          {isHome ? (
            <>
              <a
                href="#services"
                onClick={(event) => handleSectionLink(event, 'services')}
                className={navLink}
              >
                Services
              </a>
              <a
                href="#portfolio"
                onClick={(event) => handleSectionLink(event, 'portfolio')}
                className={navLink}
              >
                Portfolio
              </a>
            </>
          ) : null}
          {isHome ? (
            <a
              href="#contact"
              onClick={(event) => handleSectionLink(event, 'contact')}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Contact
            </a>
          ) : (
            <Link
              to="/"
              hash="contact"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Contact
            </Link>
          )}
        </div>
        <button
          type="button"
          className="rounded-lg p-2 text-zinc-700 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 sm:hidden" style={{ fontFamily }}>
          <div className="flex flex-col gap-3">
            {isHome ? (
              <>
                <a
                  href="#services"
                  onClick={(event) => {
                    handleSectionLink(event, 'services')
                    setMenuOpen(false)
                  }}
                  className={navLink}
                >
                  Services
                </a>
                <a
                  href="#portfolio"
                  onClick={(event) => {
                    handleSectionLink(event, 'portfolio')
                    setMenuOpen(false)
                  }}
                  className={navLink}
                >
                  Portfolio
                </a>
              </>
            ) : (
              <Link to="/" className={navLink} onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            )}
            {isHome ? (
              <a
                href="#contact"
                onClick={(event) => {
                  handleSectionLink(event, 'contact')
                  setMenuOpen(false)
                }}
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Contact
              </a>
            ) : (
              <Link
                to="/"
                hash="contact"
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
