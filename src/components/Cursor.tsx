import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useFinePointer, useReducedMotionPref } from '../lib/env'

/**
 * A faceted brilliant-cut diamond outline that trails the pointer and grows over interactive elements.
 * The native cursor stays visible for usability. Disabled on touch devices and with reduced motion.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotionPref()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!fine || reduce) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY); setVisible(true)
      const t = e.target as Element | null
      setHover(!!t?.closest('a, button, [role="button"], input, textarea, select, label, [data-cursor]'))
    }
    const leave = () => setVisible(false)
    const d = () => setDown(true)
    const u = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', d)
    window.addEventListener('pointerup', u)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', d)
      window.removeEventListener('pointerup', u)
    }
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null
  const size = hover ? 46 : 26
  return (
    <motion.div
      aria-hidden
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: size, height: size, opacity: visible ? 1 : 0, scale: down ? 0.8 : 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      <svg viewBox="0 0 48 54" className="block h-full w-full" fill="none">
        <path
          d="M15 4H33L44 20L24 50L4 20Z"
          stroke="#A99BCB"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill={hover ? 'rgba(169,155,203,0.25)' : 'rgba(169,155,203,0)'}
        />
        <g stroke="#A99BCB" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
          <path d="M4 20H44" />
          <path d="M15 4L20 20M33 4L28 20" />
          <path d="M15 4L24 12L33 4" />
          <path d="M12 20L24 50M36 20L24 50" />
          <path d="M24 20V50" />
        </g>
      </svg>
    </motion.div>
  )
}
