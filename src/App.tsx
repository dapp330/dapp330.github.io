import { useState } from 'react'
import { handleSectionLink, useSectionHash } from './hooks/useSectionHash'
import { useReveal } from './hooks/useReveal'
import { fontFamily, container, SectionHeading } from './components/HomeLayout'
import { ClientLogo, type Client } from './components/ClientLogo'
import PortfolioCard, { type Project } from './components/PortfolioCard'
import ContactForm from './components/ContactForm'
import { WhatsAppIcon } from './components/WhatsAppIcon'
import {
  HiOutlineServer,
  HiOutlineDatabase,
  HiOutlineChip,
  HiOutlineLightningBolt,
  HiOutlineShieldCheck,
  HiOutlineChartBar,
  HiOutlineLockClosed,
  HiOutlineDocumentText,
  HiOutlineCode,
  HiOutlineCloud,
  HiOutlineSupport,
} from 'react-icons/hi'

const sections = ['home', 'services', 'portfolio', 'contact']

export default function App() {
  const rootRef = useReveal()
  useSectionHash(sections)
  return (
    <div ref={rootRef} className="min-h-screen bg-white text-zinc-900 antialiased" style={{ fontFamily }}>
      <Hero />
      <Stats />
      <Services />
      <Delivery />
      <Portfolio />
      <Results />
      <Process />
      <WhyLumina />
      <FAQ />
      <CallToAction />
      <ContactForm />
      <HomeFooter />
    </div>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-[#fafafa] pt-28 pb-12 sm:pt-36 sm:pb-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            'linear-gradient(to bottom, #ffffff 0%, #fafafa 40%, transparent 100%)',
            'radial-gradient(ellipse 110% 75% at 15% 100%, rgba(125, 211, 252, 0.7) 0%, transparent 58%)',
            'radial-gradient(ellipse 110% 75% at 85% 100%, rgba(45, 212, 191, 0.65) 0%, transparent 58%)',
            'radial-gradient(ellipse 90% 60% at 50% 105%, rgba(186, 230, 253, 0.55) 0%, transparent 55%)',
            '#ffffff',
          ].join(', '),
        }}
      />
      <div className={`${container} relative z-10`}>
        <div className="mx-auto max-w-3xl text-center">
          <div
            data-reveal
            className="mb-6 inline-flex items-center rounded-full border border-teal-200/80 bg-teal-50/90 px-4 py-1.5 text-xs font-semibold text-teal-800 shadow-sm backdrop-blur-sm"
          >
            Premium engineering partner · Indonesia
          </div>
          <h1
            data-reveal
            className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl md:text-6xl"
          >
            Bold infrastructure. <span className="text-teal-600">Quietly</span> reliable.
          </h1>
          <p
            data-reveal
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-600 sm:text-xl"
          >
            Lumina Kreasi Technology builds backends, data platforms, and AI systems that scale from startup
            to enterprise, without compromising reliability.
          </p>
          <div data-reveal className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              onClick={(event) => handleSectionLink(event, 'contact')}
              className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700 sm:w-auto"
            >
              Schedule a consultation
            </a>
            <a
              href="#portfolio"
              onClick={(event) => handleSectionLink(event, 'portfolio')}
              className="inline-flex w-full items-center justify-center rounded-xl border border-zinc-300/80 bg-white/90 px-8 py-3.5 text-sm font-semibold text-zinc-900 shadow-sm backdrop-blur-sm transition-colors hover:bg-white sm:w-auto"
            >
              View our work
              <span aria-hidden className="ml-1.5">
                →
              </span>
            </a>
          </div>
          <div
            data-reveal
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-zinc-600"
          >
            <span className="inline-flex items-center gap-2">
              <Dot /> 99.9%+ uptime
            </span>
            <span className="inline-flex items-center gap-2">
              <Dot /> Production-ready
            </span>
            <span className="inline-flex items-center gap-2">
              <Dot /> Enterprise grade
            </span>
          </div>
          <div data-reveal className="mt-6">
            <a
              href="/diatur/"
              className="group inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/90 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur-sm transition-colors hover:border-blue-200 hover:bg-blue-50"
            >
              <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                New
              </span>
              Diatur<span className="text-zinc-400 transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
        <ClientList />
      </div>
    </section>
  )
}

const clients: Client[] = [
  {
    name: 'Danke Adventure',
    abbr: 'DA',
    imageUrl: '/danke.png',
  },
  {
    name: 'Growthverse',
    abbr: 'GV',
    imageUrl: '/growthverse.png',
  },
  {
    name: 'Eplusale',
    abbr: 'EP',
    imageUrl: '/eplussale.png',
  },
  {
    name: 'U-Tech',
    abbr: 'UT',
    imageUrl: '/utech.png',
  },
]

