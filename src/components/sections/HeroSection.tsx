import { ArrowRight, CalendarCheck, CircleCheck, HeartPulse, ShieldCheck, Smile, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { heroTrustPoints } from '../../data/content'
import { images } from '../../data/images'
import { useAppointment } from '../../hooks/useAppointment'
import { scrollToSection } from '../../lib/scroll'
import type { AccentTone } from '../../types'
import { IconBadge } from '../common/IconBadge'
import { PrimaryButton } from '../common/PrimaryButton'
import { SmartImage } from '../common/SmartImage'

interface FloatingCardProps {
  icon: LucideIcon
  tone: AccentTone
  title: string
  subtitle: string
  className: string
}

function FloatingCard({ icon, tone, title, subtitle, className }: FloatingCardProps) {
  return (
    <div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-float ring-1 ring-white backdrop-blur-md ${className}`}
    >
      <IconBadge icon={icon} tone={tone} size="sm" />
      <div className="leading-tight">
        <p className="text-sm font-bold text-navy">{title}</p>
        <p className="mt-0.5 text-xs text-muted">{subtitle}</p>
      </div>
    </div>
  )
}

export function HeroSection() {
  const { openAppointment } = useAppointment()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-sand pt-28 pb-24 lg:pt-36 lg:pb-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-mint blur-3xl" />
        <div className="absolute top-10 -right-32 h-[560px] w-[560px] rounded-full bg-sky blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-butter/60 blur-3xl" />
        <div className="dot-pattern absolute top-32 left-[46%] hidden h-40 w-40 rounded-3xl opacity-60 lg:block" />
      </div>

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 xl:gap-16">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="eyebrow bg-white shadow-soft">
            <ShieldCheck size={15} aria-hidden="true" />
            Trusted Child Healthcare
          </span>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.5rem] leading-[1.08] font-black text-balance sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]"
          >
            Little <span className="text-brand-600">Smiles</span> Deserve the{' '}
            <span className="relative inline-block text-brand-600">
              Best Care.
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-coral/70"
              >
                <path
                  d="M2 10C40 3 110 1 218 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            Providing compassionate pediatric care, vaccination guidance and personalized healthcare support for
            your child&apos;s healthy growth and happy future.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <PrimaryButton
              leftSection={<CalendarCheck size={19} />}
              onClick={() => openAppointment()}
              className="w-full sm:w-auto"
            >
              Book an Appointment
            </PrimaryButton>
            <PrimaryButton
              variant="secondary"
              rightSection={<ArrowRight size={18} />}
              href="#services"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('services')
              }}
              className="w-full sm:w-auto"
            >
              Explore Our Services
            </PrimaryButton>
          </div>

          <ul className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 lg:justify-start">
            {heroTrustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-navy">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint text-brand-700 ring-1 ring-brand-100">
                  <CircleCheck size={15} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div aria-hidden="true">
            <div className="absolute -top-6 -right-4 h-[88%] w-[82%] rotate-3 rounded-[2.75rem] bg-gradient-to-br from-brand-200 to-brand-500 opacity-70 sm:-right-6" />
            <div className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-butter sm:h-36 sm:w-36" />
            <div className="absolute top-1/3 -right-8 hidden h-14 w-14 rounded-full bg-coral/80 sm:block" />
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2.5 shadow-card ring-1 ring-white">
            <SmartImage
              image={images.hero}
              priority
              sizes="(min-width: 1024px) 560px, 92vw"
              className="aspect-[4/4.3] w-full rounded-[2rem] object-[42%_center] sm:aspect-[5/4.6]"
            />
          </div>

          <FloatingCard
            icon={HeartPulse}
            tone="coral"
            title="Gentle Care"
            subtitle="for Little Ones"
            className="top-6 -left-3 animate-float sm:top-10 sm:-left-10"
          />
          <FloatingCard
            icon={Smile}
            tone="teal"
            title="Child Wellness"
            subtitle="Routine check-ups"
            className="top-[46%] -right-3 hidden animate-float-delayed sm:flex lg:-right-8"
          />
          <FloatingCard
            icon={ShieldCheck}
            tone="sky"
            title="Vaccination Support"
            subtitle="Guidance for every age"
            className="-bottom-6 left-4 animate-float-delayed sm:left-10"
          />
          <span
            aria-hidden="true"
            className="absolute -top-3 right-10 z-20 hidden h-11 w-11 items-center justify-center rounded-full bg-white text-butter shadow-float sm:flex"
          >
            <Sparkles size={20} className="text-[#e8b33f]" />
          </span>
        </div>
      </div>
    </section>
  )
}
