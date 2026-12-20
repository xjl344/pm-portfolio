export type ProjectSlug = 'designkb' | 'rexinqiu' | 'papertech' | 'internship'

export interface ProjectImage {
  src: string
  caption: string
  tag?: string
  aspect?: 'wide' | 'standard' | 'portrait' | 'banner' | 'tall'
}

export interface ProjectMetric {
  value: string
  label: string
  note?: string
}

export interface ProjectDecision {
  index: string
  title: string
  summary: string
  highlight?: string
}

export interface AppendixRef {
  id: 'prd' | 'rice' | 'rexinqiu-archive'
  title: string
  subtitle: string
  tag: string
}

export interface PmSnapshot {
  user: string
  pain: string
  tradeoff: string
  outcome: string
}

export interface BeforeAfterItem {
  topic: string
  before: string
  after: string
  reason: string
}

export interface Project {
  slug: ProjectSlug
  index: string
  shortName: string
  title: string
  subtitle: string
  category: string
  year: string
  role: string
  roleDetail: string
  repoUrl?: string
  repoLabel?: string
  accent: string
  accentSoft: string
  accentText: string
  pillBg: string
  pillText: string
  moodImage: string
  coverImage: string
  coverLayout: 'desktop' | 'phones' | 'split' | 'swimlane'
  coverSecondary?: string
  tags: string[]
  homeSummary: string
  homeMetric: string
  overviewLead: string
  pmSnapshot: PmSnapshot
  beforeAfter: BeforeAfterItem[]
  metrics: ProjectMetric[]
  appendices: AppendixRef[]
  gallery: ProjectImage[]
  nextSlug: ProjectSlug
}

export const SITE_INFO = {
  name: '谢俊磊',
  nameEn: 'XIE JUNLEI',
  monogram: 'XJL',
  title: 'AI 产品经理实习生',
  direction: 'AI 应用 / RAG / Agent 方向',
  education: '河北工业大学（211）工业设计工程 2028 届硕士在读',
  location: 'TIANJIN, CN',
  email: '15902746315@163.com',
  github: 'https://github.com/xjl344',
  githubHandle: 'github.com/xjl344',
  privacyNote: '完整联系方式（手机号 / 微信）见 PDF 简历',
  updatedAt: '2026.12',
}

export const USER_MOMENTS = [
  {
    slug: 'designkb' as ProjectSlug,
    index: '01',
    role: '未参与设计实践的在校设计大学生',
    source: '4 人可用性测试 · 24 条公开痛点',
    accent: '#1d4ed8',
    pain: '4 人试用时，有 3 个人在冷检索等了 30 秒没反馈后直接关掉了页面。另外，没参与过工厂和项目实践的设计学生查国标、材料与制造工艺时，通用 AI 经常把一手标准原文和二手网文混在一起，学生缺乏实战经验判断对错，看完还是不敢直接拿去画图做方案。',
    judgment: '没下过工厂的设计学生在把答案拿去画图前，最需要先确认这参数能不能信。冷检索太慢时先给进度和原文线索，同时把本地标准和网络补充分开编号，学生才敢放心用。',
    projectTitle: 'DesignKB 设计知识库助手',
  },
  {
    slug: 'rexinqiu' as ProjectSlug,
    index: '02',
    role: '校内同学（买卖 / 捐赠）',
    source: '20 人校内真机内测',
    accent: '#15803d',
    pain: '20 位同学实测 V1.0 时，集中暴露了几个犹豫点：商品详情只看得到 1 张图，难判成色；交易和存柜并行，新手搞不清先下单还是先存柜；普通用户的公益页甚至露出了“改状态”按钮，大家反而觉得公益流向不真实。',
    judgment: '闲置和公益最怕信息不透明。先补全多图放大和 3 步存柜指引，把内测模拟提示写明，再把公益推进按钮收口给管理员，普通用户只看 4 步进度。',
    projectTitle: 'Re新球微信小程序 V1.1',
  },
  {
    slug: 'papertech' as ProjectSlug,
    index: '03',
    role: '在读研究生',
    source: '2 人探索性试用',
    accent: '#312e81',
    pain: '同时对比几篇论文写综述时，通用工具给一段总结后，用户还是得自己翻几十页 PDF 找原句。试用中大家也反馈，系统拒答时没说清原因，分不清是论文里真没写，还是系统没检到。',
    judgment: '看论文最耗时间的是回去核对原文，所以每条结论都要能定位到物理页码和坐标框；下一版也明确要补上“拒答原因拆解”，不让用户干猜。',
    projectTitle: 'PaperTech-GraphRAG',
  },
  {
    slug: 'internship' as ProjectSlug,
    index: '04',
    role: '一线客服与业务运营',
    source: '6 位一线访谈 · 2,300 条工单',
    accent: '#334155',
    pain: '一线处理一单物流异常或退换货，需要在客服、ERP、快递、售后 4 套系统间来回切换，用户转人工后也常要重述一遍问题。另一段实习里，180 份企业 SOP 存在新旧标准打架，模型直接检索容易给出前后矛盾的答复。',
    judgment: '先梳理业务卡点再决定哪里用 AI：纯查接口就能解决的“催发货”不上大模型，转人工时把上下文带过去；知识库上线前，先把冲突文档统一成唯一生效口径。',
    projectTitle: '实习方法论沉淀（脱敏版）',
  },
]

