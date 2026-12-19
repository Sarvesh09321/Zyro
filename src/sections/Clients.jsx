import { clients } from '../data/testimonials'

const proof = [
  { value: '+212%', label: 'Demo requests for Finlytic' },
  { value: '₹1.2 Cr', label: 'Store revenue in 6 months' },
  { value: '+140%', label: 'Organic traffic for Stackwise' },
]

// "Trusted by" strip: result stats + an infinite logo marquee.
export default function Clients() {
  const loop = [...clients, ...clients] // duplicated so the marquee loops seamlessly

  return (
    <section id="clients" className="border-y border-line bg-white py-14">
      <div className="container-x">
        <p className="text-center text-sm font-medium text-muted">
          Trusted by 30+ startups and enterprises
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {proof.map((p) => (
            <div key={p.label} className="rounded-2xl bg-paper px-6 py-5 text-center">
              <p className="font-display text-3xl font-bold text-brand">{p.value}</p>
              <p className="mt-1 text-sm text-muted">{p.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee flex w-max gap-14 pr-14">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-2xl font-bold tracking-tight text-ink/25 transition-colors hover:text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
