import { certifications } from '../data/portfolioData'
import DocumentCard from './DocumentCard'
import SectionHeading from './SectionHeading'

export default function Certifications({ onViewDocument }) {
  return (
    <section
      id="certifications"
      className="bg-[#EFF0E7] py-20 sm:py-24 border-b border-[#DFE1D6]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified coursework & training"
          description="Original certificate PDFs presented for view-only inline preview once added to the documents folder."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {certifications.map((cert, index) => (
            <DocumentCard
              key={cert.id}
              doc={cert}
              onView={onViewDocument}
              viewLabel="View Certificate"
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
