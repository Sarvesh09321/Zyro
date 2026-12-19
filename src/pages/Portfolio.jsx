import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { ProjectCard } from '../sections/Portfolio'
import ContactCTA from '../sections/ContactCTA'
import { projectCategories, projects } from '../data/projects'

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <title>Portfolio & Case Studies | The Zyro Digital Studio</title>
      <meta name="description" content="Explore Zyro's selected work: websites, web apps, e-commerce stores and brand identities that delivered measurable growth." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="Our work"
            title="Projects that moved the needle"
            subtitle="A selection of websites, stores and brands we have built for clients across industries."
          />

          {/* category filter */}
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects">
            {projectCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === c
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-white text-ink/70 hover:border-ink hover:text-ink'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          {visible.length ? (
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {visible.map((p, i) => (
                <ProjectCard key={`${filter}-${p.id}`} project={p} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
