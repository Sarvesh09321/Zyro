import Hero from '../sections/Hero'
import Clients from '../sections/Clients'
import AboutPreview from '../sections/AboutPreview'
import Services from '../sections/Services'
import Portfolio from '../sections/Portfolio'
import Process from '../sections/Process'
import WhyChooseUs from '../sections/WhyChooseUs'
import Pricing from '../sections/Pricing'
import Testimonials from '../sections/Testimonials'
import ContactCTA from '../sections/ContactCTA'

export default function Home() {
  return (
    <>
      <title>The Zyro Digital Studio | Web Design, Development & Growth Agency</title>
      <meta
        name="description"
        content="Zyro crafts high-converting websites, brand identities and growth marketing for ambitious startups and businesses. Book a free intro call."
      />
      <Hero />
      <Clients />
      <AboutPreview />
      <Services />
      <Portfolio />
      <Process />
      <WhyChooseUs />
      <Pricing />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
