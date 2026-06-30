import { Wrench24Regular } from '@fluentui/react-icons'

import { FadeIn } from '@/components/FadeIn'
import { getTech } from '@/lib/TechIcons'
import { useLanguage } from '@/i18n/LanguageProvider'
import { skills } from '@/data/portfolio'

function SkillCard({ skill }) {
  const { t } = useLanguage()
  const { Icon, color } = getTech(skill.icon)
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-sm transition-colors hover:border-primary/50">
      <div
        className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted"
        style={{ color }}
      >
        <Icon className="size-6" />
      </div>
      <div className="min-w-0">
        <p className="whitespace-nowrap font-medium leading-none">
          {skill.name}
        </p>
        <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">
          {t(`cat.${skill.category}`)}
        </p>
      </div>
    </div>
  )
}

function MarqueeRow({ items, reverse }) {
  const track = [...items, ...items]
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
      <div
        className={`flex gap-3 py-1 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
      >
        {track.map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  const { t } = useLanguage()

  const rows = [[], [], []]
  skills.forEach((skill, i) => rows[i % 3].push(skill))

  return (
    <section id="skills" className="py-10">
      <FadeIn className="mx-auto max-w-6xl px-6">
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Wrench24Regular className="size-4" />
          {t('skills.heading')}
        </h2>
        <p className="mt-2 text-2xl font-semibold tracking-tight">
          {t('skills.subtitle')}
        </p>
      </FadeIn>

      <div className="marquee-group mx-auto mt-8 flex max-w-6xl flex-col gap-3 px-6">
        <MarqueeRow items={rows[0]} />
        <MarqueeRow items={rows[1]} reverse />
        <MarqueeRow items={rows[2]} />
      </div>
    </section>
  )
}
