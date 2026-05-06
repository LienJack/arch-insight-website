import type { LandingContent } from '@/data/types';

export const landingZh: LandingContent = {
  locale: 'zh',
  meta: {
    title: 'arch-insight | 架构洞察，不止目录摘要',
    description: '用结构化方法阅读代码仓库，输出架构报告、关键取舍和证据路径，减少重复上下文消耗。'
  },
  ui: {
    skipToMain: '跳转到主内容',
    menu: '菜单',
    primaryNav: '主导航',
    heroVisual: '吉祥物与洞察卡片',
    mascotAlt: 'arch-insight 侦探熊吉祥物',
    platformAria: '支持平台',
    learnMore: '了解更多',
    cliLabel: 'CLI',
    copy: '复制',
    copying: '复制中...',
    copied: '已复制。',
    copyFailed: '复制失败。',
    languageSwitcher: '语言切换',
    nextSection: '继续查看核心问题',
    mainFlow: '主流程'
  },
  brand: {
    eyebrow: '代码侦探',
    product: 'arch-insight'
  },
  nav: {
    links: [
      { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
      { label: '博客', href: 'https://blog.lienjack.com/', external: true }
    ],
    starCta: { label: 'Star 项目', href: 'https://github.com/LienJack/arch-insight', external: true }
  },
  hero: {
    headline: '让每次仓库阅读都指向真正的架构信号。',
    summary: 'arch-insight 把仓库信息压缩成可行动的关键路径，明确核心抽象、依赖关系、证据来源与取舍理由。',
    primaryCta: { label: '下载 arch-insight', href: '#' },
    secondaryCta: { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    docsCta: { label: '阅读文档', href: '#method' },
    command: 'npx arch-insight install-release',
    commandLabel: '快速开始',
    cards: [
      { title: '核心抽象', detail: '识别系统稳定轴，避免被目录层级误导。' },
      { title: '架构报告', detail: '输出 Why -> What -> Evidence 的可读叙事。' },
      { title: '取舍说明', detail: '明确边界、成本与替代路径。' },
      { title: '证据路径', detail: '把结论绑定到真实文件和代码片段。' },
      { title: '关键路径', detail: '从噪声中提炼可执行的分析主线。' }
    ],
    visual: {
      coreSnippetLines: ['class EventBus {', '  subscribe (...) {', '  publish (...)', '}'],
      coreSnippetPath: 'src/core/bus.ts:12',
      reportBullets: ['设计哲学', '核心抽象', '取舍分析', '摘要', '证据'],
      reportScore: '87%',
      tradeoffLines: ['异步解耦的', '更高复杂度', '保证可靠性。'],
      evidenceRef: 'src/flows/order.ts:87',
      evidencePath: 'src/flows/order.ts -> services/payment.ts -> core/bus.ts'
    }
  },
  problem: {
    title: '别再反复重读同一个仓库。',
    items: [
      { title: 'Token 浪费', description: '上下文没有压缩，重复读取成本持续增长。' },
      { title: '重复劳动', description: '每次分析都从头开始，缺少复用结构。' },
      { title: '分析太浅', description: '只停留在目录层，无法解释系统为什么这样设计。' },
      { title: '风格不匹配', description: '输出像模板，不像你团队真实的工程表达。' },
      { title: '缺少引导', description: '没有下一步建议，结论难以转化成行动。' }
    ]
  },
  method: {
    title: '架构洞察，而非目录摘要。',
    subtitle: '用路径信号替代噪声遍历，把时间集中在真正影响系统演进的决策上。',
    items: [
      { title: '分阶段 Intake', description: '先识别目标，再收敛到关键文件。' },
      { title: '聚焦上下文打包', description: '按任务组织证据，不按目录堆叠文本。' },
      { title: '先 Why 后 What', description: '解释决策逻辑，再展开实现细节。' },
      { title: '证据优先报告', description: '所有结论都可回溯到代码。' },
      { title: '如实呈现取舍', description: '同时记录收益、代价和风险。' }
    ],
    noiseLabel: '目录树（噪声）',
    signalLabel: '关键路径（信号）'
  },
  output: {
    title: '选择你需要的输出。',
    items: [
      { title: '架构报告', description: '面向技术负责人，聚焦关键机制与演进方向。', href: '#' },
      { title: '叙事文章', description: '把复杂系统写成可传播、可复盘的技术故事。', href: '#' },
      { title: '仓库概览', description: '快速 onboarding 新成员，建立统一认知。', href: '#' }
    ]
  },
  platform: {
    title: '在你常用的平台中工作。',
    items: [
      { name: 'Codex' },
      { name: 'Claude Code' },
      { name: 'Gemini' },
      { name: 'OpenCode' },
      { name: 'Pi' },
      { name: 'Kiro' },
      { name: 'Cursor' }
    ]
  },
  finalCta: {
    title: '把仓库读懂这件事，做成稳定流程。',
    text: '从一次命令开始，持续产出结构化洞察。',
    primary: { label: '立即下载', href: 'https://github.com/LienJack/arch-insight/releases', external: true },
    secondary: { label: '查看 GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    command: 'npx arch-insight install-release'
  },
  footerLinks: [
    { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    { label: '博客', href: 'https://blog.lienjack.com/', external: true },
    { label: '文档', href: '#method' }
  ]
};
