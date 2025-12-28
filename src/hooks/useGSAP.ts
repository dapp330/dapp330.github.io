import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGSAP } from '../utils/gsapInit'

// Initialize GSAP
initGSAP()

export function useGSAP() {
  const scope = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {}, scope)
    return () => ctx.revert()
  }, [])

  return scope
}

// Hook for scroll-triggered animations
export function useScrollAnimation(
  animationFn: (element: HTMLElement) => gsap.core.Tween,
  dependencies: any[] = []
) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const animation = animationFn(element)

    return () => {
      animation.kill()
    }
  }, dependencies)

  return ref
}

// Utility function to split text into spans for animation
export function splitTextIntoSpans(text: string): string {
  return text
    .split('')
    .map((char) => (char === ' ' ? '\u00A0' : char))
    .map((char) => `<span class="inline-block">${char}</span>`)
    .join('')
}
