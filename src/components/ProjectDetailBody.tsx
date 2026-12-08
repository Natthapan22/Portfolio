import type { Project } from '../data/projects'
import { ProjectLinks } from './ProjectLinks'

export function ProjectDetailBody({ p }: { p: Project }) {
  return (
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="text-lg leading-relaxed text-muted">{p.description}</p>
        <h3 className="eyebrow mt-10">What I did</h3>
        <ul className="mt-4 space-y-3">
          {p.highlights.map((h, i) => (
            <li key={i} className="flex gap-4 border-b border-line pb-3 text-[15px] leading-relaxed">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>{h}
            </li>
          ))}
        </ul>
      </div>
      <aside className="space-y-8">
        <div>
          <h3 className="eyebrow">Context</h3>
          <p className="mt-2 text-sm">{p.context}</p>
        </div>
        {p.architecture && (
          <div>
            <h3 className="eyebrow">System</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.architecture.map((a) => <span key={a} className="rounded-lg bg-[#101114] px-3 py-1.5 font-mono text-xs text-[#F1EFEA]">{a}</span>)}
            </div>
          </div>
        )}
        <div>
          <h3 className="eyebrow">Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.tech.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</span>)}
          </div>
        </div>
        <div>
          <h3 className="eyebrow mb-3">Links</h3>
          <ProjectLinks p={p} />
        </div>
      </aside>
    </div>
  )
}
