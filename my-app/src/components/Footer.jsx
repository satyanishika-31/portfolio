import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { navItems, personalInfo } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#DFE1D6] py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#DFE1D6]">
          <div>
            <p className="font-display text-base font-semibold text-[#252720]">
              {personalInfo.fullName}
            </p>
            <p className="mt-1 text-xs text-[#686B61]">
              {personalInfo.subtitle}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-xs font-medium text-[#686B61] hover:text-[#252720] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#686B61]">
            © 2026 {personalInfo.fullName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#686B61]">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#252720] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#686B61] hover:text-[#252720] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#686B61] hover:text-[#252720] transition-colors"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
