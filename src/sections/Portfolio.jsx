import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { projects } from '../data/projects'

// One project card. Exported so the Portfolio page can reuse it.
export function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: (index % 2) * 0.1, duration: 0.5 }}
      className="group"
    >
      {/* cover */}
      <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br ${project.gradient}`}>
        <div className="bg-dots-light absolute inset-0 opacity-60" />
        {/* fake page layout that lifts on hover */}
        <div className="absolute inset-x-8 bottom-0 top-10 translate-y-4 rounded-t-2xl bg-white/95 p-5 shadow-2xl transition-transform duration-500 group-hover:translate-y-0 sm:inset-x-12">
          <div className="h-2 w-16 rounded-full bg-ink/15" />
          <div className="mt-4 h-4 w-3/4 rounded-full bg-ink" />
          <div className="mt-2 h-4 w-1/2 rounded-full bg-ink" />
          <div className="mt-4 h-2 w-full rounded-full bg-ink/10" />
          <div className="mt-2 h-2 w-5/6 rounded-full bg-ink/10" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-xl bg-ink/5" />
            <div className="h-14 rounded-xl bg-ink/5" />
            <div className="h-14 rounded-xl bg-ink/5" />
          </div>
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          {project.category}
        </span>
        <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-ink text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>

      {/* info */}
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-muted">{project.client} · {project.year}</p>
        </div>
        <p className="shrink-0 rounded-full bg-lime px-3 py-1 text-xs font-semibold">{project.result}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-ink/60">{t}</span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const featured = projects.slice(0, 4)
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Selected work"
          title="Success stories we're proud of"
          subtitle="Real projects, real numbers. Here is how we helped brands grow."
        />
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button to="/portfolio">Explore all projects</Button>
        </div>
      </div>
    </section>
  )
}
