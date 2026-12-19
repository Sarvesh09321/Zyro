import SectionHeading from '../components/SectionHeading'
import { ServiceCard } from '../sections/Services'
import Process from '../sections/Process'
import ContactCTA from '../sections/ContactCTA'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <title>Services | The Zyro Digital Studio</title>
      <meta name="description" content="UI/UX design, web development, SEO, growth marketing, branding and e-commerce. Everything your business needs to grow online." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="Our services"
            title="Everything you need to win online"
            subtitle="From the first sketch to the first thousand customers, one team handles design, development and growth."
          />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      <Process />
      <ContactCTA />
    </>
  )
}
