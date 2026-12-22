import { Accordion } from '@mantine/core'
import { MessageCircleQuestion, Phone, Plus } from 'lucide-react'
import { siteConfig, telHref } from '../../config/siteConfig'
import { faqs } from '../../data/faq'
import { PrimaryButton } from '../common/PrimaryButton'
import { SectionHeading } from '../common/SectionHeading'

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-pad scroll-mt-20 bg-sand">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
        <div>
          <SectionHeading
            id="faq-heading"
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Frequently Asked <span className="text-brand-600">Questions</span>
              </>
            }
            description="Quick answers to common questions from parents. For advice specific to your child, please speak with the doctor."
          />
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-7 text-white shadow-card">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <MessageCircleQuestion size={24} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">Still have questions?</h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-100">
              Our clinic team is happy to help during opening hours.
            </p>
            <PrimaryButton
              variant="light"
              size="md"
              className="mt-6"
              href={telHref}
              leftSection={<Phone size={17} />}
              aria-label={`Call the clinic at ${siteConfig.contact.phoneDisplay}`}
            >
              Call the Clinic
            </PrimaryButton>
          </div>
        </div>

        <Accordion
          defaultValue={faqs[0].id}
          variant="separated"
          chevron={<Plus size={18} />}
          chevronSize={34}
          transitionDuration={250}
          classNames={{
            item: 'mb-4 rounded-3xl border-0 bg-white shadow-soft ring-1 ring-line/70 transition-shadow data-[active]:shadow-card data-[active]:ring-brand-100',
            control: 'rounded-3xl px-6 py-2 hover:bg-transparent',
            label: 'py-4 font-display text-base font-bold text-navy sm:text-lg',
            chevron:
              'h-[34px] justify-center rounded-full bg-brand-50 text-brand-700 transition-all data-[rotate]:rotate-45 data-[rotate]:transform-none data-[rotate]:bg-brand-600 data-[rotate]:text-white',
            content: 'px-6 pt-0 pb-6 leading-relaxed text-muted',
          }}
        >
          {faqs.map((faq) => (
            <Accordion.Item key={faq.id} value={faq.id}>
              <Accordion.Control>{faq.question}</Accordion.Control>
              <Accordion.Panel>{faq.answer}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
