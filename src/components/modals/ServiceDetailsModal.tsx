import { Modal } from '@mantine/core'
import { CalendarCheck, CircleCheck } from 'lucide-react'
import type { Service } from '../../types'
import { IconBadge } from '../common/IconBadge'
import { PrimaryButton } from '../common/PrimaryButton'

interface ServiceDetailsModalProps {
  service: Service | null
  onClose: () => void
  onBook: (service: Service) => void
}

export function ServiceDetailsModal({ service, onClose, onBook }: ServiceDetailsModalProps) {
  return (
    <Modal
      opened={service !== null}
      onClose={onClose}
      size={520}
      padding="xl"
      title={
        service && (
          <span className="flex items-center gap-4">
            <IconBadge icon={service.icon} tone={service.tone} />
            <span className="font-display text-xl font-extrabold text-navy">{service.title}</span>
          </span>
        )
      }
      classNames={{ header: 'pb-2', close: 'rounded-full' }}
    >
      {service && (
        <div>
          <p className="leading-relaxed text-muted">{service.description}</p>
          <ul className="mt-5 space-y-3">
            {service.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-sm text-navy">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                {detail}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-2xl bg-sand px-4 py-3 text-xs leading-relaxed text-muted">
            Information shown here is general. The doctor will advise what is appropriate for your child during
            the consultation.
          </p>
          <PrimaryButton
            fullWidth
            className="mt-6"
            leftSection={<CalendarCheck size={18} />}
            onClick={() => onBook(service)}
          >
            Book for {service.shortTitle}
          </PrimaryButton>
        </div>
      )}
    </Modal>
  )
}
