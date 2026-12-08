import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { PageHeader } from '../components/Heading'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { projectCategories, projects, type ProjectCategory } from '../data/projects'

type F = 'All' | ProjectCategory

export default function Projects() {
  const [filter, setFilter] = useState<F>('All')
  const [open, setOpen] = useState<string | null>(null)
  const list = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))
  const current = projects.find((p) => p.slug === open)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <PageHeader index="04" eyebrow="Projects" title={<>Selected <em className="text-accent">work</em>.</>}
        intro="Real projects from my job and internship. Click a card for the full story." />
      <section className="mx-auto max-w-7xl px-6 pb-32 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
            {(['All', ...projectCategories] as F[]).map((c) => {
              const n = c === 'All' ? projects.length : projects.filter((p) => p.categories.includes(c)).length
              const on = filter === c
              return (
                <button key={c} onClick={() => setFilter(c)} aria-pressed={on}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-colors ${on ? 'border-transparent text-bg' : 'border-line text-muted hover:border-fg hover:text-fg'}`}>
                  {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="relative">{c} <sup className="font-mono text-[9px] opacity-60">{n}</sup></span>
                </button>
              )
            })}
          </div>
        </Reveal>
        <LayoutGroup>
          <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={i === 0 && filter === 'All' ? 'md:col-span-2 lg:col-span-3' : ''}>
                  <ProjectCard p={p} index={projects.indexOf(p)} onOpen={() => setOpen(p.slug)} large={i === 0 && filter === 'All'} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <AnimatePresence>{current && <ProjectModal key={current.slug} p={current} onClose={close} />}</AnimatePresence>
        </LayoutGroup>
      </section>
    </>
  )
}
