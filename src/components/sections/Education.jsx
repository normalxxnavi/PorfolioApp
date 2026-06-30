import {
  HatGraduation24Regular,
  Certificate24Regular,
  Book24Regular,
  Open16Regular,
} from '@fluentui/react-icons'
import { SiClaude } from 'react-icons/si'

import { FadeIn } from '@/components/FadeIn'
import { Card } from '@/components/ui/Card'
import { useLanguage } from '@/i18n/LanguageProvider'
import { education, certifications } from '@/data/portfolio'

const issuerLogos = {
  Anthropic: { type: 'icon', Icon: SiClaude, color: '#D97757' },
  OpenWebinars: {
    type: 'img',
    src: '/openwebinars.png',
  },
}

function CertLogo({ issuer }) {
  const logo = issuerLogos[issuer]

  if (logo?.type === 'icon') {
    const { Icon, color } = logo
    return (
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted"
        style={{ color }}
      >
        <Icon className="size-5" />
      </span>
    )
  }
  if (logo?.type === 'img') {
    return (
      <img
        src={logo.src}
        alt={issuer}
        loading="lazy"
        className="size-9 shrink-0 rounded-md border bg-white object-contain p-1"
      />
    )
  }
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted text-sm font-semibold text-primary">
      {issuer?.[0] ?? '?'}
    </span>
  )
}

export function Education() {
  const { t, tr } = useLanguage()

  return (
    <section id="formacion" className="mx-auto max-w-5xl px-6 py-10">
      <FadeIn>
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Book24Regular className="size-4" />
          {t('education.heading')}
        </h2>
        <p className="mt-2 text-2xl font-semibold tracking-tight">
          {t('education.subtitle')}
        </p>
      </FadeIn>

      {/* Educación reglada */}
      <FadeIn>
        <h3 className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <HatGraduation24Regular className="size-4 text-primary" />
          {t('education.eduTitle')}
        </h3>
      </FadeIn>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {education.map((item, i) => (
          <FadeIn key={`${item.institution}-${i}`} delay={i * 0.06}>
            <Card className="h-full flex-row items-start gap-3 px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <HatGraduation24Regular className="size-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold leading-tight">{tr(item.title)}</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.institution}
                  <span className="mx-1.5">·</span>
                  {item.date}
                </p>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* Certificaciones */}
      <FadeIn>
        <h3 className="mt-12 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          <Certificate24Regular className="size-4 text-primary" />
          {t('education.certsTitle')}
        </h3>
      </FadeIn>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <FadeIn key={`${cert.title}-${i}`} delay={Math.min(i, 6) * 0.04}>
            <div className="flex h-full items-start gap-3 rounded-lg border bg-card px-4 py-3 transition-colors hover:border-primary/40">
              <CertLogo issuer={cert.issuer} />
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug">{cert.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {cert.issuer}
                  <span className="mx-1">·</span>
                  {cert.date}
                </p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t('education.verCredencial')}: ${cert.title}`}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    {t('education.verCredencial')}
                    <Open16Regular className="size-3" />
                  </a>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
