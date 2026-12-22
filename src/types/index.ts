import type { LucideIcon } from 'lucide-react'

export type SectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'vaccination'
  | 'why-us'
  | 'how-it-works'
  | 'testimonials'
  | 'faq'
  | 'contact'

export interface NavItem {
  label: string
  sectionId: SectionId
}

export type AccentTone = 'teal' | 'sky' | 'coral' | 'mint' | 'butter'

export interface Service {
  id: string
  title: string
  shortTitle: string
  description: string
  details: string[]
  icon: LucideIcon
  tone: AccentTone
}

export interface Highlight {
  title: string
  description: string
  icon: LucideIcon
  tone: AccentTone
}

export interface ProcessStep {
  step: number
  title: string
  description: string
  icon: LucideIcon
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface Testimonial {
  id: string
  parentName: string
  relation: string
  quote: string
  isSample: boolean
}

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
  credit: string
}

export interface OpeningHours {
  days: string
  hours: string
}

export interface SocialLink {
  label: string
  platform: 'facebook' | 'instagram' | 'youtube'
  href: string
}

export interface SiteConfig {
  clinic: {
    name: string
    shortName: string
    subtitle: string
    tagline: string
    supportingTagline: string
    description: string
  }
  doctor: {
    name: string
    qualification: string
    specialization: string
    experience: string
    introduction: string
  }
  contact: {
    address: string
    phoneDisplay: string
    phoneE164: string
    whatsappNumber: string
    whatsappMessage: string
    email: string
    emailHref: string
    openingHours: OpeningHours[]
    mapEmbedUrl: string
  }
  socials: SocialLink[]
  features: {
    showTestimonials: boolean
    showWhatsAppButton: boolean
  }
}

export interface AppointmentFormValues {
  parentName: string
  phone: string
  childName: string
  childAge: string
  service: string
  preferredDate: string
  message: string
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormValues, string>>

export interface AppointmentSubmissionResult {
  mode: 'demo' | 'live'
  reference?: string
}
