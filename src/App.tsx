import { useEffect, useState } from 'react'
import { LangProvider, useLang } from './lang'
import { Card, Icon, Reveal, Section } from './components/ui'
import {
  about, education, experience, infraCards, levelLabel, pipeline, profile, projects, skillGroups, ui,
} from './content'
import heroImg from './assets/hero.webp'
import aboutImg from './assets/about.webp'

const navIds = ['about', 'skills', 'experience', 'projects', 'infra', 'contact'] as const

function Nav() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-linear-to-br from-accent2 to-accent font-mono text-sm font-bold text-ink">N</span>
          <span className="hidden sm:inline">Natthapan J.</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-mute md:flex">
          {navIds.map((id) => (
            <li key={id}><a className="transition-colors hover:text-white" href={`#${id}`}>{t(ui.nav[id])}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <div className="flex rounded-full border border-line p-0.5 font-mono text-xs" role="group" aria-label="Language">
            {(['en', 'th'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setLang(k)}
                aria-pressed={lang === k}
                className={`rounded-full px-3 py-1 uppercase transition-colors ${lang === k ? 'bg-accent text-ink' : 'text-mute hover:text-white'}`}
              >{k}</button>
            ))}
          </div>
          <button className="grid h-9 w-9 place-items-center rounded-lg border border-line md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-line bg-ink/95 px-5 py-3 md:hidden">
          {navIds.map((id) => (
            <li key={id}><a className="block py-3 text-mute hover:text-white" href={`#${id}`} onClick={() => setOpen(false)}>{t(ui.nav[id])}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}

function Hero() {
  const { t } = useLang()
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="blob absolute -top-24 right-[-8%] -z-10 h-96 w-96 rounded-full bg-accent2/20 blur-[110px]" />
      <div className="blob absolute top-1/2 left-[-10%] -z-10 h-80 w-80 rounded-full bg-accent/15 blur-[110px]" style={{ animationDelay: '-4s' }} />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3.5 py-1.5 text-xs text-mute">
              <span className="dot-live h-2 w-2 rounded-full bg-accent" /> {t(ui.hero.status)}
            </span>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-7 font-mono text-sm text-accent2">{t(ui.hero.hi)}</p>
            <h1 className="mt-2 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
              Natthapan<br /><span className="grad-text">Jankaitong</span>
            </h1>
            <p className="mt-3 text-lg text-mute sm:text-xl">{profile.nameTh} · <span className="text-white">{t(ui.hero.role)}</span></p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">{t(ui.hero.tagline)}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-accent2 to-accent px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5">
                {t(ui.hero.ctaWork)} <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a href="#contact" className="rounded-xl border border-line bg-panel/60 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent/50">{t(ui.hero.ctaContact)}</a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-panel/60 px-4 py-3 text-sm font-semibold transition-colors hover:border-accent/50" aria-label="GitHub">
                {Icon.github} <span className="hidden sm:inline">GitHub</span>
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200} className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-accent2/40 via-transparent to-accent/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel p-2">
              <img src={heroImg} alt="Portrait of Natthapan Jankaitong" width={800} height={1000} className="aspect-[4/5] w-full rounded-[1.4rem] object-cover" fetchPriority="high" />
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-xl border border-line bg-ink/90 px-4 py-3 font-mono text-xs shadow-xl backdrop-blur sm:-left-8">
              <span className="text-mute">$ </span><span className="text-accent">deploy</span> <span className="text-white">--env production</span>
              <div className="mt-1 text-mute">✓ GitHub Actions · Docker · AWS</div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-4 px-5 sm:px-8 lg:grid-cols-4">
        {ui.stats.map((s, i) => (
          <Reveal key={s.v} delay={i * 70}>
            <div className="rounded-2xl border border-line bg-panel/60 p-5">
              <div className="grad-text text-3xl font-semibold sm:text-4xl">{s.v}</div>
              <div className="mt-1 text-sm text-mute">{t(s.k)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function About() {
  const { t } = useLang()
  return (
    <Section id="about" eyebrow={ui.sections.about.eyebrow} title={ui.sections.about.title}>
      <div className="grid items-start gap-12 lg:grid-cols-[360px_1fr]">
        <Reveal>
          <div className="relative mx-auto max-w-xs lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-line">
              <img src={aboutImg} alt="Natthapan on graduation night holding a bouquet" width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5" />
          </div>
        </Reveal>
        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 80}><p className="mb-5 text-base leading-relaxed text-mute sm:text-lg">{t(p)}</p></Reveal>
          ))}
          <Reveal delay={200}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.v.en} className="bg-panel p-5">
                  <dt className="font-mono text-xs uppercase tracking-wider text-accent">{t(f.k)}</dt>
                  <dd className="mt-1.5 text-sm">{t(f.v)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  const { t } = useLang()
  return (
    <Section id="skills" eyebrow={ui.sections.skills.eyebrow} title={ui.sections.skills.title}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title.en} delay={(i % 3) * 70}>
            <Card className="h-full p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent2">{t(g.title)}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  const { t } = useLang()
  return (
    <Section id="experience" eyebrow={ui.sections.experience.eyebrow} title={ui.sections.experience.title}>
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
        {experience.map((e, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-ink sm:-left-[47px]" />
            <Reveal>
              <Card className="p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-semibold">{t(e.role)} <span className="text-accent">· {t(e.org)}</span></h3>
                </div>
                <p className="mt-1 font-mono text-xs text-mute">{t(e.meta)}</p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-mute sm:text-base">
                  {e.points.map((p, j) => (
                    <li key={j} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{t(p)}</li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  const { t } = useLang()
  return (
    <Section id="projects" eyebrow={ui.sections.projects.eyebrow} title={ui.sections.projects.title}>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={i} delay={i * 80} className={i === 0 ? 'md:col-span-2' : ''}>
            <Card className="flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent2">{t(p.tag)}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{t(p.title)}</h3>
                </div>
                {p.link && (
                  <a href={p.link.href} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs text-mute transition-colors hover:border-accent/50 hover:text-white">
                    {p.link.label} {Icon.arrow}
                  </a>
                )}
              </div>
              <p className={`mt-4 text-mute ${i === 0 ? 'max-w-3xl text-base sm:text-lg' : 'text-sm sm:text-base'}`}>{t(p.desc)}</p>
              <div className="mt-6 flex flex-wrap gap-2 pt-1">
                {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

const levelStyle = {
  'hands-on': 'border-accent/40 bg-accent/10 text-accent',
  support: 'border-accent2/40 bg-accent2/10 text-accent2',
  learning: 'border-amber-300/40 bg-amber-300/10 text-amber-200',
} as const

function Infra() {
  const { t } = useLang()
  return (
    <Section id="infra" eyebrow={ui.sections.infra.eyebrow} title={ui.sections.infra.title}>
      <Reveal>
        <div className="card p-6 sm:p-8">
          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
            {pipeline.map((s, i) => (
              <div key={s.n} className="flex flex-1 items-center gap-3 lg:contents">
                <div className="flex-1 rounded-xl border border-line bg-ink/70 px-4 py-3 text-center">
                  <div className="font-mono text-sm font-semibold text-white">{s.n}</div>
                  <div className="mt-0.5 text-xs text-mute">{t(s.s)}</div>
                </div>
                {i < pipeline.length - 1 && <div className="flow-line hidden h-0.5 w-8 shrink-0 rounded lg:block" aria-hidden />}
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-mute">
            {t({ en: 'A simplified view of the delivery workflow I use at SuperSix.', th: 'ภาพสรุปแบบย่อของขั้นตอนการส่งมอบงานที่ผมใช้ที่ SuperSix' })}
          </p>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {infraCards.map((c, i) => (
          <Reveal key={c.title.en} delay={(i % 3) * 70}>
            <Card className="h-full p-6">
              <span className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${levelStyle[c.level]}`}>{t(levelLabel[c.level])}</span>
              <h3 className="mt-4 text-lg font-semibold">{t(c.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{t(c.desc)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{c.tags.map((x) => <span key={x} className="chip">{x}</span>)}</div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Education() {
  const { t } = useLang()
  return (
    <Section id="education" eyebrow={ui.sections.education.eyebrow} title={ui.sections.education.title}>
      <Reveal>
        <Card className="p-6 sm:p-8">
          <h3 className="text-xl font-semibold">{t(education.degree)}</h3>
          <p className="mt-1 text-accent">{t(education.school)}</p>
          <p className="mt-1 font-mono text-xs text-mute">{t(education.meta)}</p>
          <h4 className="mt-7 font-mono text-xs uppercase tracking-wider text-accent2">{t(education.cwTitle)}</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {education.coursework.map((c) => <span key={c.en} className="chip !font-sans !text-[.78rem]">{t(c)}</span>)}
          </div>
        </Card>
      </Reveal>
    </Section>
  )
}

function Contact() {
  const { t } = useLang()
  const items = [
    { icon: Icon.mail, label: ui.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Icon.phone, label: ui.contact.phone, value: profile.phone, href: profile.phoneHref },
    { icon: Icon.line, label: ui.contact.line, value: profile.line, href: profile.lineHref },
    { icon: Icon.github, label: ui.contact.github, value: profile.githubLabel, href: profile.github },
  ]
  return (
    <Section id="contact" eyebrow={ui.sections.contact.eyebrow} title={ui.sections.contact.title}>
      <Reveal>
        <p className="max-w-2xl text-lg text-mute">{t(ui.contact.text)}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.value} delay={i * 70}>
            <a href={it.href} target={it.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block">
              <Card className="flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-ink text-accent">{it.icon}</span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-wider text-mute">{t(it.label)}</span>
                  <span className="block truncate text-base font-medium">{it.value}</span>
                </span>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-mute sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Natthapan Jankaitong. {t(ui.footer)}</p>
        <a href="#top" className="transition-colors hover:text-white">{t(ui.toTop)} ↑</a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Infra />
        <Education />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
