import { BackToTop } from '../components/common/BackToTop'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { AboutDoctor } from '../components/sections/AboutDoctor'
import { AppointmentCTA } from '../components/sections/AppointmentCTA'
import { ContactSection } from '../components/sections/ContactSection'
import { FAQSection } from '../components/sections/FAQSection'
import { HeroSection } from '../components/sections/HeroSection'
import { HowItWorks } from '../components/sections/HowItWorks'
import { ServicesSection } from '../components/sections/ServicesSection'
import { Testimonials } from '../components/sections/Testimonials'
import { TrustHighlights } from '../components/sections/TrustHighlights'
import { VaccinationSection } from '../components/sections/VaccinationSection'
import { WhyChooseUs } from '../components/sections/WhyChooseUs'

export default function Landing() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSection />
        <TrustHighlights />
        <AboutDoctor />
        <ServicesSection />
        <VaccinationSection />
        <WhyChooseUs />
        <HowItWorks />
        <Testimonials />
        <FAQSection />
        <AppointmentCTA />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
