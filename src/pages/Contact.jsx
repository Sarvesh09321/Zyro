import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { services } from '../data/services'
import { site, whatsappLink } from '../components/WhatsAppButton'

const budgets = ['Under ₹50k', '₹50k – ₹1.5L', '₹1.5L – ₹5L', '₹5L+', 'Not sure yet']

const inputClass =
  'w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', budget: '', message: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // There is no backend yet, so we turn the form into a ready-to-send WhatsApp message.
  // (Swap this for an API call or a service like Formspree when you are ready.)
  const handleSubmit = (e) => {
    e.preventDefault()
    const text =
      `Hi Zyro! I'm ${form.name}.\n` +
      `Email: ${form.email}\n` +
      (form.phone ? `Phone: ${form.phone}\n` : '') +
      (form.service ? `Service: ${form.service}\n` : '') +
      (form.budget ? `Budget: ${form.budget}\n` : '') +
      `\n${form.message}`
    window.open(whatsappLink(text), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <>
      <title>Contact Us | The Zyro Digital Studio</title>
      <meta name="description" content="Book a free intro call or send us your project details. Zyro replies within one business day." />

      <section className="page-hero">
        <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Let's talk about your project"
            subtitle="Share a few details and we will get back within one business day with ideas and next steps."
          />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* form */}
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-10">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={56} className="text-brand" />
                <h2 className="mt-5 text-2xl font-bold">Almost there!</h2>
                <p className="mt-2 max-w-sm text-muted">
                  We opened WhatsApp with your message. Just press send and we will reply shortly. You can also email us at {site.email}.
                </p>
                <Button variant="outline" onClick={() => setSent(false)} className="mt-6">Send another message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Full name *
                    <input required name="name" value={form.name} onChange={update} placeholder="Your name" className={`${inputClass} mt-2 font-normal`} />
                  </label>
                  <label className="block text-sm font-medium">
                    Email *
                    <input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" className={`${inputClass} mt-2 font-normal`} />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium">
                    Phone
                    <input type="tel" name="phone" value={form.phone} onChange={update} placeholder="+91 …" className={`${inputClass} mt-2 font-normal`} />
                  </label>
                  <label className="block text-sm font-medium">
                    Service
                    <select name="service" value={form.service} onChange={update} className={`${inputClass} mt-2 font-normal`}>
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block text-sm font-medium">
                  Budget
                  <select name="budget" value={form.budget} onChange={update} className={`${inputClass} mt-2 font-normal`}>
                    <option value="">Select a range</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium">
                  Tell us about your project *
                  <textarea required rows={5} name="message" value={form.message} onChange={update} placeholder="Goals, timeline, links to inspiration…" className={`${inputClass} mt-2 resize-none font-normal`} />
                </label>
                <Button type="submit" variant="brand" className="w-full sm:w-auto">Continue to WhatsApp</Button>
              </form>
            )}
          </div>

          {/* contact info */}
          <aside className="space-y-4">
            <div className="rounded-3xl bg-ink p-8 text-white">
              <h2 className="text-xl font-bold">Prefer to chat?</h2>
              <p className="mt-2 text-sm text-white/60">Message us on WhatsApp for the quickest reply.</p>
              <Button href={whatsappLink()} variant="lime" className="mt-6 w-full" icon={false}>
                <MessageCircle size={18} /> WhatsApp us
              </Button>
            </div>
            <ul className="space-y-5 rounded-3xl border border-line bg-white p-8 text-sm">
              <li className="flex gap-4">
                <Mail size={20} className="shrink-0 text-brand" />
                <a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a>
              </li>
              <li className="flex gap-4">
                <Phone size={20} className="shrink-0 text-brand" />
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-brand">{site.phone}</a>
              </li>
              <li className="flex gap-4">
                <MapPin size={20} className="shrink-0 text-brand" /> {site.address}
              </li>
              <li className="flex gap-4">
                <Clock size={20} className="shrink-0 text-brand" /> Mon – Sat, 10:00 – 19:00 IST
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
