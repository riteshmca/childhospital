import { Apple, Baby, ClipboardCheck, Stethoscope, Syringe, TrendingUp } from 'lucide-react'
import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'pediatric-consultation',
    title: 'Pediatric Consultation',
    shortTitle: 'Pediatric Consultation',
    description: 'Child health consultations and general healthcare guidance.',
    details: [
      'Unhurried consultations focused on your child',
      'Discussion of common childhood health concerns',
      'Clear explanations so parents feel informed',
    ],
    icon: Stethoscope,
    tone: 'teal',
  },
  {
    id: 'child-vaccination',
    title: 'Child Vaccination',
    shortTitle: 'Child Vaccination',
    description: 'Vaccination guidance and immunization support for children.',
    details: [
      'Age-appropriate immunization discussions with the doctor',
      'Guidance on keeping vaccination records up to date',
      'A calm, child-friendly vaccination experience',
    ],
    icon: Syringe,
    tone: 'sky',
  },
  {
    id: 'newborn-care',
    title: 'Newborn & Infant Care',
    shortTitle: 'Newborn Care',
    description: "Healthcare support during your baby's early growth stages.",
    details: [
      'Support for new parents during the first months',
      'Routine newborn and infant check-ins',
      'Space to ask questions about everyday baby care',
    ],
    icon: Baby,
    tone: 'coral',
  },
  {
    id: 'growth-development',
    title: 'Growth & Development',
    shortTitle: 'Growth Monitoring',
    description: 'Monitoring of important childhood growth and development milestones.',
    details: [
      'Periodic growth tracking over time',
      'Discussion of developmental milestones',
      'Guidance on when follow-up may be helpful',
    ],
    icon: TrendingUp,
    tone: 'mint',
  },
  {
    id: 'nutrition-guidance',
    title: 'Nutrition Guidance',
    shortTitle: 'Nutrition Guidance',
    description: 'General nutrition guidance to support healthy childhood habits.',
    details: [
      'General guidance on balanced eating habits',
      'Support for picky-eating conversations',
      'Practical tips that fit family routines',
    ],
    icon: Apple,
    tone: 'butter',
  },
  {
    id: 'wellness-checkups',
    title: 'Child Wellness Checkups',
    shortTitle: 'Child Wellness',
    description: 'Routine health checkups and preventive care guidance.',
    details: [
      'Routine wellness visits at different ages',
      'Preventive care conversations',
      'A friendly environment that puts children at ease',
    ],
    icon: ClipboardCheck,
    tone: 'teal',
  },
]

export const serviceOptions = [
  ...services.map((service) => ({ value: service.id, label: service.title })),
  { value: 'other', label: 'Other / Not sure' },
]
