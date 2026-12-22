import { Sprout } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'

interface LogoProps {
  inverted?: boolean
  onClick?: () => void
}

export function Logo({ inverted = false, onClick }: LogoProps) {
  return (
    <a
      href="#home"
      onClick={(event) => {
        if (!onClick) return
        event.preventDefault()
        onClick()
      }}
      className="group flex items-center gap-3 rounded-xl"
      aria-label={`${siteConfig.clinic.name} — back to top`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-glow transition-transform duration-300 group-hover:-rotate-6 ${
          inverted ? 'bg-white text-brand-700' : 'bg-gradient-to-br from-brand-500 to-brand-800 text-white'
        }`}
      >
        <Sprout size={24} strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${inverted ? 'text-white' : 'text-navy'}`}
        >
          {siteConfig.clinic.shortName}
        </span>
        <span className={`mt-1 text-[11px] font-medium ${inverted ? 'text-brand-100' : 'text-muted'}`}>
          {siteConfig.clinic.subtitle}
        </span>
      </span>
    </a>
  )
}
