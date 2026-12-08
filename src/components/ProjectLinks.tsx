import { ArrowUpRight } from 'lucide-react'
import { Github } from './BrandIcons'
import type { Project } from '../data/projects'
import { PlaceholderBadge } from './Placeholder'

export function ProjectLinks({ p }: { p: Project }) {
  const items = [
    { k: 'GitHub', icon: <Github size={15} />, m: p.github },
    { k: 'Live demo', icon: <ArrowUpRight size={15} />, m: p.demo },
  ]
  return (
    <div className="flex flex-wrap gap-3">
      {items.map(({ k, icon, m }) =>
        m.placeholder || !m.value ? (
          <span key={k} className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted" title={m.note}>
            {icon} {k} <PlaceholderBadge note={m.note} />
          </span>
        ) : (
          <a key={k} href={m.value} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-fg">
            {icon} {k === 'Live demo' ? m.value.replace(/^https?:\/\//, '') : k}
          </a>
        ),
      )}
    </div>
  )
}
