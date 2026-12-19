import { motion } from 'framer-motion'
import { Heart, Lightbulb, Rocket, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ContactCTA from '../sections/ContactCTA'
import Testimonials from '../sections/Testimonials'

const values = [
  { icon: Target, title: 'Results over decoration', text: 'Beautiful matters, but business outcomes matter more. We measure our work by your growth.' },
  { icon: Lightbulb, title: 'Curious by default', text: 'We question briefs, test ideas and keep learning, so you get fresh thinking and not templates.' },
  { icon: Heart, title: 'Honest partnership', text: 'Clear timelines, upfront pricing and straight answers, even when it is not what you hoped to hear.' },
  { icon: Rocket, title: 'Speed with quality', text: 'Small senior team, short feedback loops. We move fast without cutting corners.' },
]

const team = [
  { name: 'Aditya Rao', role: 'Founder & Creative Director' },
  { name: 'Meera Joshi', role: 'Head of Design' },
  { name: 'Karan Malhotra', role: 'Lead Developer' },
  { name: 'Ishita Sen', role: 'Growth Strategist' },
]

export default function About() {
  return (
    <>
      <title>About Us | The Zyro Digital Studio</title>
      <meta name="description" content="Meet the designers, developers and strategists behind Zyro, a digital studio helping ambitious brands grow online." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="About Zyro"
            title="We make the web work harder for ambitious brands."
            subtitle="Zyro started with a simple belief: a website should be your best salesperson. Today we are a tight-knit studio of designers, engineers and marketers building digital products that perform."
          />
        </div>
      </section>

      {/* story + numbers */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-ink p-8 text-white lg:col-span-2 sm:p-12">
            <h2 className="text-2xl font-bold sm:text-4xl">Our story</h2>
            <p className="mt-5 leading-relaxed text-white/65">
              We began as freelancers who were tired of watching great businesses lose customers to
              slow, forgettable websites. So we teamed up: designers who understand code, developers
              who care about design, and marketers who obsess over data.
            </p>
            <p className="mt-4 leading-relaxed text-white/65">
              Since then we have shipped 120+ projects for startups, D2C brands and growing
              enterprises, and we are still just as hands-on as day one. Every client works directly
              with the people doing the work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
            <div className="rounded-3xl bg-lime p-8">
              <p className="font-display text-5xl font-bold">120+</p>
              <p className="mt-1 text-sm text-ink/70">Projects delivered</p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-8">
              <p className="font-display text-5xl font-bold text-brand">4.9/5</p>
              <p className="mt-1 text-sm text-muted">Average client rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="section bg-white/60">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we stand for" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 2) * 0.1 }}
                  className="flex gap-5 rounded-3xl border border-line bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-ink/5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-lime">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="The team" title="The people behind Zyro" />
          <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group"
              >
                <div className="grid aspect-square place-items-center rounded-3xl bg-gradient-to-br from-brand/90 to-ink transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="font-display text-5xl font-bold text-lime sm:text-6xl">
                    {m.name.split(' ').map((w) => w[0]).join('')}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold">{m.name}</h3>
                <p className="text-sm text-muted">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <ContactCTA />
    </>
  )
}
