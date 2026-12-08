import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { PageHeader, SectionTitle } from '../components/Heading'
import { Reveal } from '../components/Reveal'
import { Timeline } from '../components/Timeline'
import { education, experience, journey } from '../data/experience'

const milestones = [
  { year: '2007', label: 'Started at Darasamutr Sriracha School' },
  { year: '2022', label: 'Began B.Sc. ICT at Sripatum University' },
  { year: '2025', label: 'Co-op: Programmer intern at National Telecom' },
  { year: 'Dec 2025', label: 'Graduated, B.Sc. ICT' },
  { year: 'Jul 2026', label: 'Full Stack Developer at SuperSix' },
]

function MilestoneStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-14%'])
  return (
    <section ref={ref} className="stage overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10"><p className="eyebrow">Milestones</p></div>
      <motion.ol style={{ x }} className="mt-10 flex w-max gap-6 px-6 sm:gap-10 sm:px-10">
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.year} delay={i * 0.08} className="w-64 shrink-0 border-t border-white/15 pt-5 sm:w-72">
            <p className="font-display text-6xl text-[#A99BCB] sm:text-7xl">{m.year}</p>
            <p className="mt-3 text-sm text-white/65">{m.label}</p>
          </Reveal>
        ))}
      </motion.ol>
    </section>
  )
}

export default function Experience() {
  return (
    <>
      <PageHeader index="05" eyebrow="Experience & journey" title={<>The journey <em className="text-accent">so far</em>.</>}
        intro="School to university to production. Scroll the timeline, and open any entry for details." />
      <MilestoneStrip />
      <section className="mx-auto max-w-5xl px-6 py-28 sm:px-10">
        <SectionTitle eyebrow="Career timeline" title={<>Everything, in <em>order</em></>} />
        <div className="mt-14"><Timeline items={journey} /></div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-32 sm:px-10 md:grid-cols-2">
        <Reveal className="rounded-[2rem] border border-line bg-card p-8 shadow-soft">
          <p className="eyebrow">Work experience</p>
          <ul className="mt-6 space-y-6">
            {experience.map((e) => (
              <li key={e.id}><p className="font-display text-2xl">{e.title}</p><p className="text-sm text-accent">{e.org}</p><p className="mt-1 font-mono text-xs text-muted">{e.period}</p></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-[2rem] border border-line bg-card p-8 shadow-soft">
          <p className="eyebrow">Education</p>
          <ul className="mt-6 space-y-6">
            {education.map((e) => (
              <li key={e.id}><p className="font-display text-2xl">{e.title}</p><p className="text-sm text-accent">{e.org}</p><p className="mt-1 font-mono text-xs text-muted">{e.period}</p></li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  )
}
