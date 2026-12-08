import { lazy, Suspense, useEffect, useState } from 'react'
import { hasWebGL, useReducedMotionPref } from '../lib/env'

const HeroScene = lazy(() => import('../three/HeroScene'))

/** Static fallback: a faceted brilliant-cut diamond drawn as SVG (no WebGL, or reduced motion). */
export function HeroFallback() {
  const C = { a: '#F3EEFB', b: '#D8CEF0', c: '#A99BCB', d: '#7E6DAA', e: '#5B4D84', f: '#3E3560' }
  return (
    <div className="absolute inset-0 grid place-items-center sm:place-items-center sm:[&>svg]:translate-x-[24vw]" aria-hidden>
      <svg viewBox="0 0 400 360" className="w-[min(60vw,34rem)] sm:w-[min(40vw,26rem)] sm:-translate-y-[8vh] drop-shadow-[0_30px_80px_rgba(169,155,203,.35)] max-sm:-translate-y-[22vh]">
        <defs>
          <linearGradient id="dg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.a} /><stop offset="1" stopColor={C.c} /></linearGradient>
          <linearGradient id="dg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.c} /><stop offset="1" stopColor={C.e} /></linearGradient>
        </defs>
        {/* crown */}
        <polygon points="120,40 280,40 200,120" fill={C.a} opacity=".95" />
        <polygon points="120,40 200,120 60,120" fill="url(#dg1)" />
        <polygon points="280,40 340,120 200,120" fill={C.b} />
        <polygon points="120,40 60,120 20,120 70,40" fill={C.c} />
        <polygon points="280,40 330,40 380,120 340,120" fill={C.d} />
        <polygon points="70,40 120,40 60,120 20,120" fill={C.b} opacity=".7" />
        <polygon points="280,40 330,40 340,120" fill={C.c} />
        {/* girdle */}
        <polygon points="20,120 380,120 340,128 60,128" fill={C.d} />
        {/* pavilion */}
        <polygon points="60,128 130,128 200,330" fill={C.c} />
        <polygon points="130,128 200,128 200,330" fill="url(#dg2)" />
        <polygon points="200,128 270,128 200,330" fill={C.d} />
        <polygon points="270,128 340,128 200,330" fill={C.e} />
        <polygon points="60,128 20,120 200,330" fill={C.d} opacity=".85" />
        <polygon points="340,128 380,120 200,330" fill={C.f} />
        <polygon points="130,128 200,128 165,128 200,330" fill={C.b} opacity=".35" />
        {/* highlights */}
        <polygon points="120,40 200,40 160,80" fill="#fff" opacity=".45" />
        <circle cx="150" cy="70" r="3" fill="#fff" />
        <circle cx="300" cy="96" r="2" fill="#fff" opacity=".8" />
        <circle cx="250" cy="170" r="2" fill="#fff" opacity=".6" />
        <g stroke="#fff" strokeOpacity=".25" strokeWidth="1" fill="none">
          <polyline points="60,120 120,40 200,120 280,40 340,120" />
          <line x1="130" y1="128" x2="200" y2="120" /><line x1="270" y1="128" x2="200" y2="120" />
        </g>
      </svg>
    </div>
  )
}

/** Mounts the 3D scene lazily, after first paint, only when WebGL is available and motion is allowed. */
export function HeroVisual() {
  const reduce = useReducedMotionPref()
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    const id = requestAnimationFrame(() => setOk(hasWebGL()))
    return () => cancelAnimationFrame(id)
  }, [])
  if (ok === null || !ok || reduce) return <HeroFallback />
  return (
    <Suspense fallback={<HeroFallback />}>
      <HeroScene />
    </Suspense>
  )
}
