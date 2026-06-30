import { WeatherSunny24Regular, WeatherMoon24Regular } from '@fluentui/react-icons'

import { Button } from '@/components/ui/Button'
import { Tip } from '@/components/ui/Tooltip'
import { useTheme } from '@/components/ThemeProvider'
import { useLanguage } from '@/i18n/LanguageProvider'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const { t } = useLanguage()

  const isDark =
    theme === 'dark' ||
    (theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <Tip label={t('theme.toggle')}>
      <Button
        variant="ghost"
        size="icon"
        aria-label={t('theme.toggle')}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
      >
        {isDark ? (
          <WeatherSunny24Regular className="size-5" />
        ) : (
          <WeatherMoon24Regular className="size-5" />
        )}
      </Button>
    </Tip>
  )
}