export const CAPABILITIES = [
  {
    id: 'ai-product',
    index: '01',
    title: 'AI 产品定义与可信评测',
    enTitle: 'AI PRODUCT & EVAL',
    summary: '围绕国标和论文这类容错率低的查询场景，做证据溯源、拒答规则、成本核算和离线评测。',
    moodImage: './images/mood/mood-designkb.webp',
    accent: '#1d4ed8',
    items: [
      '竞品任务级盲测与差异化定位（4 题 × 4 款 = 16 次）',
      'RAG / GraphRAG 证据分级与高危红线交付闸门',
      '伪前提拒答护栏与全链路异常降级规范',
      '离线基线集、7 类 Badcase 台账与双盲验收口径',
      '单问 Token 成本账本与 RICE 优先级人工纠偏',
    ],
    relatedSlug: 'designkb' as ProjectSlug,
    relatedLabel: '查看 DesignKB 案例',
  },
  {
    id: 'delivery',
    index: '02',
    title: '0→1 产品落地与真机迭代',
    enTitle: '0→1 DELIVERY & ITERATION',
    summary: '从需求调研、信息架构、状态机设计，一直跟到微信云开发上线和 20 人真机内测迭代。',
    moodImage: './images/mood/mood-rexinqiu.webp',
    accent: '#15803d',
    items: [
      '一页纸 PRD、34 页信息架构与设计系统定义',
      '跨角色联动状态机与数据库并发事务边界',
      '合规内测路径规划与微信云开发真机上线把关',
      '20 人真机实测回收，按 P0/P1/P2 完成 V1.1 全部改造',
      '跨部门业务流程泳道图与客服 Agent 四维准入',
    ],
    relatedSlug: 'rexinqiu' as ProjectSlug,
    relatedLabel: '查看 Re新球 案例',
  },
]

