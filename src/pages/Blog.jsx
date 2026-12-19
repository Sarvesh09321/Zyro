import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import ContactCTA from '../sections/ContactCTA'
import { site } from '../components/WhatsAppButton'

// Sample posts. Replace with real articles (or load from a CMS) later.
const posts = [
  { title: '7 website mistakes that quietly kill conversions', category: 'Design', date: 'Dec 10, 2026', read: '6 min', gradient: 'from-violet-600 to-sky-400' },
  { title: 'Core Web Vitals in plain English: what to fix first', category: 'SEO', date: 'Nov 28, 2026', read: '8 min', gradient: 'from-emerald-500 to-lime-300' },
  { title: 'How we plan a website redesign in under 5 weeks', category: 'Process', date: 'Nov 14, 2026', read: '5 min', gradient: 'from-rose-500 to-orange-400' },
  { title: 'Shopify vs custom store: which one fits your brand?', category: 'E-commerce', date: 'Oct 30, 2026', read: '7 min', gradient: 'from-amber-600 to-yellow-300' },
  { title: 'Writing homepage copy that people actually read', category: 'Branding', date: 'Oct 12, 2026', read: '4 min', gradient: 'from-cyan-500 to-fuchsia-500' },
  { title: 'A founder’s guide to paid ads on a small budget', category: 'Growth', date: 'Sep 25, 2026', read: '9 min', gradient: 'from-slate-800 to-amber-400' },
]

export default function Blog() {
  return (
    <>
      <title>Blog & Resources | The Zyro Digital Studio</title>
      <meta name="description" content="Practical articles on web design, SEO, branding and growth marketing from the team at Zyro." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="Resources"
            title="Ideas to grow your brand online"
            subtitle="Short, practical reads on design, SEO and growth from the people who do the work every day."
          />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-line bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/5"
            >
              <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                <div className="bg-dots-light absolute inset-0 transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{p.category}</span>
              </div>
              <div className="p-6">
                <h2 className="text-lg font-semibold leading-snug">{p.title}</h2>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted">
                  <span>{p.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {p.read} read</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="container-x mt-14">
          <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-line sm:p-10">
            <h2 className="text-2xl font-bold">Full articles are on the way</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Want a guide on a specific topic sooner? Tell us what you'd like to learn and we'll write it first.
            </p>
            <Button href={`mailto:${site.email}?subject=Blog topic request`} className="mt-6">Suggest a topic</Button>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
