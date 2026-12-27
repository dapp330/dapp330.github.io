import { ClientLogo, type Client } from './ClientLogo'

export interface Project extends Client {
  tagline: string
  description: string
  keyPoints: string[]
  gradient: string
  websiteUrl?: string
}

export default function PortfolioCard({ project }: { project: Project }) {
  return (
    <div
      data-reveal
      className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:border-blue-200 hover:shadow-lg"
    >
      <div
        className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${project.gradient} p-6`}
      >
        <ClientLogo client={project} variant="portfolio" />
        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute right-4 top-4 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-blue-600 shadow-sm backdrop-blur hover:bg-white"
          >
            Live ↗
          </a>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-zinc-900">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-blue-600">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{project.description}</p>
        <ul className="mt-4 space-y-2">
          {project.keyPoints.map((point) => (
            <li key={point} className="flex gap-2 text-sm text-zinc-700">
              <span className="text-blue-500">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
