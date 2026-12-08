import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Flag, GraduationCap, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import type { TimelineItem } from '../data/experience'
import { Reveal } from './Reveal'

const icon = { work: Briefcase, education: GraduationCap, milestone: Flag }

/** Vertical timeline with a scroll-linked progress line and expandable entries. */
export function Timeline({ items, defaultOpen }: { items: TimelineItem[]; defaultOpen?: string }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null)
  return (
    <ol ref={ref} className="relative">
      <div className="absolute top-2 bottom-2 left-[19px] w-px bg-line sm:left-[calc(9rem+19px)]" aria-hidden />
      <motion.div className="absolute top-2 bottom-2 left-[19px] w-px origin-top bg-accent sm:left-[calc(9rem+19px)]" style={{ scaleY }} aria-hidden />
      {items.map((it, i) => {
        const Icon = icon[it.kind]
        const isOpen = open === it.id
        const expandable = !!it.points?.length
        return (
          <Reveal as="li" key={it.id} delay={i * 0.05} className="relative grid gap-x-0 pb-10 pl-14 sm:grid-cols-[9rem_1fr] sm:pl-0">
            <p className="mb-2 pt-2.5 font-mono text-xs text-muted sm:mb-0 sm:pr-6 sm:text-right">{it.period}</p>
            <div className="relative sm:pl-14">
              <span className={`absolute top-0 -left-14 grid h-10 w-10 place-items-center rounded-full border transition-colors sm:left-0 ${isOpen ? 'border-accent bg-accent text-white' : 'border-line bg-card text-fg'}`}>
                <Icon size={16} />
              </span>
              <div className="rounded-2xl border border-line bg-card p-5 shadow-soft sm:p-6">
                <button
                  className="flex w-full items-start justify-between gap-4 text-left disabled:cursor-default"
                  onClick={() => expandable && setOpen(isOpen ? null : it.id)}
                  aria-expanded={expandable ? isOpen : undefined}
                  disabled={!expandable}
                >
                  <span>
                    <span className="eyebrow">{it.kind}</span>
                    <span className="font-display mt-1 block text-2xl sm:text-3xl">{it.title}</span>
                    <span className="mt-1 block text-sm text-accent">{it.org}</span>
                    <span className="mt-3 block text-[15px] text-muted">{it.summary}</span>
                  </span>
                  {expandable && (
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line"><Plus size={14} /></motion.span>
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && it.points && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                        {it.points.map((p, j) => (
                          <li key={j} className="flex gap-3 text-[15px] leading-relaxed"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>
                        ))}
                      </ul>
                      {it.tags && <div className="mt-4 flex flex-wrap gap-1.5">{it.tags.map((t) => <span key={t} className="rounded-full bg-fg/[.05] px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>)}</div>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
