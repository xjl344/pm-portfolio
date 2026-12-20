import { motion } from 'framer-motion'
import type { Project } from '../data/projects'

interface ProjectCoverProps {
  project: Project
  hovered?: boolean
  variant?: 'card' | 'hero'
}

export function ProjectCover({ project, hovered = false, variant = 'card' }: ProjectCoverProps) {
  const isHero = variant === 'hero'

  return (
    <div
      className={`mood-grain relative w-full overflow-hidden bg-[#f2f2f0] ${
        isHero
          ? 'aspect-[16/10] max-h-[640px] rounded-2xl md:aspect-[16/8.6]'
          : 'aspect-[5/4] rounded-2xl md:aspect-[637/509]'
      }`}
    >
      {/* 定制氛围摄影 / 长虹玻璃底图 */}
      <motion.img
        src={project.moodImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        animate={{ scale: hovered ? 1.055 : 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* 极克制的暗角渐变，保证底角标题可读且不破坏照片质感 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isHero
            ? 'linear-gradient(180deg, rgba(10,10,10,0.06) 0%, rgba(10,10,10,0.12) 60%, rgba(10,10,10,0.34) 100%)'
            : 'linear-gradient(180deg, rgba(10,10,10,0.05) 0%, rgba(10,10,10,0.08) 55%, rgba(10,10,10,0.52) 100%)',
        }}
      />

      {/* 左上角极简工程编号 */}
      <div className="pointer-events-none absolute top-4 left-4 z-10 flex items-center gap-2 md:top-5 md:left-5">
        <span className="rounded-full bg-white/88 px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.08em] text-ink backdrop-blur-md">
          {project.index} / {project.year}
        </span>
        {isHero && (
          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md"
            style={{ backgroundColor: `${project.accent}dd` }}
          >
            {project.category}
          </span>
        )}
      </div>

      {/* 100% 真实产品截图精致装裱层 */}
      {project.coverLayout === 'desktop' && (
        <motion.div
          className={`absolute inset-0 flex items-center justify-center ${
            isHero
              ? 'p-8 pt-16 pb-10 md:px-20 md:pt-16 md:pb-12'
              : 'p-6 pt-12 pb-14 md:p-10 md:pt-14 md:pb-16'
          }`}
          animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.02 : 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`relative flex flex-col overflow-hidden rounded-xl border border-white/75 bg-white shadow-[0_24px_60px_rgba(10,18,40,0.28)] ${
              isHero ? 'max-h-full w-auto max-w-[78%]' : 'w-full max-w-[88%]'
            }`}
          >
            <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-black/[0.06] bg-[#fafafa] px-3">
              <span className="h-2 w-2 rounded-full bg-black/15" />
              <span className="h-2 w-2 rounded-full bg-black/15" />
              <span className="h-2 w-2 rounded-full bg-black/15" />
              <span className="ml-2 font-mono text-[9.5px] text-black/40">
                DesignKB · Workspace
              </span>
            </div>
            <img
              src={project.coverImage}
              alt={project.title}
              className={`block min-h-0 ${
                isHero ? 'max-h-[430px] w-auto object-contain' : 'w-full object-cover object-top'
              }`}
              loading={isHero ? 'eager' : 'lazy'}
            />
          </div>
        </motion.div>
      )}

      {project.coverLayout === 'phones' && (
        <motion.div
          className={`absolute inset-0 flex items-center justify-center ${
            isHero
              ? 'p-8 pt-16 pb-10 md:px-20 md:pt-16 md:pb-12'
              : 'p-5 pt-12 pb-14 md:p-9 md:pt-14 md:pb-16'
          }`}
          animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.02 : 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`overflow-hidden rounded-xl border border-white/80 bg-[#f6f9f7] shadow-[0_24px_60px_rgba(10,36,20,0.28)] ${
              isHero ? 'max-h-full w-auto max-w-[78%]' : 'w-full max-w-[86%]'
            }`}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className={`block ${isHero ? 'max-h-[460px] w-auto object-contain' : 'w-full object-cover'}`}
              loading={isHero ? 'eager' : 'lazy'}
            />
          </div>
        </motion.div>
      )}

      {project.coverLayout === 'split' && (
        <div
          className={`absolute inset-0 flex items-center justify-center ${
            isHero
              ? 'p-8 pt-16 pb-10 md:px-20 md:pt-16 md:pb-12'
              : 'p-6 pt-12 pb-14 md:p-10 md:pt-14 md:pb-16'
          }`}
        >
          <div className={`relative flex items-end justify-center gap-3 md:gap-4 ${isHero ? 'w-full max-w-[76%]' : 'w-full max-w-[90%]'}`}>
            <motion.div
              className="w-[68%] overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_24px_60px_rgba(15,15,40,0.3)]"
              animate={{ x: hovered ? -5 : 0, y: hovered ? -4 : 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                className={`block w-full object-cover object-top ${isHero ? 'max-h-[440px]' : ''}`}
                loading={isHero ? 'eager' : 'lazy'}
              />
            </motion.div>
            {project.coverSecondary && (
              <motion.div
                className="w-[28%] overflow-hidden rounded-lg border border-white/85 bg-white shadow-[0_20px_50px_rgba(15,15,40,0.32)]"
                animate={{ x: hovered ? 5 : 0, y: hovered ? -9 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={project.coverSecondary}
                  alt="PDF 原文坐标框定位"
                  className={`block w-full object-cover ${isHero ? 'max-h-[420px]' : ''}`}
                  loading={isHero ? 'eager' : 'lazy'}
                />
              </motion.div>
            )}
          </div>
        </div>
      )}

      {project.coverLayout === 'swimlane' && (
        <motion.div
          className={`absolute inset-0 flex items-center justify-center ${
            isHero
              ? 'p-8 pt-16 pb-10 md:px-20 md:pt-16 md:pb-12'
              : 'p-5 pt-12 pb-14 md:p-10 md:pt-14 md:pb-16'
          }`}
          animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.02 : 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={`overflow-hidden rounded-xl border border-white/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.28)] ${
              isHero ? 'max-h-full w-auto max-w-[78%]' : 'w-full max-w-[90%]'
            }`}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              className={`block ${isHero ? 'max-h-[460px] w-auto object-contain' : 'w-full object-cover'}`}
              loading={isHero ? 'eager' : 'lazy'}
            />
          </div>
        </motion.div>
      )}

      {/* 首页卡片左下角标题（对齐 slsh.studio） */}
      {!isHero && (
        <div className="pointer-events-none absolute right-5 bottom-4 left-5 z-10 flex items-end justify-between gap-4 md:right-6 md:bottom-5 md:left-6">
          <div>
            <h3 className="text-[20px] font-semibold tracking-tight text-white drop-shadow-sm md:text-[24px]">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-white/85">
              {project.homeMetric}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
