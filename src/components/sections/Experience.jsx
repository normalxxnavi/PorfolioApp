import { Briefcase24Regular } from '@fluentui/react-icons'

import { FadeIn } from '@/components/FadeIn'
import { TechChip } from '@/components/TechChip'
import { ExpandableText } from '@/components/ExpandableText'
import { EntityLogo } from '@/components/EntityLogo'
import { useLanguage } from '@/i18n/LanguageProvider'
import { experience } from '@/data/portfolio'

export function Experience() {
  const { t, tr } = useLanguage()

  return (
    <section id="experiencia" className="mx-auto max-w-3xl px-6 py-10">
      <FadeIn>
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Briefcase24Regular className="size-4" />
          {t('experience.heading')}
        </h2>
        <p className="mt-2 text-2xl font-semibold tracking-tight">
          {t('experience.subtitle')}
        </p>
      </FadeIn>

      {/* Línea de tiempo */}
      <div className="mt-10 flex flex-col gap-16 border-l border-dashed pl-8">
        {experience.map((job, i) => (
          <FadeIn key={`${job.company}-${i}`} delay={i * 0.06}>
            <div className="relative">
              {/* Punto */}
              <span className="absolute -left-[41px] top-1 flex size-5 items-center justify-center rounded-full border-2 border-background bg-primary ring-4 ring-primary/15">
                {job.current && (
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/60" />
                )}
              </span>

              <div className="flex items-start gap-3">
                <EntityLogo name={job.company} logo={job.logo} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold leading-tight">
                      {tr(job.role)}
                    </h3>
                    <span className="rounded-full border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {tr(job.date)}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-medium text-primary">
                    {job.company}
                    <span className="font-normal text-muted-foreground">
                      {' · '}
                      {tr(job.setup)}
                    </span>
                  </div>
                </div>
              </div>

              <ExpandableText text={tr(job.description)} className="mt-3" />

              {job.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <TechChip key={tag} tech={tag} />
                  ))}
                </div>
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
