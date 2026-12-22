import { Burger } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { CalendarCheck } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useAppointment } from '../../hooks/useAppointment'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { scrollToTop } from '../../lib/scroll'
import { Logo } from '../common/Logo'
import { PrimaryButton } from '../common/PrimaryButton'
import { MobileMenu } from './MobileMenu'
import { Navbar } from './Navbar'

const sectionIds = navigation.map((item) => item.sectionId)

export function Header() {
  const scrolled = useScrollPosition() > 12
  const activeSection = useActiveSection(sectionIds)
  const [menuOpened, menu] = useDisclosure(false)
  const { openAppointment } = useAppointment()

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 shadow-[0_8px_30px_-18px_rgb(33_53_71_/_0.35)] backdrop-blur-lg'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-800 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <div
        className={`container-page flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? 'h-[72px]' : 'h-20 lg:h-24'
        }`}
      >
        <Logo onClick={scrollToTop} />
        <Navbar activeSection={activeSection} />
        <div className="flex items-center gap-2">
          <PrimaryButton
            size="md"
            className="hidden sm:inline-flex"
            leftSection={<CalendarCheck size={17} />}
            onClick={() => openAppointment()}
          >
            Book Appointment
          </PrimaryButton>
          <Burger
            opened={menuOpened}
            onClick={menu.toggle}
            size="sm"
            color="#213547"
            aria-label={menuOpened ? 'Close navigation menu' : 'Open navigation menu'}
            className="h-11 w-11 rounded-xl bg-white shadow-soft ring-1 ring-line xl:hidden"
          />
        </div>
      </div>
      <MobileMenu
        opened={menuOpened}
        onClose={menu.close}
        activeSection={activeSection}
        onBook={() => openAppointment()}
      />
    </header>
  )
}
