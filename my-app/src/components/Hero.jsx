import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Eye, Mail, MapPin, User } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { getDocumentById, personalInfo } from '../data/portfolioData'
import { getProfileImageUrl, isDocumentAvailable } from '../utils/assets'

const SHOW_PROFILE_IMAGE = true

export default function Hero({ onViewDocument }) {
  const profileImageUrl = SHOW_PROFILE_IMAGE ? getProfileImageUrl() : null
  const resumeDoc = getDocumentById('resume')
  const resumeAvailable = resumeDoc ? isDocumentAvailable(resumeDoc.fileName) : false

  return (
    <section
      id="home"
      className="bg-[#EFF0E7] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div
          className={
            SHOW_PROFILE_IMAGE
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center'
              : 'max-w-3xl'
          }
        >
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={SHOW_PROFILE_IMAGE ? 'lg:col-span-7 order-2 lg:order-1' : ''}
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#686B61] mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#8D9279]" />
              <span>{personalInfo.location}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight leading-[1.12] text-[#252720]">
              {personalInfo.fullName}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-[#686B61]">
              {personalInfo.subtitle}
            </p>

            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#686B61]">
              {personalInfo.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#252720] rounded-lg hover:bg-[#3A3D33] transition-colors"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#252720] bg-[#FFFFFF] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors"
              >
                <span>Contact Me</span>
              </a>
              {resumeDoc && (
                <button
                  type="button"
                  onClick={() => onViewDocument(resumeDoc)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#252720] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Resume</span>
                </button>
              )}
              {resumeDoc &&
                (resumeAvailable ? (
                  <a
                    href={resumeDoc.path}
                    download={resumeDoc.fileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#252720] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <span
                    title="Add public/documents/resume.pdf to enable download"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#A7AA92] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg cursor-not-allowed select-none"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </span>
                ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#686B61] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg hover:text-[#252720] hover:border-[#8D9279] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#686B61] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg hover:text-[#252720] hover:border-[#8D9279] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#686B61] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg hover:text-[#252720] hover:border-[#8D9279] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Email</span>
              </a>
            </div>
          </motion.div>

          {/* Profile Image Column */}
          {SHOW_PROFILE_IMAGE && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
            >
              <div className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[400px]">
                <div className="relative aspect-square rounded-full bg-[#FFFFFF] border border-[#DFE1D6] p-3 ring-1 ring-[#A7AA92]/30 ring-offset-[10px] ring-offset-[#EFF0E7] shadow-[0_12px_36px_rgba(37,39,32,0.06)]">
                  {profileImageUrl ? (
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src={profileImageUrl}
                        alt={personalInfo.fullName}
                        className="w-full h-full object-cover object-[50%_20%] scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#F8F8F3] border border-dashed border-[#DFE1D6] flex flex-col items-center justify-center px-6 text-center">
                      <div className="w-20 h-20 rounded-full bg-[#EFF0E7] border border-[#DFE1D6] flex items-center justify-center text-[#8D9279] mb-4">
                        <User className="w-7 h-7" strokeWidth={1.6} />
                      </div>
                      <p className="font-display text-sm font-medium text-[#252720]">
                        Profile Photo
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#686B61]">
                        Add your image to{' '}
                        <code className="px-1 py-0.5 bg-[#FFFFFF] border border-[#DFE1D6] rounded text-[11px] text-[#252720]">
                          public/images/profile/
                        </code>{' '}
                        to display it here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
