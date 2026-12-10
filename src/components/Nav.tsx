import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'
import { useTheme } from '../lib/theme'
import { Magnetic } from './Magnetic'

export const routes = [
  { to: '/', label: 'Home', n: '01' },
  { to: '/about', label: 'About', n: '02' },
  { to: '/skills', label: 'Skills', n: '03' },
  { to: '/projects', label: 'Projects', n: '04' },
  { to: '/experience', label: 'Journey', n: '05' },
  { to: '/agents', label: 'AI Team', n: '06' },
  { to: '/contact', label: 'Contact', n: '07' },

]

export function Nav() {
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onStage = pathname === '/' && !scrolled

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open])

  const tone = onStage || open ? 'text-[#F1EFEA]' : 'text-fg'
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">Skip to content</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${tone} ${scrolled && !open ? 'bg-bg/75 backdrop-blur-xl border-b border-line' : 'border-b border-transparent'}`}>
        <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-10" aria-label="Main">
          <Link to="/" className="font-display text-2xl italic tracking-tight" aria-label={`${profile.name}, home`}>
            Natthapan<span className="text-[#A99BCB]">.</span>
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {routes.map((r) => (
              <li key={r.to}>
                <NavLink to={r.to} end={r.to === '/'} className="relative block rounded-full px-4 py-2 text-sm">
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-pill" className={`absolute inset-0 rounded-full ${onStage ? 'bg-white/10' : 'bg-fg/[.06]'}`} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                      <span className={`relative transition-opacity ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}>{r.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Magnetic>
              <button onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} className="grid h-10 w-10 place-items-center rounded-full border border-current/15 transition-colors hover:border-current/40">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>
                    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </Magnetic>
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid h-10 w-10 place-items-center rounded-full border border-current/15 lg:hidden">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101114] px-6 pt-28 pb-10 text-[#F1EFEA] lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.25rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.25rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.25rem)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {routes.map((r, i) => (
                <motion.li key={r.to} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <NavLink to={r.to} end={r.to === '/'} className={({ isActive }) => `flex items-baseline gap-4 py-2 ${isActive ? 'text-[#A99BCB]' : ''}`}>
                    <span className="font-mono text-xs opacity-50">{r.n}</span>
                    <span className="font-display text-5xl">{r.label}</span>
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <p className="font-mono text-xs text-white/50">{profile.location} · {profile.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
