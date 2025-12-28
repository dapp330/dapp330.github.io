import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let pluginsRegistered = false

export function initGSAP() {
  if (typeof window === 'undefined') return
  
  if (!pluginsRegistered) {
    try {
      if (gsap && ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger)
        pluginsRegistered = true
      }
    } catch (error) {
      console.error('Failed to register GSAP plugins:', error)
    }
  }
}

// Don't auto-initialize - let components call it when ready
