import { motion } from 'framer-motion'
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#EFF0E7] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, tools, and stack"
          description="Technologies I use across coursework, personal projects, and frontend development."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || Code2
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: 'easeOut',
                }}
                className="bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl p-6 hover:border-[#8D9279] transition-colors shadow-[0_2px_10px_rgba(37,39,32,0.03)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#F8F8F3] border border-[#DFE1D6] flex items-center justify-center text-[#252720]">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-semibold text-[#252720]">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 text-xs sm:text-sm font-medium text-[#252720] bg-[#F8F8F3] border border-[#DFE1D6] rounded-md"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
