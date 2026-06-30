import { useCallback, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import {
  ChevronLeft24Regular,
  ChevronRight24Regular,
  ArrowDownload24Regular,
  Open24Regular,
  DocumentPdf24Regular,
} from '@fluentui/react-icons'

import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/i18n/LanguageProvider'
import { profile } from '@/data/portfolio'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

export default function ResumePdf() {
  const { t } = useLanguage()
  const [numPages, setNumPages] = useState(0)
  const [pageNumber, setPageNumber] = useState(1)
  const [error, setError] = useState(false)
  const [width, setWidth] = useState(0)

  const containerRef = useCallback((node) => {
    if (!node) return
    const update = () => setWidth(node.clientWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
  }, [])

  return (
    <>
      <div
        ref={containerRef}
        className="max-h-[65vh] overflow-auto rounded-lg border bg-muted/40 p-3"
      >
        {error ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-sm text-muted-foreground">
            <DocumentPdf24Regular className="size-8 opacity-50" />
            <p>{t('resume.errorTitulo')}</p>
            <p>
              {t('resume.errorAyuda')}{' '}
              <code className="rounded bg-muted px-1.5 py-0.5">
                public/cv.pdf
              </code>
              .
            </p>
          </div>
        ) : (
          <Document
            file={profile.resumeUrl}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
            onLoadError={() => setError(true)}
            loading={
              <div className="py-16 text-center text-sm text-muted-foreground">
                {t('resume.cargandoCV')}
              </div>
            }
            className="flex justify-center"
          >
            <Page
              pageNumber={pageNumber}
              width={width ? Math.min(width - 24, 760) : undefined}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="overflow-hidden rounded-md shadow-sm"
            />
          </Document>
        )}
      </div>

      {/* Controles */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            disabled={error || pageNumber <= 1}
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            aria-label="Página anterior"
          >
            <ChevronLeft24Regular className="size-4" />
          </Button>
          <span className="min-w-20 text-center text-sm text-muted-foreground">
            {error ? '—' : `${pageNumber} / ${numPages || '…'}`}
          </span>
          <Button
            size="icon"
            variant="outline"
            disabled={error || pageNumber >= numPages}
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            aria-label="Página siguiente"
          >
            <ChevronRight24Regular className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
              <Open24Regular className="size-4" />
              Abrir
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={profile.resumeUrl} download>
              <ArrowDownload24Regular className="size-4" />
              Descargar
            </a>
          </Button>
        </div>
      </div>
    </>
  )
}
