import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { useGridTransition } from '../context/TransitionContext'
import { SITE_INFO } from '../data/projects'

const NAV_ITEMS = [
  { label: '关于', section: 'about' },
  { label: '能力', section: 'capabilities' },
  { label: '作品', section: 'works' },
  { label: '联系', section: 'contact' },
]

export function Navbar() {
  const { navigateWithGrid } = useGridTransition()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (section?: string) => {
    setMobileOpen(false)
    navigateWithGrid('/', section)
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-black/[0.08] bg-white/88 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
          <button
            type="button"
            onClick={() => handleNav()}
            className="group flex cursor-pointer items-center gap-2.5 text-left"
            aria-label="返回首页"
          >
            <span className="transition-transform duration-500 ease-out group-hover:rotate-45">
              <BrandMark className="h-7 w-7" />
            </span>
            <span className="text-[13px] font-semibold tracking-tight text-ink">
              {SITE_INFO.name}
            </span>
            <span className="hidden text-[11.5px] text-ink-faint sm:inline">
              · AI 产品经理
            </span>
          </button>

          {/* 桌面导航 */}
          <nav className="hidden items-center gap-8 sm:flex" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.section}
                type="button"
                onClick={() => handleNav(item.section)}
                className="relative cursor-pointer py-1 text-[13px] font-medium text-ink/80 transition-colors hover:text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* 移动端菜单按钮 */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15 text-ink sm:hidden"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* 移动端下拉抽屉 */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 z-30 border-b border-black/10 bg-white/95 px-6 py-6 backdrop-blur-lg sm:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => handleNav(item.section)}
                  className="flex cursor-pointer items-center justify-between border-b border-black/[0.06] pb-3 text-left text-base font-medium text-ink last:border-0 last:pb-0"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink-faint">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
