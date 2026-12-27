import { useEffect, type MouseEvent } from 'react'

const headerHeight = 80
let ignoreScrollUntil = 0

function updateHash(id: string) {
  const hash = id === 'home' ? '' : '#' + id
  if (location.hash !== hash) {
    // Update the address bar without triggering TanStack Router's scroll restoration.
    History.prototype.replaceState.call(
      history,
      history.state,
      '',
      location.pathname + location.search + hash
    )
  }
}

function sectionTop(element: HTMLElement) {
  return Math.max(0, element.getBoundingClientRect().top + window.scrollY - headerHeight)
}

export function handleSectionLink(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault()
  const target = document.getElementById(id)
  if (!target) return

  // Ignore intermediate sections while a navigation click scrolls into place.
  ignoreScrollUntil = Date.now() + 1200
  window.scrollTo({ top: sectionTop(target), behavior: 'smooth' })
  const finish = () => {
    window.removeEventListener('scrollend', finish)
    clearTimeout(timeout)
    updateHash(id)
    ignoreScrollUntil = Date.now() + 300
  }
  const supportsScrollEnd = 'onscrollend' in window
  const timeout = setTimeout(finish, supportsScrollEnd ? 900 : 700)
  if (supportsScrollEnd) window.addEventListener('scrollend', finish)
}

export function useSectionHash(sections: string[]) {
  useEffect(() => {
    const initialId = location.hash.slice(1)
    const frame = requestAnimationFrame(() => {
      if (!sections.includes(initialId)) return
      const target = document.getElementById(initialId)
      if (!target) return
      ignoreScrollUntil = Date.now() + 500
      window.scrollTo({ top: sectionTop(target), behavior: 'auto' })
    })

    const visibility = new Map<string, number>()
    function syncHash() {
      if (Date.now() < ignoreScrollUntil) return
      let active = sections[0]
      let bestRatio = 0
      for (const id of sections) {
        const ratio = visibility.get(id) ?? 0
        if (ratio > bestRatio) {
          bestRatio = ratio
          active = id
        }
      }
      // Unlinked sections inherit the preceding navigation anchor.
      if (!bestRatio) {
        for (const id of sections) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top <= headerHeight + 120) active = id
        }
      }
      updateHash(active)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        syncHash()
      },
      { rootMargin: '-80px 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.5, 0.75] }
    )
    for (const id of sections) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    let timer: ReturnType<typeof setTimeout>
    const onScroll = () => {
      if (Date.now() < ignoreScrollUntil) return
      clearTimeout(timer)
      timer = setTimeout(syncHash, 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      clearTimeout(timer)
    }
  }, [sections])
}