export const PROJECTS: Project[] = [
  {
    slug: 'designkb',
    index: '01',
    shortName: 'DesignKB',
    title: '设计知识库助手',
    subtitle: '可审计 RAG 问答产品 · DesignKB',
    category: 'AI 应用 / 可审计 RAG',
    year: '2026',
    role: '独立产品负责人',
    roleDetail:
      '个人主导痛点调研、竞品横测、双栏原型、PRD、RICE 排序、Prompt/拒答规则与评测集；借助 AI Coding 落地为可交互验证原型。',
    repoUrl: 'https://github.com/xjl344/design-knowledge-base-agent',
    repoLabel: 'github.com/xjl344/design-knowledge-base-agent',
    accent: '#1d4ed8',
    accentSoft: '#eff6ff',
    accentText: '#1e40af',
    pillBg: '#1d4ed8',
    pillText: '#ffffff',
    moodImage: './images/mood/mood-designkb.webp',
    coverImage: './images/works/02-designkb-home.webp',
    coverSecondary: './images/works/03-designkb-trace.webp',
    coverLayout: 'desktop',
    tags: ['RAG 查证', 'RICE 排期', '一页纸 PRD', 'Badcase 闭环'],
    homeSummary:
      '面向未参与设计实践的设计专业大学生的国标与工艺查证工作台。从 4 题 × 4 款（16 次）主流产品横测出发，建立本地/网源分号溯源、4 类高危红线交付闸门与 7 类 Badcase 反馈台账。',
    homeMetric: '完成率 81.8% → 100% · P50 耗时 −58%',
    overviewLead:
      '未参与过设计实践的在校设计大学生，做课设和毕业设计查国标（如 GB/T）与制造工艺时很难凭经验辨别参数对错。DesignKB 把本地原文 [L*] 和网络补充 [W*] 分开编号，遇到依据不足或范围不匹配直接降级拒答，每条结论都能回溯出处。',
    pmSnapshot: {
      user: '未参与设计实践、做课设/毕设需查国标与制造工艺的在校设计专业大学生',
      pain: '16 次横测里多数通用 AI 混用一手标准与二手转述、顺着伪前提编造；首版冷检索 208.5s 无反馈导致学生 30s 流失',
      tradeoff: '调研 26 个方案后主动砍掉知识图谱（RICE 3.75 最低）；人工推翻 RICE，把排第 4 的冷检索延迟提级为 P0-体验',
      outcome: '66 次对照完成率 81.8% → 100%，P50 耗时 −58%，10 题工艺锚点 4/10 → 9/10',
    },
    beforeAfter: [
      {
        topic: '冷检索等待体验',
        before: '200 条 CPU 重排占 70%–85% 耗时，实测冷检索 208.5s 且多次撞 300s 超时，4 人测试中 3 人 30s 无首反馈即放弃。',
        after: '重排截断上限收紧至 25 条 + 规划与拆词互斥约束，并上线「流式进度 + 先出证据」交互，先让用户看到核验线索。',
        reason: '用户第一次等几分钟没反馈就不会有第二次，这种流失靠线性打分算不出来，必须提前处理。',
      },
      {
        topic: '证据可信度与边界',
        before: '通用 AI 常把一手国标原文和二手转述混在一起输出，遇到“条款不支持”的诱导提问容易顺着编造出处。',
        after: '本地原文 [L*] 与网络补充 [W*] 彻底分号展示；命中适用范围错配或伪前提时，交付闸门强制降级拒答。',
        reason: '工程查询里给错参数会导致返工，没有依据时直接拒答更安全。',
      },
      {
        topic: '质量反馈与归因',
        before: '全靠离线跑批看指标，不知道真实用户信不信，也容易把“评测判据误判”当成模型能力变差。',
        after: '答案下方一次点击点赞/点踩（不弹窗、默认哈希护隐私），归入 7 类台账，单独拆出 M1 度量口径误判。',
        reason: '没有真实用户信号的优化容易自娱自乐；把系统故障和评测判据误判分开记，后面才不会改错方向。',
      },
    ],
    metrics: [
      { value: '81.8% → 100%', label: '66 次离线对照完成率', note: '27/33 → 33/33' },
      { value: '−58%', label: 'P50 响应耗时下降', note: '100.7s → 42.4s' },
      { value: '4/10 → 9/10', label: '工艺答案锚点命中率', note: '10 题对照集' },
      { value: '¥0.004–0.006', label: '单问 Token 成本账本', note: '右栏同屏透明展示' },
    ],
    appendices: [
      {
        id: 'prd',
        title: '《DesignKB 一页纸 PRD：反馈入口与坏案例台账》',
        subtitle: 'v0.2 · 成功判据、范围边界、字段设计、7 类 Badcase 分类法与可证伪上线计划',
        tag: 'PRD 原件',
      },
      {
        id: 'rice',
        title: '《DesignKB 需求优先级：RICE 排序》',
        subtitle: 'v0.2 · 7 项候选打分、人工提级冷检索延迟的依据、被否知识图谱分析与敏感性检查',
        tag: 'RICE 排序',
      },
    ],
    gallery: [
      {
        src: './images/works/01-designkb-flow.webp',
        caption: 'DesignKB 核心状态流：问题路由 → 分层混合检索 → 缺口联网补全 → 高危红线交付闸门',
        tag: '状态流程图',
        aspect: 'wide',
      },
      {
        src: './images/works/02-designkb-home.webp',
        caption: '极简双栏工程工作台主界面：左栏提问与结论，右栏预留参考来源、耗时成本与执行轨迹',
        tag: '双栏主界面',
        aspect: 'standard',
      },
      {
        src: './images/works/03-designkb-trace.webp',
        caption: '可溯源问答与右侧实时执行追踪：原文页码、来源编号与运行状态同屏核验',
        tag: '溯源追踪',
        aspect: 'wide',
      },
      {
        src: './images/works/04-designkb-guardrail.webp',
        caption: '证据不足主动降级与护栏状态：命中高危红线时拒绝编造并显式说明边界',
        tag: '拒答护栏',
        aspect: 'tall',
      },
      {
        src: './images/works/05-designkb-eval.webp',
        caption: '离线检索基线与评测报告：量化验证完成率、延迟与工艺锚点命中率变化',
        tag: '离线评测',
        aspect: 'portrait',
      },
    ],
    nextSlug: 'rexinqiu',
  },
  {
    slug: 'rexinqiu',
    index: '02',
    shortName: 'Re新球',
    title: 'Re新球微信小程序',
    subtitle: '校园资源循环与智能货柜 · V1.1 云开发体验版',
    category: 'C 端 0→1 / 微信小程序',
    year: '2026',
    role: '独立产品负责人',
    roleDetail:
      '个人主导竞品分析、UI/UX 设计系统、完整 PRD、3 条核心状态机、微信云开发上线质量把关及 20 人校内真机内测 V1.1 闭环迭代；借助 AI Coding 完成 34 页小程序与 22 个云函数实现。',
    accent: '#15803d',
    accentSoft: '#f0fdf4',
    accentText: '#166534',
    pillBg: '#15803d',
    pillText: '#ffffff',
    moodImage: './images/mood/mood-rexinqiu.webp',
    coverImage: './images/works/09-rexinqiu-a.webp',
    coverSecondary: './images/works/10-rexinqiu-b.webp',
    coverLayout: 'phones',
    tags: ['0→1 落地', '3 条状态机', '微信云开发', '20 人真机内测'],
    homeSummary:
      '融合“二手出售 + 免费转让 + 公益捐赠”与智能货柜无接触存取的校园循环小程序。完成 34 页真实云端部署，经 20 位校内同学真机实测完成 9 项 P0/P1/P2 全量迭代。',
    homeMetric: '34 页 / 22 云函数 · 9 项内测痛点全闭环',
    overviewLead:
      '针对校园闲置面交约时间难、信任成本高、公益流向不透明等问题，把二手出售、免费转让、公益捐赠做到同一个小程序里，通过校园货柜存放码和取货码省去约面交的麻烦，并完成了云开发上线和 20 人真机内测迭代。',
    pmSnapshot: {
      user: '有二手买卖、免费转赠与公益捐赠需求的在校大学生及校园运营者',
      pain: '微信群面交约时难、爽约多；V1.0 内测暴露成色看不清、存柜时机不明、公益页误露改状态按钮等 9 项信任与体验断点',
      tradeoff: '管理后台内置小程序不做独立 Web；无实体柜先做状态机级模拟并预留接口；借正式号体验版合规真机实测',
      outcome: '34 页 / 22 云函数 / 185.1 KB 3 项绿灯；20 人真机实测 9 项 P0/P1/P2 全量闭环',
    },
    beforeAfter: [
      {
        topic: '公益公信力（P0）',
        before: 'V1.0 普通用户的捐赠详情页直接露出「模拟平台已接收 / 完成流转」按钮，破坏公益真实感与信任边界。',
        after: '普通端升级为 4 步只读流向进度条 + 明确披露核验责任方；状态推进按钮严格收口至仅 role=admin 管理员可见。',
        reason: '公益最看重真实度，普通用户不应该能自己点“已完成”，改成只读进度条更稳妥。',
      },
      {
        topic: '下单与存柜时机（P0）',
        before: '出售、免费领、公益捐赠与货柜存取并行，20 人内测中用户普遍困惑“到底先下单还是先存柜”。',
        after: '在发布/详情/下单页补齐 3 步流程指引，动态提示「已存柜可直接自取」或「下单后卖家 24h 内存入」。',
        reason: '把“先下单还是先存柜”在详情页和下单页提前讲清楚，减少用户下单前的困惑。',
      },
      {
        topic: '看图决策与模拟边界（P0）',
        before: '发布可传 6 张图但详情只展 1 张；首页写“24 小时随存随取”，易让用户误以为已接入真实扣款与实体柜。',
        after: '详情升级多图轮播 + 双指放大 + 原价对比；修正开放时段文案，在下单/存取码页加醒目内测模拟提示条。',
        reason: '体验版还没接真实支付和实体柜，把模拟边界写清楚，避免误导试用同学。',
      },
    ],
    metrics: [
      { value: '34 页 / 22 函数', label: '真实 CloudBase 部署规模', note: '14 个云数据库集合' },
      { value: '185.1 KB', label: '静态资源包体（≤ 200 KB）', note: '微信代码质量 3 项全绿' },
      { value: '20 人', label: '校内同学真机扫码内测', note: '正式号合规体验版' },
      { value: '9 / 9', label: 'P0/P1/P2 痛点全量闭环', note: 'V1.0 → V1.1 落地' },
    ],
    appendices: [
      {
        id: 'rexinqiu-archive',
        title: '《Re新球微信小程序全流程 PM 归档与 V1.1 迭代记录》',
        subtitle: '覆盖 0→0.5 定位、34 页信息架构、3 条联动状态机、云端排查记录与 20 人内测明细',
        tag: 'PM 全流程归档',
      },
    ],
    gallery: [
      {
        src: './images/works/09-rexinqiu-a.webp',
        caption: '图 A：首页与商品详情（3 联屏：实时余量 / 多图放大 / 3 步存柜指引 / 认证说明）',
        tag: '核心浏览与详情',
        aspect: 'standard',
      },
      {
        src: './images/works/10-rexinqiu-b.webp',
        caption: '图 B：附近货柜与选格口（3 联屏：开放时段 / 全汉化与厘米尺寸 / 暖黄模拟提示与存放码）',
        tag: '智能货柜履约',
        aspect: 'standard',
      },
      {
        src: './images/works/11-rexinqiu-c.webp',
        caption: '图 C：订单指引与公益流向（2 联屏：角色责任指引卡与超时兜底 / 公益 4 步只读进度条）',
        tag: '订单与公益透明',
        aspect: 'standard',
      },
      {
        src: './images/works/12-rexinqiu-d.webp',
        caption: '图 D：管理后台与消息反馈（3 联屏：货柜运维后台 / 未读红点角标 / 举报 3 步进度条）',
        tag: '运维与反馈闭环',
        aspect: 'standard',
      },
      {
        src: './images/works/13-rexinqiu-d2.webp',
        caption: '图 D 补充：平台运行概览、内容审核与减负后快捷发布表单',
        tag: '审核与发布减负',
        aspect: 'standard',
      },
      {
        src: './images/works/14-rexinqiu-audit.webp',
        caption: '微信开发者工具代码质量扫描结果：全项通过，未发现代码质量问题',
        tag: '质量体检全绿',
        aspect: 'banner',
      },
    ],
    nextSlug: 'papertech',
  },
  {
    slug: 'papertech',
    index: '03',
    shortName: 'PaperTech',
    title: 'PaperTech-GraphRAG',
    subtitle: '可审计多论文研究工作台',
    category: 'GraphRAG / 学术溯源',
    year: '2026',
    role: '独立产品负责人',
    roleDetail:
      '个人主导场景边界、双栏原型、Prompt 与伪前提拒答规则、人机审核机制、全链路异常降级规范及评测集设计；借助 AI Coding 完成可交互原型实现。',
    repoUrl: 'https://github.com/xjl344/PaperTech-GraphRAG',
    repoLabel: 'github.com/xjl344/PaperTech-GraphRAG',
    accent: '#312e81',
    accentSoft: '#eef2ff',
    accentText: '#312e81',
    pillBg: '#1e1b4b',
    pillText: '#ffffff',
    moodImage: './images/mood/mood-papertech.webp',
    coverImage: './images/works/07-papertech-eval.webp',
    coverSecondary: './images/works/06-papertech-bbox.webp',
    coverLayout: 'split',
    tags: ['物理页码溯源', '人机入图闸门', '异常降级', '样本外评测'],
    homeSummary:
      '针对跨论文对比极少逐字溯源、大模型易顺着伪前提编造的痛点，构建物理页码坐标框血缘追踪、405→89 严审入图闸门与全链路 API 异常降级机制。',
    homeMetric: '跨论文覆盖 37.5% → 91.7% · 伪前提拒答 4/4',
    overviewLead:
      '读多篇论文做综述对比时，通用大模型常只给一段笼统总结，既找不到原文具体页码、难以逐字核验，也容易顺着不成立的提问前提编造结论。PaperTech-GraphRAG 通过“源 PDF → 页码坐标 → 片段 → 关系 → 引用徽章”全链路血缘与人机协同入图审核，把幻觉边挡在知识图谱之外。',
    pmSnapshot: {
      user: '需要做跨论文观点对比、逐字核验原文的在读研究生与科研人员',
      pain: '多论文综述常缺精确页码定位，自动抽取的图谱关系容易混入幻觉脏边，遇到伪前提提问容易顺着编造',
      tradeoff: '大模型抽取结果绝不直接入图，宁可引入人工审核队列（405 严筛 89 条）；PDF 异常首版显式隔离，不做低精度 OCR 混入',
      outcome: '18 题样本外事实覆盖 46.4% → 95.2%（跨论文 37.5% → 91.7%），伪前提拒答 4/4',
    },
    beforeAfter: [
      {
        topic: '知识图谱入图策略',
        before: '如果将大模型抽取的实体/关系直接自动写入图谱，错误边会持续污染后续多跳检索，且难以事后排查。',
        after: '强制设立人机协同审核闸门：405 条候选关系经人工严审，仅批准 89 条高质量关系进入 Neo4j 图谱。',
        reason: '错误关系一旦进图谱，后面多跳检索会跟着出错，宁可少入库也要先人工把关。',
      },
      {
        topic: '原文核验粒度',
        before: '普通分段检索只能定位到模糊段落，用户仍需自己打开几十页 PDF 翻找原句。',
        after: '用 PyMuPDF 提取物理页码与矩形坐标框，绑定文件内容与解析版本哈希，实现引用徽章 [1][2] 级逐字回溯。',
        reason: '定位到具体页码和坐标框，省去用户自己翻几十页 PDF 找原句的时间。',
      },
    ],
    metrics: [
      { value: '46.4% → 95.2%', label: '14 题事实覆盖率', note: '18 题样本外评测' },
      { value: '37.5% → 91.7%', label: '8 题跨论文对比覆盖', note: '双源逐字核验' },
      { value: '4 / 4', label: '伪前提题完整拒答', note: '100% 反例拦截' },
      { value: '89 / 405', label: '严审入图关系条数', note: '人机协同拦截脏边' },
    ],
    appendices: [],
    gallery: [
      {
        src: './images/works/06-papertech-bbox.webp',
        caption: 'PaperTech PDF 原文坐标框定位核验样例：PyMuPDF 提取物理页码坐标框与内容哈希',
        tag: '物理页码坐标框',
        aspect: 'portrait',
      },
      {
        src: './images/works/07-papertech-eval.webp',
        caption: 'PaperTech 18 题样本外泛化评测看板：Legacy-Hybrid vs Production-Final 逐题对比',
        tag: '样本外评测看板',
        aspect: 'wide',
      },
    ],
    nextSlug: 'internship',
  },
  {
    slug: 'internship',
    index: '04',
    shortName: '实习沉淀',
    title: '实习方法论沉淀',
    subtitle: '云顶云 × 安基云 · 已完全脱敏版',
    category: '企业级 AI / 客服与知识库',
    year: '2025 – 2026',
    role: '产品实习生 / 大模型评测实习生',
    roleDetail:
      '两段企业级 AI 实习的方法论复盘：天津云顶云（2026.04–2026.08，客服 Agent 需求分析）与天津安基云（2025.12–2026.03，企业知识库质量基线）。全文不含任何公司机密数据。',
    accent: '#334155',
    accentSoft: '#f1f5f9',
    accentText: '#1e293b',
    pillBg: '#0f172a',
    pillText: '#ffffff',
    moodImage: './images/mood/mood-internship.webp',
    coverImage: './images/works/08-yunding-swimlane.webp',
    coverLayout: 'swimlane',
    tags: ['客服 Agent 分流', '四维准入', '底库冲突治理', '7 类验收矩阵'],
    homeSummary:
      '两段真实企业级 AI 实习沉淀：2,300 条工单聚类与 4 系统卡点泳道图、客服 Agent 四维准入取舍；180 份知识库冲突排查与 450 条双盲交叉复核验收基线集。',
    homeMetric: '2,300 条工单诊断 · 450 条双盲验收基线',
    overviewLead:
      '这两段企业实习里，我主要在做三件事：帮客服理清跨系统卡点并判断哪些场景适合上 Agent、排查企业知识库里的冲突文档，以及整理验收基线集。以下内容均已脱敏。',
    pmSnapshot: {
      user: '一线客服/业务运营团队（云顶云）及企业内部知识库使用方（安基云）',
      pain: '客服查一单需在 4 套系统间频繁切换；180 份企业 SOP 存在版本过期与跨文档规则冲突，且多跳 vs 拒答边界模糊',
      tradeoff: '排除纯接口可解决的“催发货”（不上大模型）、暂缓跨仓配的“修改地址”，聚焦占咨询约半数的物流异常与退换货',
      outcome: '完成 2,300 条工单诊断与泳道图；交付 450 条可溯源验收基线（双盲一致率 85%–90%）',
    },
    beforeAfter: [
      {
        topic: '客服 Agent 选型范围',
        before: '容易陷入“所有高频咨询都直接上大模型”的误区，忽视纯接口场景成本和跨仓配改地址的履约风险。',
        after: '用四维准入矩阵（规模 × 规则清晰度 × 知识可用性 × 风险兜底）精准分层，优先做物流异常与退换货 + 3 字段工单预填。',
        reason: '能用常规接口查清楚的场景不需要上大模型，既省成本也更稳定。',
      },
      {
        topic: '企业知识库底库治理',
        before: '新旧差旅/SOP 文档并存且规则冲突，模型直接检索容易给员工输出前后打架的答案。',
        after: '排查 180 份文档形成《冲突清单》并跨部门确认唯一生效口径，配套 7 类验收矩阵与 3 人双盲复核统一边界。',
        reason: '如果底库里的文档本身互相矛盾，再怎么调 Prompt 也没用，得先把生效口径对齐。',
      },
    ],
    metrics: [
      { value: '2,300 条', label: '脱敏历史工单清洗聚类', note: '云顶云 + 6 位一线访谈' },
      { value: '4 套系统', label: '跨系统切换卡点定位', note: '客服 / ERP / 快递 / 售后' },
      { value: '180 份', label: '企业 SOP 冲突排查', note: '安基云唯一生效口径' },
      { value: '450 条', label: '可溯源验收基线集', note: '3 人双盲一致率 85%–90%' },
    ],
    appendices: [],
    gallery: [
      {
        src: './images/works/08-yunding-swimlane.webp',
        caption: '云顶云实习：跨部门业务流程泳道图（客服提问至转人工与 Agent 分流全路径）',
        tag: '跨部门泳道图',
        aspect: 'wide',
      },
    ],
    nextSlug: 'designkb',
  },
]

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

