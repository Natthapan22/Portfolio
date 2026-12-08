import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useReducedMotionPref } from '../lib/env'

/** Elegant first-load screen: monogram + progress hairline, then a curtain lift. */
export function Loader() {
  const reduce = useReducedMotionPref()
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), reduce ? 150 : 1300)
    return () => clearTimeout(t)
  }, [reduce])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#101114] text-[#F1EFEA]"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Loading"
        >
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-display text-6xl italic">
            N<span className="text-[#A99BCB]">.</span>J
          </motion.div>
          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.div className="h-full bg-[#A99BCB]" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} />
          </div>
          <p className="mt-4 font-mono text-[10px] tracking-[0.3em] text-white/50 uppercase">Portfolio · 2026</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
