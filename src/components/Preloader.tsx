import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrandMark } from './BrandMark'

const SEEN_KEY = 'xjl_portfolio_preloader_seen'

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return false
    try {
      return !sessionStorage.getItem(SEEN_KEY)
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        // ignore storage errors
      }
    }, 820)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0a0a0a] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.65, 0, 0.35, 1] } }}
          aria-hidden="true"
        >
          {/* 极细白色 4×4 网格 */}
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]">
            {[25, 50, 75].map((pct) => (
              <motion.div
                key={`pv-${pct}`}
                className="absolute top-0 bottom-0 w-px bg-white/15"
                style={{ left: `${pct}%`, transformOrigin: 'top' }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
            {[25, 50, 75].map((pct) => (
              <motion.div
                key={`ph-${pct}`}
                className="absolute right-0 left-0 h-px bg-white/15"
                style={{ top: `${pct}%`, transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>

          <motion.div
            className="relative flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <BrandMark className="h-11 w-11" inverted />
            <div className="flex items-center gap-3 text-[12px] tracking-[0.18em] text-white/75">
              <span>谢俊磊</span>
              <span className="h-px w-6 bg-white/30" />
              <span>产品作品集</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
