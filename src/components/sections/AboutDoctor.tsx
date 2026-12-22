import { ArrowRight, Award, CalendarCheck, CircleCheck, GraduationCap, Stethoscope } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { doctorApproach } from '../../data/content'
import { images } from '../../data/images'
import { useAppointment } from '../../hooks/useAppointment'
import { scrollToSection } from '../../lib/scroll'
import { PrimaryButton } from '../common/PrimaryButton'
import { SmartImage } from '../common/SmartImage'

export function AboutDoctor() {
  const { openAppointment } = useAppointment()
  const { doctor } = siteConfig

  const credentials = [
    { icon: GraduationCap, label: 'Qualification', value: doctor.qualification },
    { icon: Stethoscope, label: 'Specialization', value: doctor.specialization },
    { icon: Award, label: 'Experience', value: doctor.experience },
  ]

  return (
    <section id="about" aria-labelledby="about-heading" className="section-pad scroll-mt-20 bg-sand">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-mint to-sky" />
          <div aria-hidden="true" className="dot-pattern absolute -right-8 -bottom-8 h-36 w-36 rounded-3xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-card">
            <SmartImage
              image={images.doctor}
              sizes="(min-width: 1024px) 520px, 90vw"
              className="aspect-[4/4.6] w-full object-[center_20%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/50 to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl bg-white p-4 shadow-float ring-1 ring-line/60 sm:left-auto sm:-right-6 sm:w-auto sm:translate-x-0 sm:p-5">
            <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">Child Specialist</p>
            <p className="mt-1 font-display text-lg font-extrabold">{doctor.name}</p>
            <p className="text-sm text-muted">{doctor.qualification}</p>
          </div>
        </div>

        <div className="pt-6 lg:pt-0">
          <span className="eyebrow">Meet Our Doctor</span>
          <h2 id="about-heading" className="mt-4 text-3xl leading-[1.15] font-extrabold text-balance sm:text-4xl lg:text-[2.75rem]">
            Care That Understands Every <span className="text-brand-600">Little Smile.</span>
          </h2>

          <div className="mt-7 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line/70">
            <p className="font-display text-2xl font-extrabold">{doctor.name}</p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-3">
              {credentials.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-cream p-3 ring-1 ring-line/60">
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-muted uppercase">
                    <Icon size={14} className="text-brand-600" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-7 text-base leading-relaxed text-muted sm:text-lg">{doctor.introduction}</p>

          <ul className="mt-6 space-y-3">
            {doctorApproach.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium text-navy">
                <CircleCheck size={20} className="shrink-0 text-brand-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton leftSection={<CalendarCheck size={19} />} onClick={() => openAppointment('pediatric-consultation')}>
              Book Consultation
            </PrimaryButton>
            <PrimaryButton
              variant="secondary"
              rightSection={<ArrowRight size={18} />}
              href="#why-us"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('why-us')
              }}
            >
              Know More
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  )
}
