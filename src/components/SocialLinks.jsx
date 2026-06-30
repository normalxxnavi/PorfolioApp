import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

import { cn } from '@/lib/utils'
import { Tip } from '@/components/ui/Tooltip'
import { profile } from '@/data/portfolio'

const links = [
  { label: 'GitHub', href: profile.social.github, Icon: FaGithub, color: null },
  {
    label: 'LinkedIn',
    href: profile.social.linkedin,
    Icon: FaLinkedin,
    color: '#0A66C2',
  },
  { label: 'Twitter', href: profile.social.twitter, Icon: FaXTwitter, color: null },
].filter((link) => link.href)

export function SocialLinks({ className, itemClassName, iconClassName }) {
  if (links.length === 0) return null
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {links.map(({ label, href, Icon, color }) => (
        <Tip key={label} label={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            style={color ? { color } : undefined}
            className={cn(
              'flex size-11 items-center justify-center rounded-full border text-foreground transition-all hover:-translate-y-0.5 hover:border-current hover:shadow-md',
              itemClassName,
            )}
          >
            <Icon className={cn('size-5', iconClassName)} />
          </a>
        </Tip>
      ))}
    </div>
  )
}
