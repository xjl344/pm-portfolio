import { useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react'
import { CAPABILITIES, PROJECTS, SITE_INFO, USER_MOMENTS, type Project } from '../data/projects'
import { ProjectCover } from '../components/ProjectCover'
import { WavingCardCanvas, type HeroCardConfig } from '../components/WavingCardCanvas'
import { useCursorPill } from '../context/CursorContext'
import { useGridTransition } from '../context/TransitionContext'

/* ==================== 首屏 3 张原生 WebGL 波浪飘动卡片 ==================== */
const HERO_CARDS: HeroCardConfig[] = [
  {
    id: 'papertech',
    image: './images/mood/mood-papertech.webp',
    label: '03 · PaperTech',
    sub: '物理页码坐标溯源',
    accent: '#312e81',
  },
  {
    id: 'designkb',
    image: './images/mood/mood-designkb.webp',
    overlay: './images/works/02-designkb-home.webp',
    label: '01 · DesignKB',
    sub: '可审计 RAG 工作台',
    accent: '#1d4ed8',
  },
  {
    id: 'glass',
    image: './images/mood/mood-hero-glass.webp',
    label: '01 — 04',
    sub: 'AI 产品经理作品集',
    accent: '#0a0a0a',
    isFrosted: true,
  },
]

function HeroParallaxStack() {
  const { setPill } = useCursorPill()
  const [order, setOrder] = useState([0, 1, 2])
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerRef = useRef({ x: 0, y: 0, active: false })

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })

  const backX = useTransform(sx, [-0.5, 0.5], [-16, 16])
  const backY = useTransform(sy, [-0.5, 0.5], [-12, 12])
  const midX = useTransform(sx, [-0.5, 0.5], [-26, 26])
  const midY = useTransform(sy, [-0.5, 0.5], [-20, 20])
  const frontX = useTransform(sx, [-0.5, 0.5], [-38, 38])
  const frontY = useTransform(sy, [-0.5, 0.5], [-28, 28])

  const slotStyles = [
    { x: backX, y: backY, baseX: -28, baseY: -22, rotate: -6, scale: 0.9, z: 10 },
    { x: midX, y: midY, baseX: 16, baseY: 2, rotate: 2.5, scale: 0.96, z: 20 },
    { x: frontX, y: frontY, baseX: 48, baseY: 36, rotate: -2, scale: 1, z: 30 },
  ]

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(nx)
    my.set(ny)
    pointerRef.current.x = nx
    pointerRef.current.y = ny
    pointerRef.current.active = true
  }

  const handleLeave = () => {
    mx.set(0)
    my.set(0)
    pointerRef.current.active = false
    setPill(null)
  }

  const cycleDeck = () => {
    setOrder((prev) => [prev[2], prev[0], prev[1]])
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseEnter={() => {
        pointerRef.current.active = true
        setPill({ label: '点击切换卡片', bg: '#0a0a0a', text: '#ffffff' })
      }}
      onMouseLeave={handleLeave}
      onClick={cycleDeck}
      className="relative mx-auto flex h-[340px] w-full max-w-[460px] cursor-pointer items-center justify-center select-none sm:h-[420px] lg:mx-0 lg:h-[500px] lg:max-w-[540px]"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          cycleDeck()
        }
      }}
      aria-label="点击切换首屏波浪飘动卡片"
    >
      {order.map((cardIdx, slotIdx) => {
        const card = HERO_CARDS[cardIdx]
        const slot = slotStyles[slotIdx]
        return (
          <motion.div
            key={card.id}
            style={{ x: slot.x, y: slot.y, zIndex: slot.z }}
            className="absolute w-[220px] sm:w-[270px] lg:w-[300px]"
          >
            <motion.div
              animate={{
                x: slot.baseX,
                y: slot.baseY,
                rotate: slot.rotate,
                scale: slot.scale,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            >
              <WavingCardCanvas
                card={card}
                phaseOffset={cardIdx * 2.1}
                pointerRef={pointerRef}
              />
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

/* ==================== 首页单个作品大卡行（问题 → 取舍 → 结果） ==================== */
function ProjectRow({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false)
  const { setPill } = useCursorPill()
  const { navigateWithGrid } = useGridTransition()

  const openProject = () => {
    setPill(null)
    navigateWithGrid(`/works/${project.slug}`)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        setHovered(true)
        setPill({ label: '查看复盘', bg: project.pillBg, text: project.pillText })
      }}
      onMouseLeave={() => {
        setHovered(false)
        setPill(null)
      }}
      onClick={openProject}
      className="group relative cursor-pointer border-b border-black/[0.08] py-12 last:border-b-0 md:py-20"
    >
      <div className="relative flex flex-col lg:flex-row lg:items-center">
        {/* 左侧编号微标 */}
        <motion.div
          className="pointer-events-none mb-2 hidden pr-6 lg:block lg:w-[20%]"
          animate={{ opacity: hovered ? 1 : 0.45, x: hovered ? 0 : 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-[11px] tracking-[0.06em] text-ink-faint">
            作品 {project.index}
          </span>
          <p className="mt-1.5 text-[15px] font-semibold tracking-tight text-ink">
            {project.shortName}
          </p>
          <span
            className="mt-2 block h-0.5 transition-all duration-500"
            style={{
              width: hovered ? '36px' : '14px',
              backgroundColor: project.accent,
            }}
          />
        </motion.div>

        {/* 中心圆角封面卡（仅桌面端悬停左移，避免手机端触摸偏移） */}
        <div className="w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-[48%] lg:max-w-[640px] lg:group-hover:-translate-x-8">
          <ProjectCover project={project} hovered={hovered} variant="card" />
        </div>

        {/* 右侧第 4 列：PM 视角「问题 → 取舍 → 结果」 */}
        <div className="mt-5 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:mt-0 lg:w-[32%] lg:translate-x-2 lg:pl-8 lg:opacity-88 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink-muted">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              {project.category}
            </span>
            <ArrowUpRight className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="mt-3.5 space-y-2.5 text-[12.5px] leading-[1.68]">
            <div>
              <span className="font-semibold text-ink">痛点：</span>
              <span className="text-ink-soft">{project.pmSnapshot.pain}</span>
            </div>
            <div>
              <span className="font-semibold text-ink">取舍：</span>
              <span className="text-ink-soft">{project.pmSnapshot.tradeoff}</span>
            </div>
            <div className="rounded-lg border border-black/[0.07] bg-[#fafaf9] px-3 py-2">
              <span className="font-semibold" style={{ color: project.accent }}>
                结果：
              </span>
              <span className="font-medium text-ink">{project.pmSnapshot.outcome}</span>
            </div>
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink lg:hidden">
            查看完整复盘 <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/* ==================== 首页主组件 ==================== */
export function HomePage() {
  const { navigateWithGrid } = useGridTransition()
  const [openCap, setOpenCap] = useState<string | null>('ai-product')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email)
    } catch {
      // ignore
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <main className="relative z-10">
      {/* 1. HERO 首屏 */}
      <section className="mx-auto flex min-h-[calc(100vh-1rem)] max-w-[1440px] flex-col justify-center px-5 pt-24 pb-16 md:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="lg:col-span-2">
            <HeroParallaxStack />
            <p className="mt-3 max-w-[540px] text-center text-[11.5px] text-ink-faint">
              移动鼠标轻轻拨动 · 点击切换卡片
            </p>
          </div>

          <motion.div
            className="lg:col-span-2 lg:pl-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white/90 px-3 py-1 text-[11.5px] font-medium text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
              {SITE_INFO.title} · {SITE_INFO.direction}
            </div>

            <h1 className="mt-6" aria-label="作品集 PORTFOLIO">
              <span className="flex items-start gap-2.5">
                <span className="text-[clamp(3.2rem,5.4vw,5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ink">
                  作品集
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                  01—04
                </span>
              </span>
              <span className="mt-3 flex max-w-md items-center gap-4">
                <span className="text-[clamp(1.45rem,2.6vw,2.35rem)] leading-none font-light tracking-[0.18em] text-ink/30 uppercase">
                  PORTFOLIO
                </span>
                <span className="h-px flex-1 bg-black/15" aria-hidden="true" />
                <span className="font-mono text-[11.5px] tracking-[0.1em] text-ink-faint">
                  2026
                </span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[14.5px] leading-[1.78] text-ink-muted md:text-[15.5px]">
              {SITE_INFO.education}。这里整理了我的{' '}
              <strong className="font-semibold text-ink">2 段企业级 AI 实习</strong>、
              <strong className="font-semibold text-ink">2 个可溯源 RAG/Agent 开源项目</strong>，以及{' '}
              <strong className="font-semibold text-ink">1 个经过 20 人真机内测的微信小程序</strong>。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateWithGrid('/', 'works')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                浏览 4 个作品
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? '邮箱已复制' : '复制邮箱'}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT 痛点分析与 4 张放大版用户痛点卡片 */}
      <section
        id="about"
        className="mx-auto max-w-[1440px] border-t border-black/10 px-5 py-20 md:px-8 md:py-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-start gap-2.5">
                <h2 className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] font-bold tracking-[-0.03em] text-ink">
                  痛点分析
                </h2>
                <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                  01—04
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <span className="text-[clamp(1rem,1.6vw,1.35rem)] leading-none font-light tracking-[0.18em] text-ink/30 uppercase">
                  PAIN POINTS
                </span>
                <span className="h-px w-16 bg-black/15" aria-hidden="true" />
              </div>
            </div>
            <p className="text-[12.5px] text-ink-faint">
              来自真实可用性测试、真机内测与一线访谈 · 点击直达完整复盘
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {USER_MOMENTS.map((m) => (
              <button
                key={m.slug}
                type="button"
                onClick={() => navigateWithGrid(`/works/${m.slug}`)}
                className="group flex min-h-[248px] cursor-pointer flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 text-left transition-all hover:border-black/30 hover:shadow-[0_18px_45px_rgba(10,15,28,0.08)] md:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 text-[15.5px] font-semibold text-ink">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: m.accent }}
                      />
                      {m.role}
                    </span>
                    <span className="rounded-full bg-black/[0.045] px-2.5 py-1 text-[11.5px] text-ink-faint">
                      {m.source}
                    </span>
                  </div>
                  <p className="mt-4 text-[14.5px] leading-[1.85] text-ink-soft">
                    <strong className="font-semibold text-ink">痛点：</strong>
                    {m.pain}
                  </p>
                </div>

                <div className="mt-6 flex items-start justify-between gap-4 border-t border-black/[0.07] pt-4 text-[13.5px] leading-[1.75]">
                  <span className="font-medium" style={{ color: m.accent }}>
                    我的判断：{m.judgment}
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. CAPABILITIES 核心能力手风琴 */}
      <section
        id="capabilities"
        className="mx-auto max-w-[1440px] border-t border-black/10 px-5 py-16 md:px-8 md:py-24"
      >
        <div className="mb-10 flex items-baseline justify-between">
          <span className="text-[12px] font-medium text-ink-faint">核心能力</span>
          <span className="text-[11.5px] text-ink-faint">点击展开具体产出</span>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {CAPABILITIES.map((cap) => {
            const isOpen = openCap === cap.id
            return (
              <div key={cap.id}>
                <button
                  type="button"
                  onClick={() => setOpenCap(isOpen ? null : cap.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left md:py-7"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-4 md:gap-8">
                    <span className="font-mono text-[12px] text-ink-faint">{cap.index}</span>
                    <h2 className="text-[clamp(1.2rem,2.1vw,1.7rem)] font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1">
                      {cap.title}
                    </h2>
                  </div>
                  <span className="shrink-0 text-[12px] text-ink-muted transition-colors group-hover:text-ink">
                    {isOpen ? '收起' : '查看详情'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-8 pt-2 md:grid-cols-4 md:pb-10">
                        <div className="text-[14px] leading-relaxed text-ink-muted">
                          {cap.summary}
                        </div>
                        <div className="md:col-span-1">
                          <div className="mood-grain relative aspect-[4/3] overflow-hidden rounded-xl border border-black/10">
                            <img
                              src={cap.moodImage}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="md:col-span-2 md:pl-4">
                          <ul className="space-y-2.5 text-[13.5px] text-ink-soft">
                            {cap.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: cap.accent }}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => navigateWithGrid(`/works/${cap.relatedSlug}`)}
                            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-semibold text-ink underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-ink"
                          >
                            {cap.relatedLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. WORKS 4 个精选作品 */}
      <section id="works" className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 md:px-8 md:pt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <span className="text-[12px] font-medium text-ink-faint">四个真实项目复盘</span>
            <h2 className="mt-2 text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold tracking-tight text-ink">
              按“痛点 → 取舍 → 结果”快速浏览
            </h2>
          </div>
          <p className="text-[12px] text-ink-faint">
            与 Word 作品集 V3 严格 1:1 对应 · 点击进入详情页
          </p>
        </div>

        <div>
          {PROJECTS.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  )
}
