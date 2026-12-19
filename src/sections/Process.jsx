import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

const steps = [
  { title: 'Discover', text: 'We learn your business, audience and goals through a focused strategy call and research.' },
  { title: 'Design', text: 'Wireframes and high-fidelity designs that you review and refine with us.' },
  { title: 'Develop', text: 'Clean, fast, responsive code. You see a live preview link every week.' },
  { title: 'Launch', text: 'Testing, SEO checks and a smooth go-live, with support when it matters most.' },
  { title: 'Grow', text: 'Analytics, optimization and marketing to keep your results climbing.' },
]

export default function Process() {
  return (
    <section className="section relative overflow-hidden bg-ink">
      <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="How we work"
          title="A simple process, built for momentum"
          subtitle="Five clear steps from first call to measurable growth."
        />

        <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-3xl border border-white/10 bg-ink-soft p-6 transition-colors duration-300 hover:border-lime/60"
            >
              <span className="font-display text-5xl font-bold text-white/15 transition-colors duration-300 group-hover:text-lime">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
