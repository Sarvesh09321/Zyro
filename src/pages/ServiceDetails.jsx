import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Clock, PackageCheck } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ContactCTA from '../sections/ContactCTA'
import NotFound from './NotFound'
import { getServiceBySlug, services } from '../data/services'

export default function ServiceDetails() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  // unknown service URL -> show the 404 page
  if (!service) return <NotFound />

  const Icon = service.icon
  const others = services.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <title>{`${service.title} | The Zyro Digital Studio`}</title>
      <meta name="description" content={service.short} />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft size={16} /> All services
          </Link>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-lime">
                <Icon size={26} />
              </span>
              <h1 className="mt-6 text-4xl font-bold sm:text-6xl">{service.title}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{service.description}</p>
            </div>
            <Button to="/contact" variant="brand">Start a project</Button>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {/* what's included */}
          <div className="rounded-3xl border border-line bg-white p-8 sm:p-10 lg:col-span-2">
            <h2 className="text-2xl font-bold">What's included</h2>
            <ul className="mt-6 space-y-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="text-ink/80">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
              {service.tags.map((t) => (
                <span key={t} className="rounded-full bg-paper px-3 py-1 text-xs text-ink/60">{t}</span>
              ))}
            </div>
          </div>

          {/* side info */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-ink p-8 text-white">
              <Clock size={22} className="text-lime" />
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-widest text-white/50">Typical timeline</h3>
              <p className="mt-1 font-display text-2xl font-bold">{service.timeline}</p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8">
              <PackageCheck size={22} className="text-brand" />
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-widest text-muted">You receive</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink/80">
                {service.deliverables.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* other services */}
      <section className="section bg-white/60">
        <div className="container-x">
          <SectionHeading eyebrow="Explore more" title="Other services you may need" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((s) => {
              const OtherIcon = s.icon
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink"
                >
                  <OtherIcon size={24} className="text-brand" />
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.short}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
