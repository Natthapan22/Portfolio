import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Magnetic } from './Magnetic'

type Props = { children: ReactNode; to?: string; href?: string; variant?: 'solid' | 'ghost' | 'light'; onClick?: () => void; type?: 'button' | 'submit'; className?: string; external?: boolean }

const styles = {
  solid: 'bg-fg text-bg hover:bg-accent hover:text-white',
  ghost: 'border border-line text-fg hover:border-fg',
  light: 'bg-[#F1EFEA] text-[#101114] hover:bg-[#A99BCB]',
}

/** Pill button with magnetic hover. Renders a router Link, an anchor or a button. */
export function Button({ children, to, href, variant = 'solid', onClick, type = 'button', className = '', external }: Props) {
  const cls = `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${className}`
  const inner = <span className="relative flex items-center gap-2">{children}</span>
  let el: ReactNode
  if (to) el = <Link to={to} className={cls}>{inner}</Link>
  else if (href) el = <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{inner}</a>
  else el = <button type={type} onClick={onClick} className={cls}>{inner}</button>
  return <Magnetic>{el}</Magnetic>
}
