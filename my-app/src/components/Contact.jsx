import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { personalInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const contactLinks = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/sai-satya-nishika-nimishakavi',
      href: personalInfo.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/satyanishika-31',
      href: personalInfo.github,
      icon: GitHubIcon,
      external: true,
    },
  ]

  return (
    <section id="contact" className="bg-[#EFF0E7] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Feel free to reach out regarding internships, projects, or collaborations."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {contactLinks.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group flex items-center justify-between gap-4 p-5 bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl hover:border-[#8D9279] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(37,39,32,0.05)] transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#F8F8F3] border border-[#DFE1D6] flex items-center justify-center text-[#252720] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#686B61]">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#252720] truncate">
                      {item.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A7AA92] group-hover:text-[#252720] transition-colors shrink-0" />
              </a>
            )
          })}
        </motion.div>

        <div className="mt-5 flex items-center gap-2 text-xs text-[#686B61]">
          <MapPin className="w-3.5 h-3.5 text-[#8D9279]" />
          <span>Based in {personalInfo.location}</span>
        </div>
      </div>
    </section>
  )
}
