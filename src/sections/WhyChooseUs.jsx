import { motion } from 'framer-motion'
import { Gauge, Layers, MessagesSquare, ShieldCheck, TrendingUp, Users } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const reasons = [
  { icon: TrendingUp, title: 'Built to convert', text: 'Every layout and line of copy is designed to turn visitors into customers.' },
  { icon: Gauge, title: 'Blazing fast', text: 'Performance-first builds that score 90+ on Lighthouse and keep bounce rates low.' },
  { icon: Users, title: 'Senior team only', text: 'You work directly with experienced designers and engineers, never juniors.' },
  { icon: MessagesSquare, title: 'Clear communication', text: 'Weekly updates, a shared project board and replies within one business day.' },
  { icon: Layers, title: 'One team, full stack', text: 'Brand, design, development and marketing without juggling multiple vendors.' },
  { icon: ShieldCheck, title: 'You own everything', text: 'Source code, design files and accounts are fully transferred to you.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Zyro"
          title="Why founders choose us"
          subtitle="We combine agency-level craft with startup-level speed and honesty."
        />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08 }}
                className="group"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-lime transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
