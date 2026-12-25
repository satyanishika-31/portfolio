import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#F8F8F3] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Building a foundation in computer science fundamentals, algorithms, and software development."
        />

        <div className="relative space-y-4">
          {/* Subtle vertical connector line on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[21px] top-8 bottom-8 w-px bg-[#DFE1D6]"
          />

          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${item.duration}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: index * 0.05, ease: 'easeOut' }}
              className="relative bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(37,39,32,0.03)] hover:border-[#8D9279] transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 md:gap-6">
                <div className="flex items-start gap-4">
                  <div className="relative z-10 w-11 h-11 rounded-lg bg-[#EFF0E7] border border-[#DFE1D6] flex items-center justify-center text-[#252720] shrink-0">
                    <GraduationCap className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#252720]">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#252720]/85 font-medium">
                      {item.degree}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#686B61]">
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#8D9279]" />
                          {item.location}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#8D9279]" />
                        {item.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="md:text-right shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-[#DFE1D6]">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    {item.scoreLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#252720]">
                    {item.score}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
