import { Drawer } from '@mantine/core'
import { CalendarCheck, ChevronRight, Clock, Phone } from 'lucide-react'
import { siteConfig, telHref } from '../../config/siteConfig'
import { navigation } from '../../data/navigation'
import { scrollToSection } from '../../lib/scroll'
import type { SectionId } from '../../types'
import { Logo } from '../common/Logo'
import { PrimaryButton } from '../common/PrimaryButton'

interface MobileMenuProps {
  opened: boolean
  onClose: () => void
  activeSection: SectionId
  onBook: () => void
}

export function MobileMenu({ opened, onClose, activeSection, onBook }: MobileMenuProps) {
  const navigate = (sectionId: SectionId) => {
    onClose()
    window.setTimeout(() => scrollToSection(sectionId), 220)
  }

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="min(88vw, 360px)"
      padding="lg"
      title={<Logo onClick={() => navigate('home')} />}
      closeButtonProps={{ 'aria-label': 'Close menu' }}
      classNames={{ content: 'bg-cream', header: 'bg-cream border-b border-line', body: 'pt-5' }}
    >
      <nav aria-label="Mobile navigation">
        <ul className="space-y-1.5">
          {navigation.map((item) => {
            const isActive = activeSection === item.sectionId
            return (
              <li key={item.sectionId}>
                <a
                  href={`#${item.sectionId}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(item.sectionId)
                  }}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-semibold transition-colors ${
                    isActive ? 'bg-brand-600 text-white' : 'text-navy hover:bg-brand-50'
                  }`}
                >
                  {item.label}
                  <ChevronRight size={18} className={isActive ? 'text-white' : 'text-muted'} aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-6 space-y-3">
        <PrimaryButton
          fullWidth
          leftSection={<CalendarCheck size={18} />}
          onClick={() => {
            onClose()
            onBook()
          }}
        >
          Book Appointment
        </PrimaryButton>
        <PrimaryButton fullWidth variant="secondary" href={telHref} leftSection={<Phone size={18} />}>
          Call the Clinic
        </PrimaryButton>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-mint p-4 text-sm text-navy">
        <Clock size={18} className="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
        <div>
          <p className="font-semibold">Opening Hours</p>
          {siteConfig.contact.openingHours.map((slot) => (
            <p key={slot.days} className="mt-1 text-muted">
              {slot.days}: {slot.hours}
            </p>
          ))}
        </div>
      </div>
    </Drawer>
  )
}
