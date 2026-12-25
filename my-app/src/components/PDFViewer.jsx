import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, FileText, Loader2, X } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { isDocumentAvailable } from '../utils/assets'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

function PdfCanvasViewer({ src, title, allowDownload }) {
  const containerRef = useRef(null)
  const pagesRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    let loadingTask = null
    const renderTasks = []

    async function renderAllPages() {
      const container = containerRef.current
      const pagesEl = pagesRef.current
      if (!container || !pagesEl) return

      pagesEl.innerHTML = ''
      setStatus('loading')

      try {
        loadingTask = pdfjsLib.getDocument({ url: src })
        const pdf = await loadingTask.promise
        if (cancelled) return

        const isSinglePage = pdf.numPages === 1
        const paddingX = window.innerWidth < 640 ? 24 : 48
        const paddingY = window.innerWidth < 640 ? 24 : 40
        const availWidth = Math.max(container.clientWidth - paddingX, 260)
        const availHeight = Math.max(container.clientHeight - paddingY, 260)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum)
          if (cancelled) return

          const baseViewport = page.getViewport({ scale: 1 })
          let cssScale = availWidth / baseViewport.width
          if (isSinglePage) {
            const heightScale = availHeight / baseViewport.height
            cssScale = Math.min(cssScale, heightScale)
          }

          // Render at crisp HiDPI resolution
          const renderScale = Math.max(cssScale * dpr, 1.5)
          const viewport = page.getViewport({ scale: renderScale })

          const canvas = document.createElement('canvas')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.style.width = `${Math.floor(baseViewport.width * cssScale)}px`
          canvas.style.maxWidth = '100%'
          canvas.style.height = 'auto'
          canvas.className =
            'block mx-auto bg-[#FFFFFF] rounded-lg border border-[#DFE1D6] shadow-[0_8px_28px_rgba(37,39,32,0.1)] select-none'
          canvas.setAttribute('aria-label', `${title} — Page ${pageNum}`)

          pagesEl.appendChild(canvas)

          const context = canvas.getContext('2d')
          const task = page.render({ canvasContext: context, viewport })
          renderTasks.push(task)
          await task.promise
          if (cancelled) return
        }

        setStatus('ready')
      } catch {
        if (!cancelled) {
          setStatus('error')
        }
      }
    }

    renderAllPages()

    return () => {
      cancelled = true
      for (const task of renderTasks) {
        try {
          task.cancel()
        } catch {
          // ignore cancelled render errors
        }
      }
      if (loadingTask) loadingTask.destroy()
    }
  }, [src, title])

  return (
    <div
      ref={containerRef}
      onContextMenu={(event) => {
        if (!allowDownload) event.preventDefault()
      }}
      className="relative w-full h-full overflow-auto bg-[#EFF0E7] p-3 sm:p-5 flex flex-col items-center"
    >
      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-[#686B61]">
          <Loader2 className="w-5 h-5 animate-spin text-[#8D9279]" />
          <span className="text-xs font-medium">Loading document…</span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex flex-col items-center justify-center h-full px-6 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#DFE1D6] flex items-center justify-center text-[#8D9279] mb-4">
            <FileText className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-[#252720]">
            Could not render this PDF
          </p>
          {allowDownload && (
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-xs font-medium text-[#252720] underline underline-offset-4 hover:text-[#8D9279]"
            >
              Open PDF in a new tab
            </a>
          )}
        </div>
      )}

      <div
        ref={pagesRef}
        className={`w-full my-auto space-y-5 transition-opacity duration-200 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export default function PDFViewer({ doc, onClose }) {
  const available = doc ? isDocumentAvailable(doc.fileName) : false

  useEffect(() => {
    if (!doc) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [doc, onClose])

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={doc.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252720]/45 p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex flex-col w-full max-w-5xl h-[90vh] bg-[#FFFFFF] border border-[#DFE1D6] rounded-xl shadow-[0_20px_50px_rgba(37,39,32,0.16)] overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#F8F8F3] border-b border-[#DFE1D6]">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#686B61]">
                  {doc.category}
                  {doc.year ? ` · ${doc.year}` : ''}
                </p>
                <h3 className="text-base sm:text-lg font-semibold text-[#252720] truncate">
                  {doc.title}
                </h3>
                {doc.issuer && (
                  <p className="text-xs text-[#686B61] truncate">{doc.issuer}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {available && doc.allowDownload && (
                  <>
                    <a
                      href={doc.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-[#252720] bg-[#FFFFFF] border border-[#DFE1D6] rounded-lg hover:border-[#8D9279] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Open Tab</span>
                    </a>
                    <a
                      href={doc.path}
                      download={doc.fileName}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-[#FFFFFF] bg-[#252720] rounded-lg hover:bg-[#3A3D33] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </>
                )}
                {available && !doc.allowDownload && (
                  <span className="px-2.5 py-1 text-[11px] font-medium text-[#686B61] bg-[#FFFFFF] border border-[#DFE1D6] rounded-md">
                    View only
                  </span>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document viewer"
                  className="inline-flex items-center justify-center w-8 h-8 text-[#686B61] bg-[#FFFFFF] border border-[#DFE1D6] rounded-lg hover:text-[#252720] hover:border-[#8D9279] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 bg-[#EFF0E7] overflow-hidden">
              {available ? (
                <PdfCanvasViewer
                  src={doc.path}
                  title={doc.title}
                  allowDownload={Boolean(doc.allowDownload)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#DFE1D6] flex items-center justify-center text-[#8D9279] mb-4">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-[#252720]">
                    Original PDF not added yet
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#686B61]">
                    To display your real document here without using placeholders, place the file at{' '}
                    <code className="px-1.5 py-0.5 text-xs bg-[#FFFFFF] border border-[#DFE1D6] rounded text-[#252720]">
                      public/documents/{doc.fileName}
                    </code>
                    . It will automatically appear for inline preview.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
