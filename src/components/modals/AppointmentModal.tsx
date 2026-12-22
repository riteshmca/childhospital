import { Modal } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { CalendarHeart } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { AppointmentForm } from '../forms/AppointmentForm'

interface AppointmentModalProps {
  opened: boolean
  onClose: () => void
  initialService?: string
}

export function AppointmentModal({ opened, onClose, initialService }: AppointmentModalProps) {
  const isMobile = useMediaQuery('(max-width: 640px)')

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size={680}
      fullScreen={isMobile}
      radius={isMobile ? 0 : 'xl'}
      padding={0}
      withCloseButton={false}
      aria-labelledby="appointment-modal-title"
      classNames={{ content: 'overflow-hidden', body: 'p-0' }}
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-700 to-brand-900 px-6 pt-7 pb-6 text-white sm:px-8">
        <span aria-hidden="true" className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-white/10" />
        <span aria-hidden="true" className="absolute right-16 -bottom-12 h-24 w-24 rounded-full bg-coral/30" />
        <Modal.CloseButton
          aria-label="Close appointment form"
          className="absolute! top-4 right-4 rounded-full bg-white/15 text-white hover:bg-white/25"
        />
        <div className="relative flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <CalendarHeart size={24} aria-hidden="true" />
          </span>
          <div>
            <h2 id="appointment-modal-title" className="text-xl font-extrabold text-white sm:text-2xl">
              Book an Appointment
            </h2>
            <p className="mt-1 text-sm text-brand-100">
              Request a consultation at {siteConfig.clinic.shortName}. Fields marked * are required.
            </p>
          </div>
        </div>
      </div>
      <div className="px-6 py-6 sm:px-8 sm:py-7">
        <AppointmentForm idPrefix="modal" initialService={initialService} submitLabel="Submit Request" onSuccess={onClose} />
      </div>
    </Modal>
  )
}
