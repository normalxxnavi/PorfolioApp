import { getTech } from '@/lib/TechIcons'

export function TechChip({ tech }) {
  const { Icon, color, label } = getTech(tech)
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2 py-1 text-xs font-medium">
      <Icon className="size-3.5" style={{ color }} />
      {label}
    </span>
  )
}
