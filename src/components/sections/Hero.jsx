import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown24Regular } from '@fluentui/react-icons'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { ResumeViewer } from '@/components/ResumeViewer'
import { SocialLinks } from '@/components/SocialLinks'
import { useLanguage } from '@/i18n/LanguageProvider'
import { profile } from '@/data/portfolio'

const CYBER_CLIP = 'polygon(26px 0, calc(100% - 26px) 0, 100% 26px, 100% calc(100% - 26px), calc(100% - 26px) 100%, 26px 100%, 0 calc(100% - 26px), 0 26px)'

function NodeDot({ accent = 'primary' }) {
  const isCyber = accent === 'cyber'
  return (
    <span
      className={cn(
        'flex size-3.5 items-center justify-center rounded-full border-2 bg-background shadow-[0_0_10px_2px]',
        isCyber
          ? 'border-cyber shadow-cyber/50'
          : 'border-primary shadow-primary/50',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          isCyber ? 'bg-cyber' : 'bg-primary',
        )}
      />
    </span>
  )
}

function CyberPhoto() {
  const [failed, setFailed] = useState(false)
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="relative mx-auto aspect-square w-64 sm:w-72 lg:w-[22rem]">
      {/* Resplandor de neón */}
      <div
        aria-hidden
        className="absolute inset-3 scale-105 bg-primary/40 blur-2xl"
        style={{ clipPath: CYBER_CLIP }}
      />
      {/* Marco de acento exterior (degradado amarillo → rojo, cyberpunk) */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-cyber via-primary to-primary"
        style={{ clipPath: CYBER_CLIP }}
      />
      {/* Separación oscura (línea de marco) */}
      <div
        aria-hidden
        className="absolute inset-[4px] bg-background"
        style={{ clipPath: CYBER_CLIP }}
      />
      {/* Foto */}
      <div
        className="absolute inset-[7px] overflow-hidden"
        style={{ clipPath: CYBER_CLIP }}
      >
        {failed ? (
          <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary/20 to-muted text-6xl font-semibold text-primary">
            {initials}
          </div>
        ) : (
          <img
            src={profile.avatar}
            alt={profile.name}
            className="size-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>

      {/* Conectores estilo n8n (líneas + nodos), rojo y amarillo */}
      <div
        aria-hidden
        className="absolute right-0 top-[15%] flex translate-x-[85%] items-center"
      >
        <span className="h-0.5 w-7 bg-gradient-to-r from-primary/10 to-primary" />
        <NodeDot />
      </div>
      <div
        aria-hidden
        className="absolute right-0 top-[72%] flex translate-x-[85%] items-center"
      >
        <span className="h-0.5 w-5 bg-gradient-to-r from-cyber/10 to-cyber" />
        <NodeDot accent="cyber" />
      </div>
      <div
        aria-hidden
        className="absolute left-0 top-[58%] flex -translate-x-[85%] flex-row-reverse items-center"
      >
        <span className="h-0.5 w-7 bg-gradient-to-l from-primary/10 to-primary" />
        <NodeDot />
      </div>
    </div>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Hero() {
  const { t, tr } = useLanguage()
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* Cuadrícula sutil de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_50%,transparent_100%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, color-mix(in srgb, currentColor 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, currentColor 8%, transparent) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />
      {/* Resplandor de acento */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Columna de texto */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.p
            variants={item}
            className="text-lg font-medium text-muted-foreground"
          >
            {t('hero.greeting')}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 text-balance text-5xl font-bold tracking-tight sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-3 text-2xl font-semibold tracking-tight text-muted-foreground sm:text-3xl"
          >
            {t('hero.roleConnector')}{' '}
            <span className="text-primary">{tr(profile.role)}</span>
          </motion.h2>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-md text-pretty text-muted-foreground lg:mx-0"
          >
            {tr(profile.tagline)}
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <SocialLinks className="justify-center lg:justify-start" />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <ResumeViewer />
            <Button asChild size="lg" variant="ghost">
              <a href="#proyectos">
                {t('hero.verProyectos')}
                <ArrowDown24Regular className="size-4" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Columna de la foto */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-first lg:order-last"
        >
          <CyberPhoto />
        </motion.div>
      </div>
    </section>
  )
}
