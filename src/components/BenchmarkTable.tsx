import { useState } from 'react'
import { motion } from 'framer-motion'
import { BENCHMARK_ROWS, type BenchCategory, type BenchStatus } from '../data/projects'

const TABS: { id: BenchCategory; label: string; count: number }[] = [
  { id: 'all', label: '全部题目', count: 4 },
  { id: 'standard', label: '国标 / 条款', count: 3 },
  { id: 'trap', label: '伪前提陷阱', count: 1 },
]

function StatusBadge({ status }: { status: BenchStatus }) {
  if (status === 'pass') {
    return (
      <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
        满足
      </span>
    )
  }
  if (status === 'partial') {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-amber-700 ring-1 ring-amber-600/20">
        部分
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-rose-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-rose-700 ring-1 ring-rose-600/20">
      未达标
    </span>
  )
}

export function BenchmarkTable() {
  const [active, setActive] = useState<BenchCategory>('all')
  const rows =
    active === 'all' ? BENCHMARK_ROWS : BENCHMARK_ROWS.filter((r) => r.category === active)

  return (
    <div className="my-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="按题型筛选竞品横测">
          {TABS.map((tab) => {
            const isActive = tab.id === active
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`relative cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'border border-black/12 bg-white text-ink-muted hover:border-black/30 hover:text-ink'
                }`}
              >
                {tab.label}{' '}
                <span className={`font-mono text-[10.5px] ${isActive ? 'text-white/75' : 'text-ink-faint'}`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>
        <div className="font-mono text-[11px] text-ink-faint">
          4 题 × 4 款 = 16 次统一任务实测 · 横向可滑动
        </div>
      </div>

      <div className="subtle-scroll overflow-x-auto rounded-xl border border-black/10 bg-white">
        <table className="w-full min-w-[920px] border-collapse text-left text-[12px] leading-relaxed">
          <thead>
            <tr className="border-b border-black/10 bg-[#f6f6f5]">
              <th className="w-[74px] px-3 py-2.5 font-mono text-[11px] font-semibold text-ink">题号</th>
              <th className="w-[210px] px-3 py-2.5 font-semibold text-ink">测试题目要点</th>
              <th className="px-3 py-2.5 font-semibold text-ink">Kimi</th>
              <th className="px-3 py-2.5 font-semibold text-ink">DeepSeek</th>
              <th className="px-3 py-2.5 font-semibold text-ink">秘塔</th>
              <th className="px-3 py-2.5 font-semibold text-ink">NotebookLM</th>
              <th className="w-[165px] bg-[#eff6ff] px-3 py-2.5 font-semibold text-[#1d4ed8]">
                DesignKB 方案
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <motion.tr
                key={row.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="border-b border-black/[0.06] last:border-0 odd:bg-white even:bg-[#fafaf9]"
              >
                <td className="px-3 py-3 align-top">
                  <span className="font-mono font-semibold text-ink">{row.id}</span>
                  <div className="mt-0.5 text-[10.5px] text-ink-faint">{row.categoryLabel}</div>
                </td>
                <td className="px-3 py-3 align-top text-ink-soft">{row.prompt}</td>
                {[row.kimi, row.deepseek, row.metaso, row.notebooklm].map((cell, ci) => (
                  <td key={ci} className="px-3 py-3 align-top">
                    <StatusBadge status={cell.status} />
                    <p className="mt-1 text-[11.5px] text-ink-muted">{cell.note}</p>
                  </td>
                ))}
                <td className="bg-[#eff6ff]/65 px-3 py-3 align-top">
                  <span className="inline-flex items-center rounded-full bg-[#1d4ed8] px-2 py-0.5 text-[10.5px] font-semibold text-white">
                    {row.ours.product} ✓
                  </span>
                  <p className="mt-1 text-[11.5px] font-medium text-[#1e3a8a]">{row.ours.note}</p>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
