import React, { createContext, useContext, useState, useCallback, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCursorPill } from './CursorContext'

interface TransitionContextValue {
  navigateWithGrid: (to: string, sectionId?: string) => void
  isTransitioning: boolean
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithGrid: () => {},
  isTransitioning: false,
})

export function useGridTransition() {
  return useContext(TransitionContext)
}

const V_LINES = [25, 50, 75]
const H_LINES = [25, 50, 75]

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { setPill } = useCursorPill()
  const [phase, setPhase] = useState<'idle' | 'in' | 'out'>('idle')
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  const navigateWithGrid = useCallback(
    (to: string, sectionId?: string) => {
      setPill(null)

      // 同页锚点平滑滚动，不触发全屏切页
      if (to === location.pathname && sectionId) {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        return
      }
      if (to === location.pathname && !sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (prefersReduced) {
        navigate(to)
        window.scrollTo({ top: 0 })
        if (sectionId) {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto' })
          }, 40)
        }
        return
      }

      clearTimers()
      setPhase('in')

      const t1 = window.setTimeout(() => {
        navigate(to)
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
        if (sectionId) {
          window.setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
          }, 120)
        }
        setPhase('out')
      }, 360)

      const t2 = window.setTimeout(() => {
        setPhase('idle')
      }, 760)

      timersRef.current = [t1, t2]
    },
    [location.pathname, navigate, setPill]
  )

  return (
    <TransitionContext.Provider value={{ navigateWithGrid, isTransitioning: phase !== 'idle' }}>
      {children}
      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="grid-transition"
            className="pointer-events-auto fixed inset-0 z-[100] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            aria-hidden="true"
          >
            {/* 柔和白色遮罩幕布 */}
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'in' ? 0.96 : 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* 4 条纵向细线 + 4 条横向细线 */}
            <div className="absolute inset-0 mx-auto max-w-[1440px] border-x border-black/25">
              {V_LINES.map((pct, i) => (
                <motion.div
                  key={`v-${pct}`}
                  className="absolute top-0 bottom-0 w-px bg-black/75"
                  style={{ left: `${pct}%`, transformOrigin: phase === 'in' ? 'top' : 'bottom' }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: phase === 'in' ? 1 : 0 }}
                  transition={{
                    duration: 0.32,
                    delay: i * 0.035,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />
              ))}
              {H_LINES.map((pct, i) => (
                <motion.div
                  key={`h-${pct}`}
                  className="absolute right-0 left-0 h-px bg-black/75"
                  style={{ top: `${pct}%`, transformOrigin: phase === 'in' ? 'left' : 'right' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: phase === 'in' ? 1 : 0 }}
                  transition={{
                    duration: 0.32,
                    delay: i * 0.035,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />
              ))}

              {/* 交点 + 定位十字标 */}
              {V_LINES.map((vx, i) =>
                H_LINES.map((hy, j) => (
                  <motion.span
                    key={`m-${vx}-${hy}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[12px] leading-none text-black/80"
                    style={{ left: `${vx}%`, top: `${hy}%` }}
                    initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
                    animate={{
                      opacity: phase === 'in' ? 1 : 0,
                      scale: phase === 'in' ? 1 : 0.4,
                      rotate: phase === 'in' ? 0 : 45,
                    }}
                    transition={{ duration: 0.24, delay: (i + j) * 0.025 }}
                  >
                    +
                  </motion.span>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}
