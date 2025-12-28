interface PortfolioCardProps {
  name: string
  tagline: string
  description: string
  keyPoints: string[]
  techStack?: string
  websiteUrl?: string
  imageUrl?: string
}

export default function PortfolioCard({
  name,
  tagline,
  description,
  keyPoints,
  techStack,
  websiteUrl,
  imageUrl,
}: PortfolioCardProps) {
  return (
    <div className="bg-bg-secondary border border-border overflow-hidden hover:scale-[1.02] hover:border-accent transition-all duration-300">
      {imageUrl && (
        <div className="w-full h-40 sm:h-48 bg-bg-primary overflow-hidden flex items-center justify-center p-4 sm:p-6">
          <img
            src={imageUrl}
            alt={name}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
      <div className="p-6 sm:p-8">
        <div className="border-l-4 border-accent pl-3 sm:pl-4 mb-4 sm:mb-6">
          <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            {websiteUrl ? (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors underline-animate"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
          <p className="text-accent text-xs sm:text-sm font-medium mono uppercase tracking-wider">{tagline}</p>
        </div>
        <p className="text-sm sm:text-base text-text-muted mb-4 sm:mb-6 leading-relaxed editorial-body">{description}</p>
        <ul className="space-y-2 mb-4 sm:mb-6">
          {keyPoints.map((point, index) => (
            <li key={index} className="text-sm sm:text-base text-text-muted flex items-start editorial-body">
              <span className="text-accent mr-2 sm:mr-3 flex-shrink-0">→</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        {techStack && (
          <p className="text-text-muted text-xs sm:text-sm mono mb-3 sm:mb-4">{techStack}</p>
        )}
        {websiteUrl && (
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent-hover text-xs sm:text-sm font-medium underline-animate inline-flex items-center gap-1"
          >
            Visit website →
          </a>
        )}
      </div>
    </div>
  )
}

