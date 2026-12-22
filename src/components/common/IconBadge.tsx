import type { LucideIcon } from 'lucide-react'
import type { AccentTone } from '../../types'
import { toneClasses } from './tones'

interface IconBadgeProps {
  icon: LucideIcon
  tone?: AccentTone
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: { box: 'h-10 w-10 rounded-xl', icon: 18 },
  md: { box: 'h-12 w-12 rounded-2xl', icon: 22 },
  lg: { box: 'h-16 w-16 rounded-2xl', icon: 28 },
}

export function IconBadge({ icon: Icon, tone = 'teal', size = 'md', className = '' }: IconBadgeProps) {
  const toneClass = toneClasses[tone]
  const sizeClass = sizes[size]

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ring-1 ${toneClass.surface} ${toneClass.icon} ${toneClass.ring} ${sizeClass.box} ${className}`}
      aria-hidden="true"
    >
      <Icon size={sizeClass.icon} strokeWidth={1.9} />
    </span>
  )
}
