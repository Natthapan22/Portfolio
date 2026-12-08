import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectCover } from './ProjectCover'
import { Tilt } from './Tilt'

export function ProjectCard({ p, index, onOpen, large }: { p: Project; index: number; onOpen: () => void; large?: boolean }) {
  return (
    <Tilt className="h-full rounded-3xl" max={5}>
      <button onClick={onOpen} className="group block h-full w-full overflow-hidden rounded-3xl border border-line bg-card text-left shadow-soft transition-shadow duration-500 hover:shadow-xl" aria-label={`Open ${p.name} details`} data-cursor>
        <motion.div layoutId={`cover-${p.slug}`} className="overflow-hidden">
          <ProjectCover p={p} className={large ? 'aspect-[16/8]' : 'aspect-[4/3]'} />
        </motion.div>
        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')} / {p.categories.join(' · ')}</span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-bg"><ArrowUpRight size={16} /></span>
          </div>
          <h3 className="font-display mt-3 text-3xl sm:text-4xl">{p.name}</h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.tech.slice(0, large ? 8 : 4).map((t) => <span key={t} className="rounded-full bg-fg/[.05] px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>)}
            {p.tech.length > (large ? 8 : 4) && <span className="px-1 py-1 font-mono text-[11px] text-muted">+{p.tech.length - (large ? 8 : 4)}</span>}
          </div>
        </div>
      </button>
    </Tilt>
  )
}
