import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export interface CursorPillState {
  label: string
  bg: string
  text: string
}

interface CursorContextValue {
  setPill: (pill: CursorPillState | null) => void
}

const CursorContext = createContext<CursorContextValue>({ setPill: () => {} })

export function useCursorPill() {
  return useContext(CursorContext)
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [pill, setPillState] = useState<CursorPillState | null>(null)
  const rawX = useMotionValue(-200)
  const rawY = useMotionValue(-200)

  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.45 })

  const setPill = useCallback((next: CursorPillState | null) => {
    setPillState(next)
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [rawX, rawY])

  useEffect(() => {
    if (pill) {
      document.body.classList.add('custom-cursor-active')
    } else {
      document.body.classList.remove('custom-cursor-active')
    }
    return () => document.body.classList.remove('custom-cursor-active')
  }, [pill])

  return (
    <CursorContext.Provider value={{ setPill }}>
      {children}
      <motion.div
        className="custom-pill-cursor pointer-events-none fixed top-0 left-0 z-[120]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        aria-hidden="true"
      >
        <AnimatePresence>
          {pill && (
            <motion.div
              key={pill.label + pill.bg}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={{ type: 'spring', stiffness: 460, damping: 30 }}
              style={{ backgroundColor: pill.bg, color: pill.text }}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium tracking-[0.02em] whitespace-nowrap shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            >
              <span>{pill.label}</span>
              <span className="text-[11px] leading-none">↗</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </CursorContext.Provider>
  )
}