function ClientList() {
  return (
    <div data-reveal className="mt-12 sm:mt-14">
      <p className="text-center text-sm font-medium text-zinc-500">
        Trusted by teams building production software across Indonesia
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {clients.map((client) => (
          <div
            key={client.name}
            className="flex min-w-[140px] items-center justify-center gap-3 rounded-xl border border-white/80 bg-white/90 px-5 py-3.5 shadow-md shadow-zinc-200/40 backdrop-blur-sm"
          >
            <ClientLogo client={client} variant="trust" />
            <span className="text-xs font-semibold text-zinc-700 sm:text-sm">{client.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Dot() {
  return <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-blue-500" />
}

const stats = [
  {
    value: '6,830+',
    label: 'Users on a single platform we built',
  },
  {
    value: '20',
    label: 'Branches managed in one inventory system',
  },
  {
    value: '1,200+',
    label: 'Transactions processed in production',
  },
  {
    value: '4+',
    label: 'Products shipped end-to-end',
  },
]

function Stats() {
  return (
    <section className="border-b border-zinc-200 bg-blue-600 py-12 sm:py-14">
      <div className={container}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} data-reveal className="text-center lg:text-left">
              <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{stat.value}</div>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    title: 'Backend & API engineering',
    description:
      'APIs and services that stay fast and reliable as traffic grows, from your first thousand users to millions.',
    icon: <HiOutlineServer className="h-6 w-6" />,
    iconBg: 'bg-blue-100 text-blue-600',
    bullets: [
      'Event-driven & message-based systems',
      'Performance profiling & bottleneck removal',
      'High-availability & fault tolerance',
    ],
  },
  {
    title: 'Data platforms & observability',
    description: 'Pipelines to dashboards, data you can trust, on time, and easy to reason about.',
    icon: <HiOutlineDatabase className="h-6 w-6" />,
    iconBg: 'bg-violet-100 text-violet-600',
    bullets: ['Streaming & batch pipelines', 'Warehousing & analytics', 'Monitoring, logging, and alerting'],
  },
  {
    title: 'AI & automation',
    description:
      'AI in your product and operations, with reliability, traceability, and cost control built in.',
    icon: <HiOutlineChip className="h-6 w-6" />,
    iconBg: 'bg-indigo-100 text-indigo-600',
    bullets: [
      'LLM-backed features & assistants',
      'Process automation & internal tools',
      'Experimentation & A/B testing',
    ],
  },
]

function Services() {
  return (
    <section id="services" className="border-b border-zinc-200 bg-white py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end engineering for growing teams"
          description="Modular expertise you can engage for a full build or a focused sprint, always with production quality."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              data-reveal
              className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.iconBg}`}
              >
                {service.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold text-zinc-900">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{service.description}</p>
              <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-5">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-sm text-zinc-700">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={(event) => handleSectionLink(event, 'contact')}
                className="mt-5 inline-flex text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Discuss this scope →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const benefits = [
  {
    title: 'Ship faster',
    icon: <HiOutlineLightningBolt className="h-5 w-5" />,
    color: 'bg-amber-50 text-amber-700 border-amber-100',
    points: [
      'Clear architecture from day one, no rewrite in six months',
      'CI/CD and environments your team can run',
      'Incremental delivery with measurable milestones',
    ],
  },
  {
    title: 'Run with confidence',
    icon: <HiOutlineShieldCheck className="h-5 w-5" />,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    points: [
      'Observability: metrics, logs, and traces in production',
      'Security foundations: auth, encryption, access control',
      '99.9%+ uptime targets with redundancy and failover',
    ],
  },
  {
    title: 'Scale without surprises',
    icon: <HiOutlineChartBar className="h-5 w-5" />,
    color: 'bg-blue-50 text-blue-700 border-blue-100',
    points: [
      'Systems tested under real load, not slide-deck promises',
      'Data platforms that grow with transaction volume',
      'Documentation so your team owns it long-term',
    ],
  },
]

function Delivery() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="How we deliver"
          title="From idea to production, one accountable partner"
          description="Like an integrated product stack, we connect architecture, implementation, and operations so nothing falls through the cracks."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              data-reveal
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold ${benefit.color}`}
              >
                {benefit.icon}
                {benefit.title}
              </div>
              <ul className="mt-5 space-y-3">
                {benefit.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-600">
                    <HiOutlineSupport className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          data-reveal
          className="mt-10 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-zinc-200 bg-white px-6 py-5 text-sm text-zinc-600"
        >
          <span className="inline-flex items-center gap-2">
            <HiOutlineCloud className="h-5 w-5 text-blue-600" />
            Cloud-native deployments
          </span>
          <span className="inline-flex items-center gap-2">
            <HiOutlineLockClosed className="h-5 w-5 text-blue-600" />
            Security-first design
          </span>
          <span className="inline-flex items-center gap-2">
            <HiOutlineDocumentText className="h-5 w-5 text-blue-600" />
            Handover documentation
          </span>
          <span className="inline-flex items-center gap-2">
            <HiOutlineCode className="h-5 w-5 text-blue-600" />
            API-first integrations
          </span>
        </div>
      </div>
    </section>
  )
}

const projects: Project[] = [
  {
    name: 'Danke Adventure',
    abbr: 'DA',
    tagline: 'Tour booking & voucher platform',
    description:
      'Travel platform with automated WhatsApp confirmations, Xendit payments, and a full admin dashboard.',
    keyPoints: [
      'WhatsApp booking confirmations',
      'Xendit voucher purchases',
      'Admin voucher CRUD & redemption',
    ],
    imageUrl: '/danke.png',
    gradient: 'from-teal-500 to-cyan-600',
  },
  {
    name: 'Growthverse',
    abbr: 'GV',
    tagline: 'Events, attendance & gamification',
    description: 'Event classes, speakers, barcode attendance, and a points system for engagement.',
    keyPoints: ['6,830+ registered users', '159 classes · ~380 daily active', 'Zoom / Meet integration'],
    imageUrl: '/growthverse.png',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Eplusale',
    abbr: 'EP',
    tagline: 'Multi-branch inventory & POS',
    description: 'Warehouse-to-branch inventory, ordering, and revenue analytics for F&B operations.',
    keyPoints: ['20 branches connected', '1,224+ transactions tracked', '54,824+ items sold'],
    imageUrl: '/eplussale.png',
    gradient: 'from-orange-500 to-amber-600',
  },
  {
    name: 'Lumina Flow',
    abbr: 'LF',
    tagline: 'Customizable ERP',
    description:
      'Enterprise software shaped to your workflows, modules, data models, and deployments that fit.',
    keyPoints: ['Tailored modules & workflows', 'Inventory, orders & core data', 'Hosted or on-premises'],
    websiteUrl: 'https://luminaflow.lukre.dev/',
    imageUrl: '/luminaflow-logo.svg',
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    name: 'U-Tech',
    abbr: 'UT',
    tagline: 'Land partners, verification & pipeline analytics',
    description:
      'Partner profiles, land submissions with maps and documents, multi-stage review , and superadmin dashboards for funnel and rejection insights.',
    keyPoints: ['Multi-stage pipeline · real-time status tracking', 'Maps, documents & audit trail'],
    imageUrl: '/utech.png',
    gradient: 'from-emerald-500 to-cyan-600',
    logoPanel: true,
  },
]

function Portfolio() {
  return (
    <section id="portfolio" className="border-b border-zinc-200 bg-white py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="Selected work"
          title="Real systems we've shipped"
          description="Production software with real users, real transactions, and real operational load."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <PortfolioCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

const results = [
  {
    stat: '6,830+',
    statLabel: 'registered users',
    quote: 'A single event platform handling classes, attendance scanning, and daily engagement at scale.',
    project: 'Growthverse',
    industry: 'Education & events',
  },
  {
    stat: '20',
    statLabel: 'branches connected',
    quote: 'Warehouse-to-store inventory and POS, restocking, orders, and analytics in one system.',
    project: 'Eplusale',
    industry: 'F&B & retail',
  },
  {
    stat: '100%',
    statLabel: 'booking automation',
    quote: 'Tour bookings with WhatsApp confirmations, payments via Xendit, and voucher delivery by email.',
    project: 'Danke Adventure',
    industry: 'Travel',
  },
]

function Results() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="Results"
          title="Outcomes from real deployments"
          description="Measurable impact from systems we designed, built, and put into production."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {results.map((result) => (
            <div
              key={result.project}
              data-reveal
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-blue-600">{result.stat}</span>
                <span className="text-sm font-medium text-zinc-500">{result.statLabel}</span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-600">“{result.quote}”</p>
              <div className="mt-6 border-t border-zinc-100 pt-4">
                <div className="font-semibold text-zinc-900">{result.project}</div>
                <div className="text-xs text-zinc-500">{result.industry}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    step: '01',
    title: 'Discovery',
    body: 'We map your problem, constraints, and success metrics, no boilerplate proposals.',
  },
  {
    step: '02',
    title: 'Architecture',
    body: 'Technical design, stack choices, and a delivery plan your team can review and own.',
  },
  {
    step: '03',
    title: 'Build & deploy',
    body: 'We write the code, set up CI/CD, and ship to production with observability from day one.',
  },
  {
    step: '04',
    title: 'Handover',
    body: 'Documentation, runbooks, and knowledge transfer so you are not dependent on us forever.',
  },
]

function Process() {
  return (
    <section className="border-b border-zinc-200 bg-white py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow="Our process" title="Clear steps from first call to production" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.step}
              data-reveal
              className="relative rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6"
            >
              <span className="text-3xl font-bold text-blue-100" style={{ fontFamily }}>
                {step.step}
              </span>
              <h3 className="mt-2 text-lg font-bold text-zinc-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const features = [
  {
    icon: <HiOutlineServer className="h-5 w-5" />,
    title: 'Clean & scalable architecture',
    body: 'Patterns that grow with your team, not shortcuts that become debt.',
  },
  {
    icon: <HiOutlineChartBar className="h-5 w-5" />,
    title: 'Full observability',
    body: 'Metrics, logs, and traces so you see issues before users do.',
  },
  {
    icon: <HiOutlineLockClosed className="h-5 w-5" />,
    title: 'Security built in',
    body: 'Auth, authorization, and encryption as foundations, not add-ons.',
  },
  {
    icon: <HiOutlineDocumentText className="h-5 w-5" />,
    title: 'Well documented',
    body: 'Your team can maintain and extend systems after we ship.',
  },
  {
    icon: <HiOutlineShieldCheck className="h-5 w-5" />,
    title: '99.9%+ uptime targets',
    body: 'Redundancy, failover, and graceful degradation by default.',
  },
  {
    icon: <HiOutlineCode className="h-5 w-5" />,
    title: 'API-first',
    body: 'Clean APIs and webhooks to connect any stack you already run.',
  },
]

function WhyLumina() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow="Why Lumina" title="A foundation you can build on for years" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              data-reveal
              className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-zinc-900">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const questions = [
  {
    q: 'What does Lumina Kreasi Technology do?',
    a: 'We are an engineering partner that designs and builds backends, data platforms, and AI systems, from architecture through production deployment and documentation.',
  },
  {
    q: 'Who is this for?',
    a: 'Growing startups and businesses in Indonesia that need production-grade software, booking platforms, inventory systems, event platforms, ERPs, and more.',
  },
  {
    q: 'Do you only advise, or do you write code?',
    a: 'We write the code, deploy the infrastructure, and document everything. You get working systems, not slide decks.',
  },
  {
    q: 'Can you work with our existing team and stack?',
    a: 'Yes. We integrate with your stack, follow your conventions where it makes sense, and hand over so your team can own the system long-term.',
  },
  {
    q: 'How do we get started?',
    a: 'Fill out the form below or message us on WhatsApp. We will reply with practical next steps, usually a short discovery call first.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <section className="border-b border-zinc-200 bg-white py-20 sm:py-28">
      <div className={container}>
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <div className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
          {questions.map((question, index) => (
            <div key={question.q} data-reveal>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-zinc-900">{question.q}</span>
                <span className="text-xl text-zinc-400">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-600">{question.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16 sm:py-20">
      <div className={`${container} text-center`}>
        <div data-reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to build something that lasts?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Tell us about your project, we will respond with a clear path forward, not a generic sales pitch.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              onClick={(event) => handleSectionLink(event, 'contact')}
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 shadow-lg transition-colors hover:bg-blue-50"
            >
              Schedule a consultation
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=%2B6282127666573&text=Halo%2C%20saya%20tertarik%20dengan%20layanan%20Lumina%20Kreasi%20Technology."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <WhatsAppIcon />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomeFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-zinc-200 bg-white py-12">
      <div className={`${container} flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between`}>
        <div>
          <div className="text-lg font-bold text-zinc-900">
            Lumina <span className="font-normal text-zinc-500">Kreasi Technology</span>
          </div>
          <p className="mt-2 max-w-xs text-sm text-zinc-500">
            Premium engineering partner for backends, data platforms, and AI systems.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Contact</p>
            <a
              href="mailto:hello@lukretech.com"
              className="mt-2 block text-sm text-zinc-600 hover:text-blue-600"
            >
              hello@lukretech.com
            </a>
          </div>
        </div>
      </div>
      <div className={`${container} mt-8 border-t border-zinc-100 pt-8 text-center text-xs text-zinc-400`}>
        © {year} Lumina Kreasi Technology. All rights reserved.
      </div>
    </footer>
  )
}
