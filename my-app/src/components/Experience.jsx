import { motion } from 'framer-motion'
import { Briefcase, Calendar, Eye, Globe } from 'lucide-react'
import { experience, getDocumentById } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Experience({ onViewDocument }) {
  return (
    <section
      id="experience"
      className="bg-[#F8F8F3] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship experience"
          description="Hands-on experience developing responsive React interfaces in a remote team environment."
        />

        <div className="space-y-5">
          {experience.map((item) => {
            const certDoc = getDocumentById(item.certificateDocId)
            return (
              <motion.article
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(37,39,32,0.03)]"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 border-b border-[#DFE1D6]">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-[#EFF0E7] border border-[#DFE1D6] flex items-center justify-center text-[#252720] shrink-0">
                      <Briefcase className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#252720]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base font-medium text-[#686B61]">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#686B61]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8D9279]" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[#8D9279]" />
                      {item.workMode}
                    </span>
                  </div>
                </div>

                <div className="pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#252720] mb-3">
                    Responsibilities
                  </h4>
                  <ul className="space-y-2.5">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#686B61]"
                      >
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8D9279] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {certDoc && (
                  <div className="mt-6 pt-5 border-t border-[#DFE1D6] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onViewDocument(certDoc)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FFFFFF] bg-[#252720] rounded-lg hover:bg-[#3A3D33] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Experience Certificate</span>
                    </button>
                    <p className="text-xs text-[#686B61]">
                      Only the experience certificate is shared publicly.
                    </p>
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