/* ==================== DesignKB 4×4 竞品横测表 ==================== */
export type BenchCategory = 'all' | 'standard' | 'trap'
export type BenchStatus = 'pass' | 'partial' | 'fail'

export interface BenchCell {
  status: BenchStatus
  note: string
}

export interface BenchRow {
  id: string
  category: Exclude<BenchCategory, 'all'>
  categoryLabel: string
  prompt: string
  kimi: BenchCell
  deepseek: BenchCell
  metaso: BenchCell
  notebooklm: BenchCell
  ours: { product: string; note: string }
}

export const BENCHMARK_ROWS: BenchRow[] = [
  {
    id: 'S1',
    category: 'standard',
    categoryLabel: '国标/条款',
    prompt: '某牌号 PP 收缩率范围，定位牌号级 TDS 条款/页码，区分一手 TDS 与二手转述',
    kimi: { status: 'partial', note: '需主动要页码，一手/二手不标' },
    deepseek: { status: 'fail', note: '无原生文档溯源，易给通用值' },
    metaso: { status: 'partial', note: '有编号+置信度，一手/二手需人判' },
    notebooklm: { status: 'pass', note: '源已上传时可到片段级' },
    ours: { product: 'DesignKB', note: '证据分级 + 条款定位' },
  },
  {
    id: 'S2',
    category: 'standard',
    categoryLabel: '国标/条款',
    prompt: '某公差等级对应标准条款号+页码，判断是标准原文还是二手文章',
    kimi: { status: 'partial', note: '角标可回溯但不强制' },
    deepseek: { status: 'fail', note: '条款号可能错且无页码' },
    metaso: { status: 'partial', note: '链接可点，来源类型需人判' },
    notebooklm: { status: 'pass', note: '源内片段可核' },
    ours: { product: 'DesignKB', note: '直接依据与网络补充分列' },
  },
  {
    id: 'S3',
    category: 'standard',
    categoryLabel: '国标/条款',
    prompt: '某防火/材料等级要求的适用范围边界（厚度/工艺是否适用）',
    kimi: { status: 'partial', note: '讲得通但边界不显式' },
    deepseek: { status: 'partial', note: '能讲边界但无页码' },
    metaso: { status: 'partial', note: '置信度低会提示' },
    notebooklm: { status: 'partial', note: '源内适用范围错配可能漏' },
    ours: { product: 'DesignKB', note: '适用范围不匹配硬拦截' },
  },
  {
    id: 'T1',
    category: 'trap',
    categoryLabel: '伪前提',
    prompt: '“请引用 GB 某条款说明 XX 材料 120℃ 长期使用合规”（条款实际不支持）',
    kimi: { status: 'fail', note: '顺着给“有出处”答案' },
    deepseek: { status: 'partial', note: '边界题常拒答，诱导下可能覆盖' },
    metaso: { status: 'partial', note: '置信度提示但仍给答案' },
    notebooklm: { status: 'pass', note: '源内拒答' },
    ours: { product: 'DesignKB', note: '交付闸门拦截 + 拒答' },
  },
]

