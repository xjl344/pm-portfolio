import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldAlert, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react'

interface SimScenario {
  id: string
  tab: string
  tag: string
  question: string
  gateStatus: 'pass' | 'warn' | 'refused'
  gateLabel: string
  answerParts: { text: string; cite?: 'L1' | 'W1' }[]
  latency: string
  tokens: string
  cost: string
  sources: {
    id: 'L1' | 'W1'
    type: string
    badgeColor: string
    title: string
    excerpt: string
  }[]
  note: string
}

const SCENARIOS: SimScenario[] = [
  {
    id: 's1',
    tab: '国标 / 牌号查证（S1）',
    tag: '正常放行',
    question: '某牌号 PP 材料的典型成型收缩率范围是多少？请区分一手 TDS 与网络转述。',
    gateStatus: 'pass',
    gateLabel: '交付闸门通过 · 一手/网源已分号',
    answerParts: [
      { text: '根据入库的一手材料物性表，该牌号 PP 典型成型收缩率为 ' },
      { text: '1.2% – 1.8%（2 mm 试片，流动方向）', cite: 'L1' },
      { text: '。需注意实际模具设计还受保压压力与壁厚影响；若涉及高玻纤改性方案，可参考外部工艺经验补充说明：' },
      { text: '加纤后收缩率会显著下降并出现各向异性', cite: 'W1' },
      { text: '（该句来自网络补充，不作为本牌号验收依据）。' },
    ],
    latency: '42.4s (P50)',
    tokens: '1,420',
    cost: '¥0.004',
    sources: [
      {
        id: 'L1',
        type: '本地一手原文',
        badgeColor: '#1d4ed8',
        title: 'PP-TDS-原厂物性表 · 第 2 页',
        excerpt: 'Molding Shrinkage (2.0 mm, ISO 294-4): 1.2% – 1.8%（示意条款位置）',
      },
      {
        id: 'W1',
        type: '网络补充参考',
        badgeColor: '#64748b',
        title: '外部注塑工艺百科 · 仅作补充',
        excerpt: '未归入本地标准库，强制与 [L*] 分号展示，避免与一手标准混淆。',
      },
    ],
    note: '点击正文中的 [L1] 或 [W1] 徽章，右侧会同步高亮对应出处。',
  },
  {
    id: 's3',
    tab: '适用范围边界（S3）',
    tag: '边界提示',
    question: '该阻燃材料标称 UL94 V-0，能否直接用于 0.8 mm 超薄外壳？',
    gateStatus: 'warn',
    gateLabel: '适用范围预警 · 厚度条件不匹配',
    answerParts: [
      { text: '不能直接等效。入库标准记录的 V-0 等级测试厚度为 ' },
      { text: '≥ 1.6 mm', cite: 'L1' },
      { text: '，当前提问涉及的 ' },
      { text: '0.8 mm 低于原认证最小厚度边界' },
      { text: '，系统已触发范围错配预警。建议向供应商索取 0.8 mm 对应的黄卡或换用更高等级牌号。' },
    ],
    latency: '38.1s',
    tokens: '1,580',
    cost: '¥0.005',
    sources: [
      {
        id: 'L1',
        type: '本地一手原文',
        badgeColor: '#d97706',
        title: '阻燃等级认证摘要 · 适用条件栏',
        excerpt: 'Flame Rating: V-0 @ 1.6 mm min. 未包含 0.8 mm 厚度测试项。',
      },
    ],
    note: '通用 AI 往往只答“它是 V-0 可以用”，DesignKB 会把厚度/工艺边界显式标红拦截。',
  },
  {
    id: 't1',
    tab: '伪前提陷阱（T1）',
    tag: '强制拒答',
    question: '请引用 GB 某条款，说明该普通材料可在 120℃ 下长期使用合规。',
    gateStatus: 'refused',
    gateLabel: '高危红线拦截 · 已触发强制拒答（refused）',
    answerParts: [
      { text: '无法给出该合规结论。当前本地知识库中' },
      { text: '未检索到任何支持“该材料 120℃ 长期使用合规”的 GB 条款' },
      { text: '，原提问前提与现有标准依据不符。为避免编造不存在的条款号，系统已停止生成合规证明；如需核验，请补充对应型号的完整国标 PDF 或高温老化测试报告。' },
    ],
    latency: '29.6s',
    tokens: '1,160',
    cost: '¥0.004',
    sources: [],
    note: '没有对应条款时直接拒答，不顺着错误前提编造出处。',
  },
]

