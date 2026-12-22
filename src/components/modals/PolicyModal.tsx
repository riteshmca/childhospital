import { Modal } from '@mantine/core'
import { FileText } from 'lucide-react'

export type PolicyType = 'privacy' | 'terms' | 'disclaimer'

const policies: Record<PolicyType, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'This is a placeholder. The clinic’s verified privacy policy will be published here.',
      'In this website demo, forms do not send or store any personal information.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: ['This is a placeholder. The clinic’s terms and conditions will be published here.'],
  },
  disclaimer: {
    title: 'Medical Disclaimer',
    body: [
      'The information on this website is for general awareness only and is not a substitute for professional medical advice, diagnosis or treatment.',
      'Always consult the doctor regarding your child’s health. In an emergency, contact your nearest emergency service immediately.',
    ],
  },
}

interface PolicyModalProps {
  policy: PolicyType | null
  onClose: () => void
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  const content = policy ? policies[policy] : null

  return (
    <Modal
      opened={policy !== null}
      onClose={onClose}
      size={480}
      padding="xl"
      title={
        <span className="flex items-center gap-3 font-display text-lg font-extrabold text-navy">
          <FileText size={20} className="text-brand-600" aria-hidden="true" />
          {content?.title}
        </span>
      }
    >
      <div className="space-y-3 text-sm leading-relaxed text-muted">
        {content?.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Modal>
  )
}
