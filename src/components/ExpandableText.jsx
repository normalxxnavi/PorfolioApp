import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import { useLanguage } from '@/i18n/LanguageProvider'

export function ExpandableText({ text, className }) {
  const { t } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [overflowing, setOverflowing] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      setOverflowing(el.scrollHeight > el.clientHeight + 1)
    }
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [text])

  return (
    <div className={className}>
      <p
        ref={ref}
        className={cn(
          'text-sm leading-relaxed text-muted-foreground',
          !expanded && 'line-clamp-3',
        )}
      >
        {text}
      </p>
      {(overflowing || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-1.5 text-sm font-medium text-primary transition-colors hover:underline"
        >
          {expanded ? t('projects.verMenos') : t('projects.verMas')}
        </button>
      )}
    </div>
  )
}
