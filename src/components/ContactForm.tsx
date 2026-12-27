import { useState } from 'react'
import { container, Eyebrow } from './HomeLayout'
import { WhatsAppIcon } from './WhatsAppIcon'
import { HiOutlineSupport } from 'react-icons/hi'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    details: '',
  })
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = `Hello! I'm interested in your services.

*Name:* ${form.name}
*Email:* ${form.email}
*Company:* ${form.company}

*Project Details:*
${form.details}`
    const url = `https://api.whatsapp.com/send/?phone=${encodeURIComponent('+6282127666573')}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`
    window.open(url, '_blank')
  }
  const fieldClass =
    'w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10'
  return (
    <section id="contact" className="bg-zinc-50 py-20 sm:py-28">
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <Eyebrow>Get started</Eyebrow>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Tell us about your project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              We typically reply within one business day with practical next steps, scope questions, timeline
              ballpark, or a short discovery call.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <HiOutlineSupport className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-zinc-900">Email</div>
                  <a href="mailto:hello@lukretech.com" className="text-sm text-blue-600 hover:underline">
                    hello@lukretech.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <WhatsAppIcon />
                </div>
                <div>
                  <div className="font-semibold text-zinc-900">WhatsApp</div>
                  <a
                    href="https://api.whatsapp.com/send/?phone=%2B6282127666573"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    +62 821-2766-6573
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div data-reveal className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
                className={fieldClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Work email"
                value={form.email}
                onChange={handleChange}
                required
                className={fieldClass}
              />
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={form.company}
                onChange={handleChange}
                required
                className={fieldClass}
              />
              <textarea
                name="details"
                placeholder="What are you building? Timeline, stack, team size..."
                value={form.details}
                onChange={handleChange}
                required
                rows={5}
                className={`${fieldClass} resize-none`}
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                Send via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
