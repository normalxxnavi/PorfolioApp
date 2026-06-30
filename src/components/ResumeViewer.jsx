import { Suspense, lazy, useState } from 'react'
import { DocumentPdf24Regular } from '@fluentui/react-icons'

import { Button } from '@/components/ui/Button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'
import { useLanguage } from '@/i18n/LanguageProvider'

const ResumePdf = lazy(() => import('@/components/ResumePdf'))

export function ResumeViewer({ size = 'lg', variant = 'outline', label }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={size} variant={variant}>
          <DocumentPdf24Regular className="size-4" />
          {label ?? t('resume.verCV')}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{t('resume.titulo')}</DialogTitle>
        </DialogHeader>

        {open && (
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-muted-foreground">
                {t('resume.cargandoVisor')}
              </div>
            }
          >
            <ResumePdf />
          </Suspense>
        )}
      </DialogContent>
    </Dialog>
  )
}
