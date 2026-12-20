import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Layers, AlertCircle } from 'lucide-react'

const NORMAL_STEPS = [
  {
    id: 0,
    num: '01',
    title: '买家下单并预约格口',
    orderState: 'pending_storage（待卖家存柜）',
    slotState: 'occupied（db.runTransaction 锁定）',
    slotDetail: '数据库事务防并发抢占，同步生成 24h 存柜倒计时',
    roleOwner: '待卖家操作',
    roleTip: '请在 24 小时内前往选定校园货柜，凭存放码（S 码）开柜存入物品。',
  },
  {
    id: 1,
    num: '02',
    title: '卖家凭 S 码存柜',
    orderState: 'pending_pickup（待买家取货）',
    slotState: 'stored（已存柜 · 生成 P 码）',
    slotDetail: '内测阶段为状态机级模拟开柜，页面醒目标注模拟提示条',
    roleOwner: '待买家操作',
    roleTip: '卖家已存柜！请凭取货码（P 码）在 48 小时内前往货柜自取。',
  },
  {
    id: 2,
    num: '03',
    title: '买家凭 P 码取货',
    orderState: 'pending_pickup → 核验释放中',
    slotState: 'pickup_opened（打开取货）',
    slotDetail: '确认取货时再次走云函数事务，防止重复释放或漏结单',
    roleOwner: '买家确认中',
    roleTip: '取件后点击确认收货，或如有异常在 48h 内发起申诉兜底。',
  },
  {
    id: 3,
    num: '04',
    title: '完结并释放格口',
    orderState: 'completed（已完成）',
    slotState: 'empty（恢复空闲可复用）',
    slotDetail: '单次事务同步完结订单、释放格口并累计双方环保积分',
    roleOwner: '流程完成',
    roleTip: '交易完成，格口余量实时回到首页；若有公益捐赠则走 4 步只读核验流。',
  },
]

const EXCEPTION_STATE = {
  title: '异常 / 超时兜底分支',
  orderState: 'cancelled（已取消） / refunding（申诉中）',
  slotState: 'empty（自动释放） / disabled（维护中）',
  slotDetail: '24h 未存柜自动免责取消并解锁格口；管理员可在内置后台标记故障格口',
  roleOwner: '系统兜底 / 管理员介入',
  roleTip: '48h 取货异常支持提交举报/反馈，在页内查看「已提交 → 核查中 → 已处理」3 步进度。',
}

export function ReXinQiuStateMachine() {
  const [stepIdx, setStepIdx] = useState(0)
  const [showException, setShowException] = useState(false)

  const current = showException ? EXCEPTION_STATE : NORMAL_STEPS[stepIdx]

  return (
    <div className="overflow-hidden rounded-2xl border border-black/12 bg-white shadow-[0_12px_40px_rgba(10,36,20,0.05)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f6f9f7] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-ink">
          <Layers className="h-3.5 w-3.5 text-[#15803d]" />
          <span>交互示意：订单、货柜格口与角色提示的状态联动</span>
        </div>
        <button
          type="button"
          onClick={() => setShowException((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
            showException
              ? 'bg-rose-600 text-white'
              : 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
          }`}
        >
          <AlertCircle className="h-3 w-3" />
          {showException ? '返回正常主流程' : '查看超时 / 异常兜底态'}
        </button>
      </div>

      {/* 4 步进度按钮 */}
      <div className="grid grid-cols-2 gap-2 border-b border-black/[0.06] p-4 sm:grid-cols-4 sm:px-5">
        {NORMAL_STEPS.map((s) => {
          const active = !showException && stepIdx === s.id
          const done = !showException && stepIdx > s.id
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setShowException(false)
                setStepIdx(s.id)
              }}
              className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all ${
                active
                  ? 'border-[#15803d] bg-[#15803d] text-white shadow-sm'
                  : done
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                  : 'border-black/10 bg-[#fafaf9] text-ink-muted hover:border-black/25 hover:text-ink'
              }`}
            >
              <div className={`font-mono text-[10.5px] ${active ? 'text-white/80' : 'text-ink-faint'}`}>
                步骤 {s.num}
              </div>
              <div className="mt-0.5 text-[12.5px] font-semibold leading-snug">{s.title}</div>
            </button>
          )
        })}
      </div>

      {/* 3 条同步联动轨道 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={showException ? 'exc' : stepIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 gap-3 p-4 sm:p-5 md:grid-cols-3"
        >
          <div className="rounded-xl border border-black/[0.08] bg-[#fafaf9] p-4">
            <div className="text-[11px] font-semibold text-ink-faint">① 订单交易状态机</div>
            <div className="mt-1.5 font-mono text-[12.5px] font-semibold text-ink">
              {current.orderState}
            </div>
            <p className="mt-1.5 text-[12px] text-ink-muted">
              云端集合{' '}
              <code className="rounded bg-black/[0.06] px-1 py-0.5 font-mono text-[11px]">
                orders
              </code>{' '}
              与前端订单页实时同步，避免前后端状态割裂。
            </p>
          </div>

          <div className="rounded-xl border border-black/[0.08] bg-[#fafaf9] p-4">
            <div className="text-[11px] font-semibold text-ink-faint">② 智能货柜格口状态机</div>
            <div className="mt-1.5 font-mono text-[12.5px] font-semibold text-[#15803d]">
              {current.slotState}
            </div>
            <p className="mt-1.5 text-[12px] text-ink-muted">{current.slotDetail}</p>
          </div>

          <div
            className={`rounded-xl border p-4 ${
              showException
                ? 'border-rose-200 bg-rose-50/50'
                : 'border-emerald-200 bg-emerald-50/50'
            }`}
          >
            <div className="text-[11px] font-semibold text-ink-faint">③ 角色责任指引卡（V1.1 新增）</div>
            <div
              className={`mt-1.5 text-[13px] font-semibold ${
                showException ? 'text-rose-700' : 'text-[#15803d]'
              }`}
            >
              {current.roleOwner}
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-ink-soft">{current.roleTip}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
