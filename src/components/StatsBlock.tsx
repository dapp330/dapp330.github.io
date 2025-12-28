import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGSAP } from '../utils/gsapInit'

interface StatItem {
  number: string
  label: string
}

interface StatsBlockProps {
  stats: StatItem[]
}

export default function StatsBlock({ stats }: StatsBlockProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const statRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!containerRef.current) return
    
    initGSAP()

    const ctx = gsap.context(() => {
      statRefs.current.forEach((statRef, index) => {
        if (!statRef) return

        gsap.from(statRef, {
          scrollTrigger: {
            trigger: statRef,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          opacity: 0,
          x: 30,
          y: 20,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power2.out',
        })

        // Animate the number with a subtle scale effect
        const numberElement = statRef.querySelector('.stat-number')
        if (numberElement) {
          gsap.from(numberElement, {
            scrollTrigger: {
              trigger: statRef,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.15 + 0.2,
            ease: 'back.out(1.4)',
          })
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [stats])

  return (
    <div ref={containerRef} className="space-y-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          ref={(el) => {
            statRefs.current[index] = el
          }}
        >
          <div className="text-4xl md:text-5xl font-bold text-accent mb-2 stat-number" style={{ fontFamily: 'Playfair Display, serif' }}>
            {stat.number}
          </div>
          <div className="text-text-muted">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

