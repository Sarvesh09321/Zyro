import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { plans } from '../data/pricing'

// The three plan cards. Exported so the Pricing page can reuse them.
export function PricingCards() {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`relative flex flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
            plan.featured ? 'bg-ink text-white shadow-2xl shadow-brand/20' : 'border border-line bg-white'
          }`}
        >
          {plan.featured && (
            <span className="absolute -top-3 left-8 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
              Most popular
            </span>
          )}
          <h3 className="text-lg font-semibold">{plan.name}</h3>
          <p className={`mt-1 text-sm ${plan.featured ? 'text-white/60' : 'text-muted'}`}>{plan.description}</p>
          <p className="mt-6 font-display text-4xl font-bold">{plan.price}</p>
          <p className={`text-xs ${plan.featured ? 'text-white/50' : 'text-muted'}`}>{plan.period}</p>

          <ul className="mt-7 flex-1 space-y-3 text-sm">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check size={16} className={`mt-0.5 shrink-0 ${plan.featured ? 'text-lime' : 'text-brand'}`} strokeWidth={3} />
                <span className={plan.featured ? 'text-white/80' : 'text-ink/80'}>{f}</span>
              </li>
            ))}
          </ul>

          <Button to="/contact" variant={plan.featured ? 'lime' : 'outline'} className="mt-8 w-full">
            Get started
          </Button>
        </motion.div>
      ))}
    </div>
  )
}

export default function Pricing() {
  return (
    <section className="section bg-white/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing, no surprises"
          subtitle="Pick a starting point. Every project is tailored, and we always share a fixed quote upfront."
        />
        <div className="mt-14">
          <PricingCards />
        </div>
      </div>
    </section>
  )
}
