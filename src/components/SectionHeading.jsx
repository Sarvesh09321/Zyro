import { motion } from 'framer-motion'

// Reusable section title: small label + big heading + optional paragraph.
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  as: Heading = 'h2', // pass as="h1" on the main heading of a page
}) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex max-w-3xl flex-col gap-4 ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
            dark ? 'border-white/20 text-lime' : 'border-line bg-white text-brand'
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-lime' : 'bg-brand'}`} />
          {eyebrow}
        </span>
      )}
      <Heading className={`text-3xl font-bold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </Heading>
      {subtitle && (
        <p className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-white/60' : 'text-muted'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
