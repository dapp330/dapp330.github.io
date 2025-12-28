interface ServiceCardProps {
  title: string
  description: string
  bullets: string[]
}

export default function ServiceCard({ title, description, bullets }: ServiceCardProps) {
  return (
    <div className="bg-bg-secondary border border-border p-6 sm:p-8 hover:border-accent transition-all duration-300 hover:scale-[1.02]">
      <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-3 sm:mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>{title}</h3>
      <p className="text-sm sm:text-base text-text-muted mb-4 sm:mb-6 leading-relaxed editorial-body">{description}</p>
      <ul className="space-y-2 sm:space-y-3">
        {bullets.map((bullet, index) => (
          <li key={index} className="text-sm sm:text-base text-text-muted flex items-start editorial-body">
            <span className="text-accent mr-2 sm:mr-3 flex-shrink-0">→</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

