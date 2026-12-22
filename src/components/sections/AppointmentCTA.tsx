import { CalendarCheck, Phone, Sprout } from 'lucide-react'
import { siteConfig, telHref } from '../../config/siteConfig'
import { useAppointment } from '../../hooks/useAppointment'
import { PrimaryButton } from '../common/PrimaryButton'

export function AppointmentCTA() {
  const { openAppointment } = useAppointment()

  return (
    <section aria-labelledby="cta-heading" className="bg-sand pb-6 lg:pb-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-16 text-center shadow-card sm:px-12 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-white/10" />
            <div className="absolute -right-20 -bottom-28 h-80 w-80 rounded-full bg-white/10" />
            <div className="absolute top-12 right-[12%] h-14 w-14 rounded-full bg-coral shadow-lg" />
            <div className="absolute bottom-14 left-[10%] h-9 w-9 rounded-full bg-butter shadow-lg" />
            <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255_/_0.12)_1px,transparent_1px)] [background-size:22px_22px]" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
              <Sprout size={28} aria-hidden="true" />
            </span>
            <h2
              id="cta-heading"
              className="mt-6 text-3xl leading-tight font-extrabold text-balance text-white sm:text-4xl lg:text-5xl"
            >
              Let&apos;s Make Your Child&apos;s Health a Priority.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-100 sm:text-lg">
              Take the next step towards thoughtful and compassionate healthcare for your little one.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton variant="light" leftSection={<CalendarCheck size={19} />} onClick={() => openAppointment()}>
                Book an Appointment
              </PrimaryButton>
              <PrimaryButton
                variant="outline-light"
                href={telHref}
                leftSection={<Phone size={18} />}
                aria-label={`Call the clinic at ${siteConfig.contact.phoneDisplay}`}
              >
                Call the Clinic
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
