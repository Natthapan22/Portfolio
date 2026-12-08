import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Cloud, Database, Layout, Server, ServerCog } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../components/Heading'
import { Reveal } from '../components/Reveal'
import { evidenceInfo, skillCategories, type Evidence, type SkillCategory } from '../data/skills'

const icons: Record<SkillCategory['icon'], typeof Layout> = { frontend: Layout, backend: Server, database: Database, devops: ServerCog, cloud: Cloud, ai: Bot }
const evColor: Record<Evidence, string> = {
  SuperSix: 'bg-[#A99BCB]/20 text-[#5E4E8C] dark:text-[#CFC5EA]',
  Internship: 'bg-[#8FB7A8]/20 text-[#2F6B57] dark:text-[#B5DCCB]',
  Coursework: 'bg-[#C9B79C]/25 text-[#7A5E2F] dark:text-[#E3D3B6]',
  'Hands-on': 'bg-fg/10 text-fg',
}

/** Monogram "icon" for a technology, so we don't ship dozens of brand SVGs. */
function Mono({ name }: { name: string }) {
  const letters = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-fg text-[11px] font-semibold text-bg" aria-hidden>{letters}</span>
}

export default function Skills() {
  const [active, setActive] = useState(skillCategories[0].id)
  const cat = skillCategories.find((c) => c.id === active)!
  const Icon = icons[cat.icon]
  const used = cat.skills.filter((s) => s.evidence?.some((e) => e === 'SuperSix' || e === 'Internship' || e === 'Hands-on')).length

  return (
    <>
      <PageHeader index="03" eyebrow="Skills & technologies" title={<>The tools I <em className="text-accent">reach for</em>.</>}
        intro="No self-rated percentages. Each tool shows where I actually used it, taken straight from my CV and transcript." />

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-10">
        <Reveal>
          <div role="tablist" aria-label="Skill categories" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {skillCategories.map((c) => {
              const I = icons[c.icon]
              const on = c.id === active
              return (
                <button key={c.id} role="tab" aria-selected={on} aria-controls="skill-panel" id={`tab-${c.id}`} onClick={() => setActive(c.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors ${on ? 'border-transparent text-bg' : 'border-line text-muted hover:border-fg hover:text-fg'}`}>
                  {on && <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <I size={15} className="relative" /><span className="relative">{c.title}</span>
                  <span className={`relative font-mono text-[10px] ${on ? 'opacity-70' : 'opacity-60'}`}>{c.skills.length}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}
              className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="stage relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
                <div className="aurora -top-20 -right-20 h-64 w-64 bg-[#A99BCB]/30" />
                <Icon size={30} strokeWidth={1.3} className="relative text-[#A99BCB]" />
                <h2 className="font-display relative mt-8 text-5xl leading-none">{cat.title}</h2>
                <p className="relative mt-4 text-white/65">{cat.blurb}</p>
                <div className="relative mt-10">
                  <div className="flex justify-between font-mono text-[11px] text-white/55"><span>Used in real work</span><span>{used} / {cat.skills.length}</span></div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full bg-[#A99BCB]" initial={{ width: 0 }} animate={{ width: `${(used / cat.skills.length) * 100}%` }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }} />
                  </div>
                  <p className="mt-3 text-xs text-white/45">Share of this category with documented use at SuperSix, the internship, or confirmed hands-on use.</p>
                </div>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {cat.skills.map((s, i) => (
                  <motion.li key={s.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-card p-3 pr-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent">
                    <Mono name={s.name} />
                    <div className="min-w-0">
                      <p className="text-[15px] font-medium leading-tight">{s.name}</p>
                      {s.evidence && (
                        <div className="mt-1 flex flex-wrap gap-1">
                          {s.evidence.map((e) => <span key={e} title={evidenceInfo[e]} className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${evColor[e]}`}>{e}</span>)}
                        </div>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 text-xs text-muted">
            <span className="eyebrow">Legend</span>
            {(Object.keys(evidenceInfo) as Evidence[]).map((e) => (
              <span key={e} className="flex items-center gap-2"><span className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${evColor[e]}`}>{e}</span>{evidenceInfo[e]}</span>
            ))}
            <span>No tag: listed on my CV.</span>
          </div>
        </Reveal>
      </section>
    </>
  )
}
