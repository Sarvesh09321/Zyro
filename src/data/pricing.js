// Prices are plain text so you can switch currency or wording without touching components.

export const plans = [
  {
    name: 'Starter',
    price: '₹49,999',
    period: 'one-time',
    description: 'A sharp, fast website for new businesses and personal brands.',
    featured: false,
    features: [
      'Up to 5 custom-designed pages',
      'Fully responsive design',
      'Basic on-page SEO',
      'Contact form and WhatsApp chat',
      '14 days of free support',
    ],
  },
  {
    name: 'Growth',
    price: '₹1,29,999',
    period: 'one-time',
    description: 'For growing companies that need a website that sells.',
    featured: true,
    features: [
      'Up to 12 custom-designed pages',
      'Custom UI/UX design in Figma',
      'Blog or CMS integration',
      'Advanced SEO and analytics set-up',
      'Speed optimization (90+ Lighthouse)',
      '30 days of free support',
    ],
  },
  {
    name: 'Scale',
    price: "Let's talk",
    period: 'custom quote',
    description: 'Web apps, e-commerce and ongoing growth partnerships.',
    featured: false,
    features: [
      'Unlimited pages and custom features',
      'E-commerce and third-party integrations',
      'Dedicated project manager',
      'Monthly SEO and ads management',
      'Priority support and SLA',
    ],
  },
]

export const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Most websites launch in 3 to 6 weeks. We share a clear timeline after our discovery call so you always know what happens next.',
  },
  {
    q: 'Do you work with startups on a tight budget?',
    a: 'Yes. Our Starter plan is built for exactly that, and we can phase larger projects so you invest as you grow.',
  },
  {
    q: 'Will I be able to edit the website myself?',
    a: 'Absolutely. We connect a simple CMS and record a short training video so your team can update content without a developer.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every plan includes free post-launch support. After that you can choose a maintenance plan or simply reach out when you need us.',
  },
  {
    q: 'Who owns the website and the code?',
    a: 'You do. Once the final payment is made, all design files, source code and accounts are transferred to you.',
  },
]
