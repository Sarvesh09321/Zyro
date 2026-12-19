import { motion } from 'framer-motion'
import Button from '../components/Button'
import { whatsappLink } from '../components/WhatsAppButton'

// Big closing call-to-action, reused at the bottom of most pages.
export default function ContactCTA({
  title = "Let's build a website people can't ignore.",
  text = 'Tell us about your project. We reply within one business day with ideas and a clear next step.',
}) {
  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center sm:px-16 sm:py-24"
      >
        <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-6xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60 sm:text-lg">{text}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/contact" variant="lime" className="w-full sm:w-auto">Book a free call</Button>
            <Button href={whatsappLink()} variant="outlineLight" className="w-full sm:w-auto">Chat on WhatsApp</Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