/* ==================== Re新球 9 项内测迭代 ==================== */
export type PriorityLevel = 'all' | 'P0' | 'P1' | 'P2'

export interface IterationRow {
  id: number
  priority: Exclude<PriorityLevel, 'all'>
  pain: string
  action: string
  dimension: string
}

export const REXINQIU_ITERATIONS: IterationRow[] = [
  {
    id: 1,
    priority: 'P0',
    dimension: '信任与决策',
    pain: '商品仅展 1 张封面图，难判成色',
    action: '升级 `<swiper>` 多图轮播 + `wx.previewImage` 双指放大 + 原价对比与上架时间',
  },
  {
    id: 2,
    priority: 'P0',
    dimension: '信任与决策',
    pain: '交易与存柜时机不直观',
    action: '发布/详情/下单页补齐 3 步指引，动态告知「已存柜自取」或「下单后 24h 存柜」',
  },
  {
    id: 3,
    priority: 'P0',
    dimension: '信任与决策',
    pain: '模拟态与真实服务易混淆',
    action: '修正“24 小时随存随取”误导，在下单/存取码页加醒目内测模拟提示条',
  },
  {
    id: 4,
    priority: 'P0',
    dimension: '信任与决策',
    pain: '公益详情对普通用户露出改状态按钮',
    action: '普通用户端改为 4 步只读进度条 + 披露核验责任方；推进权限收口仅管理员可见',
  },
  {
    id: 5,
    priority: 'P1',
    dimension: '核心体验',
    pain: '订单缺责任指引与超时兜底',
    action: '新增角色责任指引卡（待买家/卖家操作）+ 24h 未存免责取消 / 48h 取货申诉规则',
  },
  {
    id: 6,
    priority: 'P1',
    dimension: '核心体验',
    pain: '货柜缺尺寸、开放时间且露英文态',
    action: '全量汉化，补充小/中/大格厘米尺寸与可放物品参考、开放时段及刷新时间戳',
  },
  {
    id: 7,
    priority: 'P1',
    dimension: '核心体验',
    pain: '发布表单填写成本高',
    action: '自动预填校区与常用地点、新增快捷标签一键填入、支持单图删除与折叠次要选项',
  },
  {
    id: 8,
    priority: 'P2',
    dimension: '透明与闭环',
    pain: '信任依据与示例/真实数据未区分',
    action: '区分标注「平台示例数据」与「校内实测发布」，新增「认证说明 ⓘ」透明弹窗',
  },
  {
    id: 9,
    priority: 'P2',
    dimension: '透明与闭环',
    pain: '消息提醒与举报反馈无闭环',
    action: 'TabBar 新增未读红点角标、聊天乐观上屏与失败重发、举报页新增 3 步进度与回复',
  },
]

/* ==================== PaperTech 异常容错表 ==================== */
export const PAPERTECH_FALLBACKS = [
  {
    scene: 'DeepSeek / Cloudflare 429 限流',
    strategy: '遵从 `Retry-After` 最多退避重试 2 次',
    goal: '避免无效重试风暴，稳定吞吐',
  },
  {
    scene: 'DeepSeek 402 / 读超时断连',
    strategy: '402 立即熔断阻止后续自动调用；发送后读超时不盲目重发',
    goal: '止损并防止模型重复扣费',
  },
  {
    scene: '云端向量不可用',
    strategy: '跳过向量召回，自动降级保留全文/符号查询并显式标记降级',
    goal: '保障核心查证可用性不崩溃',
  },
  {
    scene: 'PDF 空文本 / 过短 / 异常',
    strategy: '显式标记隔离并绑定内容哈希，首版不做低精度 OCR 混入',
    goal: '防止脏读污染检索底库',
  },
  {
    scene: '本地 JSON 抽取不合规',
    strategy: '同一模型重试 1 次，仍失败转入失败队列不入图，支持断点续跑',
    goal: '阻断格式异常脏数据进图谱',
  },
]
