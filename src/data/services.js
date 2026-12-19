import { PenTool, Code2, Search, Megaphone, Palette, ShoppingBag } from 'lucide-react'

// Each service powers the homepage cards, the Services page and /services/:slug.
export const services = [
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: PenTool,
    short: 'Interfaces people understand in seconds and remember for years.',
    description:
      'We turn your business goals into clear, beautiful interfaces. From research and wireframes to polished high-fidelity prototypes, every screen is designed to guide visitors toward a single action: becoming your customer.',
    tags: ['Research', 'Wireframes', 'Prototyping', 'Design systems'],
    features: [
      'User research and competitor audit',
      'Wireframes and clickable prototypes',
      'Responsive designs for mobile, tablet and desktop',
      'Reusable design system in Figma',
      'Accessibility-first color and typography',
    ],
    deliverables: ['Figma source files', 'Design system', 'Interactive prototype', 'Developer hand-off'],
    timeline: '2 – 4 weeks',
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    icon: Code2,
    short: 'Fast, secure, scalable websites built with modern technology.',
    description:
      'Our engineers build pixel-perfect websites and web apps with React, Vite and modern tooling. Clean code, blazing speed, and a structure your team can actually maintain.',
    tags: ['React', 'Tailwind CSS', 'CMS', 'Web apps'],
    features: [
      'Pixel-perfect, fully responsive builds',
      'Lighthouse 90+ performance targets',
      'Headless CMS so you can edit content yourself',
      'Clean, documented, beginner-friendly code',
      'Deployment, analytics and monitoring set-up',
    ],
    deliverables: ['Production website', 'Source code', 'CMS training', '30 days free support'],
    timeline: '3 – 8 weeks',
  },
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    icon: Search,
    short: 'Rank higher, get found by the right people, and keep the traffic.',
    description:
      'Technical SEO, on-page optimization and content strategy that compound over time. We fix what holds your site back and build what helps it rank.',
    tags: ['Technical SEO', 'Keywords', 'Content', 'Link building'],
    features: [
      'Full technical and on-page SEO audit',
      'Keyword and search-intent research',
      'Schema markup and Core Web Vitals fixes',
      'Monthly content roadmap',
      'Transparent ranking and traffic reports',
    ],
    deliverables: ['SEO audit report', 'Keyword map', 'Monthly reports', 'Content calendar'],
    timeline: 'Ongoing, results in 3 – 6 months',
  },
  {
    slug: 'growth-marketing',
    title: 'Growth Marketing',
    icon: Megaphone,
    short: 'Paid, social and email campaigns that bring measurable revenue.',
    description:
      'We plan, launch and optimize performance campaigns across Google, Meta and LinkedIn. Every rupee is tracked from click to customer so you always know what is working.',
    tags: ['Google Ads', 'Meta Ads', 'Email', 'Analytics'],
    features: [
      'Funnel strategy and landing-page testing',
      'Google, Meta and LinkedIn ad management',
      'Conversion tracking and attribution',
      'Email and WhatsApp automation',
      'Weekly optimization and monthly review calls',
    ],
    deliverables: ['Campaign strategy', 'Ad creatives', 'Live dashboard', 'Monthly review'],
    timeline: 'Ongoing, first results in 30 days',
  },
  {
    slug: 'brand-identity',
    title: 'Brand Identity',
    icon: Palette,
    short: 'Logos, color and voice that make your brand unmistakable.',
    description:
      'A strong brand is more than a logo. We craft a complete identity system, from naming and visual language to tone of voice, so you look consistent and credible everywhere.',
    tags: ['Logo', 'Guidelines', 'Messaging', 'Collateral'],
    features: [
      'Brand strategy and positioning workshop',
      'Logo suite and color palette',
      'Typography and imagery guidelines',
      'Social media and pitch-deck templates',
      'Complete brand book (PDF)',
    ],
    deliverables: ['Logo files', 'Brand guidelines', 'Stationery & social kit', 'Pitch deck template'],
    timeline: '3 – 5 weeks',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce Solutions',
    icon: ShoppingBag,
    short: 'Online stores designed to turn browsers into repeat buyers.',
    description:
      'From Shopify to custom storefronts, we build stores with smooth checkouts, fast product discovery and the integrations (payments, shipping, CRM) that keep operations running.',
    tags: ['Shopify', 'Payments', 'Checkout', 'Integrations'],
    features: [
      'Conversion-focused product and collection pages',
      'Razorpay, Stripe and UPI payment set-up',
      'Inventory, shipping and CRM integrations',
      'Abandoned cart and upsell flows',
      'Store analytics and A/B testing',
    ],
    deliverables: ['Live store', 'Product import', 'Payment & shipping setup', 'Admin training'],
    timeline: '4 – 8 weeks',
  },
]

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug)
