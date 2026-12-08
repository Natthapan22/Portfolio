import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useFinePointer, useReducedMotionPref } from '../lib/env'

/**
 * A faceted brilliant-cut diamond outline that trails the pointer and grows over interactive elements.
 * The native cursor stays visible for usability. Disabled on touch devices and with reduced motion.
 */
// The gem outline: tip (culet) at (24, 50) in a 0 0 48 54 viewBox. Rotating 135° around (24, 27) points the tip to the upper-left.
// After rotation the tip sits 16.26 viewBox units up and left of the centre. The square box is sized by height (54 units),
// so shifting the box by +16.26/54 = +30.1175% puts the tip exactly on the mouse point, at any size (hover included).
const X_SHIFT = 'calc(-50% + 30.1175%)'
const ORIGIN = '19.8825% 19.8825%'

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
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[100]"
      style={{ x: sx, y: sy, translateX: X_SHIFT, translateY: X_SHIFT, transformOrigin: ORIGIN }}
      animate={{ width: size, height: size, opacity: visible ? 1 : 0, scale: down ? 0.8 : 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      <svg viewBox="0 0 48 54" className="block h-full w-full overflow-visible" fill="none">
        <g transform="rotate(135 24 27)">
        <path
          d="M15 4H33L44 20L24 50L4 20Z"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill={hover ? 'rgba(56,189,248,0.25)' : 'rgba(56,189,248,0)'}
        />
        <g stroke="#38BDF8" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round">
          <path d="M4 20H44" />
          <path d="M15 4L20 20M33 4L28 20" />
          <path d="M15 4L24 12L33 4" />
          <path d="M12 20L24 50M36 20L24 50" />
          <path d="M24 20V50" />
        </g>
        </g>
      </svg>
    </motion.div>
  )
}
