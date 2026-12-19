# The Zyro Digital Studio

React + Vite + Tailwind CSS v4 + React Router + Framer Motion + Lucide icons.

## Run it
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the build
```

## Where to edit things
| What | File |
|---|---|
| Phone, email, WhatsApp number, social links, nav menu | `src/components/WhatsAppButton.jsx` (contact details) and `src/components/Navbar.jsx` (menu) |
| Services (cards + detail pages) | `src/data/services.js` |
| Portfolio projects | `src/data/projects.js` |
| Pricing plans + FAQ | `src/data/pricing.js` |
| Testimonials + client names | `src/data/testimonials.js` |
| Colors and fonts | `@theme` block in `src/index.css` |
| Blog posts (sample content) | top of `src/pages/Blog.jsx` |

## Before launch
- Replace the placeholder phone/WhatsApp/email in `src/components/WhatsAppButton.jsx` (contact details) and `src/components/Navbar.jsx` (menu).
- Replace sample testimonials, projects and team names with real ones.
- Change `zyrodigital.studio` in `index.html`, `public/robots.txt` and `public/sitemap.xml` to your domain.
- The contact form opens a pre-filled WhatsApp message. Swap `handleSubmit` in `src/pages/Contact.jsx` for Formspree/EmailJS/your API if you want email delivery.
- Hosting: `public/_redirects` makes Netlify serve the single-page app; on Vercel add a rewrite to `/index.html`.
