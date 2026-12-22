import {
  CalendarCheck,
  ClipboardList,
  FileHeart,
  HandHeart,
  HeartHandshake,
  MessageCircleHeart,
  ShieldCheck,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  TrendingUp,
  Users,
} from 'lucide-react'
import type { Highlight, ProcessStep, Testimonial } from '../types'

export const heroTrustPoints = [
  'Caring Pediatric Support',
  'Child-Focused Approach',
  'Parent-Friendly Guidance',
]

export const trustHighlights: Highlight[] = [
  {
    title: 'Child-Centered Care',
    description: 'Every visit is shaped around your child’s comfort and needs.',
    icon: Smile,
    tone: 'teal',
  },
  {
    title: 'Vaccination Guidance',
    description: 'Age-appropriate immunization discussions with the doctor.',
    icon: ShieldCheck,
    tone: 'sky',
  },
  {
    title: 'Growth Monitoring',
    description: 'Keep track of important growth and development milestones.',
    icon: TrendingUp,
    tone: 'mint',
  },
  {
    title: 'Parent Counselling',
    description: 'Clear, patient answers to the questions parents ask most.',
    icon: Users,
    tone: 'coral',
  },
]

export const doctorApproach = [
  'Gentle, unhurried consultations',
  'Clear explanations for parents',
  'Focus on prevention and wellbeing',
]

export const vaccinationCards: Highlight[] = [
  {
    title: 'Vaccination Consultation',
    description: 'Discuss your child’s vaccination needs directly with the doctor.',
    icon: Syringe,
    tone: 'teal',
  },
  {
    title: 'Immunization Guidance',
    description: 'Understand age-appropriate immunization in clear, simple terms.',
    icon: ShieldPlus,
    tone: 'sky',
  },
  {
    title: 'Vaccination Record Guidance',
    description: 'Help keeping your child’s vaccination card organised and up to date.',
    icon: FileHeart,
    tone: 'coral',
  },
]

export const whyChooseUs: Highlight[] = [
  {
    title: 'Gentle & Compassionate Approach',
    description: 'Calm, patient care that helps little ones feel safe and at ease.',
    icon: HeartHandshake,
    tone: 'coral',
  },
  {
    title: 'Child-Friendly Environment',
    description: 'A warm, welcoming clinic space designed with children in mind.',
    icon: Sparkles,
    tone: 'butter',
  },
  {
    title: 'Clear Parent Communication',
    description: 'Straightforward explanations so you always know the next step.',
    icon: MessageCircleHeart,
    tone: 'sky',
  },
  {
    title: 'Focus on Preventive Healthcare',
    description: 'Wellness visits and guidance that support healthy growth.',
    icon: HandHeart,
    tone: 'mint',
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Book an Appointment',
    description: 'Contact our clinic to request a convenient consultation.',
    icon: CalendarCheck,
  },
  {
    step: 2,
    title: 'Visit the Clinic',
    description: "Meet the doctor and discuss your child's healthcare needs.",
    icon: Stethoscope,
  },
  {
    step: 3,
    title: 'Get Personalized Guidance',
    description: "Receive appropriate guidance for your child's next healthcare steps.",
    icon: ClipboardList,
  },
]

/** Sample content for the demo only — replace with genuine, consented parent feedback. */
export const testimonials: Testimonial[] = [
  {
    id: 'sample-1',
    parentName: '[Parent Name]',
    relation: 'Parent of a toddler',
    quote:
      'Sample testimonial: The doctor took time to listen and explained everything clearly. Our child felt comfortable throughout the visit.',
    isSample: true,
  },
  {
    id: 'sample-2',
    parentName: '[Parent Name]',
    relation: 'Parent of an infant',
    quote:
      'Sample testimonial: As first-time parents we had many questions. The guidance we received was calm, patient and easy to follow.',
    isSample: true,
  },
  {
    id: 'sample-3',
    parentName: '[Parent Name]',
    relation: 'Parent of a school-age child',
    quote:
      'Sample testimonial: A warm, friendly clinic. The vaccination visit was handled gently and our questions were answered kindly.',
    isSample: true,
  },
]
