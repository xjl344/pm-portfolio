import { ArrowRight } from 'lucide-react'
import type { BeforeAfterItem } from '../data/projects'

export function BeforeAfterCards({
  items,
  accent,
}: {
  items: BeforeAfterItem[]
  accent: string
}) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.topic}
          className="overflow-hidden rounded-xl border border-black/10 bg-white"
        >
          <div className="border-b border-black/[0.06] bg-[#fafaf9] px-5 py-3 text-[13.5px] font-semibold text-ink">
            {item.topic}
          </div>
          <div className="grid grid-cols-1 divide-y divide-black/[0.06] md:grid-cols-11 md:divide-x md:divide-y-0">
            {/* 改前 */}
            <div className="bg-rose-50/35 p-5 md:col-span-5">
              <span className="inline-flex rounded-full bg-rose-100/80 px-2 py-0.5 text-[10.5px] font-semibold text-rose-700">
                改前 · 问题现场
              </span>
              <p className="mt-2.5 text-[13px] leading-[1.78] text-ink-soft">{item.before}</p>
            </div>

            {/* 中间箭头 */}
            <div className="hidden items-center justify-center bg-[#fafaf9] md:col-span-1 md:flex">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-white shadow-sm"
                style={{ backgroundColor: accent }}
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* 改后 */}
            <div className="bg-emerald-50/30 p-5 md:col-span-5">
              <span
                className="inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                改后 · 产品方案
              </span>
              <p className="mt-2.5 text-[13px] leading-[1.78] text-ink">{item.after}</p>
            </div>
          </div>

          <div className="border-t border-black/[0.06] bg-[#fafaf9] px-5 py-2.5 text-[12px] text-ink-muted">
            <strong className="font-semibold text-ink">为什么这么改：</strong>
            {item.reason}
          </div>
        </div>
      ))}
    </div>
  )
}
