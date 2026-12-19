import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'

const points = [
  'Strategy, design and code under one roof',
  'Senior team on every single project',
  'Transparent pricing and weekly progress updates',
]

const numbers = [
  { value: '120+', label: 'Projects shipped' },
  { value: '30+', label: 'Happy brands' },
  { value: '92%', label: 'Clients who return' },
  { value: '6', label: 'Countries served' },
]

export default function AboutPreview() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Zyro"
            title="A small studio with big-agency craft."
            subtitle="We are designers, developers and marketers who obsess over details. No account managers, no hand-offs: you work directly with the people building your product."
          />
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink/80">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime">
                  <Check size={13} strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Button to="/about" className="mt-9">More about us</Button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {numbers.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-3xl p-7 ${i === 0 || i === 3 ? 'bg-ink text-white' : 'border border-line bg-white'}`}
            >
              <p className="font-display text-4xl font-bold sm:text-5xl">{n.value}</p>
              <p className={`mt-2 text-sm ${i === 0 || i === 3 ? 'text-white/60' : 'text-muted'}`}>{n.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
