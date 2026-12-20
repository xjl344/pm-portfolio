import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'
import type { ProjectImage } from '../data/projects'

interface LightboxProps {
  images: ProjectImage[]
  index: number | null
  onClose: () => void
  onChange: (nextIndex: number) => void
}

export function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false)
  const isOpen = index !== null && images[index] !== undefined
  const current = isOpen ? images[index] : null

  useEffect(() => {
    setZoomed(false)
  }, [index])

  useEffect(() => {
    if (!isOpen || index === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey, true)
    }
  }, [isOpen, index, images.length, onClose, onChange])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && current && index !== null && (
        <motion.div
          key="lightbox"
          className="fixed inset-0 z-[160] flex flex-col bg-black/92 text-white backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
        >
          {/* 顶部栏 */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4 md:px-6">
            <div className="flex items-center gap-3 font-mono text-[12px] text-white/75">
              <span>
                {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              {current.tag && (
                <span className="rounded-full border border-white/20 px-2 py-0.5 text-[10.5px] text-white/90">
                  {current.tag}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:bg-white hover:text-black"
                aria-label={zoomed ? '缩小' : '放大'}
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:bg-white hover:text-black"
                aria-label="关闭预览"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 主图区 */}
          <div
            className={`relative flex flex-1 items-center justify-center p-4 md:p-10 ${
              zoomed ? 'overflow-auto' : 'overflow-hidden'
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
          >
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.caption}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24 }}
              onClick={() => setZoomed((z) => !z)}
              className={`rounded-lg bg-white shadow-2xl transition-all duration-300 ${
                zoomed
                  ? 'max-h-none max-w-none cursor-zoom-out'
                  : 'max-h-full max-w-full cursor-zoom-in object-contain'
              }`}
              style={zoomed ? { width: 'min(1600px, 180vw)' } : undefined}
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onChange((index - 1 + images.length) % images.length)
                  }}
                  className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:bg-white hover:text-black md:left-6"
                  aria-label="上一张"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onChange((index + 1) % images.length)
                  }}
                  className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:bg-white hover:text-black md:right-6"
                  aria-label="下一张"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* 底部图注 */}
          <div className="shrink-0 border-t border-white/10 px-5 py-3.5 text-center text-[13px] text-white/85">
            {current.caption}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
