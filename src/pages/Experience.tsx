import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import nightImg from '../assets/journey-night.webp'
import { PageHeader, SectionTitle } from '../components/Heading'
import { Reveal } from '../components/Reveal'
import { Timeline } from '../components/Timeline'
import { education, experience, journey } from '../data/experience'

function GraduationMoment() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const rot = useTransform(scrollYProgress, [0, 1], [-2.5, 2.5])
  return (
    <section ref={ref} className="stage relative overflow-hidden">
      <div className="aurora top-1/4 -left-24 h-96 w-96 bg-[#A99BCB]/20" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pt-14 pb-28 sm:px-10 md:grid-cols-[1fr_20rem] lg:grid-cols-[1fr_23rem] lg:gap-24">
        <Reveal>
          <p className="eyebrow">Dec 2025</p>
          <p className="font-display mt-4 text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.02]">From the classroom <em className="text-[#A99BCB]">to production</em>.</p>
          <p className="mt-6 max-w-md text-white/60">Finished the B.Sc. in Information and Communication Technology in December 2025, then started shipping real systems at SuperSix seven months later.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <motion.div style={{ rotate: rot }} className="mx-auto w-full max-w-[18rem] md:max-w-none">
            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-black/50">
              <motion.img style={{ y, scale: 1.2 }} src={nightImg} alt="Natthapan at night holding a bouquet of flowers" width={640} height={800} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}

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
    <section ref={ref} className="stage overflow-hidden pt-20 pb-16 sm:pt-24">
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
      <GraduationMoment />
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
