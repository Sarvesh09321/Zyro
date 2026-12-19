import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { services } from '../data/services'

// One service card. Exported so the Services page can reuse it.
export function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
    >
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-xl hover:shadow-ink/5"
      >
        <div className="flex items-start justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-paper text-ink transition-colors duration-300 group-hover:bg-lime">
            <Icon size={22} />
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink/40 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {service.tags.map((t) => (
            <span key={t} className="rounded-full bg-paper px-3 py-1 text-xs text-ink/60">{t}</span>
          ))}
        </div>
      </Link>
    </motion.div>
  )
}

export default function Services({ showAllLink = true }) {
  return (
    <section className="section bg-white/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title="Solutions for your digital growth"
          subtitle="Everything you need to launch, grow and scale online, delivered by one focused team."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
        {showAllLink && (
          <div className="mt-12 text-center">
            <Button to="/services" variant="outline">Explore all services</Button>
          </div>
        )}
      </div>
    </section>
  )
}
