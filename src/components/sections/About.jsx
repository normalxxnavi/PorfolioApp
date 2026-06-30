import { Lightbulb24Regular } from '@fluentui/react-icons'

import { FadeIn } from '@/components/FadeIn'
import { useLanguage } from '@/i18n/LanguageProvider'
import { about } from '@/data/portfolio'

export function About() {
  const { t, tr } = useLanguage()
  const paragraphs = tr(about.paragraphs)

  return (
    <section id="sobre-mi" className="mx-auto max-w-3xl px-6 py-10">
      <FadeIn>
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Lightbulb24Regular className="size-4" />
          {t('about.heading')}
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
          {paragraphs.map((text, i) => (
            <p key={i} className="text-pretty">
              {text}
            </p>
          ))}
        </div>
      </FadeIn>
    </section>
  )
}
