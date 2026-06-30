import { Open24Regular, Code24Regular, Rocket24Regular } from '@fluentui/react-icons'

import { FadeIn } from '@/components/FadeIn'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { TechChip } from '@/components/TechChip'
import { ExpandableText } from '@/components/ExpandableText'
import { EntityLogo } from '@/components/EntityLogo'
import { useLanguage } from '@/i18n/LanguageProvider'
import { projects } from '@/data/portfolio'

export function Projects() {
  const { t, tr } = useLanguage()

  return (
    <section id="proyectos" className="mx-auto max-w-5xl px-6 py-10">
      <FadeIn>
        <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary">
          <Rocket24Regular className="size-4" />
          {t('projects.heading')}
        </h2>
        <p className="mt-2 text-2xl font-semibold tracking-tight">
          {t('projects.subtitle')}
        </p>
      </FadeIn>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeIn key={project.title} delay={i * 0.08}>
            <Card className="group relative h-full gap-4 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
              {/* Línea de acento superior al hover */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-primary/30 transition-transform duration-300 group-hover:scale-x-100"
              />

              {/* Empresa + título */}
              <div className="flex items-center gap-3 px-6">
                <EntityLogo
                  name={project.company}
                  logo={project.companyLogo}
                  variant={
                    project.company === 'Proyecto personal'
                      ? 'project'
                      : 'initial'
                  }
                />
                <div className="min-w-0">
                  <h3 className="truncate font-semibold leading-tight">
                    {project.title}
                  </h3>
                  {project.company && (
                    <p className="truncate text-sm text-muted-foreground">
                      {project.company}
                    </p>
                  )}
                </div>
              </div>

              {/* Descripción (expandible) */}
              <ExpandableText text={tr(project.description)} className="px-6" />

              {/* Tecnologías */}
              <div className="flex flex-wrap gap-2 px-6">
                {project.tags.map((tag) => (
                  <TechChip key={tag} tech={tag} />
                ))}
              </div>

              {/* Acciones */}
              {(project.demoUrl || project.repoUrl) && (
                <div className="mt-auto flex gap-2 px-6">
                  {project.demoUrl && (
                    <Button asChild size="sm">
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        <Open24Regular className="size-4" />
                        {t('projects.demo')}
                      </a>
                    </Button>
                  )}
                  {project.repoUrl && (
                    <Button asChild size="sm" variant="outline">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        <Code24Regular className="size-4" />
                        {t('projects.codigo')}
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </Card>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