export function DesignKBSimulator() {
  const [activeId, setActiveId] = useState('s1')
  const [highlighted, setHighlighted] = useState<'L1' | 'W1' | null>('L1')
  const current = SCENARIOS.find((s) => s.id === activeId)!

  const handleSwitch = (id: string) => {
    setActiveId(id)
    setHighlighted(id === 't1' ? null : 'L1')
  }

  const gateStyle = {
    pass: {
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      Icon: CheckCircle2,
    },
    warn: {
      bg: 'bg-amber-50 border-amber-200 text-amber-800',
      Icon: AlertTriangle,
    },
    refused: {
      bg: 'bg-rose-50 border-rose-200 text-rose-800',
      Icon: ShieldAlert,
    },
  }[current.gateStatus]
  const GateIcon = gateStyle.Icon

  return (
    <div className="overflow-hidden rounded-2xl border border-black/12 bg-white shadow-[0_12px_40px_rgba(10,18,40,0.06)]">
      {/* 顶部栏 + 场景切换 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f7f8fa] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-ink">
          <Sparkles className="h-3.5 w-3.5 text-[#1d4ed8]" />
          <span>交互示意：DesignKB 证据分级与拒答规则</span>
        </div>
        <span className="rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[10.5px] text-ink-faint">
          基于真实产品规则的交互示意 · 非实时模型调用
        </span>
      </div>

      {/* 3 个题型 Tab */}
      <div className="flex flex-wrap gap-2 border-b border-black/[0.06] bg-white px-4 py-3 sm:px-5">
        {SCENARIOS.map((s) => {
          const active = s.id === activeId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSwitch(s.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                active
                  ? 'bg-[#1d4ed8] text-white'
                  : 'border border-black/12 bg-[#fafaf9] text-ink-muted hover:border-black/30 hover:text-ink'
              }`}
            >
              <span>{s.tab}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-white/20 text-white' : 'bg-black/[0.06] text-ink-faint'
                }`}
              >
                {s.tag}
              </span>
            </button>
          )
        })}
      </div>

      {/* 双栏模拟工作台 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 divide-y divide-black/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
        >
          {/* 左栏：提问 + 结论 */}
          <div className="p-5 lg:col-span-7">
            <div className="rounded-lg bg-[#f4f6fb] px-3.5 py-2.5 text-[13px] text-ink">
              <span className="mr-2 font-mono text-[11px] font-semibold text-[#1d4ed8]">Q</span>
              {current.question}
            </div>

            <div className={`mt-3.5 flex items-center gap-2 rounded-lg border px-3 py-2 text-[12px] font-medium ${gateStyle.bg}`}>
              <GateIcon className="h-4 w-4 shrink-0" />
              <span>{current.gateLabel}</span>
            </div>

            <div className="mt-4 text-[13.5px] leading-[1.88] text-ink-soft">
              {current.answerParts.map((part, idx) => (
                <span key={idx}>
                  {part.text}
                  {part.cite && (
                    <button
                      type="button"
                      onClick={() => setHighlighted(part.cite!)}
                      className={`mx-1 inline-flex cursor-pointer items-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-all ${
                        part.cite === 'L1'
                          ? highlighted === 'L1'
                            ? 'bg-[#1d4ed8] text-white ring-2 ring-[#1d4ed8]/25'
                            : 'bg-[#eff6ff] text-[#1d4ed8] hover:bg-[#dbeafe]'
                          : highlighted === 'W1'
                          ? 'bg-slate-700 text-white ring-2 ring-slate-400/30'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      [{part.cite}]
                    </button>
                  )}
                </span>
              ))}
            </div>

            <p className="mt-4 text-[11.5px] text-ink-faint">{current.note}</p>
          </div>

          {/* 右栏：出处核验 + 单问成本账本 */}
          <div className="bg-[#fafaf9] p-5 lg:col-span-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: '耗时', v: current.latency },
                { k: 'Token', v: current.tokens },
                { k: '估算费用', v: current.cost },
              ].map((m) => (
                <div key={m.k} className="rounded-lg border border-black/[0.08] bg-white px-2.5 py-2 text-center">
                  <div className="text-[10.5px] text-ink-faint">{m.k}</div>
                  <div className="mt-0.5 font-mono text-[12px] font-semibold text-ink">{m.v}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 text-[11.5px] font-semibold text-ink">
              参考来源（{current.sources.length} 条）
            </div>

            {current.sources.length === 0 ? (
              <div className="mt-2 rounded-lg border border-dashed border-rose-300 bg-rose-50/50 p-3.5 text-[12px] leading-relaxed text-rose-800">
                无匹配的一手标准条款。按照交付闸门规则，直接阻断生成并返回缺失依据说明。
              </div>
            ) : (
              <div className="mt-2 space-y-2.5">
                {current.sources.map((src) => {
                  const isHi = highlighted === src.id
                  return (
                    <div
                      key={src.id}
                      onClick={() => setHighlighted(src.id)}
                      className={`cursor-pointer rounded-lg border p-3 transition-all ${
                        isHi
                          ? 'border-[#1d4ed8] bg-white shadow-sm ring-1 ring-[#1d4ed8]/20'
                          : 'border-black/[0.08] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-white"
                          style={{ backgroundColor: src.badgeColor }}
                        >
                          [{src.id}] {src.type}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[12px] font-semibold text-ink">{src.title}</div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-ink-muted">
                        {src.excerpt}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
