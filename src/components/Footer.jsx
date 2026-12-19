import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo, navLinks } from './Navbar'
import { services } from '../data/services'
import { site } from './WhatsAppButton'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        {/* brand */}
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            We design and build websites, brands and growth systems for ambitious businesses.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-lime" />
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-lime" />
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-white">{site.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-lime" /> {site.address}
            </li>
          </ul>
        </div>

        {/* services */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="text-white/70 transition-colors hover:text-lime">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* company */}
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/70 transition-colors hover:text-lime">{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="text-white/70 transition-colors hover:text-lime">Contact</Link>
            </li>
          </ul>
        </div>

        {/* social */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Follow us</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-white/70 transition-colors hover:text-lime">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="container-x overflow-hidden" aria-hidden="true">
        <p className="select-none font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-white/[0.04] md:text-[15vw]">
          ZYRO
        </p>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Designed & built with care in India.</p>
        </div>
      </div>
    </footer>
  )
}
