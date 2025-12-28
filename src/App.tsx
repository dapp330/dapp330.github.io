import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGSAP } from './utils/gsapInit'
import { HiOutlineLightningBolt, HiOutlineChartBar, HiOutlineLockClosed } from 'react-icons/hi'
import { Link } from '@tanstack/react-router'
import ServiceCard from './components/ServiceCard'
import PortfolioCard from './components/PortfolioCard'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

function App() {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroSubtitleRef = useRef<HTMLDivElement>(null)
  const heroDescriptionRef = useRef<HTMLParagraphElement>(null)
  const heroButtonsRef = useRef<HTMLDivElement>(null)
  const heroShapesRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  // Hero section animations
  useEffect(() => {
    if (typeof window === 'undefined') return
    initGSAP()
    
    const ctx = gsap.context(() => {
      // Staggered text reveal with orchestrated sequence
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Subtitle - 0ms
      if (heroSubtitleRef.current) {
        timeline.from(heroSubtitleRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.8,
        }, 0)
      }

      // Title - 200ms stagger
      if (heroTitleRef.current) {
        const titleWords = heroTitleRef.current.querySelectorAll('span')
        timeline.from(
          titleWords,
          {
            opacity: 0,
            y: 60,
            duration: 1,
            stagger: 0.08,
          },
          0.2
        )
      }

      // Description - 400ms
      if (heroDescriptionRef.current) {
        timeline.from(
          heroDescriptionRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 0.9,
          },
          0.4
        )
      }

      // Buttons - 600ms
      if (heroButtonsRef.current) {
        timeline.from(
          heroButtonsRef.current.children,
          {
            opacity: 0,
            y: 30,
            duration: 0.7,
            stagger: 0.1,
          },
          0.6
        )
      }

      // Floating particles
      if (heroShapesRef.current) {
        const shapes = Array.from(heroShapesRef.current.children) as HTMLElement[]
        gsap.fromTo(
          shapes,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            stagger: 0.2,
            ease: 'power2.out',
            delay: 0.8,
          }
        )
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Mouse tracking for interactive element
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // ScrollTrigger animations for sections
  useEffect(() => {
    if (typeof window === 'undefined') return
    initGSAP()

    const ctx = gsap.context(() => {
      // Problem/Solution section
      const problemSection = document.querySelector('.problem-solution')
      if (problemSection) {
        const elements = problemSection.querySelectorAll('.scroll-reveal')
        elements.forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
              delay: i * 0.15,
            }
          )
        })
      }

      // Services section
      const servicesGrid = document.querySelector('.services-grid')
      if (servicesGrid) {
        const cards = Array.from(servicesGrid.children) as HTMLElement[]
        gsap.set(cards, { opacity: 0, y: 40 })
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesGrid,
            start: 'top 80%',
            once: true,
          },
        })
      }

      // Product Showcase
      const showcaseSection = document.querySelector('.product-showcase')
      if (showcaseSection) {
        const elements = showcaseSection.querySelectorAll('.showcase-item')
        elements.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.95, y: 30 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          )
        })
      }

      // Portfolio section
      const portfolioGrid = document.querySelector('.portfolio-grid')
      if (portfolioGrid) {
        const cards = Array.from(portfolioGrid.children) as HTMLElement[]
        gsap.set(cards, { opacity: 0, scale: 0.95, y: 30 })
        gsap.to(cards, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: portfolioGrid,
            start: 'top 80%',
            once: true,
          },
        })
      }

      // Technical Differentiators
      const techSection = document.querySelector('.technical-differentiators')
      if (techSection) {
        const items = techSection.querySelectorAll('.tech-item')
        items.forEach((item, i) => {
          gsap.fromTo(
            item,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              delay: i * 0.1,
            }
          )
        })
      }

      // Conversion section
      const conversionSection = document.querySelector('.conversion-section')
      if (conversionSection) {
        gsap.fromTo(
          conversionSection,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: conversionSection,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    })

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [])

  // Magnetic button effect
  useEffect(() => {
    const setupMagneticButtons = () => {
      const buttons = document.querySelectorAll('.magnetic-button')
      
      const cleanupFunctions: Array<() => void> = []
      
      buttons.forEach((button) => {
        const handleMouseMove = (e: Event) => {
          const mouseEvent = e as MouseEvent
          const rect = (button as HTMLElement).getBoundingClientRect()
          const x = mouseEvent.clientX - rect.left - rect.width / 2
          const y = mouseEvent.clientY - rect.top - rect.height / 2

          gsap.to(button, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.5,
            ease: 'power2.out',
          })
        }

        const handleMouseLeave = () => {
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
          })
        }

        button.addEventListener('mousemove', handleMouseMove)
        button.addEventListener('mouseleave', handleMouseLeave)
        
        cleanupFunctions.push(() => {
          button.removeEventListener('mousemove', handleMouseMove)
          button.removeEventListener('mouseleave', handleMouseLeave)
        })
      })
      
      return () => {
        cleanupFunctions.forEach(cleanup => cleanup())
      }
    }

    const cleanup = setupMagneticButtons()
    const timeout = setTimeout(() => {
      setupMagneticButtons()
    }, 100)

    return () => {
      cleanup?.()
      clearTimeout(timeout)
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
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="min-h-screen flex items-center pt-20 sm:pt-24 px-4 sm:px-6 hero-background relative overflow-hidden"
      >
        <div ref={heroShapesRef} className="hero-shapes">
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
          <div className="hero-shape"></div>
        </div>
        
        {/* Interactive cursor follower */}
        <div 
          className="absolute pointer-events-none z-10"
          style={{
            left: mousePosition.x - 10,
            top: mousePosition.y - 10,
            width: '20px',
            height: '20px',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            borderRadius: '50%',
            transition: 'opacity 0.3s',
            opacity: mousePosition.x > 0 ? 1 : 0,
          }}
        />

        <div className="max-w-7xl mx-auto w-full hero-content relative z-10 px-2 sm:px-0">
          <div className="flex justify-center">
            <div className="max-w-4xl text-center w-full">
              <div
                ref={heroSubtitleRef}
                className="text-accent text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mt-8 sm:mt-0 mb-4 sm:mb-6 mono"
                style={{ letterSpacing: '0.3em' }}
              >
                Premium Engineering Partner
              </div>
              <h1
                ref={heroTitleRef}
                className="editorial-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 sm:mb-8 px-2"
              >
                <span className="inline-block">Bold</span>{' '}
                <span className="inline-block">infrastructure.</span>
                <br className="hidden sm:block" />
                <span className="inline-block sm:ml-0 ml-1"> </span>
                <span className="inline-block text-accent">Golden</span>{' '}
                <span className="inline-block">reliability.</span>
              </h1>
              <p
                ref={heroDescriptionRef}
                className="editorial-body text-base sm:text-lg md:text-xl lg:text-2xl text-text-muted mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto px-4 sm:px-0"
              >
                Lumina Kreasi Technology builds backends, data platforms, and AI systems that scale from startup to enterprise, without compromising reliability.
              </p>
              <div ref={heroButtonsRef} className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full sm:w-auto px-4 sm:px-0">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-accent hover:bg-accent-hover text-bg-primary font-semibold text-base sm:text-lg transition-all duration-300 magnetic-button relative z-10"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Schedule a consultation
                </button>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 text-text-muted hover:text-accent underline-animate transition-colors text-base sm:text-lg"
                  style={{ fontFamily: 'Source Serif Pro, serif' }}
                >
                  View our work →
                </button>
              </div>
              
              {/* Newest Launch Badge */}
              <div className="mt-8 sm:mt-12 flex justify-center px-4 sm:px-0">
                <Link
                  to="/bawain"
                  className="group inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-accent/10 hover:bg-accent/20 border border-accent/30 hover:border-accent/50 text-accent transition-all duration-300 rounded-sm text-sm sm:text-base"
                >
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider mono">✦ Newest Launch</span>
                  <span className="text-base sm:text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Bawain</span>
                  <span className="text-accent group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
              
              {/* Trust signals */}
              <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-8 text-text-muted text-xs sm:text-sm px-4 sm:px-0">
                <div className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>99.9%+ Uptime</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Production Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent">✓</span>
                  <span>Enterprise Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Narrative */}
      <section
        id="problem-solution"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-primary problem-solution"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-start md:items-center">
            <div className="scroll-reveal">
              <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">The Problem</div>
              <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6">
                Your infrastructure is holding you back.
              </h2>
              <p className="editorial-body text-base sm:text-lg text-text-muted leading-relaxed mb-4 sm:mb-6">
                Fast-growing companies hit walls. Your backend can't handle the traffic spike. Your data pipeline breaks at 3 AM. Your AI features cost more than they're worth. You're spending more time fighting fires than building features.
              </p>
              <p className="editorial-body text-base sm:text-lg text-text-muted leading-relaxed">
                Generic solutions don't fit. Off-the-shelf platforms promise everything, deliver complexity. You need systems designed for your scale, your stack, your team.
              </p>
            </div>
            <div className="scroll-reveal">
              <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">The Solution</div>
              <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6">
                Engineering that scales with you.
              </h2>
              <p className="editorial-body text-base sm:text-lg text-text-muted leading-relaxed mb-4 sm:mb-6">
                We're engineers who've built systems handling millions of requests, petabytes of data, and mission-critical AI workloads. We don't hand you a slide deck, we write the code, deploy the infrastructure, and document everything.
              </p>
              <p className="editorial-body text-base sm:text-lg text-text-muted leading-relaxed">
                You get systems that are reliable, observable, and ready to grow. No technical debt. No surprises. Just infrastructure that works.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section
        id="showcase"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-secondary product-showcase"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">See It In Action</div>
            <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 px-4 sm:px-0">
              Built for production, not demos.
            </h2>
            <p className="editorial-body text-base sm:text-lg lg:text-xl text-text-muted max-w-2xl mx-auto px-4 sm:px-0">
              Every system we build is designed to run in production, handle real traffic, and scale with your business.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="showcase-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 text-4xl sm:text-5xl">
                <HiOutlineLightningBolt />
              </div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Real-time Performance</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Sub-second latency, even under load. We optimize for the 99th percentile, not just averages.
              </p>
            </div>
            <div className="showcase-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 text-4xl sm:text-5xl">
                <HiOutlineChartBar />
              </div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Full Observability</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Metrics, logs, and traces from day one. Know what's happening before your users notice.
              </p>
            </div>
            <div className="showcase-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors sm:col-span-2 lg:col-span-1">
              <div className="text-accent mb-3 sm:mb-4 text-4xl sm:text-5xl">
                <HiOutlineLockClosed />
              </div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Security Built In</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Authentication, authorization, and encryption aren't afterthoughts, they're foundations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-primary"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">What We Do</div>
            <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 px-4 sm:px-0">
              End-to-end engineering
            </h2>
            <p className="editorial-body text-base sm:text-lg lg:text-xl text-text-muted max-w-2xl mx-auto px-4 sm:px-0">
              From architecture to deployment, we build systems that scale.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 services-grid">
            <ServiceCard
              title="Scalable Backend Architecture"
              description="We design APIs and services that stay fast and reliable as your traffic grows, from your first thousand users to millions."
              bullets={[
                'Event-driven & message-based systems',
                'Performance profiling & bottleneck removal',
                'High-availability & fault tolerance',
              ]}
            />
            <ServiceCard
              title="Data Platforms & Observability"
              description="From pipelines to dashboards, we make your data trustworthy, timely, and easy to reason about."
              bullets={[
                'Streaming & batch data pipelines',
                'Data warehousing & analytics',
                'Monitoring, logging, and alerting',
              ]}
            />
            <ServiceCard
              title="AI & Automation"
              description="We integrate AI into your products and operations with a focus on reliability, traceability, and cost control."
              bullets={[
                'LLM-backed product features & assistants',
                'Process automation and internal tools',
                'Experimentation and A/B testing',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        id="portfolio"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-primary"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">Selected Work</div>
            <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 px-4 sm:px-0">
              Real systems, real results
            </h2>
            <p className="editorial-body text-base sm:text-lg lg:text-xl text-text-muted max-w-2xl mx-auto px-4 sm:px-0">
              A glimpse of what we've helped teams build.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 portfolio-grid">
            <PortfolioCard
              name="Danke Adventure"
              tagline="Complete tour booking and voucher management platform."
              description="A comprehensive travel platform that streamlines tour bookings with automated WhatsApp notifications, integrated voucher purchases via Xendit payment gateway, and a full admin dashboard for managing vouchers and tracking customer transactions."
              keyPoints={[
                'Automated WhatsApp booking confirmations',
                'Xendit payment integration for voucher purchases',
                'Email delivery of vouchers to customers',
                'Admin CRUD for vouchers and purchase history',
                'Voucher validation and redemption tracking',
              ]}
              imageUrl="/danke.png"
            />
            <PortfolioCard
              name="Growthverse"
              tagline="Event management platform with attendance tracking and gamification."
              description="An event management system that enables admins to create event classes, manage speakers and participants, and track attendance through barcode scanning. Features a point-based gamification system rewarding registration and attendance."
              keyPoints={[
                'Serving 6,830 registered users with 159 available classes',
                'Zoom/Google Meet integration and downloadable materials',
                'Barcode-based attendance scanning system',
                'Point system tracking engagement with an average of 380 active users per day',
              ]}
              imageUrl="/growthverse.png"
            />
            <PortfolioCard
              name="Eplusale"
              tagline="Inventory and supply chain management for multi-branch operations."
              description="A point-of-sale and inventory management system connecting warehouses to restaurant and coffee shop branches. Enables branch managers to order raw materials, while warehouse admins track inventory flow, revenue, profits, and analyze ordering patterns."
              keyPoints={[
                'Managing inventory across 20 branches with seamless restocking and order management',
                'Real-time inventory tracking processing 1,224 total transactions',
                'Revenue and profit analytics tracking 54,824 items sold',
                'Processing an average of 6 transactions per month per branch',
              ]}
              imageUrl="/eplussale.png"
            />
          </div>
        </div>
      </section>

      {/* Technical Differentiators */}
      <section
        id="technical"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-secondary technical-differentiators"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">Why Choose Us</div>
            <h2 className="editorial-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 px-4 sm:px-0">
              Technical excellence, delivered
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">ARCHITECTURE</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Clean & Scalable</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                We design systems with growth in mind. Clean architecture, clear separation of concerns, and patterns that scale.
              </p>
            </div>
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">OBSERVABILITY</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Full Visibility</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Metrics, logs, and traces from day one. Know what's happening in production, always.
              </p>
            </div>
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">SECURITY</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Built-In Protection</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Security isn't an afterthought. Authentication, authorization, and encryption are foundations, not features.
              </p>
            </div>
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">DOCUMENTATION</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">Well Documented</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Every system comes with clear documentation. Your team can maintain it long after we're done.
              </p>
            </div>
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">RELIABILITY</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">99.9%+ Uptime</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                We engineer for reliability. Redundancy, failover, and graceful degradation are standard.
              </p>
            </div>
            <div className="tech-item bg-bg-primary border border-border p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="text-accent mb-3 sm:mb-4 mono text-xs sm:text-sm">INTEGRATION</div>
              <h3 className="editorial-headline text-xl sm:text-2xl mb-3 sm:mb-4">API-First</h3>
              <p className="editorial-body text-sm sm:text-base text-text-muted">
                Clean APIs, webhooks, and integration patterns. Connect with any system, any stack.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Section */}
      <section
        id="contact"
        className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-bg-primary conversion-section"
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-bg-secondary border-t-4 border-accent p-6 sm:p-10 md:p-12 lg:p-16">
            <div className="text-center mb-8 sm:mb-12">
              <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-6 mono">Get Started</div>
              <h2 className="editorial-headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-2 sm:px-0">
                Tell us about your problem, we'll help you solve it.
              </h2>
              <p className="editorial-body text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto px-2 sm:px-0">
                Share a bit about your problem, we'll get back to you with practical solutions.
              </p>
            </div>

            <ContactForm />

            <div className="mt-8 text-center text-text-muted text-sm">
              Prefer email? Reach us at{' '}
              <a href="mailto:hello@lukretech.com" className="text-accent hover:underline">
                hello@lukretech.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default App
