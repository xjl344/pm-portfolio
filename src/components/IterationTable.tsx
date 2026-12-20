import { useState } from 'react'
import { motion } from 'framer-motion'
import { REXINQIU_ITERATIONS, type PriorityLevel } from '../data/projects'
import { InlineRichText } from './InlineRichText'

const TABS: { id: PriorityLevel; label: string; count: number }[] = [
  { id: 'all', label: '全部痛点', count: 9 },
  { id: 'P0', label: 'P0 信任/阻断', count: 4 },
  { id: 'P1', label: 'P1 核心体验', count: 3 },
  { id: 'P2', label: 'P2 透明/闭环', count: 2 },
]

function PriorityTag({ level }: { level: 'P0' | 'P1' | 'P2' }) {
  const styles = {
    P0: 'bg-rose-50 text-rose-700 ring-rose-600/20',
    P1: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    P2: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  }
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ring-1 ${styles[level]}`}
    >
      {level}
    </span>
  )
}

export function IterationTable() {
  const [active, setActive] = useState<PriorityLevel>('all')
  const rows =
    active === 'all'
      ? REXINQIU_ITERATIONS
      : REXINQIU_ITERATIONS.filter((r) => r.priority === active)

  return (
    <div className="my-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="按优先级筛选内测迭代">
          {TABS.map((tab) => {
            const isActive = tab.id === active
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#15803d] text-white'
                    : 'border border-black/12 bg-white text-ink-muted hover:border-black/30 hover:text-ink'
                }`}
              >
                {tab.label}{' '}
                <span className={`font-mono text-[10.5px] ${isActive ? 'text-white/80' : 'text-ink-faint'}`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
        <span className="font-mono text-[11px] text-ink-faint">
          20 人真机实测 → V1.1 全量闭环（9/9）
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
        <div className="divide-y divide-black/[0.06]">
          {rows.map((row) => (
            <motion.div
              key={row.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-2 px-4 py-3.5 md:grid-cols-12 md:items-start md:gap-4"
            >
              <div className="flex items-center gap-2.5 md:col-span-2">
                <PriorityTag level={row.priority} />
                <span className="text-[11px] text-ink-faint">{row.dimension}</span>
              </div>
              <div className="text-[13.5px] font-medium text-ink md:col-span-4">{row.pain}</div>
              <div className="text-[13px] leading-relaxed text-ink-soft md:col-span-6">
                <InlineRichText text={row.action} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
