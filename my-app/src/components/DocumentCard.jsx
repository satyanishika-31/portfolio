import { motion } from 'framer-motion'
import { Download, Eye, FileText } from 'lucide-react'
import { isDocumentAvailable } from '../utils/assets'
import PdfThumbnail from './PdfThumbnail'

export default function DocumentCard({
  doc,
  onView,
  viewLabel = 'View PDF',
  index = 0,
  showCategory = false,
}) {
  const available = isDocumentAvailable(doc.fileName)

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05, ease: 'easeOut' }}
      className="group flex flex-col bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl overflow-hidden hover:border-[#8D9279] hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(37,39,32,0.05)] transition-all duration-200"
    >
      {/* First-page PDF preview area */}
      <div className="relative aspect-[16/10] bg-[#E3E4DA] border-b border-[#DFE1D6] overflow-hidden">
        {available ? (
          <div className="w-full h-full relative">
            <PdfThumbnail src={doc.path} title={doc.title} />
            {/* Soft dark overlay to tone down bright white PDF previews */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#252720]/22 group-hover:bg-[#252720]/10 transition-colors duration-200 pointer-events-none"
            />
            <button
              type="button"
              onClick={() => onView(doc)}
              aria-label={`Open ${doc.title} preview`}
              className="absolute inset-0 bg-transparent cursor-pointer"
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-[#252720]/8">
            <div className="w-10 h-10 rounded-lg bg-[#FFFFFF] border border-[#DFE1D6] flex items-center justify-center text-[#8D9279] mb-3">
              <FileText className="w-4 h-4" strokeWidth={1.7} />
            </div>
            <p className="text-xs font-medium text-[#252720]">
              Awaiting original PDF
            </p>
            <code className="mt-1.5 px-2 py-0.5 text-[11px] text-[#686B61] bg-[#FFFFFF] border border-[#DFE1D6] rounded max-w-full truncate">
              {doc.fileName}
            </code>
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#686B61]">
            {showCategory ? doc.category : doc.issuer}
            {doc.year ? ` · ${doc.year}` : ''}
          </span>
          {doc.badge && (
            <span className="px-2 py-0.5 text-[10px] font-medium text-[#252720] bg-[#EFF0E7] border border-[#DFE1D6] rounded">
              {doc.badge}
            </span>
          )}
        </div>

        <h3 className="text-sm sm:text-[15px] font-semibold leading-snug text-[#252720]">
          {doc.title}
        </h3>

        {showCategory && doc.issuer && (
          <p className="mt-1 text-xs text-[#686B61]">{doc.issuer}</p>
        )}

        {doc.description && (
          <p className="mt-2 text-xs leading-relaxed text-[#686B61] flex-1">
            {doc.description}
          </p>
        )}

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-[#DFE1D6] flex items-center gap-2">
          <button
            type="button"
            onClick={() => onView(doc)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FFFFFF] bg-[#252720] rounded-lg hover:bg-[#3A3D33] transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{viewLabel}</span>
          </button>

          {doc.allowDownload &&
            (available ? (
              <a
                href={doc.path}
                download={doc.fileName}
                aria-label={`Download ${doc.title} PDF`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#252720] bg-[#FFFFFF] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>
            ) : (
              <span
                title={`Add public/documents/${doc.fileName} to enable download`}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#A7AA92] bg-[#F8F8F3] border border-[#DFE1D6] rounded-lg cursor-not-allowed select-none"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </span>
            ))}
        </div>
      </div>
    </motion.article>
  )
}
