import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  ZoomIn,
  ExternalLink,
  ShieldCheck,
  Play,
} from 'lucide-react'
import {
  getProjectBySlug,
  PAPERTECH_FALLBACKS,
  PROJECTS,
  type Project,
  type ProjectImage,
} from '../data/projects'
import type { AppendixId } from '../data/appendices'
import { ProjectCover } from '../components/ProjectCover'
import { BenchmarkTable } from '../components/BenchmarkTable'
import { IterationTable } from '../components/IterationTable'
import { BeforeAfterCards } from '../components/BeforeAfterCards'
import { DesignKBSimulator } from '../components/DesignKBSimulator'
import { ReXinQiuStateMachine } from '../components/ReXinQiuStateMachine'
import { Lightbox } from '../components/Lightbox'
import { AppendixDrawer } from '../components/AppendixDrawer'
import { InlineRichText } from '../components/InlineRichText'
import { useGridTransition } from '../context/TransitionContext'
import { useCursorPill } from '../context/CursorContext'

/* ==================== 可点击放大图卡 ==================== */
function FigureCard({
  image,
  onOpen,
  className = '',
}: {
  image: ProjectImage
  onOpen: () => void
  className?: string
}) {
  return (
    <figure className={`group ${className}`}>
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-black/10 bg-[#f6f6f5] text-left transition-colors hover:border-black/25"
        aria-label={`放大查看：${image.caption}`}
      >
        <div className="relative overflow-hidden bg-white p-2 sm:p-3">
          <img
            src={image.src}
            alt={image.caption}
            loading="lazy"
            className={`mx-auto block rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.015] ${
              image.aspect === 'tall'
                ? 'max-h-[560px] w-auto object-contain'
                : image.aspect === 'portrait'
                ? 'max-h-[600px] w-auto object-contain'
                : 'w-full object-contain'
            }`}
          />
        </div>
        <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-black/10 bg-white/92 px-2.5 py-1 font-mono text-[10.5px] text-ink opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" /> 放大
        </span>
      </button>
      <figcaption className="mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-ink-muted">
        {image.tag && (
          <span className="shrink-0 rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink">
            {image.tag}
          </span>
        )}
        <span>{image.caption}</span>
      </figcaption>
    </figure>
  )
}

/* ==================== 章节头 ==================== */
function SectionHeading({
  num,
  title,
  accent,
}: {
  num: string
  title: string
  accent: string
}) {
  return (
    <div className="mb-6 flex items-baseline gap-3 border-b border-black/10 pb-3">
      <span className="font-mono text-[12px] font-semibold" style={{ color: accent }}>
        {num}
      </span>
      <h2 className="text-[clamp(1.25rem,2vw,1.65rem)] font-semibold tracking-tight text-ink">
        {title}
      </h2>
    </div>
  )
}

/* ==================== 附录入口条 ==================== */
function AppendixBar({
  project,
  onOpenAppendix,
}: {
  project: Project
  onOpenAppendix: (id: AppendixId) => void
}) {
  if (project.appendices.length === 0) return null
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {project.appendices.map((app) => (
        <button
          key={app.id}
          type="button"
          onClick={() => onOpenAppendix(app.id)}
          className="group flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-black/12 bg-white p-4 text-left transition-all hover:border-ink hover:shadow-md"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 shrink-0" style={{ color: project.accent }} />
              <span
                className="font-mono text-[10.5px] font-semibold"
                style={{ color: project.accent }}
              >
                {app.tag} · 点击在侧边抽屉阅读全文
              </span>
            </div>
            <p className="mt-1.5 text-[14px] font-semibold text-ink">{app.title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-muted">{app.subtitle}</p>
          </div>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
        </button>
      ))}
    </div>
  )
}

/* ==================== 各项目专属正文 ==================== */
function DesignKBContent({
  project,
  openImg,
  openApp,
}: {
  project: Project
  openImg: (idx: number) => void
  openApp: (id: AppendixId) => void
}) {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <SectionHeading num="01" title="背景、痛点与竞品横测（4 题 × 4 款）" accent={project.accent} />
        <p className="max-w-3xl text-[14.5px] leading-[1.82] text-ink-soft">
          未参与过实际工程项目的在校设计大学生，做课设和毕设查国标（如 GB/T）与制造工艺时，很难凭经验分辨 AI 给的参数对不对。结合{' '}
          <strong className="font-semibold text-ink">24 条中英文公开痛点</strong>
          ，我设计了覆盖国标条款（S1–S3）与伪前提陷阱（T1）的 4 道统一任务题，对{' '}
          <strong className="font-semibold text-ink">Kimi、DeepSeek、秘塔、NotebookLM</strong>{' '}
          4 款主流产品开展 16 次实测横评：
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { k: '2 / 12 次', t: '国标 / 条款题（S1–S3，3 题）', d: '仅 NotebookLM S1/S2 明确区分一手标准原文与二手转述' },
            { k: '1 / 4 次', t: '伪前提陷阱题（T1，1 题）', d: '仅 NotebookLM T1 做到源内拒答，其余顺着错误前提编造或仍给出答案' },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-black/10 bg-[#fafaf9] p-4">
              <div className="font-mono text-[20px] font-bold text-[#1d4ed8]">{c.k}</div>
              <div className="mt-1 text-[13px] font-semibold text-ink">{c.t}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-ink-muted">{c.d}</p>
            </div>
          ))}
        </div>

        <BenchmarkTable />

        <p className="max-w-3xl text-[14px] leading-[1.8] text-ink-soft">
          据此确立 DesignKB 的差异化定位：
          <strong className="font-semibold text-ink">
            默认证据分级（本地原文 [L*] 与网源 [W*] 彻底分号）+ 4 类高危红线强制降级拒答
          </strong>
          。
        </p>

        <FigureCard image={project.gallery[0]} onOpen={() => openImg(0)} className="mt-7" />

        <div className="mt-8">
          <DesignKBSimulator />
        </div>
      </section>

      <section>
        <SectionHeading num="02" title="需求优先级与两项关键取舍" accent={project.accent} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <span className="font-mono text-[11px] font-semibold text-rose-700">
              取舍 01 · 暂缓引入知识图谱（RICE = 3.75 最低）
            </span>
            <h3 className="mt-2 text-[16px] font-semibold text-ink">
              调研 26 个 GraphRAG 开源方案后，主动“砍掉”
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.78] text-ink-soft">
              Token 成本增加 1–2 个数量级，而本项目残余漏答主要在生成侧而非多跳链上；因此优先排期 3 人日内可完成的
              <strong className="font-semibold text-ink">反馈入口 + 成本账本</strong>。
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <span className="font-mono text-[11px] font-semibold text-[#1d4ed8]">
              取舍 02 · 人工推翻 RICE 线性排序（提级为 P0-体验）
            </span>
            <h3 className="mt-2 text-[16px] font-semibold text-ink">
              把排第 4 的“冷检索延迟”提到最高优先级
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.78] text-ink-soft">
              RICE 线性乘法把冷检索排在第 4（54 分），未反映“首次等待超过 200 秒无反馈即退出”的阈值流失效应。针对实测冷检索 208.5s、多次撞 300s 超时的问题（根因：200 条 CPU 重排占 70%–85% 耗时 + 规划与拆词同时开启），将重排截断上限设为 25 条、增加互斥约束，并结合 4 人可用性测试（3/4 人 30s 无首反馈即放弃）上线
              <strong className="font-semibold text-ink">流式进度 + 先出证据</strong>交互。
            </p>
          </div>
        </div>
        <div className="mt-4">
          <button
            type="button"
            onClick={() => openApp('rice')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#1d4ed8] underline decoration-[#1d4ed8]/30 underline-offset-4 hover:decoration-[#1d4ed8]"
          >
            <FileText className="h-3.5 w-3.5" />
            打开《DesignKB RICE 需求优先级排序》原件查看完整打分与依据 →
          </button>
        </div>
      </section>

      <section>
        <SectionHeading num="03" title="关键改版：改前 vs 改后对比" accent={project.accent} />
        <BeforeAfterCards items={project.beforeAfter} accent={project.accent} />
      </section>

      <section>
        <SectionHeading num="04" title="双栏工作台、一页纸 PRD 与 7 类坏案例闭环" accent={project.accent} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: '双栏同屏核验布局',
              body: '左栏展示结论，右栏同屏展示原文页码、耗时与单问 Token 成本账本（约 ¥0.004–0.006/问），减少专业查证时的跳转核验步骤。',
            },
            {
              title: '一次点击反馈 + 7 类归因',
              body: '答案下方设点赞/点踩一次点击反馈（不弹窗、默认哈希保护隐私），归入 R1 检索漏、R2 排序错、G1 生成漏项、G2 过度保守、G3 引用错、M1 度量口径误判、U1 问法歧义，把系统故障与判据误判拆分归因。',
            },
            {
              title: 'B 端成本瓶颈洞察',
              body: '基于单问 Token 账本与入库审核人力核算，定位重排算力与人工审核才是 B 端私有化交付的真正成本大头，将审核半自动化列为后续降本重点。',
            },
          ].map((b) => (
            <div key={b.title} className="rounded-xl border border-black/10 bg-[#fafaf9] p-5">
              <h3 className="text-[14.5px] font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-ink-soft">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          <FigureCard image={project.gallery[1]} onOpen={() => openImg(1)} />
          <FigureCard image={project.gallery[2]} onOpen={() => openImg(2)} />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <FigureCard image={project.gallery[3]} onOpen={() => openImg(3)} className="md:col-span-5" />
          <FigureCard image={project.gallery[4]} onOpen={() => openImg(4)} className="md:col-span-7" />
        </div>
      </section>
    </div>
  )
}

