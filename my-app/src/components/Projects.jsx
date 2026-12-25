import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Practical web applications built with modern JavaScript, React, and full-stack tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: (index % 3) * 0.05,
                ease: 'easeOut',
              }}
              className="group flex flex-col bg-[#F8F8F3] border border-[#DFE1D6] rounded-xl p-6 sm:p-7 hover:bg-[#FFFFFF] hover:border-[#8D9279] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(37,39,32,0.06)] transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-[#252720]">
                    {project.title}
                  </h3>
                  {(project.collaboration || project.role) && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.collaboration && (
                        <span className="px-2 py-0.5 text-[11px] font-medium text-[#252720] bg-[#EFF0E7] border border-[#DFE1D6] rounded">
                          {project.collaboration}
                        </span>
                      )}
                      {project.role && (
                        <span className="px-2 py-0.5 text-[11px] font-medium text-[#686B61] bg-[#FFFFFF] border border-[#DFE1D6] rounded">
                          Role: {project.role}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DFE1D6] bg-[#FFFFFF] text-[#686B61] group-hover:text-[#252720] group-hover:border-[#8D9279] transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#686B61] flex-1">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium text-[#252720] bg-[#FFFFFF] border border-[#DFE1D6] rounded-md"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-[#DFE1D6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#252720] hover:text-[#8D9279] transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#252720] hover:text-[#8D9279] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-medium text-[#686B61] hover:text-[#252720] underline underline-offset-4 decoration-[#DFE1D6] hover:decoration-[#8D9279] transition-colors cursor-pointer"
                >
                  Details
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252720]/45 p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full max-w-2xl bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(37,39,32,0.16)] max-h-[85vh] overflow-y-auto"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#686B61]">
                    {selectedProject.category}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold text-[#252720]">
                    {selectedProject.title}
                  </h3>
                  {(selectedProject.collaboration || selectedProject.role) && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedProject.collaboration && (
                        <span className="px-2.5 py-0.5 text-xs font-medium text-[#252720] bg-[#EFF0E7] border border-[#DFE1D6] rounded">
                          {selectedProject.collaboration}
                        </span>
                      )}
                      {selectedProject.role && (
                        <span className="px-2.5 py-0.5 text-xs font-medium text-[#686B61] bg-[#F8F8F3] border border-[#DFE1D6] rounded">
                          Role: {selectedProject.role}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DFE1D6] bg-[#F8F8F3] text-[#686B61] hover:text-[#252720] hover:border-[#8D9279] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#686B61]">
                {selectedProject.description}
              </p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#252720] mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#686B61]"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8D9279] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#252720] mb-3">
                  Technologies
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1 text-xs font-medium text-[#252720] bg-[#F8F8F3] border border-[#DFE1D6] rounded-md"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#DFE1D6] flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FFFFFF] bg-[#252720] rounded-lg hover:bg-[#3A3D33] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Live Site</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#252720] bg-[#FFFFFF] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
