import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import aboutImg from '../assets/about.webp'
import { Counter } from '../components/Counter'
import { PageHeader, SectionTitle } from '../components/Heading'
import { Reveal } from '../components/Reveal'
import { Timeline } from '../components/Timeline'
import { journey } from '../data/experience'
import { profile } from '../data/profile'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  return (
    <>
      <PageHeader index="02" eyebrow="About me" title={<>Code that ships, <em className="text-accent">systems</em> that keep running.</>} />

      <section ref={ref} className="mx-auto grid max-w-7xl gap-14 px-6 pb-28 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-line shadow-soft">
            <motion.img style={{ y, scale: 1.2 }} src={aboutImg} alt={`${profile.name} on graduation night`} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
        </Reveal>
        <div className="lg:pt-6">
          {profile.summary.map((s, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className={i === 0 ? 'font-display text-3xl leading-snug sm:text-4xl' : 'mt-6 text-lg leading-relaxed text-muted'}>{s}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className="mt-12 rounded-2xl border border-line bg-card p-6 shadow-soft">
              <p className="eyebrow">Background</p>
              <p className="mt-3 leading-relaxed">{profile.background}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 sm:px-10 lg:grid-cols-4">
          {profile.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={`py-12 pr-6 ${i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-line pl-6 lg:pl-8' : ''}`}>
              <p className="font-display text-7xl leading-none sm:text-8xl"><Counter to={s.value} suffix={s.suffix} /></p>
              <p className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 sm:px-10">
        <SectionTitle eyebrow="Career interests" title={<>Where I want to <em>grow</em></>} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {profile.careerInterests.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="group border-t border-fg/80 pt-6">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="font-display mt-3 text-3xl transition-transform duration-500 group-hover:translate-x-1">{c.title}</h3>
              <p className="mt-3 text-muted">{c.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="mt-20">
          <p className="eyebrow">Technical interests</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {profile.technicalInterests.map((t) => (
              <span key={t} className="rounded-full border border-line bg-card px-5 py-2.5 text-sm shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent">{t}</span>
            ))}
          </div>
        </Reveal>
        <div className="mt-20 grid gap-6 sm:grid-cols-2">
          <Reveal className="rounded-2xl bg-card p-6 shadow-soft"><p className="eyebrow">Beyond code</p><p className="font-display mt-3 text-2xl">{profile.creative.join(' & ')}</p></Reveal>
          <Reveal delay={0.08} className="rounded-2xl bg-card p-6 shadow-soft"><p className="eyebrow">Languages</p><p className="font-display mt-3 text-2xl">{profile.languages.join(' · ')}</p></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-32 sm:px-10">
        <SectionTitle eyebrow="Education & experience" title={<>The short <em>timeline</em></>} />
        <p className="mt-4 text-sm text-muted">Tap an entry to expand it.</p>
        <div className="mt-12"><Timeline items={journey} defaultOpen="supersix" /></div>
      </section>
    </>
  )
}
