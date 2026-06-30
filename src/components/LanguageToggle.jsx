import ES from 'country-flag-icons/react/3x2/ES'
import US from 'country-flag-icons/react/3x2/US'

import { Button } from '@/components/ui/Button'
import { Tip } from '@/components/ui/Tooltip'
import { useLanguage } from '@/i18n/LanguageProvider'

export function LanguageToggle() {
  const { lang, toggle, t } = useLanguage()
  const Flag = lang === 'es' ? ES : US

  return (
    <Tip label={t('lang.toggle')}>
      <Button
        variant="ghost"
        size="sm"
        onClick={toggle}
        aria-label={`${t('lang.toggle')} (${lang.toUpperCase()})`}
        className="gap-1.5"
      >
        <Flag title={lang === 'es' ? 'Español' : 'English'} className="h-3.5 w-5 rounded-[2px]" />
        <span className="text-xs font-semibold uppercase">{lang}</span>
      </Button>
    </Tip>
  )
}
