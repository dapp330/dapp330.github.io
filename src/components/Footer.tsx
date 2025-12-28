export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-bg-primary border-t border-border py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 mono">Company</div>
            <div className="space-y-1.5 sm:space-y-2 text-text-muted text-xs sm:text-sm editorial-body">
              <div>Lumina Kreasi Technology</div>
              <div>Premium Engineering Partner</div>
            </div>
          </div>
          <div>
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 mono">Contact</div>
            <div className="space-y-1.5 sm:space-y-2 text-text-muted text-xs sm:text-sm editorial-body">
              <a href="mailto:hello@lukretech.com" className="hover:text-accent transition-colors underline-animate break-all">
                hello@lukretech.com
              </a>
            </div>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <div className="text-accent text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 mono">Newsletter</div>
            <div className="text-text-muted text-xs sm:text-sm editorial-body">
              Stay updated with our latest engineering insights.
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 sm:pt-8 text-center">
          <p className="text-text-muted text-xs sm:text-sm editorial-body">
            © {currentYear} Lumina Kreasi Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

