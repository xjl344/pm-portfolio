import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, FileText } from 'lucide-react'
import { APPENDICES, type AppendixId } from '../data/appendices'
import { InlineRichText } from './InlineRichText'

interface AppendixDrawerProps {
  docId: AppendixId | null
  onClose: () => void
}

function ReXinQiuIADiagram() {
  const tabs = [
    {
      name: '首页 Tab',
      sub: '发现与直达',
      pages: [
        '搜索 / 商品列表 / 商品详情',
        '附近货柜 / 详情 / 选格口 / S 码 / P 码',
        '公益捐赠首页 / 表单 / 详情',
        '确认订单 → 订单详情 → 聊天页',
      ],
    },
    { name: '分类 Tab', sub: '品类筛选', pages: ['按品类与流转方式筛选'] },
    {
      name: '发布 Tab',
      sub: '三路径流入',
      pages: ['发布表单（出售 / 免费 / 公益 / 存柜）→ 发布成功'],
    },
    { name: '消息 Tab', sub: '沟通与通知', pages: ['交易 / 系统 / 货柜 / 捐赠通知 + 买卖聊天'] },
    {
      name: '我的 Tab',
      sub: '资产与运营',
      pages: [
        '我的发布 / 收藏 / 订单 / 捐赠 / 货柜 / 反馈 / 设置',
        '管理员后台（商品审核 / 货柜运维 / 异常 / 反馈）',
      ],
    },
  ]
  return (
    <div className="my-5 rounded-xl border border-black/10 bg-[#f7faf8] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-md bg-[#15803d] px-2.5 py-1 text-[11px] font-semibold text-white">
          Re新球小程序 · 34 页信息架构
        </span>
        <span className="font-mono text-[10.5px] text-ink-faint">5 大 Tab + 29 业务子页</span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {tabs.map((t) => (
          <div
            key={t.name}
            className="rounded-lg border border-emerald-900/12 bg-white p-3"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-ink">{t.name}</span>
              <span className="text-[10.5px] text-emerald-700">{t.sub}</span>
            </div>
            <ul className="mt-2 space-y-1 text-[11.5px] leading-snug text-ink-muted">
              {t.pages.map((p) => (
                <li key={p} className="flex gap-1.5">
                  <span className="text-emerald-600">└</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function renderMarkdown(md: string, accent: string) {
  const lines = md.split(/\r?\n/)
  const nodes: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const raw = lines[i]
    const line = raw.trim()

    if (!line) {
      i++
      continue
    }

    if (line === '[[REXINQIU_IA_DIAGRAM]]') {
      nodes.push(<ReXinQiuIADiagram key={`ia-${i}`} />)
      i++
      continue
    }

    if (line === '---') {
      nodes.push(<hr key={`hr-${i}`} className="my-6 border-black/[0.08]" />)
      i++
      continue
    }

    // 表格
    if (line.startsWith('|')) {
      const tblLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tblLines.push(lines[i].trim())
        i++
      }
      const parsed = tblLines.map((l) =>
        l
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim())
      )
      if (parsed.length >= 2) {
        const header = parsed[0]
        const isSep = /^[\s:\-]+$/.test(parsed[1].join(''))
        const body = isSep ? parsed.slice(2) : parsed.slice(1)
        nodes.push(
          <div
            key={`tbl-${i}`}
            className="subtle-scroll my-4 overflow-x-auto rounded-lg border border-black/10"
          >
            <table className="w-full min-w-[460px] border-collapse text-left text-[12.5px] leading-relaxed">
              <thead>
                <tr className="border-b border-black/10 bg-[#f6f6f5]">
                  {header.map((h, hi) => (
                    <th key={hi} className="px-3 py-2 font-semibold text-ink whitespace-nowrap">
                      <InlineRichText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri} className="border-b border-black/[0.06] last:border-0 odd:bg-white even:bg-[#fafaf9]">
                    {header.map((_, ci) => (
                      <td key={ci} className="px-3 py-2 align-top text-ink-soft">
                        <InlineRichText text={row[ci] ?? ''} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    }

    // 标题（跳过首个与抽屉头部重复的一级标题）
    if (line.startsWith('# ')) {
      if (nodes.length === 0) {
        i++
        continue
      }
      nodes.push(
        <h1 key={`h1-${i}`} className="mb-3 text-[20px] font-bold tracking-tight text-ink">
          <InlineRichText text={line.slice(2)} />
        </h1>
      )
      i++
      continue
    }
    if (line.startsWith('## ')) {
      nodes.push(
        <h2
          key={`h2-${i}`}
          className="mt-7 mb-3 border-b border-black/[0.08] pb-1.5 text-[16px] font-bold tracking-tight text-ink"
        >
          <InlineRichText text={line.slice(3)} />
        </h2>
      )
      i++
      continue
    }
    if (line.startsWith('### ')) {
      nodes.push(
        <h3 key={`h3-${i}`} className="mt-5 mb-2 text-[14px] font-semibold text-ink">
          <InlineRichText text={line.slice(4)} />
        </h3>
      )
      i++
      continue
    }
    if (line.startsWith('#### ')) {
      nodes.push(
        <h4
          key={`h4-${i}`}
          className="mt-4 mb-1.5 font-mono text-[12px] font-semibold tracking-wide"
          style={{ color: accent }}
        >
          <InlineRichText text={line.slice(5)} />
        </h4>
      )
      i++
      continue
    }

    // 引用块
    if (line.startsWith('>')) {
      const qLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      nodes.push(
        <blockquote
          key={`q-${i}`}
          className="my-4 rounded-r-lg border-l-[3px] bg-[#f7f7f6] px-4 py-3 text-[13px] leading-relaxed text-ink-soft"
          style={{ borderLeftColor: accent }}
        >
          {qLines.map((ql, qi) => (
            <p key={qi} className={qi > 0 ? 'mt-1.5' : ''}>
              <InlineRichText text={ql} />
            </p>
          ))}
        </blockquote>
      )
      continue
    }

    // 无序列表
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        let itemText = lines[i].trim().slice(2)
        i++
        while (
          i < lines.length &&
          lines[i].trim() &&
          /^\s+/.test(lines[i]) &&
          !lines[i].trim().startsWith('- ') &&
          !/^\d+\.\s/.test(lines[i].trim())
        ) {
          itemText += ' ' + lines[i].trim()
          i++
        }
        items.push(itemText)
      }
      nodes.push(
        <ul key={`ul-${i}`} className="my-2.5 space-y-1.5 pl-4 text-[13.5px] leading-relaxed text-ink-soft">
          {items.map((it, ii) => (
            <li key={ii} className="relative pl-1.5 before:absolute before:top-[0.62em] before:-left-3 before:h-1.5 before:w-1.5 before:rounded-full before:bg-black/35">
              <InlineRichText text={it} />
            </li>
          ))}
        </ul>
      )
      continue
    }

    // 有序列表
    if (/^\d+\.\s/.test(line)) {
      const items: { num: string; text: string; subs: string[] }[] = []
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        const m = lines[i].trim().match(/^(\d+\.)\s+(.*)$/)
        if (!m) break
        const entry = { num: m[1], text: m[2], subs: [] as string[] }
        i++
        while (i < lines.length && /^\s+-\s/.test(lines[i])) {
          entry.subs.push(lines[i].trim().slice(2))
          i++
        }
        items.push(entry)
      }
      nodes.push(
        <ol key={`ol-${i}`} className="my-2.5 space-y-2 text-[13.5px] leading-relaxed text-ink-soft">
          {items.map((it, ii) => (
            <li key={ii} className="flex gap-2">
              <span className="shrink-0 font-mono text-[12px] font-semibold text-ink-faint">
                {it.num}
              </span>
              <div className="min-w-0 flex-1">
                <p>
                  <InlineRichText text={it.text} />
                </p>
                {it.subs.length > 0 && (
                  <ul className="mt-1 space-y-1 pl-3 text-[13px] text-ink-muted">
                    {it.subs.map((s, si) => (
                      <li key={si} className="list-disc">
                        <InlineRichText text={s} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )
      continue
    }

    // 普通段落（合并相邻行）
    const pLines: string[] = [line]
    i++
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|\||>|-\s|\d+\.\s|---|\[\[)/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim())
      i++
    }
    nodes.push(
      <p key={`p-${i}`} className="my-2.5 text-[13.5px] leading-[1.75] text-ink-soft">
        <InlineRichText text={pLines.join('')} />
      </p>
    )
  }

  return nodes
}

export function AppendixDrawer({ docId, onClose }: AppendixDrawerProps) {
  const doc = docId ? APPENDICES[docId] : null

  useEffect(() => {
    if (!doc) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey, true)
    }
  }, [doc, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {doc && (
        <div className="fixed inset-0 z-[150] flex justify-end" role="dialog" aria-modal="true" aria-label={doc.title}>
          {/* 半透明遮罩 */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* 右侧滑出面板 */}
          <motion.aside
            className="relative z-10 flex h-full w-full max-w-[780px] flex-col border-l border-black/10 bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
          >
            {/* 头部 */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/10 px-6 py-4 md:px-8">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 shrink-0" style={{ color: doc.accent }} />
                  <span className="font-mono text-[11px] font-medium text-ink-faint">
                    {doc.tag} · {doc.date}
                  </span>
                </div>
                <h2 className="mt-1 truncate text-[16px] font-bold text-ink">{doc.title}</h2>
                <p className="text-[12px] text-ink-muted">{doc.project} · 附录原件</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 text-ink transition-colors hover:bg-ink hover:text-white"
                aria-label="关闭附录"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 正文滚动区 */}
            <div className="subtle-scroll flex-1 overflow-y-auto px-6 py-6 md:px-8 md:py-7">
              {renderMarkdown(doc.markdown, doc.accent)}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
