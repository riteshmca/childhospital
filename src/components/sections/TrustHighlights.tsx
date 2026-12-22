import { trustHighlights } from '../../data/content'
import { IconBadge } from '../common/IconBadge'

export function TrustHighlights() {
  return (
    <section
      aria-label="Clinic highlights"
      className="relative z-10 -mt-12 bg-[linear-gradient(transparent_3rem,var(--color-sand)_3rem)] lg:-mt-16 lg:bg-[linear-gradient(transparent_4rem,var(--color-sand)_4rem)]"
    >
      <div className="container-page">
        <ul className="grid gap-px overflow-hidden rounded-[2rem] bg-line/70 shadow-card ring-1 ring-line/70 sm:grid-cols-2 lg:grid-cols-4">
          {trustHighlights.map((item) => (
            <li
              key={item.title}
              className="group flex items-start gap-4 bg-white p-6 transition-colors duration-300 hover:bg-cream lg:flex-col lg:p-7 xl:flex-row"
            >
              <IconBadge
                icon={item.icon}
                tone={item.tone}
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <h3 className="text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
