import { Mail24Regular, ArrowUp24Regular } from '@fluentui/react-icons'

import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/SocialLinks'
import { ResumeViewer } from '@/components/ResumeViewer'
import { navIcons } from '@/lib/NavIcons'
import { useLanguage } from '@/i18n/LanguageProvider'
import { profile, navLinks } from '@/data/portfolio'

export function Footer() {
  const { t, tr } = useLanguage()

  return (
    <footer className="relative mt-10 border-t bg-card/40">
      {/* Línea de acento superior */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Marca + CTA */}
          <div>
            <a href="#inicio" className="text-xl font-semibold tracking-tight">
              {profile.brand}
              <span className="text-primary">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {tr(profile.role)} · {profile.location}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={`mailto:${profile.email}`}>
                  <Mail24Regular className="size-4" />
                  {t('footer.escribeme')}
                </a>
              </Button>
              <ResumeViewer size="sm" variant="outline" />
            </div>
          </div>

          {/* Navegación */}
          <div>
            <p className="mb-4 text-sm font-semibold">{t('footer.navegacion')}</p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => {
                const Icon = navIcons[link.icon]
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {Icon && <Icon className="size-4" />}
                      {t(link.key)}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Redes */}
          <div>
            <p className="mb-4 text-sm font-semibold">{t('footer.sigueme')}</p>
            <SocialLinks
              itemClassName="size-10 rounded-lg hover:border-primary/50"
            />
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. {t('footer.derechos')}
          </p>
          <a
            href="#inicio"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            {t('footer.volverArriba')}
            <ArrowUp24Regular className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
