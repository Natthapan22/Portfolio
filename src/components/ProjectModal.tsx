import { motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { getLenis } from './SmoothScroll'
import { ProjectCover } from './ProjectCover'
import { ProjectDetailBody } from './ProjectDetailBody'

export function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    getLenis()?.stop()
    document.body.style.overflow = 'hidden'
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => {
      window.removeEventListener('keydown', k)
      document.body.style.overflow = ''
      getLenis()?.start()
      prev?.focus()
    }
  }, [onClose])

  return createPortal(
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-[#101114]/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby={`t-${p.slug}`}
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-card text-fg shadow-2xl sm:rounded-3xl"
        initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div layoutId={`cover-${p.slug}`} className="overflow-hidden"><ProjectCover p={p} className="aspect-[21/9] w-full" /></motion.div>
        <button ref={closeRef} onClick={onClose} aria-label="Close project" className="absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/70"><X size={18} /></button>
        <div className="p-6 sm:p-10">
          <p className="eyebrow">{p.tagline}</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 id={`t-${p.slug}`} className="font-display text-5xl">{p.name}</h2>
            <Link to={`/projects/${p.slug}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">Open full page <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-8"><ProjectDetailBody p={p} /></div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
