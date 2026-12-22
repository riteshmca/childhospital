import { Quote, Star } from 'lucide-react'
import { siteConfig } from '../../config/siteConfig'
import { testimonials } from '../../data/content'
import { SectionHeading } from '../common/SectionHeading'

export function Testimonials() {
  if (!siteConfig.features.showTestimonials) return null

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="section-pad scroll-mt-20 bg-cream">
      <div className="container-page">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title={
            <>
              Kind Words from <span className="text-brand-600">Parents</span>
            </>
          }
          description="Sample testimonials shown for demonstration only. They will be replaced with genuine feedback shared by parents, with their consent."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li
              key={testimonial.id}
              className="relative flex flex-col rounded-3xl bg-white p-7 shadow-soft ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <Quote size={20} aria-hidden="true" />
                </span>
                {testimonial.isSample && (
                  <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold tracking-wide text-[#8a6a1f] uppercase">
                    Sample
                  </span>
                )}
              </div>
              <div className="mt-5 flex gap-1" aria-label="Visual rating placeholder" role="img">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} size={16} className="fill-[#f5c451] text-[#f5c451]" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-navy/85">“{testimonial.quote}”</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-mint to-sky font-display font-bold text-brand-800">
                  P
                </span>
                <div>
                  <p className="font-semibold text-navy">{testimonial.parentName}</p>
                  <p className="text-xs text-muted">{testimonial.relation}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
