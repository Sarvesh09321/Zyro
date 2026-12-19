import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { PricingCards } from '../sections/Pricing'
import ContactCTA from '../sections/ContactCTA'
import { faqs } from '../data/pricing'

// One expandable FAQ row
function FaqItem({ faq, open, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="font-display text-lg font-semibold">{faq.q}</span>
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 ${open ? 'rotate-45 bg-ink text-white' : ''}`}>
          <Plus size={16} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-14 leading-relaxed text-muted">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Pricing() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <title>Pricing | The Zyro Digital Studio</title>
      <meta name="description" content="Transparent website design and development pricing. Choose Starter, Growth or Scale, or request a custom quote." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="Pricing"
            title="Transparent pricing for every stage"
            subtitle="Start small or go big. Every plan comes with a dedicated team, weekly updates and free post-launch support."
          />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <PricingCards />
          <p className="mt-8 text-center text-sm text-muted">
            Prices are starting points and exclude GST. Your final quote depends on scope.
          </p>
        </div>
      </section>

      <section className="section bg-white/60">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Questions we hear a lot" />
          <div className="mx-auto mt-12 max-w-3xl border-t border-line">
            {faqs.map((f, i) => (
              <FaqItem
                key={f.q}
                faq={f}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
