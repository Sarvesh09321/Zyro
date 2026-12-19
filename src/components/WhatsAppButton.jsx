import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

// Contact details used across the site (Footer, Contact page, CTA, WhatsApp button).
// Edit here once and everything updates.
export const site = {
  name: 'The Zyro Digital Studio',
  shortName: 'Zyro',
  email: 'hello@zyrodigital.studio',
  phone: '+91 78791 23355',
  whatsapp: '917879123355', // country code + number, no "+" or spaces
  address: 'Bengaluru, Karnataka, India',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
}

export const whatsappLink = (text = 'Hi Zyro, I would like to discuss a project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

// Floating chat button, visible on every page.
export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle size={26} className="relative" />
    </motion.a>
  )
}
