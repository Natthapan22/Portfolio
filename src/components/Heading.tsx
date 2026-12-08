import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function PageHeader({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <header className="relative mx-auto max-w-7xl px-6 pt-36 pb-14 sm:px-10 sm:pt-44 sm:pb-20">
      <Reveal>
        <p className="eyebrow flex items-center gap-3"><span className="text-accent">{index}</span><span className="h-px w-10 bg-line" />{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="font-display mt-6 max-w-5xl text-[clamp(3rem,8vw,7.5rem)] leading-[0.95]">{title}</h1>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </header>
  )
}

export function SectionTitle({ eyebrow, title, className = '' }: { eyebrow: string; title: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display mt-4 text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[1.02]">{title}</h2>
    </Reveal>
  )
}
