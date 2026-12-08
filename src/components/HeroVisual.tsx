import { lazy, Suspense, useEffect, useState } from 'react'
import { hasWebGL, useReducedMotionPref } from '../lib/env'

const HeroScene = lazy(() => import('../three/HeroScene'))

/** Static fallback: soft lilac orb drawn with CSS, used without WebGL or with reduced motion. */
export function HeroFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative h-[46vmin] w-[46vmin]">
        <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #E9E3F7 0%, #A99BCB 38%, #4B4366 75%, #191B20 100%)', boxShadow: '0 40px 120px -20px rgba(169,155,203,.45)' }} />
        <div className="absolute -inset-[12%] rounded-full border border-white/10" />
        <div className="absolute -inset-[26%] rounded-full border border-white/5" />
      </div>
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
