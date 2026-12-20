import { useState } from 'react'
import { Check, Copy, ArrowUpRight } from 'lucide-react'
import { PROJECTS, SITE_INFO } from '../data/projects'
import { useGridTransition } from '../context/TransitionContext'

export function Footer() {
  const { navigateWithGrid } = useGridTransition()
  const [copiedKey, setCopiedKey] = useState<'email' | 'github' | null>(null)

  const copyText = async (value: string, key: 'email' | 'github') => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedKey(key)
    window.setTimeout(() => setCopiedKey(null), 1800)
  }

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-black/10 bg-white pt-20 pb-8 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
          {/* 左侧 2 列：联系入口 */}
          <div className="md:col-span-2">
            <p className="text-[12px] font-medium text-ink-faint">
              联系与交流
            </p>

            <button
              type="button"
              onClick={() => copyText(SITE_INFO.email, 'email')}
              className="group mt-3 inline-flex max-w-full cursor-pointer items-center gap-3 text-left"
              title="点击复制邮箱"
            >
              <span className="truncate text-[clamp(1.35rem,3vw,2.6rem)] font-bold tracking-tight text-ink transition-colors group-hover:text-designkb">
                {SITE_INFO.email}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/15 px-2.5 py-1 font-mono text-[11px] text-ink-muted transition-colors group-hover:border-designkb group-hover:text-designkb">
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3 w-3" /> 已复制
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> 复制
                  </>
                )}
              </span>
            </button>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] text-ink-muted">
              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {SITE_INFO.githubHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => copyText(SITE_INFO.github, 'github')}
                className="cursor-pointer font-mono text-[11px] text-ink-faint transition-colors hover:text-ink"
              >
                {copiedKey === 'github' ? '[已复制链接]' : '[复制 GitHub]'}
              </button>
            </div>

            <p className="mt-6 max-w-md text-[12.5px] leading-relaxed text-ink-faint">
              {SITE_INFO.privacyNote}。本页面为公开访问版本，实习案例均已完全脱敏，不含任何公司机密数据。
            </p>
          </div>

          {/* 第 3 列：作品索引 */}
          <div>
            <p className="text-[12px] font-medium text-ink-faint">
              作品目录
            </p>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    onClick={() => navigateWithGrid(`/works/${p.slug}`)}
                    className="group flex cursor-pointer items-center gap-2.5 text-[13.5px] text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[11px] text-ink-faint">{p.index}</span>
                    <span className="group-hover:underline group-hover:underline-offset-4">
                      {p.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 第 4 列：求职状态 */}
          <div>
            <p className="text-[12px] font-medium text-ink-faint">
              当前状态
            </p>
            <div className="mt-4 space-y-2 text-[13.5px] leading-relaxed text-ink-soft">
              <p className="flex items-center gap-2 font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                正在寻求 AI 产品经理实习
              </p>
              <p>{SITE_INFO.direction}</p>
              <p className="text-[12.5px] text-ink-faint">{SITE_INFO.education}</p>
              <p className="text-[11.5px] text-ink-faint">
                更新于 {SITE_INFO.updatedAt}
              </p>
            </div>
          </div>
        </div>

        {/* 底部超大号紧字距标识（对齐 slsh.studio） */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-6 md:mt-24 md:flex-row md:items-end">
          <div className="text-[11.5px] text-ink-faint">
            © {new Date().getFullYear()} {SITE_INFO.name} · AI 产品经理作品集
          </div>
          <div className="pointer-events-none select-none pr-0 text-left text-[clamp(2.8rem,9.2vw,8.2rem)] leading-[0.86] font-extrabold tracking-[-0.045em] text-ink md:pr-44 md:text-right">
            {SITE_INFO.nameEn}
          </div>
        </div>
      </div>
    </footer>
  )
}