function ReXinQiuContent({
  project,
  openImg,
}: {
  project: Project
  openImg: (idx: number) => void
}) {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <SectionHeading num="01" title="产品定位与 V1.0 四项范围取舍" accent={project.accent} />
        <p className="max-w-3xl text-[14.5px] leading-[1.82] text-ink-soft">
          针对校园闲置流转面交约时难、信任顾虑与公益流向不透明等问题，参考闲鱼、孔夫子旧书网、Mercari，设计
          <strong className="font-semibold text-ink">
            「二手出售 + 免费转让 + 公益捐赠」三路径 + 智能货柜无接触存取（存放码/取货码）
          </strong>
          闭环。
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              n: '01',
              t: '管理后台内置小程序',
              d: '按 `OPENID` 服务端校验 `role=admin` 鉴权进入，省去独立 Web 后台成本且便于移动端巡检审核与格口运维。',
            },
            {
              n: '02',
              t: '支付与硬件开柜状态机级模拟',
              d: '个人阶段无实体 IoT 柜与商户号，先用完整状态流转验证无接触履约体验，同时在 `services/cloud.js` 预留真实设备与微信支付接口。',
            },
            {
              n: '03',
              t: '合规真机测试路径',
              d: '针对个人主体小程序无法公网过审电商/社交类目的约束，注册正式小程序 + 开通 CloudBase 发布**体验版**，合规邀请校内同学真机实测。',
            },
            {
              n: '04',
              t: '并发事务防抢占',
              d: '在选格口、下单、确认取货释放格口 3 个高并发写操作引入 `db.runTransaction` 数据库事务保护。',
            },
          ].map((item) => (
            <div key={item.n} className="rounded-xl border border-black/10 bg-white p-5">
              <span className="font-mono text-[11px] font-semibold text-[#15803d]">
                边界决策 {item.n}
              </span>
              <h3 className="mt-1.5 text-[15px] font-semibold text-ink">{item.t}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.75] text-ink-soft">
                <InlineRichText text={item.d} />
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <ReXinQiuStateMachine />
        </div>
      </section>

      <section>
        <SectionHeading num="02" title="20 人校内真机内测 → V1.1 闭环迭代" accent={project.accent} />
        <p className="max-w-3xl text-[14px] leading-[1.8] text-ink-soft">
          邀请 <strong className="font-semibold text-ink">20 位校内同学</strong>扫码体验 V1.0 云开发体验版，归纳出{' '}
          <strong className="font-semibold text-ink">9 项核心痛点</strong>，按「是否阻断信任/转化 × 触达频次 × 改造成本」划分 P0 / P1 / P2 完成 V1.1 全量闭环迭代：
        </p>
        <IterationTable />
        <div className="mt-7">
          <BeforeAfterCards items={project.beforeAfter} accent={project.accent} />
        </div>
      </section>

      <section>
        <SectionHeading num="03" title="48 秒实机操作演示（12 个连贯场景）" accent={project.accent} />
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-black/10 bg-[#f6f9f7] p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-7">
            {/* 适配 16:9 横屏演示视频的宽幅精致外框 */}
            <div className="overflow-hidden rounded-2xl border border-black/15 bg-[#0f172a] shadow-[0_24px_60px_rgba(10,36,20,0.24)]">
              <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#111827] px-3.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="ml-2 font-mono text-[10px] text-white/55">
                  Re新球 V1.1 · 48s 操作演示
                </span>
              </div>
              <video
                src="./media/rexinqiu-demo.mp4"
                controls
                playsInline
                preload="metadata"
                className="block aspect-video w-full bg-black"
                aria-label="Re新球 V1.1 48 秒操作演示视频"
              >
                您的浏览器暂不支持 HTML5 视频播放。
              </video>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#15803d]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#15803d]">
              <Play className="h-3 w-3 fill-current" /> V1.1 真机演示 · 48s
            </div>
            <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-ink">
              从浏览下单、模拟开柜到公益流向与后台管理
            </h3>
            <p className="mt-3 text-[13.5px] leading-[1.8] text-ink-soft">
              12 个连贯场景：浏览 → 商品详情与 3 步存柜时机 → 下单 → 附近货柜与选格口 → 存取码模拟开柜 → 订单责任卡 → 公益只读流向 → 管理后台与反馈闭环。
            </p>
            <p className="mt-4 rounded-lg border border-emerald-900/12 bg-white px-4 py-3 text-[12.5px] leading-relaxed text-ink-muted">
              <strong className="font-semibold text-ink">面试体验说明：</strong>
              微信体验版需添加白名单，面试时可现场添加或投屏演示；静态资源总包{' '}
              <code className="rounded bg-black/[0.06] px-1 py-0.5 font-mono text-[11.5px]">
                185.1 KB
              </code>
              ，微信代码质量 3 项全绿。
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading num="04" title="界面展示与代码质量体检" accent={project.accent} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FigureCard image={project.gallery[0]} onOpen={() => openImg(0)} />
          <FigureCard image={project.gallery[1]} onOpen={() => openImg(1)} />
          <FigureCard image={project.gallery[2]} onOpen={() => openImg(2)} />
          <FigureCard image={project.gallery[3]} onOpen={() => openImg(3)} />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <FigureCard image={project.gallery[4]} onOpen={() => openImg(4)} className="md:col-span-7" />
          <FigureCard image={project.gallery[5]} onOpen={() => openImg(5)} className="md:col-span-5" />
        </div>
      </section>
    </div>
  )
}

