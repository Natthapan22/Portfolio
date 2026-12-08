import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectCover } from '../components/ProjectCover'
import { ProjectDetailBody } from '../components/ProjectDetailBody'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  if (idx < 0) return <NotFound />
  const p = projects[idx]
  const next = projects[(idx + 1) % projects.length]
  return (
    <article className="mx-auto max-w-6xl px-6 pt-32 pb-28 sm:px-10 sm:pt-40">
      <Reveal><Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={14} /> All projects</Link></Reveal>
      <Reveal delay={0.05}>
        <p className="eyebrow mt-10">{p.tagline}</p>
        <h1 className="font-display mt-3 text-[clamp(3rem,8vw,6.5rem)] leading-[0.95]">{p.name}</h1>
        <div className="mt-5 flex flex-wrap gap-2">{p.categories.map((c) => <span key={c} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{c}</span>)}</div>
      </Reveal>
      <Reveal delay={0.1} className="mt-12"><ProjectCover p={p} className="aspect-[16/8] rounded-[2rem]" /></Reveal>
      <Reveal delay={0.15} className="mt-14"><ProjectDetailBody p={p} /></Reveal>
      <Reveal className="mt-24 border-t border-line pt-10">
        <Link to={`/projects/${next.slug}`} className="group flex items-end justify-between gap-6">
          <span><span className="eyebrow">Next project</span><span className="font-display mt-2 block text-4xl sm:text-6xl">{next.name}</span></span>
          <ArrowRight className="mb-3 h-8 w-8 transition-transform duration-500 group-hover:translate-x-2" strokeWidth={1.3} />
        </Link>
      </Reveal>
    </article>
  )
}
