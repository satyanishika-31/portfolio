import { useEffect, useRef, useState } from 'react'
import { FileText } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

export default function PdfThumbnail({ src, title }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    let renderTask = null
    let loadingTask = null

    async function renderFirstPage() {
      try {
        setStatus('loading')
        loadingTask = pdfjsLib.getDocument({ url: src })
        const pdf = await loadingTask.promise
        if (cancelled) return

        const page = await pdf.getPage(1)
        if (cancelled) return

        const canvas = canvasRef.current
        const container = containerRef.current
        if (!canvas || !container) return

        const baseViewport = page.getViewport({ scale: 1 })
        const targetWidth = Math.max(container.clientWidth || 420, 320)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const scale = (targetWidth / baseViewport.width) * dpr
        const viewport = page.getViewport({ scale })

        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)

        const context = canvas.getContext('2d')
        renderTask = page.render({ canvasContext: context, viewport })
        await renderTask.promise

        if (!cancelled) {
          setStatus('ready')
        }
      } catch {
        if (!cancelled) {
          setStatus('error')
        }
      }
    }

    renderFirstPage()

    return () => {
      cancelled = true
      if (renderTask) renderTask.cancel()
      if (loadingTask) loadingTask.destroy()
    }
  }, [src])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center bg-[#DEDFD4] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        aria-label={`Preview of ${title}`}
        className={`max-w-full max-h-full w-auto h-auto object-contain brightness-[0.9] contrast-[0.98] transition-opacity duration-200 shadow-[0_2px_10px_rgba(37,39,32,0.08)] ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E3E4DA] animate-pulse"
        />
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-[#686B61]">
          <FileText className="w-5 h-5 text-[#8D9279] mb-2" />
          <span className="text-xs">Preview unavailable</span>
        </div>
      )}
    </div>
  )
}
