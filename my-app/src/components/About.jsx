import { motion } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const summaryHighlights = [
  { label: 'Focus', value: 'Frontend & Full-Stack Web' },
  { label: 'University', value: 'Anurag University' },
  { label: 'Experience', value: 'Tann Mann Foundation (Intern)' },
  { label: 'Research', value: 'Published Patent Co-inventor' },
]

export default function About() {
  return (
    <section id="about" className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#DFE1D6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About"
              title="A practical approach to building for the web"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="text-base sm:text-[17px] leading-[1.8] text-[#686B61] max-w-2xl"
            >
              {personalInfo.aboutText}
            </motion.p>
          </div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 lg:mt-8"
          >
            {summaryHighlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-4 py-3.5 bg-[#F8F8F3] border border-[#DFE1D6] rounded-xl"
              >
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#686B61]">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium text-[#252720]">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}
