import type { LandingContent } from '@/data/types';

export const landingEn: LandingContent = {
  locale: 'en',
  meta: {
    title: 'arch-insight | Architecture Insight Beyond Directory Summaries',
    description: 'Read repositories with a structured method and produce architecture reports, trade-offs, and evidence paths.'
  },
  ui: {
    skipToMain: 'Skip to main content',
    menu: 'Menu',
    primaryNav: 'Primary navigation',
    heroVisual: 'Mascot and insight cards',
    mascotAlt: 'arch-insight detective bear mascot',
    platformAria: 'Supported platforms',
    learnMore: 'Learn more',
    cliLabel: 'CLI',
    copy: 'Copy',
    copying: 'Copying...',
    copied: 'Copied.',
    copyFailed: 'Copy failed.',
    languageSwitcher: 'Language switcher',
    nextSection: 'Continue to core problems',
    mainFlow: 'Main flow'
  },
  brand: {
    eyebrow: 'Product Detective File',
    product: 'arch-insight'
  },
  nav: {
    links: [
      { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
      { label: 'Blog', href: 'https://blog.lienjack.com/', external: true }
    ],
    starCta: { label: 'Star Project', href: 'https://github.com/LienJack/arch-insight', external: true }
  },
  hero: {
    headline: 'Turn every repository read into architecture signal.',
    summary: 'arch-insight compresses repository context into actionable paths, mapping core abstractions, dependencies, evidence, and trade-off rationale.',
    primaryCta: { label: 'Download arch-insight', href: '#' },
    secondaryCta: { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    docsCta: { label: 'Read Docs', href: '#method' },
    command: 'npx arch-insight install-release',
    commandLabel: 'Quick Start',
    cards: [
      { title: 'Core Abstraction', detail: 'Identify the stable axis before directory noise takes over.' },
      { title: 'Architecture Report', detail: 'Deliver a readable Why -> What -> Evidence narrative.' },
      { title: 'Trade-offs', detail: 'Make boundaries, costs, and alternatives explicit.' },
      { title: 'Evidence Path', detail: 'Bind conclusions to real files and code fragments.' },
      { title: 'Critical Path', detail: 'Extract a decision-ready route from repository noise.' }
    ],
    visual: {
      coreSnippetLines: ['class EventBus {', '  subscribe (...) {', '  publish (...)', '}'],
      coreSnippetPath: 'src/core/bus.ts:12',
      reportBullets: ['Design Rationale', 'Core Abstraction', 'Trade-off Analysis', 'Summary', 'Evidence'],
      reportScore: '87%',
      tradeoffLines: ['Async decoupling brings', 'higher implementation complexity', 'to preserve reliability.'],
      evidenceRef: 'src/flows/order.ts:87',
      evidencePath: 'src/flows/order.ts -> services/payment.ts -> core/bus.ts'
    }
  },
  problem: {
    title: 'Stop rereading the same repository over and over.',
    items: [
      { title: 'Token Waste', description: 'No context compression means repeated cost on every pass.' },
      { title: 'Repeated Work', description: 'Each analysis restarts from zero with no reusable structure.' },
      { title: 'Shallow Analysis', description: 'Directory-level summaries cannot explain architectural intent.' },
      { title: 'Style Mismatch', description: 'Output sounds generic, not like your engineering organization.' },
      { title: 'No Guidance', description: 'Findings do not convert cleanly into next actions.' }
    ]
  },
  method: {
    title: 'Architecture insight, not directory summaries.',
    subtitle: 'Replace broad traversal with path signals and spend time where decisions actually live.',
    items: [
      { title: 'Phased Intake', description: 'Set the goal first, then narrow into high-value files.' },
      { title: 'Focused Context Packs', description: 'Group evidence by intent, not folder hierarchy.' },
      { title: 'Why Before What', description: 'Explain decisions before implementation details.' },
      { title: 'Evidence-First Reports', description: 'Every claim maps back to source code.' },
      { title: 'Honest Trade-offs', description: 'Document benefits, costs, and risk together.' }
    ],
    noiseLabel: 'Directory Tree (Noise)',
    signalLabel: 'Critical Path (Signal)'
  },
  output: {
    title: 'Choose the output you need.',
    items: [
      { title: 'Architecture Report', description: 'For tech leads who need mechanisms and evolution guidance.', href: '#' },
      { title: 'Narrative Article', description: 'Turn complex systems into shareable technical stories.', href: '#' },
      { title: 'Repository Overview', description: 'Onboard new teammates with a common baseline.', href: '#' }
    ]
  },
  platform: {
    title: 'Work on platforms you already use.',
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
    title: 'Make repository comprehension a repeatable workflow.',
    text: 'Start with one command and keep shipping structured insight.',
    primary: { label: 'Download Now', href: 'https://github.com/LienJack/arch-insight/releases', external: true },
    secondary: { label: 'View GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    command: 'npx arch-insight install-release'
  },
  footerLinks: [
    { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    { label: 'Blog', href: 'https://blog.lienjack.com/', external: true },
    { label: 'Docs', href: '#method' }
  ]
};
