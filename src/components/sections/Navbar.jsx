import { useEffect, useState } from 'react'
import { Navigation24Regular, Dismiss24Regular } from '@fluentui/react-icons'

import { cn } from '@/lib/utils'
import { navIcons } from '@/lib/NavIcons'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { useLanguage } from '@/i18n/LanguageProvider'
import { profile, navLinks } from '@/data/portfolio'

export function Navbar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#inicio"
          className="font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {profile.brand}
          <span className="text-primary">.</span>
        </a>

        {/* Navegación de escritorio */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const Icon = navIcons[link.icon]
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {Icon && <Icon className="size-4" />}
                  {t(link.key)}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          {/* Botón de menú (solo móvil/tablet) */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? t('common.cerrar') : t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <Dismiss24Regular className="size-5" />
            ) : (
              <Navigation24Regular className="size-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Menú desplegable móvil */}
      <div
        className={cn(
          'overflow-hidden border-t bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden',
          open ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0',
        )}
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          {navLinks.map((link) => {
            const Icon = navIcons[link.icon]
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {Icon && <Icon className="size-5 text-primary" />}
                  {t(link.key)}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
