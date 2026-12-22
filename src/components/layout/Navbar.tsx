import { navigation } from '../../data/navigation'
import { scrollToSection } from '../../lib/scroll'
import type { SectionId } from '../../types'

interface NavbarProps {
  activeSection: SectionId
}

export function Navbar({ activeSection }: NavbarProps) {
  return (
    <nav aria-label="Main navigation" className="hidden xl:block">
      <ul className="flex items-center gap-1 rounded-full bg-white/60 p-1.5 ring-1 ring-line/60 backdrop-blur-sm">
        {navigation.map((item) => {
          const isActive = activeSection === item.sectionId
          return (
            <li key={item.sectionId}>
              <a
                href={`#${item.sectionId}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection(item.sectionId)
                }}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-[0_6px_16px_-8px_rgb(42_157_143_/_0.9)]'
                    : 'text-navy/80 hover:bg-brand-50 hover:text-brand-800'
                }`}
              >
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
