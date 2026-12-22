import { Building2, Clock, Mail, MapPin, Phone, Stethoscope } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { mailHref, siteConfig, telHref, whatsappHref } from '../../config/siteConfig'
import { PrimaryButton } from '../common/PrimaryButton'
import { SectionHeading } from '../common/SectionHeading'
import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { AppointmentForm } from '../forms/AppointmentForm'

interface ContactRowProps {
  icon: LucideIcon
  label: string
  children: ReactNode
}

function ContactRow({ icon: Icon, label, children }: ContactRowProps) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <Icon size={19} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</p>
        <div className="mt-0.5 font-semibold break-words text-navy">{children}</div>
      </div>
    </li>
  )
}

function MapPlaceholder() {
  const { mapEmbedUrl, address } = siteConfig.contact

  if (mapEmbedUrl) {
    return (
      <iframe
        title={`Map showing ${siteConfig.clinic.name}`}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-64 w-full rounded-3xl border-0 shadow-soft"
      />
    )
  }

  return (
    <div className="relative flex h-60 flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-mint to-sky text-center ring-1 ring-line/70">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgb(42_157_143_/_0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(42_157_143_/_0.08)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-coral shadow-float">
        <MapPin size={26} aria-hidden="true" />
      </span>
      <p className="relative mt-4 font-semibold text-navy">{address}</p>
      <p className="relative mt-1 max-w-xs px-4 text-xs text-muted">
        Map placeholder — replace with the clinic&apos;s verified Google Maps location.
      </p>
    </div>
  )
}

export function ContactSection() {
  const { clinic, doctor, contact, features } = siteConfig

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-pad scroll-mt-20 bg-sand">
      <div className="container-page">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact Us"
          title={
            <>
              Get in Touch or <span className="text-brand-600">Request a Visit</span>
            </>
          }
          description="Reach out to the clinic or send an appointment request, and our team will get back to you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-line/70 sm:p-8">
              <h3 className="text-xl font-bold">Clinic Details</h3>
              <ul className="mt-6 space-y-5">
                <ContactRow icon={Building2} label="Clinic">
                  {clinic.name}
                </ContactRow>
                <ContactRow icon={Stethoscope} label="Doctor">
                  {doctor.name}
                </ContactRow>
                <ContactRow icon={MapPin} label="Address">
                  {contact.address}
                </ContactRow>
                <ContactRow icon={Phone} label="Phone">
                  <a href={telHref} className="transition-colors hover:text-brand-700">
                    {contact.phoneDisplay}
                  </a>
                </ContactRow>
                <ContactRow icon={Mail} label="Email">
                  <a href={mailHref} className="transition-colors hover:text-brand-700">
                    {contact.email}
                  </a>
                </ContactRow>
                <ContactRow icon={Clock} label="Opening Hours">
                  {contact.openingHours.map((slot) => (
                    <span key={slot.days} className="block font-medium">
                      {slot.days}: <span className="text-muted">{slot.hours}</span>
                    </span>
                  ))}
                </ContactRow>
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton size="md" href={telHref} leftSection={<Phone size={17} />} className="flex-1">
                  Call Now
                </PrimaryButton>
                {features.showWhatsAppButton && (
                  <PrimaryButton
                    size="md"
                    variant="secondary"
                    href={whatsappHref}
                    external
                    leftSection={<WhatsAppIcon size={18} />}
                    className="flex-1 text-[#1f9d55] hover:text-[#178246]"
                  >
                    WhatsApp
                  </PrimaryButton>
                )}
              </div>
            </div>
            <MapPlaceholder />
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-card ring-1 ring-line/70 sm:p-9">
            <h3 className="text-2xl font-extrabold">Request an Appointment</h3>
            <p className="mt-2 mb-7 text-sm text-muted">
              Fill in the details below. Fields marked <span className="text-coral">*</span> are required.
            </p>
            <AppointmentForm idPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  )
}
