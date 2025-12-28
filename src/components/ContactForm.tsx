import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    details: '',
  })

  useEffect(() => {
    if (!formRef.current) return
    if (typeof window === 'undefined') return

    const inputs = Array.from(formRef.current.querySelectorAll('input, textarea, button'))
    
    // Staggered entrance animation
    gsap.fromTo(inputs,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2,
        immediateRender: false,
      }
    )

    // Focus animations
    inputs.forEach((input) => {
      const handleFocus = () => {
        gsap.to(input, {
          scale: 1.02,
          boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      const handleBlur = () => {
        gsap.to(input, {
          scale: 1,
          boxShadow: '0 0 0px rgba(255, 215, 0, 0)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      input.addEventListener('focus', handleFocus)
      input.addEventListener('blur', handleBlur)
    })

    // Cleanup function
    return () => {
      inputs.forEach((input) => {
        input.removeEventListener('focus', () => {})
        input.removeEventListener('blur', () => {})
      })
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Format the message
    const message = `Hello! I'm interested in your services.

*Name:* ${formData.name}
*Email:* ${formData.email}
*Company:* ${formData.company}

*Project Details:*
${formData.details}`

    // Phone number (with country code)
    const phoneNumber = '+6282127666573'
    
    // Construct WhatsApp URL
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${encodeURIComponent(phoneNumber)}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`
    
    // Open WhatsApp in a new window
    window.open(whatsappUrl, '_blank')
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 sm:py-3.5 bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors editorial-body text-base"
        />
      </div>
      <div>
        <input
          type="email"
          name="email"
          placeholder="Work email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 sm:py-3.5 bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors editorial-body text-base"
        />
      </div>
      <div>
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 sm:py-3.5 bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors editorial-body text-base"
        />
      </div>
      <div>
        <textarea
          name="details"
          placeholder="Project details"
          value={formData.details}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 sm:py-3.5 bg-bg-primary border border-border text-text-primary placeholder-text-muted focus:outline-none focus:border-accent transition-colors resize-none editorial-body text-base"
        />
      </div>
      <button
        type="submit"
        className="w-full px-6 sm:px-8 py-3 sm:py-3.5 bg-accent hover:bg-accent-hover text-bg-primary font-semibold transition-all duration-300 magnetic-button text-base sm:text-lg"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Send message
      </button>
    </form>
  )
}