function PaperTechContent({
  project,
  openImg,
}: {
  project: Project
  openImg: (idx: number) => void
}) {
  return (
    <div className="space-y-16 md:space-y-20">
      <section>
        <SectionHeading num="01" title="痛点与三层可信保障机制" accent={project.accent} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              n: '01',
              t: '全链路数据血缘 + 物理页码逐字溯源',
              d: '用 PyMuPDF 提取文本与物理页码坐标框，按文件内容与解析版本绑定哈希，做到 `源 PDF → 页码坐标 → 片段 → 关系 → 引用徽章 [1][2]` 全链路可核验。',
            },
            {
              n: '02',
              t: '人机协同入图审核闸门',
              d: '大模型抽取的实体/关系候选**不直接入图**，强制进入人工审核队列——实际从 **405 条**候选中严审批准 **89 条**入 Neo4j 图谱，从源头避免脏关系污染。',
            },
            {
              n: '03',
              t: '引用合规校验与伪前提拒答护栏',
              d: '内建 `citation_error` 引用校验状态拦截无效引用，对前提不成立的提问直接触发 `refused` 拒答。',
            },
          ].map((c) => (
            <div key={c.n} className="rounded-xl border border-black/10 bg-[#fafaf9] p-5">
              <span className="text-[11px] font-semibold text-[#312e81]">第 {c.n} 层保障</span>
              <h3 className="mt-1.5 text-[15px] font-semibold text-ink">{c.t}</h3>
              <p className="mt-2 text-[13px] leading-[1.75] text-ink-soft">
                <InlineRichText text={c.d} />
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          <FigureCard image={project.gallery[0]} onOpen={() => openImg(0)} className="md:col-span-5" />
          <div className="rounded-xl border border-black/10 bg-white p-6 md:col-span-7">
            <span className="text-[11px] font-semibold text-[#312e81]">
              核验链路
            </span>
            <h3 className="mt-2 text-[17px] font-semibold text-ink">
              把每条引用定位到 PDF 具体页码和坐标框
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.8] text-ink-soft">
              左图为 PyMuPDF 解析后的真实 PDF 坐标框核验样例。每个段落都记录了精确的物理页码与矩形坐标（Bounding Box），并与文件内容哈希绑定；即使后续论文重新解析或增量入图，也能准确定位并拦截失效引用。
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-ink">
              {['源 PDF', '物理页码坐标', '文本片段', '人工审核入图', '引用徽章 [1][2]'].map(
                (step, i, arr) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="rounded-md border border-[#312e81]/20 bg-[#eef2ff] px-2.5 py-1 text-[#312e81]">
                      {step}
                    </span>
                    {i < arr.length - 1 && <span className="text-ink-faint">→</span>}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading num="02" title="全链路异常容错与降级策略" accent={project.accent} />
        <div className="subtle-scroll overflow-x-auto rounded-xl border border-black/10 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px] leading-relaxed">
            <thead>
              <tr className="border-b border-black/10 bg-[#f6f6f5]">
                <th className="px-4 py-3 font-semibold text-ink">异常场景</th>
                <th className="px-4 py-3 font-semibold text-ink">产品降级与容错策略</th>
                <th className="px-4 py-3 font-semibold text-ink">设计目的</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06]">
              {PAPERTECH_FALLBACKS.map((row) => (
                <tr key={row.scene} className="odd:bg-white even:bg-[#fafaf9]">
                  <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">{row.scene}</td>
                  <td className="px-4 py-3 text-ink-soft">
                    <InlineRichText text={row.strategy} />
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{row.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionHeading num="03" title="Prompt 调优、试用复盘与样本外实测" accent={project.accent} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <div className="font-mono text-[11px] text-ink-faint">40 题开发集调优</div>
            <div className="mt-1 text-[20px] font-bold text-ink">冗余 −23.4%</div>
            <p className="mt-1.5 text-[13px] text-ink-muted">P50 耗时由 14.2s 降至 12.0s。</p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <div className="font-mono text-[11px] text-ink-faint">2 名研究生探索性试用</div>
            <div className="mt-1 text-[20px] font-bold text-ink">发现 2 项体验痛点</div>
            <p className="mt-1.5 text-[13px] text-ink-muted">
              针对“等待焦虑”与“拒答原因不透明”，明确下一版迭代「拒答原因拆解 + 原文引用直达」。
            </p>
          </div>
          <div className="rounded-xl border border-[#312e81]/20 bg-[#eef2ff]/60 p-5">
            <div className="font-mono text-[11px] text-[#312e81]">18 题样本外泛化评测</div>
            <div className="mt-1 text-[20px] font-bold text-[#312e81]">46.4% → 95.2%</div>
            <p className="mt-1.5 text-[13px] text-[#1e1b4b]/80">
              跨论文对比 37.5% → 91.7%，4 道伪前提题 4/4 完整拒答。
            </p>
          </div>
        </div>
        <FigureCard image={project.gallery[1]} onOpen={() => openImg(1)} className="mt-7" />
      </section>

      <section>
        <SectionHeading num="04" title="关键改版：改前 vs 改后对比" accent={project.accent} />
        <BeforeAfterCards items={project.beforeAfter} accent={project.accent} />
      </section>
    </div>
  )
}

function InternshipContent({
  project,
  openImg,
}: {
  project: Project
  openImg: (idx: number) => void
}) {
  return (
    <div className="space-y-16 md:space-y-20">
      <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-[#f6f6f5] px-4 py-3.5 text-[13px] text-ink-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
        <span>
          <strong className="font-semibold text-ink">脱敏说明：</strong>
          以下内容为两段实习中的个人方法论复盘与抽象流程沉淀，已完全脱敏，不含任何公司机密数据、客户信息或未公开指标。
        </span>
      </div>

      <section>
        <SectionHeading
          num="01"
          title="客服 Agent 需求诊断与跨系统分流设计（天津云顶云）"
          accent={project.accent}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              tag: '问题定位',
              title: '2,300 条工单 + 6 位一线访谈',
              body: '用 Excel 筛选/宏清洗约 2,300 条脱敏历史工单（局部脱敏样例借 AI 辅助聚类、人工界定边界纠偏），严格区分「统计事实 / 访谈反馈 / 待验证假设」，定位主要卡点为客服、ERP、快递、售后 4 套系统间的频繁切换查询。',
            },
            {
              tag: '四维场景准入排序',
              title: '哪些该上 Agent，哪些坚决不上',
              body: '按「需求规模 × 规则清晰度 × 知识可用性 × 风险兜底」评估——优先推荐占整体咨询约半数的物流异常查询与退换货咨询 + 3 字段工单预填；暂缓需跨仓配打通的“修改地址”，排除纯接口查询即可解决、无需大模型介入的“催发货”。',
            },
            {
              tag: '转人工兜底规则',
              title: 'POC 前置 3 条强转人工红线',
              body: '连续 2 轮不满情绪词、连续 2 轮识别失败、金额纠纷/正式投诉，触发后立即转人工并透传上下文与预填字段，避免用户重复描述。',
            },
          ].map((c) => (
            <div key={c.tag} className="rounded-xl border border-black/10 bg-white p-5">
              <span className="font-mono text-[11px] font-semibold text-slate-600">{c.tag}</span>
              <h3 className="mt-1.5 text-[15px] font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.78] text-ink-soft">{c.body}</p>
            </div>
          ))}
        </div>
        <FigureCard image={project.gallery[0]} onOpen={() => openImg(0)} className="mt-7" />
      </section>

      <section>
        <SectionHeading
          num="02"
          title="企业知识库底库治理与 7 类验收边界（天津安基云）"
          accent={project.accent}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-[#fafaf9] p-6">
            <span className="text-[11px] font-semibold text-slate-600">底库冲突治理</span>
            <h3 className="mt-1.5 text-[16px] font-semibold text-ink">
              180 份 SOP 文档的版本与规则冲突排查
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.8] text-ink-soft">
              在约 180 份人事行政 / IT 运维 / 业务 SOP 文档中定位版本过期与跨文档规则冲突（如新旧差旅住宿标准不一致），输出《文档冲突清单》并跨部门确认唯一生效口径，避免因底库矛盾导致模型输出冲突答案。
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-[#fafaf9] p-6">
            <span className="text-[11px] font-semibold text-slate-600">7 类场景验收矩阵</span>
            <h3 className="mt-1.5 text-[16px] font-semibold text-ink">
              450 条可溯源基线集（双盲一致率 85%–90%）
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.8] text-ink-soft">
              覆盖单事实、多事实、跨段落多跳、比较、条件约束、不可回答、歧义澄清；在 3 人双盲交叉复核（约 150 条/人）中重点针对 10%–15% 分歧 Badcase（
              <strong className="font-semibold text-ink">跨段落多跳推理 vs 信息不足应拒答</strong>
              边界）做归因复盘并整理《标注/验收口径说明》。
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading num="03" title="关键取舍：改前 vs 改后对比" accent={project.accent} />
        <BeforeAfterCards items={project.beforeAfter} accent={project.accent} />
      </section>
    </div>
  )
}

/* ==================== 详情页主组件 ==================== */
export function ProjectDetailPage() {
  const { slug } = useParams()
  const { navigateWithGrid } = useGridTransition()
  const { setPill } = useCursorPill()
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [appendixId, setAppendixId] = useState<AppendixId | null>(null)
  const [nextHovered, setNextHovered] = useState(false)

  const project = getProjectBySlug(slug) ?? PROJECTS[0]
  const nextProject = getProjectBySlug(project.nextSlug) ?? PROJECTS[0]

  return (
    <main className="relative z-10 pt-20 md:pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        {/* 顶部返回与快速切换 */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateWithGrid('/', 'works')}
            className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> 返回全部作品
          </button>

          <div className="flex items-center gap-1.5" aria-label="切换项目">
            {PROJECTS.map((p) => {
              const active = p.slug === project.slug
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => navigateWithGrid(`/works/${p.slug}`)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? 'bg-ink text-white'
                      : 'border border-black/10 text-ink-muted hover:border-black/30 hover:text-ink'
                  }`}
                >
                  {p.index} {p.shortName}
                </button>
              )
            })}
          </div>
        </div>

        {/* 通栏氛围头图 + 真实产品装裱 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProjectCover project={project} variant="hero" />
        </motion.div>

        {/* 对齐 slsh.studio/works/terracurry 的双栏标题与元信息区 */}
        <section className="grid grid-cols-1 gap-10 border-b border-black/10 py-12 md:grid-cols-4 md:py-16">
          <div className="md:col-span-2">
            <h1 className="text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-ink">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-[13px] text-ink-faint">{project.subtitle}</p>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.82] text-ink-soft">
              {project.overviewLead}
            </p>
          </div>

          <div className="space-y-3 text-[13px] md:col-span-2">
            {[
              { k: '角色 :', v: project.role },
              { k: '年份 :', v: project.year },
              { k: '方向 :', v: project.category },
              { k: '标签 :', v: project.tags.join(' · ') },
            ].map((row) => (
              <div key={row.k} className="grid grid-cols-3 gap-4 border-b border-black/[0.06] pb-2.5">
                <span className="font-mono text-[12px] text-ink-faint">{row.k}</span>
                <span className="col-span-2 font-medium text-ink">{row.v}</span>
              </div>
            ))}
            {project.repoUrl && (
              <div className="grid grid-cols-3 gap-4 border-b border-black/[0.06] pb-2.5">
                <span className="font-mono text-[12px] text-ink-faint">开源仓库 :</span>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="col-span-2 inline-flex items-center gap-1 break-all font-medium underline decoration-black/25 underline-offset-4 hover:decoration-ink"
                  style={{ color: project.accent }}
                >
                  {project.repoLabel}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            )}
            <p className="pt-2 text-[13px] leading-[1.78] text-ink-muted">{project.roleDetail}</p>
          </div>
        </section>

        {/* 4 列核心成果数据条 */}
        <section className="grid grid-cols-2 border-b border-black/10 md:grid-cols-4">
          {project.metrics.map((m, i) => (
            <div
              key={m.label}
              className={`py-7 pr-4 ${i > 0 ? 'md:border-l md:border-black/[0.08] md:pl-6' : ''} ${
                i % 2 === 1 ? 'border-l border-black/[0.08] pl-4 md:pl-6' : ''
              } ${i >= 2 ? 'border-t border-black/[0.08] md:border-t-0' : ''}`}
            >
              <div
                className="font-mono text-[clamp(1.2rem,2.1vw,1.75rem)] font-bold tracking-tight"
                style={{ color: project.accent }}
              >
                {m.value}
              </div>
              <div className="mt-1 text-[13px] font-medium text-ink">{m.label}</div>
              {m.note && <div className="mt-0.5 font-mono text-[11px] text-ink-faint">{m.note}</div>}
            </div>
          ))}
        </section>

        {/* 1 分钟 PM 决策速览条 */}
        <section className="border-b border-black/10 py-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-ink">1 分钟 PM 决策速览</span>
            <span className="text-[11px] text-ink-faint">没时间细读可先看这 4 格</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: '目标用户', v: project.pmSnapshot.user },
              { k: '核心痛点', v: project.pmSnapshot.pain },
              { k: '关键取舍（砍了什么）', v: project.pmSnapshot.tradeoff },
              { k: '实测结果', v: project.pmSnapshot.outcome },
            ].map((cell, idx) => (
              <div
                key={cell.k}
                className="rounded-xl border border-black/10 bg-[#fafaf9] p-4"
              >
                <div
                  className="text-[11px] font-semibold"
                  style={{ color: idx === 3 ? project.accent : undefined }}
                >
                  {cell.k}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-soft">{cell.v}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 附录快速入口（如有） */}
        {project.appendices.length > 0 && (
          <section className="py-8">
            <AppendixBar project={project} onOpenAppendix={setAppendixId} />
          </section>
        )}

        {/* 主体深度复盘内容 */}
        <div className="py-10 md:py-14">
          {project.slug === 'designkb' && (
            <DesignKBContent project={project} openImg={setLightboxIdx} openApp={setAppendixId} />
          )}
          {project.slug === 'rexinqiu' && (
            <ReXinQiuContent project={project} openImg={setLightboxIdx} />
          )}
          {project.slug === 'papertech' && (
            <PaperTechContent project={project} openImg={setLightboxIdx} />
          )}
          {project.slug === 'internship' && (
            <InternshipContent project={project} openImg={setLightboxIdx} />
          )}
        </div>

        {/* 底部再次提供附录入口 */}
        {project.appendices.length > 0 && (
          <section className="border-t border-black/10 py-10">
            <p className="mb-4 text-[12px] font-medium text-ink-faint">
              完整原始文档（附录）
            </p>
            <AppendixBar project={project} onOpenAppendix={setAppendixId} />
          </section>
        )}

        {/* 下一个项目入口 */}
        <section className="border-t border-black/10 py-16 md:py-24">
          <p className="mb-6 text-[12px] font-medium text-ink-faint">
            继续看下一个作品
          </p>
          <div
            role="button"
            tabIndex={0}
            onMouseEnter={() => {
              setNextHovered(true)
              setPill({ label: '下一个项目', bg: nextProject.pillBg, text: nextProject.pillText })
            }}
            onMouseLeave={() => {
              setNextHovered(false)
              setPill(null)
            }}
            onClick={() => navigateWithGrid(`/works/${nextProject.slug}`)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                navigateWithGrid(`/works/${nextProject.slug}`)
              }
            }}
            className="grid cursor-pointer grid-cols-1 items-center gap-8 rounded-2xl border border-black/10 bg-[#fafaf9] p-5 transition-colors hover:border-black/25 md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-6">
              <span className="text-[12px] text-ink-faint">
                作品 {nextProject.index} · {nextProject.category}
              </span>
              <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.3rem)] font-bold tracking-tight text-ink">
                {nextProject.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
                {nextProject.homeSummary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                进入详情页 <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="md:col-span-6">
              <ProjectCover project={nextProject} hovered={nextHovered} variant="card" />
            </div>
          </div>
        </section>
      </div>

      {/* 全屏图片放大灯箱 */}
      <Lightbox
        images={project.gallery}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />

      {/* 右侧滑出附录阅读抽屉 */}
      <AppendixDrawer docId={appendixId} onClose={() => setAppendixId(null)} />
    </main>
  )
}
