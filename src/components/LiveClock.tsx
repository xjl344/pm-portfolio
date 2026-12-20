import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE_INFO } from '../data/projects'

function formatTianjinTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return new Date().toTimeString().slice(0, 8)
  }
}

export function LiveClock() {
  const [time, setTime] = useState(formatTianjinTime)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTianjinTime()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="pointer-events-none fixed right-5 bottom-4 z-30 flex items-center gap-2.5 md:right-8 md:bottom-5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/90 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-ink hover:text-white"
            aria-label="回到顶部"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
      <div className="hidden rounded-full border border-black/[0.08] bg-white/85 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.06em] text-ink/80 tabular-nums backdrop-blur-sm sm:block">
        {SITE_INFO.location}. {time}
      </div>
    </div>
  )
}
