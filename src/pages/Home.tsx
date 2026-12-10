import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Boxes, Code2, Container, Cloud, GitBranch, Headset, Terminal, Users } from 'lucide-react'
import { lazy, Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.webp'
import { Button } from '../components/Button'
import { SectionTitle } from '../components/Heading'
import { HeroVisual } from '../components/HeroVisual'
import { ProjectCover } from '../components/ProjectCover'
import { Reveal, SplitWords } from '../components/Reveal'
import { Tilt } from '../components/Tilt'
import { profile } from '../data/profile'
import { projects } from '../data/projects'

const AgentOffice = lazy(() => import('./Agents'))

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  return (
    <section ref={ref} className="stage grain relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <div className="aurora -top-40 right-[-10%] h-[38rem] w-[38rem] bg-[#A99BCB]/40" />
      <div className="aurora bottom-[-20%] left-[-15%] h-[30rem] w-[30rem] bg-[#3B3F52]/60" style={{ animationDelay: '-7s' }} />
      <HeroVisual />
      <motion.div style={{ y, opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-24 sm:px-10 sm:pb-28">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur">
          <span className="live-dot h-2 w-2 rounded-full bg-[#86EFAC]" /> {profile.availability} · {profile.location}
        </motion.div>
        <h1 className="font-display mt-8 text-[clamp(3.6rem,11vw,10.5rem)] leading-[0.88]">
          <SplitWords text={profile.firstName} delay={1.3} />
          <br />
          <SplitWords text={profile.lastName} delay={1.42} className="text-[#A99BCB] italic" />
        </h1>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.75, duration: 0.8 }} className="mt-8 grid max-w-5xl gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
          <div>
            <p className="text-xl font-medium sm:text-2xl">{profile.title}</p>
            <p className="mt-1 font-mono text-xs tracking-wider text-white/50">{profile.subtitle}</p>
            <p className="mt-1 font-thai text-sm text-white/50">{profile.nameTh}</p>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-white/65">{profile.intro}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }} className="mt-10 flex flex-wrap gap-3">
          <Button to="/projects" variant="light">View Projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Button>
          <Button to="/contact" variant="ghost" className="!border-white/20 !text-white hover:!border-white">Contact Me</Button>
        </motion.div>
      </motion.div>
      <div className="absolute right-6 bottom-8 z-10 hidden flex-col items-center gap-3 text-white/50 sm:right-10 sm:flex">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-10 w-6 rounded-full border border-white/25"><span className="scroll-dot absolute top-2 left-1/2 -ml-[2px] h-1.5 w-1 rounded-full bg-white/70" /></span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#101114]" />
    </section>
  )
}

function Statement() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const pillars = [
    { icon: Code2, t: 'Build', d: 'Typed APIs and React interfaces in one TypeScript monorepo.' },
    { icon: GitBranch, t: 'Ship', d: 'Docker, GitHub Actions and AWS for staging and production.' },
    { icon: Headset, t: 'Support', d: 'Help Desk and Microsoft 365, so the people using it stay productive.' },
  ]
  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#101114] to-transparent opacity-0 dark:opacity-100" />
      <div ref={ref} className="mx-auto grid max-w-7xl gap-14 px-6 py-28 sm:px-10 sm:py-36 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <Reveal><p className="eyebrow">Hello, I'm Natthapan</p></Reveal>
          <Reveal delay={0.05}>
            <p className="font-display mt-6 text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.06]">
              I build products <em className="text-accent">end to end</em>, and the pipelines that ship them to production.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
            {pillars.map(({ icon: I, t, d }, i) => (
              <Reveal key={t} delay={0.1 + i * 0.08} className="group bg-card p-6 transition-colors duration-500 hover:bg-bg">
                <I size={20} strokeWidth={1.5} className="text-accent transition-transform duration-500 group-hover:-translate-y-1" />
                <p className="font-display mt-6 text-2xl">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1}>
          <Tilt className="rounded-[2rem]" max={4}>
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-soft">
              <motion.img style={{ y: imgY, scale: 1.18 }} src={heroImg} alt={`Portrait of ${profile.name}`} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </Tilt>
          <p className="mt-4 flex justify-between font-mono text-xs text-muted"><span>{profile.location}</span><span>{profile.title}</span></p>
        </Reveal>
      </div>
    </section>
  )
}

function Featured() {
  const p = projects[0]
  return (
    <section className="mx-auto max-w-7xl px-6 pb-28 sm:px-10 sm:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionTitle eyebrow="Selected work" title={<>Currently <em>building</em></>} />
        <Reveal><Link to="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg">All projects <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></Link></Reveal>
      </div>
      <Reveal delay={0.1} className="mt-12">
        <Link to={`/projects/${p.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-line bg-card shadow-soft lg:grid-cols-[1.3fr_1fr]" data-cursor>
          <ProjectCover p={p} className="aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]" />
          <div className="flex flex-col justify-between p-8 sm:p-10">
            <div>
              <p className="font-mono text-xs text-muted">{p.context}</p>
              <h3 className="font-display mt-4 text-5xl">{p.name}</h3>
              <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-1.5">
              {p.tech.slice(0, 7).map((t) => <span key={t} className="rounded-full bg-fg/[.05] px-2.5 py-1 font-mono text-[11px] text-muted">{t}</span>)}
            </div>
          </div>
        </Link>
      </Reveal>
    </section>
  )
}

function Pipeline() {
  const steps = [
    { icon: Terminal, t: 'Code', d: 'TypeScript · Linux' },
    { icon: GitBranch, t: 'CI/CD', d: 'GitHub Actions' },
    { icon: Container, t: 'Container', d: 'Multi-stage Docker' },
    { icon: Cloud, t: 'Cloud', d: 'AWS' },
    { icon: Boxes, t: 'Environments', d: 'Staging + production' },
    { icon: Users, t: 'People', d: 'Help Desk · M365' },
  ]
  return (
    <section className="stage relative overflow-hidden rounded-t-[2.5rem] sm:rounded-t-[4rem]">
      <div className="aurora top-1/3 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 bg-[#A99BCB]/20" />
      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:px-10 sm:py-40">
        <SectionTitle eyebrow="How I ship" title={<>From commit to the people <em className="text-[#A99BCB]">using it</em>.</>} className="max-w-3xl" />
        <ol className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {steps.map(({ icon: I, t, d }, i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="group relative rounded-2xl border border-white/10 bg-white/[.03] p-5 transition-colors duration-500 hover:border-[#A99BCB]/50 hover:bg-white/[.06]">
              <span className="font-mono text-[10px] text-white/40">{String(i + 1).padStart(2, '0')}</span>
              <I size={22} strokeWidth={1.4} className="mt-6 text-[#A99BCB] transition-transform duration-500 group-hover:scale-110" />
              <p className="mt-4 font-medium">{t}</p>
              <p className="mt-1 text-xs text-white/55">{d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={0.3}><p className="mt-8 max-w-xl text-sm text-white/50">A simplified view of the delivery workflow I work with at SuperSix, alongside a Senior Developer.</p></Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const items = ['TypeScript', 'React 19', 'Next.js 15', 'Bun', 'ElysiaJS', 'PostgreSQL', 'Prisma', 'Docker', 'GitHub Actions', 'AWS', 'Linux', 'n8n', 'Microsoft 365']
  return (
    <div className="overflow-hidden border-y border-line py-6" aria-label="Technologies">
      <motion.div className="flex w-max gap-12 whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="font-display flex items-center gap-12 text-3xl text-muted italic" aria-hidden={i >= items.length}>{t}<span className="h-1.5 w-1.5 rounded-full bg-accent" /></span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Suspense fallback={<div className="min-h-[60vh]" />}><AgentOffice /></Suspense>
      <Marquee />
      <div className="h-28 sm:h-36" />
      <Featured />
      <Pipeline />
    </>
  )
}
