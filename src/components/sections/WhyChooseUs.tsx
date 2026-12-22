import { HeartHandshake } from 'lucide-react'
import { whyChooseUs } from '../../data/content'
import { images } from '../../data/images'
import { IconBadge } from '../common/IconBadge'
import { SectionHeading } from '../common/SectionHeading'
import { SmartImage } from '../common/SmartImage'

export function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="section-pad scroll-mt-20 bg-cream">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div aria-hidden="true" className="absolute -top-5 -left-5 h-[70%] w-[70%] rounded-[2.5rem] bg-coral-soft" />
          <div aria-hidden="true" className="absolute -right-5 -bottom-5 h-[60%] w-[60%] rounded-[2.5rem] bg-mint" />
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-card">
            <SmartImage
              image={images.consultation}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="aspect-[5/4.4] w-full"
            />
          </div>
          <div className="absolute right-4 -bottom-7 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-float ring-1 ring-line/60 sm:right-10">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-coral to-[#f5826a] text-white">
              <HeartHandshake size={20} aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-navy">Parents as partners</p>
              <p className="mt-0.5 text-xs text-muted">in every care decision</p>
            </div>
          </div>
        </div>

        <div className="pt-4 lg:pt-0">
          <SectionHeading
            id="why-heading"
            align="left"
            eyebrow="Why Choose Us"
            title={
              <>
                Why Parents <span className="text-brand-600">Choose Our Care</span>
              </>
            }
            description="A calm, caring experience for children — and clear, reassuring communication for parents."
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <li
                key={item.title}
                className="group rounded-3xl bg-white p-6 shadow-soft ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <IconBadge icon={item.icon} tone={item.tone} />
                <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
