import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGSAP } from '../utils/gsapInit'
import { HiOutlineGlobeAlt, HiOutlineCurrencyDollar, HiOutlineTruck } from 'react-icons/hi'

export default function BawainSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    initGSAP()

    const ctx = gsap.context(() => {
      // Logo animation
      if (logoRef.current) {
        gsap.fromTo(
          logoRef.current,
          { opacity: 0, scale: 0.8, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: logoRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // Content animation
      if (contentRef.current) {
        const children = Array.from(contentRef.current.children) as HTMLElement[]
        gsap.fromTo(
          children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // Features animation
      if (featuresRef.current) {
        const cards = Array.from(featuresRef.current.children) as HTMLElement[]
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: featuresRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }, sectionRef)

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="bawain"
      className="py-32 px-6 bg-bg-secondary relative overflow-hidden bawain-section"
    >
      {/* Background accent */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* New Launch Badge */}
        <div className="text-center mb-12">
          <div className="inline-block px-6 py-2 bg-accent/20 border border-accent/30 text-accent text-sm font-semibold uppercase tracking-wider mono mb-8">
            ✦ Newest Launch
          </div>
        </div>

        {/* Logo and Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Logo Side */}
          <div ref={logoRef} className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/10 blur-2xl rounded-full"></div>
              <div className="relative bg-bg-secondary border-2 border-accent/30 p-12 rounded-lg">
                <img
                  src="/logo-bawain.png"
                  alt="Bawain Logo"
                  className="max-w-full h-auto"
                />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div ref={contentRef}>
            <h2 className="editorial-headline text-5xl md:text-6xl mb-6">
              <span className="text-accent">bawain</span>
              <span className="text-text-primary">, Got Space. Get Paid.</span>
            </h2>
            <p className="editorial-body text-xl text-text-muted leading-relaxed mb-8">
              A revolutionary platform connecting travelers with spare luggage space to people who need to send items across the world. Turn your unused luggage capacity into income, and get your packages delivered by trusted travelers.
            </p>
            <p className="editorial-body text-lg text-text-muted leading-relaxed mb-8">
              Whether you're traveling and have extra space, or you need to send something internationally, Bawain makes global shipping personal, affordable, and reliable.
            </p>
            <a
              href="https://bawain.lukretech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-accent hover:bg-accent-hover text-bg-primary font-semibold text-lg transition-all duration-300 magnetic-button relative z-10"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit Bawain →
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-3 gap-8">
          <div className="bg-bg-secondary border border-border p-8 hover:border-accent transition-all duration-300 hover:scale-[1.02]">
            <div className="text-accent mb-4" style={{ fontSize: '3rem' }}>
              <HiOutlineGlobeAlt />
            </div>
            <h3 className="editorial-headline text-2xl mb-4">Global Network</h3>
            <p className="editorial-body text-text-muted">
              Connect with travelers heading to destinations worldwide. Send or receive packages through our trusted community network.
            </p>
          </div>

          <div className="bg-bg-secondary border border-border p-8 hover:border-accent transition-all duration-300 hover:scale-[1.02]">
            <div className="text-accent mb-4" style={{ fontSize: '3rem' }}>
              <HiOutlineCurrencyDollar />
            </div>
            <h3 className="editorial-headline text-2xl mb-4">Earn Extra Income</h3>
            <p className="editorial-body text-text-muted">
              Monetize your spare luggage space. Get paid for helping others while you travel. Simple, secure, and rewarding.
            </p>
          </div>

          <div className="bg-bg-secondary border border-border p-8 hover:border-accent transition-all duration-300 hover:scale-[1.02]">
            <div className="text-accent mb-4" style={{ fontSize: '3rem' }}>
              <HiOutlineTruck />
            </div>
            <h3 className="editorial-headline text-2xl mb-4">Affordable Shipping</h3>
            <p className="editorial-body text-text-muted">
              Skip expensive international shipping fees. Connect directly with travelers for cost-effective package delivery.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="editorial-body text-lg text-text-muted mb-6">
            Ready to transform how you ship and travel?
          </p>
          <a
            href="https://bawain.lukretech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent-hover text-lg font-medium underline-animate inline-flex items-center gap-2"
          >
            Explore Bawain at bawain.lukretech.com →
          </a>
        </div>
      </div>

    </section>
  )
}

