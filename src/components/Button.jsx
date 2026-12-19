import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const variants = {
  primary: 'bg-ink text-white hover:bg-brand',
  brand: 'bg-brand text-white hover:bg-brand-dark',
  lime: 'bg-lime text-ink hover:bg-white',
  outline: 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
  outlineLight: 'border border-white/25 text-white hover:bg-white hover:text-ink',
}

/**
 * One button for the whole site.
 *  - pass `to` for internal links (React Router)
 *  - pass `href` for external links
 *  - otherwise it renders a normal <button>
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  icon = true,
  className = '',
  ...props
}) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${variants[variant]} ${className}`

  const content = (
    <>
      {children}
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  )

  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>
        {content}
      </a>
    )
  return <button className={classes} {...props}>{content}</button>
}
