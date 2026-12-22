import { processSteps } from '../../data/content'
import { SectionHeading } from '../common/SectionHeading'

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="section-pad scroll-mt-20 bg-sand">
      <div className="container-page">
        <SectionHeading
          id="how-heading"
          eyebrow="How It Works"
          title={
            <>
              Your Child&apos;s Care, <span className="text-brand-600">Made Simple.</span>
            </>
          }
          description="Three easy steps from your first call to personalized guidance."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-10 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand-200 md:block"
          />
          {processSteps.map(({ step, title, description, icon: Icon }) => (
            <li key={step} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <span className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white text-brand-700 shadow-card ring-1 ring-line/70">
                  <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 text-sm font-bold text-white ring-4 ring-sand">
                  {step}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold">{title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
