import { useState } from 'react'
import { services } from '../../data/services'
import { useAppointment } from '../../hooks/useAppointment'
import type { Service } from '../../types'
import { SectionHeading } from '../common/SectionHeading'
import { ServiceCard } from '../common/ServiceCard'
import { ServiceDetailsModal } from '../modals/ServiceDetailsModal'

export function ServicesSection() {
  const [selected, setSelected] = useState<Service | null>(null)
  const { openAppointment } = useAppointment()

  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad relative scroll-mt-20 bg-cream">
      <div aria-hidden="true" className="pointer-events-none absolute top-24 -left-24 h-72 w-72 rounded-full bg-mint/70 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          id="services-heading"
          eyebrow="Our Services"
          title={
            <>
              Complete Care for Your <span className="text-brand-600">Little Ones</span>
            </>
          }
          description="Thoughtful healthcare support for every stage of childhood."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onLearnMore={setSelected} />
          ))}
        </div>
      </div>

      <ServiceDetailsModal
        service={selected}
        onClose={() => setSelected(null)}
        onBook={(service) => {
          setSelected(null)
          openAppointment(service.id)
        }}
      />
    </section>
  )
}
