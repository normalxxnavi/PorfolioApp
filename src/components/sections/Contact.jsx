import { Mail24Regular, Chat24Regular } from '@fluentui/react-icons'

import { FadeIn } from '@/components/FadeIn'
import { Button } from '@/components/ui/Button'
import { ResumeViewer } from '@/components/ResumeViewer'
import { useLanguage } from '@/i18n/LanguageProvider'
import { profile } from '@/data/portfolio'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contacto"
      className="mx-auto max-w-3xl px-6 py-10 text-center"
    >
      <FadeIn>
        <h2 className="flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Chat24Regular className="size-4" />
          {t('contact.heading')}
        </h2>
        <p className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {t('contact.title')}
        </p>
        <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
          {t('contact.text')}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href={`mailto:${profile.email}`}>
              <Mail24Regular className="size-4" />
              {profile.email}
            </a>
          </Button>
          <ResumeViewer />
        </div>
      </FadeIn>
    </section>
  )
}
