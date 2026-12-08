import Lenis from 'lenis'
import { useEffect } from 'react'
import { useReducedMotionPref } from '../lib/env'

let lenis: Lenis | null = null
export const getLenis = () => lenis
export function scrollTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

/** Lenis smooth scrolling (skipped with reduced motion) (scroll reset happens in Layout after the exit transition). */
export function SmoothScroll() {
  const reduce = useReducedMotionPref()
  useEffect(() => {
    if (reduce) return
    lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let id = 0
    const raf = (t: number) => { lenis?.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null }
  }, [reduce])
  return null
}
