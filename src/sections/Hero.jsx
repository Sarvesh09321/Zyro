import { motion } from 'framer-motion'
import { ArrowDown, Star } from 'lucide-react'
import Button from '../components/Button'
import { projects } from '../data/projects'

// A tiny fake "browser window" filled with a project's gradient.
// Pure CSS, so there are no image files to download.
function MockBrowser({ project, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-ink/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-red-300" />
        <span className="h-2 w-2 rounded-full bg-amber-300" />
        <span className="h-2 w-2 rounded-full bg-emerald-300" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-ink/5" />
      </div>
      <div className={`relative aspect-[16/10] bg-gradient-to-br ${project.gradient} p-5 sm:p-7`}>
        <div className="h-2.5 w-1/3 rounded-full bg-white/70" />
        <div className="mt-4 h-5 w-3/4 rounded-full bg-white/90 sm:h-7" />
        <div className="mt-2.5 h-5 w-1/2 rounded-full bg-white/90 sm:h-7" />
        <div className="mt-5 h-2 w-2/3 rounded-full bg-white/50" />
        <div className="mt-2 h-2 w-1/2 rounded-full bg-white/50" />
        <div className="mt-6 h-7 w-24 rounded-full bg-ink/80" />
        <span className="absolute bottom-4 right-5 font-display text-sm font-semibold text-white/90 sm:text-base">
          {project.title}
        </span>
      </div>
    </div>
  )
}

const stats = [
  { value: '120+', label: 'Projects delivered' },
  { value: '8 yrs', label: 'Combined experience' },
  { value: '4.9/5', label: 'Average client rating' },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      {/* background texture + glow */}
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />

      <div className="container-x relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-ink/70"
        >
          <Star size={14} className="fill-lime text-ink" />
          Trusted by 30+ startups and growing brands
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mx-auto mt-6 max-w-5xl text-5xl font-bold leading-[1.02] sm:text-7xl lg:text-[5.5rem]"
        >
          Websites that make{' '}
          <span className="relative inline-block">
            <span className="relative z-10">brands</span>
            <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 rounded bg-lime sm:h-5" />
          </span>{' '}
          impossible to ignore.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-xl"
        >
          Zyro is a digital studio crafting high-converting design, development and growth
          marketing for founders who want results, not just a pretty site.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button to="/contact" variant="brand" className="w-full sm:w-auto">Book an intro call</Button>
          <Button to="/portfolio" variant="outline" className="w-full sm:w-auto">See our work</Button>
        </motion.div>

        {/* stats */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl font-bold sm:text-4xl">{s.value}</dd>
              <p className="mt-1 text-xs text-muted sm:text-sm">{s.label}</p>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* mockup row (like the reference's device showcase) */}
      <div className="container-x relative mt-16 pb-6 sm:mt-20">
        <div className="mx-auto grid max-w-6xl grid-cols-12 items-end gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="col-span-4 hidden sm:block"
          >
            <MockBrowser project={projects[1]} className="-rotate-2" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="col-span-12 sm:col-span-4"
          >
            <MockBrowser project={projects[0]} className="sm:scale-110" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="col-span-4 hidden sm:block"
          >
            <MockBrowser project={projects[2]} className="rotate-2" />
          </motion.div>
        </div>
        <a href="#clients" aria-label="Scroll down" className="mx-auto mt-12 grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink/60 hover:text-ink">
          <ArrowDown size={18} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}
