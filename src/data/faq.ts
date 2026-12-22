import type { FaqItem } from '../types'

export const faqs: FaqItem[] = [
  {
    id: 'booking',
    question: 'How can I book a consultation for my child?',
    answer:
      'You can call the clinic during opening hours or use the appointment request form on this website. The clinic team will get in touch to confirm a suitable time.',
  },
  {
    id: 'vaccination',
    question: 'Does the clinic provide child vaccination services?',
    answer:
      "Yes, the clinic offers vaccination consultations and immunization guidance. The doctor will discuss what is appropriate based on your child's age and individual health needs.",
  },
  {
    id: 'first-visit',
    question: "What should I bring to my child's first appointment?",
    answer:
      "It helps to bring your child's vaccination card, any previous medical records or prescriptions, and a list of questions or concerns you would like to discuss.",
  },
  {
    id: 'growth-nutrition',
    question: "Can I discuss my child's growth and nutrition?",
    answer:
      'Absolutely. Growth, development and general nutrition are common topics during consultations. Please mention them when booking so enough time can be set aside.',
  },
  {
    id: 'contact',
    question: 'How can I contact the clinic?',
    answer:
      'You can reach the clinic by phone, email or WhatsApp using the details in the contact section. For any medical emergency, please contact your nearest emergency service immediately.',
  },
]
