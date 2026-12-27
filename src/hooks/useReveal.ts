import { useEffect, useRef } from 'react'

export function useReveal() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target as HTMLElement
          element.style.opacity = '1'
          element.style.transform = 'translateY(0)'
          observer.unobserve(element)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )

    root.current.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      element.style.opacity = '0'
      element.style.transform = 'translateY(10px)'
      element.style.transition =
        'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)'
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return root
}
