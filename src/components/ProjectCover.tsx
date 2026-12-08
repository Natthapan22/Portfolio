import type { Project } from '../data/projects'
import { PlaceholderBadge } from './Placeholder'

/** Abstract UI mock drawn per project, so placeholder covers still look intentional. */
function MockUI({ p }: { p: Project }) {
  const a = p.accent
  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute inset-0" style={{ background: `radial-gradient(110% 80% at 85% 0%, ${a}66, transparent 55%), radial-gradient(80% 70% at 0% 100%, ${a}33, transparent 60%), #141519` }} />
      <svg className="absolute inset-0 h-full w-full opacity-[.12]">
        <defs><pattern id={`g-${p.slug}`} width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#fff" /></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#g-${p.slug})`} />
      </svg>
      {/* floating window */}
      <div className="absolute top-[14%] left-[9%] w-[64%] rounded-xl border border-white/10 bg-white/[.06] shadow-2xl backdrop-blur-sm transition-transform duration-[1.2s] ease-out group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/30" />)}
          <span className="ml-3 h-1.5 w-1/3 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-[1fr_2.2fr] gap-3 p-3">
          <div className="space-y-1.5">{[70, 50, 60, 40].map((w, i) => <div key={i} className="h-1.5 rounded-full bg-white/15" style={{ width: `${w}%` }} />)}</div>
          <div className="space-y-2">
            <div className="h-10 rounded-md" style={{ background: `linear-gradient(120deg, ${a}aa, ${a}33)` }} />
            <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-6 rounded-md bg-white/10" />)}</div>
          </div>
        </div>
      </div>
      {/* code card */}
      <div className="absolute right-[7%] bottom-[16%] w-[38%] rounded-lg border border-white/10 bg-[#0d0e11]/85 p-3 font-mono text-[9px] leading-relaxed text-white/50 shadow-2xl transition-transform duration-[1.2s] ease-out group-hover:translate-y-1 sm:text-[10px]">
        <div><span style={{ color: a }}>const</span> stack = [</div>
        {p.tech.slice(0, 3).map((t) => <div key={t} className="pl-3 text-white/70">'{t}',</div>)}
        <div>]</div>
      </div>
      <span className="font-display absolute bottom-[8%] left-[9%] text-3xl text-white/90 italic sm:text-4xl">{p.coverLabel}</span>
    </div>
  )
}

/**
 * Project thumbnail. Shows the real image when `thumbnail` has a value,
 * otherwise generated cover art clearly marked as a placeholder.
 */
export function ProjectCover({ p, className = '', showBadge = true }: { p: Project; className?: string; showBadge?: boolean }) {
  const img = p.thumbnail.value
  return (
    <div className={`relative overflow-hidden bg-[#141519] ${className}`}>
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]">
        {img ? <img src={img} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover" /> : <MockUI p={p} />}
      </div>
      {!img && showBadge && <div className="absolute top-3 right-3"><PlaceholderBadge label="Placeholder thumbnail" note={p.thumbnail.note} /></div>}
    </div>
  )
}
