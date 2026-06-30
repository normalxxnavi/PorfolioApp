import { useState } from 'react'
import { Rocket24Regular } from '@fluentui/react-icons'

export function EntityLogo({ name, logo, variant = 'initial' }) {
  const [failed, setFailed] = useState(false)
  const initial = name?.trim()?.[0]?.toUpperCase() ?? '?'

  if (logo && !failed) {
    return (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="size-11 shrink-0 rounded-lg border bg-white object-contain p-1.5"
      />
    )
  }

  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border bg-muted font-semibold text-primary">
      {variant === 'project' ? (
        <Rocket24Regular className="size-5" />
      ) : (
        initial
      )}
    </span>
  )
}
