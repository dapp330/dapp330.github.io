import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Link } from '@tanstack/react-router'

export default function Header() {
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
      gsap.fromTo(navChildren,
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg-primary/95 backdrop-blur-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <nav ref={navRef} className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <Link
          to="/"
          className="text-lg sm:text-xl md:text-2xl font-bold cursor-pointer"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          <span className="text-accent">Lumina Kreasi</span>{' '}
          <span className="text-text-primary hidden sm:inline">Technology</span>
          <span className="text-text-primary sm:hidden">Tech</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-text-primary hover:text-accent transition-colors underline-animate"
          >
            Home
          </Link>
          <button
            onClick={() => scrollToSection('services')}
            className="text-text-primary hover:text-accent transition-colors underline-animate"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('portfolio')}
            className="text-text-primary hover:text-accent transition-colors underline-animate"
          >
            Portfolio
          </button>
          <Link
            to="/bawain"
            className="text-text-primary hover:text-accent transition-colors underline-animate relative"
          >
            <span className="text-accent">✦</span> Bawain
          </Link>
          <button
            onClick={() => scrollToSection('about')}
            className="text-text-primary hover:text-accent transition-colors underline-animate"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-text-primary hover:text-accent transition-colors underline-animate"
          >
            Contact
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 py-2 bg-accent hover:bg-accent-hover text-bg-primary font-semibold transition-all duration-300 magnetic-button"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Book a Call
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-text-primary p-2 -mr-2"
          onClick={() => {
            // Simple mobile menu - could be enhanced
            const menu = document.getElementById('mobile-menu')
            if (menu) {
              menu.classList.toggle('hidden')
            }
          }}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className="md:hidden hidden bg-bg-primary/98 backdrop-blur-sm border-t border-border fixed top-[65px] sm:top-[73px] left-0 right-0 z-40 max-h-[calc(100vh-65px)] sm:max-h-[calc(100vh-73px)] overflow-y-auto shadow-lg"
      >
        <div className="flex flex-col px-4 sm:px-6 py-4 space-y-3">
          <Link
            to="/"
            onClick={() => {
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate"
          >
            Home
          </Link>
          <button
            onClick={() => {
              scrollToSection('services')
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate"
          >
            Services
          </button>
          <button
            onClick={() => {
              scrollToSection('portfolio')
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate"
          >
            Portfolio
          </button>
          <Link
            to="/bawain"
            onClick={() => {
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate relative"
          >
            <span className="text-accent">✦</span> Bawain
          </Link>
          <button
            onClick={() => {
              scrollToSection('about')
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate"
          >
            About
          </button>
          <button
            onClick={() => {
              scrollToSection('contact')
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="text-text-primary hover:text-accent transition-colors text-left underline-animate"
          >
            Contact
          </button>
          <button
            onClick={() => {
              scrollToSection('contact')
              document.getElementById('mobile-menu')?.classList.add('hidden')
            }}
            className="px-6 py-3 bg-accent hover:bg-accent-hover text-bg-primary font-semibold transition-all duration-300 text-center mt-2"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Book a Call
          </button>
        </div>
      </div>
    </header>
  )
}
