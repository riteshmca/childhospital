import { Info, NotebookPen, Syringe } from 'lucide-react'
import { vaccinationCards } from '../../data/content'
import { images } from '../../data/images'
import { useAppointment } from '../../hooks/useAppointment'
import { IconBadge } from '../common/IconBadge'
import { PrimaryButton } from '../common/PrimaryButton'
import { SmartImage } from '../common/SmartImage'

export function VaccinationSection() {
  const { openAppointment } = useAppointment()

  return (
    <section id="vaccination" aria-labelledby="vaccination-heading" className="scroll-mt-20 bg-cream py-6 lg:py-10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sky via-[#eef9fb] to-mint px-6 py-14 ring-1 ring-[#d9ecf3] sm:px-10 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/60" />
            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brand-100/50" />
            <div className="dot-pattern absolute top-10 left-1/2 h-32 w-32 rounded-3xl opacity-70" />
          </div>

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <span className="eyebrow bg-white">
                <Syringe size={15} aria-hidden="true" />
                Child Vaccination
              </span>
              <h2
                id="vaccination-heading"
                className="mt-5 text-3xl leading-[1.15] font-extrabold text-balance sm:text-4xl lg:text-[2.75rem]"
              >
                Protecting Little Smiles, <span className="text-brand-700">One Vaccination at a Time.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Get guidance about your child&apos;s vaccination journey and discuss age-appropriate immunization
                with our doctor.
              </p>
              <div className="mt-8">
                <PrimaryButton
                  leftSection={<Syringe size={19} />}
                  onClick={() => openAppointment('child-vaccination')}
                  className="w-full sm:w-auto"
                >
                  Book Vaccination Consultation
                </PrimaryButton>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] bg-white p-2 shadow-card">
                <SmartImage
                  image={images.vaccination}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="aspect-[4/3] w-full rounded-[1.6rem] object-[65%_center]"
                />
              </div>
              <div className="absolute -bottom-6 left-4 flex max-w-[260px] items-start gap-3 rounded-2xl bg-white p-4 shadow-float ring-1 ring-line/60 sm:-left-8">
                <IconBadge icon={NotebookPen} tone="butter" size="sm" />
                <p className="text-xs leading-relaxed text-muted">
                  <span className="block text-sm font-bold text-navy">Bring the vaccination card</span>
                  It helps the doctor review your child&apos;s record at each visit.
                </p>
              </div>
            </div>
          </div>

          <ul className="relative mt-16 grid gap-5 md:grid-cols-3">
            {vaccinationCards.map((card) => (
              <li
                key={card.title}
                className="group rounded-3xl bg-white/85 p-6 shadow-soft ring-1 ring-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card"
              >
                <IconBadge icon={card.icon} tone={card.tone} />
                <h3 className="mt-5 text-lg font-bold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.description}</p>
              </li>
            ))}
          </ul>

          <p className="relative mt-8 flex items-start gap-3 rounded-2xl bg-white/70 px-5 py-4 text-sm leading-relaxed text-navy/80 ring-1 ring-white">
            <Info size={18} className="mt-0.5 shrink-0 text-brand-700" aria-hidden="true" />
            Vaccination schedules and recommendations should be confirmed with the doctor based on the child&apos;s
            age and individual health needs.
          </p>
        </div>
      </div>
    </section>
  )
}
