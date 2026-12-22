import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { mailHref, siteConfig, telHref } from '../../config/siteConfig'
import { footerQuickLinks } from '../../data/navigation'
import { services } from '../../data/services'
import { scrollToSection } from '../../lib/scroll'
import { Logo } from '../common/Logo'
import { SocialIcon } from '../common/SocialIcon'
import { PolicyModal, type PolicyType } from '../modals/PolicyModal'

const footerServiceIds = [
  'pediatric-consultation',
  'child-vaccination',
  'newborn-care',
  'growth-development',
  'wellness-checkups',
]

function FooterHeading({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-base font-bold tracking-wide text-white">{children}</h3>
}

const linkClass = 'text-sm text-brand-100/80 transition-colors hover:text-white'

const year = new Date().getFullYear()

export function Footer() {
  const [policy, setPolicy] = useState<PolicyType | null>(null)
  const { clinic, contact, doctor } = siteConfig

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(42_157_143_/_0.35),transparent_60%),radial-gradient(40%_60%_at_0%_100%,rgb(23_107_104_/_0.6),transparent_60%)]"
      />
      <div className="container-page relative pt-16 pb-8 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo inverted onClick={() => scrollToSection('home')} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/80">{clinic.description}</p>
            <p className="mt-4 font-display text-sm font-semibold text-coral">{clinic.tagline}</p>
            <div className="mt-6 flex gap-3">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  onClick={(event) => social.href === '#' && event.preventDefault()}
                  aria-label={`${social.label} (link to be added)`}
                  title={`${social.label} — link to be added`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-brand-600"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="mt-5 space-y-3">
              {footerQuickLinks.map((link) => (
                <li key={link.sectionId}>
                  <a
                    href={`#${link.sectionId}`}
                    className={linkClass}
                    onClick={(event) => {
                      event.preventDefault()
                      scrollToSection(link.sectionId)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Our Services</FooterHeading>
            <ul className="mt-5 space-y-3">
              {services
                .filter((service) => footerServiceIds.includes(service.id))
                .map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className={linkClass}
                      onClick={(event) => {
                        event.preventDefault()
                        scrollToSection('services')
                      }}
                    >
                      {service.shortTitle}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <a href={telHref} className={linkClass}>
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={17} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <a href={mailHref} className={linkClass}>
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <span className="text-brand-100/80">{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-brand-300" aria-hidden="true" />
                <span className="text-brand-100/80">
                  {contact.openingHours.map((slot) => (
                    <span key={slot.days} className="block">
                      {slot.days}: {slot.hours}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-2xl bg-white/5 px-5 py-4 text-xs leading-relaxed text-brand-100/70 ring-1 ring-white/10">
          <strong className="font-semibold text-brand-100">Medical disclaimer:</strong> Content on this website is
          for general information only and does not replace professional medical advice. Please consult{' '}
          {doctor.name} for guidance specific to your child. In an emergency, contact your nearest emergency
          service.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 pb-16 text-xs text-brand-100/70 md:flex-row md:pr-20 md:pb-0">
          <p>
            © {year} {clinic.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button type="button" className="transition-colors hover:text-white" onClick={() => setPolicy('privacy')}>
              Privacy Policy
            </button>
            <button type="button" className="transition-colors hover:text-white" onClick={() => setPolicy('terms')}>
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              className="transition-colors hover:text-white"
              onClick={() => setPolicy('disclaimer')}
            >
              Medical Disclaimer
            </button>
          </div>
        </div>
      </div>
      <PolicyModal policy={policy} onClose={() => setPolicy(null)} />
    </footer>
  )
}
