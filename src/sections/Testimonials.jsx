import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { testimonials } from '../data/testimonials'

const initials = (name) => name.split(' ').map((w) => w[0]).join('')

// Big featured quote + a list of clients to switch between.
export default function Testimonials() {
  const [active, setActive] = useState(0)
  const current = testimonials[active]

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words from people we've worked with"
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-[1fr_320px]">
          {/* featured quote */}
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-12">
            <Quote size={56} className="absolute right-8 top-8 text-white/10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="relative flex h-full min-h-[240px] flex-col justify-between"
              >
                <p className="font-display text-xl font-medium leading-snug sm:text-3xl">“{current.quote}”</p>
                <div className="mt-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-lime font-display font-bold text-ink">
                    {initials(current.name)}
                  </span>
                  <div>
                    <p className="font-semibold">{current.name}</p>
                    <p className="text-sm text-white/55">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* selector */}
          <div className="flex flex-row gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`flex min-w-[220px] items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 lg:min-w-0 ${
                  i === active ? 'border-ink bg-white shadow-lg shadow-ink/5' : 'border-line bg-white/60 hover:border-ink/40'
                }`}
              >
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${i === active ? 'bg-brand text-white' : 'bg-paper text-ink/60'}`}>
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted">{t.role}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
