import { ArrowRight } from 'lucide-react'
import type { Service } from '../../types'
import { IconBadge } from './IconBadge'

interface ServiceCardProps {
  service: Service
  onLearnMore: (service: Service) => void
}

export function ServiceCard({ service, onLearnMore }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:ring-brand-100 sm:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-brand-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <IconBadge icon={service.icon} tone={service.tone} size="lg" className="relative" />
      <h3 className="relative mt-6 text-xl font-bold">{service.title}</h3>
      <p className="relative mt-3 flex-1 leading-relaxed text-muted">{service.description}</p>
      <button
        type="button"
        onClick={() => onLearnMore(service)}
        className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn More
        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </article>
  )
}
