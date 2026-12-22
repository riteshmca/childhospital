import type { SiteConfig } from '../types'

/**
 * Central clinic configuration.
 * Replace every value in [square brackets] with verified clinic information before going live.
 * Phone / WhatsApp numbers below are non-functional placeholders (all zeros).
 */
export const siteConfig: SiteConfig = {
  clinic: {
    name: 'Little Sprouts Pediatric & Vaccination Clinic',
    shortName: 'Little Sprouts',
    subtitle: 'Pediatric & Vaccination Clinic',
    tagline: 'Small Steps, Healthy Futures.',
    supportingTagline: 'Compassionate care for every little milestone.',
    description:
      'A warm, child-friendly pediatric clinic offering consultations, vaccination guidance, newborn care and growth & development support for families.',
  },
  doctor: {
    name: 'Dr. [Doctor Name]',
    qualification: '[Qualification]',
    specialization: '[Specialization]',
    experience: '[Experience]',
    introduction:
      "Every child deserves gentle attention and thoughtful healthcare. Our approach focuses on understanding each child's needs while helping parents make informed decisions about their child's health.",
  },
  contact: {
    address: '[Clinic Address]',
    phoneDisplay: '[Phone Number]',
    phoneE164: '+910000000000',
    whatsappNumber: '910000000000',
    whatsappMessage: "Hello, I would like to enquire about a consultation for my child.",
    email: '[Email Address]',
    emailHref: 'clinic@example.com',
    openingHours: [
      { days: 'Monday – Saturday', hours: '[Clinic Timings]' },
      { days: 'Sunday', hours: '[Clinic Timings]' },
    ],
    mapEmbedUrl: '',
  },
  socials: [
    { label: 'Facebook', platform: 'facebook', href: '#' },
    { label: 'Instagram', platform: 'instagram', href: '#' },
    { label: 'YouTube', platform: 'youtube', href: '#' },
  ],
  features: {
    showTestimonials: true,
    showWhatsAppButton: true,
  },
}

export const telHref = `tel:${siteConfig.contact.phoneE164}`

export const mailHref = `mailto:${siteConfig.contact.emailHref}`

export const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.contact.whatsappMessage,
)}`
