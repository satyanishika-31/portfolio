import { motion } from 'framer-motion'
import { FileBadge } from 'lucide-react'
import { patentInfo } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Patent() {
  return (
    <section
      id="patent"
      className="bg-[#F8F8F3] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Achievement · Patent"
          title="Published patent application"
          description="Research contribution published under Anurag University as a co-inventor."
        />

        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative overflow-hidden bg-[#F7F5F6] border border-[#C9CCBA] rounded-2xl p-7 sm:p-10 lg:p-12 shadow-[0_14px_36px_rgba(37,39,32,0.07)]"
        >
          {/* Subtle top accent bar */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-1.5 bg-[#8D9279]"
          />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            {/* Left overview */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#252720] text-[#FFFAF0] text-xs font-semibold tracking-[0.04em]">
                  <FileBadge className="w-3.5 h-3.5 text-[#DFE1D6]" />
                  {patentInfo.status}
                </span>
                <span className="px-3 py-1 rounded-md bg-[#EFF0E7] border border-[#C9CCBA] text-[#252720] text-xs font-medium">
                  Co-inventor
                </span>
              </div>

              <h3 className="border-l-[3px] border-[#8D9279] pl-4 sm:pl-5 font-display text-xl sm:text-2xl lg:text-[26px] font-semibold leading-snug text-[#252720]">
                {patentInfo.title}
              </h3>

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#686B61] max-w-2xl">
                {patentInfo.description}
              </p>

              {/* Key identifier callouts */}
              <div className="mt-8 pt-6 border-t border-[#DFE1D6] grid grid-cols-2 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    Application No.
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#252720] tabular-nums">
                    202541129601
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    Publication No.
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#252720] tabular-nums">
                    01/2026
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    Published
                  </p>
                  <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#252720]">
                    January 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Right metadata panel */}
            <dl className="w-full lg:w-[330px] shrink-0 bg-[#FFFFFF]/80 border border-[#DFE1D6] rounded-xl divide-y divide-[#DFE1D6] overflow-hidden">
              {patentInfo.details.map((item) => (
                <div
                  key={item.label}
                  className="px-4 py-3.5 flex items-center justify-between gap-4"
                >
                  <dt className="text-xs font-medium text-[#686B61]">
                    {item.label}
                  </dt>
                  <dd className="text-xs sm:text-sm font-semibold text-[#252720] text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
