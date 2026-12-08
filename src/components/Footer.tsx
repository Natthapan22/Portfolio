import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { contact, profile } from '../data/profile'
import { routes } from './Nav'

export function Footer() {
  const { pathname } = useLocation()
  const round = pathname !== '/' ? 'rounded-t-[2.5rem] sm:rounded-t-[4rem]' : ''
  return (
    <footer className={`stage relative overflow-hidden ${round}`}>
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-10 sm:px-10">
        <p className="eyebrow">Next step</p>
        <Link to="/contact" className="group mt-4 inline-flex items-end gap-4">
          <span className="font-display text-[clamp(3rem,9vw,8rem)] leading-none">Let's talk<span className="text-[#A99BCB]">.</span></span>
          <ArrowUpRight className="mb-4 h-10 w-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 sm:h-14 sm:w-14" strokeWidth={1.2} />
        </Link>
        <div className="mt-16 grid gap-10 border-t border-line pt-10 text-sm sm:grid-cols-3">
          <div>
            <p className="eyebrow mb-3">Pages</p>
            <ul className="grid grid-cols-2 gap-2">
              {routes.map((r) => <li key={r.to}><Link className="text-muted transition-colors hover:text-[#F1EFEA]" to={r.to}>{r.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-3">Contact</p>
            <a className="block text-muted hover:text-[#F1EFEA]" href={`mailto:${contact.email.value}`}>{contact.email.value}</a>
            <a className="mt-2 block text-muted hover:text-[#F1EFEA]" href={contact.phone.value.href}>{contact.phone.value.label}</a>
          </div>
          <div>
            <p className="eyebrow mb-3">Elsewhere</p>
            <a className="block text-muted hover:text-[#F1EFEA]" href={contact.github.value.href} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className="mt-2 block text-muted hover:text-[#F1EFEA]" href={contact.line.value.href} target="_blank" rel="noreferrer">Line ↗</a>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Designed & built with React, Three.js and Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
