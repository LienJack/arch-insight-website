import type { LandingContent } from '@/data/types';

export const landingJa: LandingContent = {
  locale: 'ja',
  meta: {
    title: 'arch-insight | 目次要約を超えるアーキテクチャ洞察',
    description: '構造化された手法でリポジトリを読み、アーキテクチャレポート、トレードオフ、証拠パスを出力します。'
  },
  ui: {
    skipToMain: 'メインコンテンツへスキップ',
    menu: 'メニュー',
    primaryNav: 'メインナビゲーション',
    heroVisual: 'マスコットと洞察カード',
    mascotAlt: 'arch-insight 探偵ベアのマスコット',
    platformAria: '対応プラットフォーム',
    learnMore: '詳しく見る',
    cliLabel: 'CLI',
    copy: 'コピー',
    copying: 'コピー中...',
    copied: 'コピーしました。',
    copyFailed: 'コピーに失敗しました。',
    languageSwitcher: '言語切り替え',
    nextSection: '次の課題セクションへ',
    mainFlow: '主経路'
  },
  brand: {
    eyebrow: 'プロダクト探偵ファイル',
    product: 'arch-insight'
  },
  nav: {
    links: [
      { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
      { label: 'ブログ', href: 'https://blog.lienjack.com/', external: true }
    ],
    starCta: { label: 'Star する', href: 'https://github.com/LienJack/arch-insight', external: true }
  },
  hero: {
    headline: 'リポジトリ読解を、アーキテクチャ信号に変える。',
    summary: 'arch-insight はリポジトリ文脈を行動可能な経路に圧縮し、コア抽象、依存関係、証拠、トレードオフ理由を明確化します。',
    primaryCta: { label: 'arch-insight をダウンロード', href: '#' },
    secondaryCta: { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    docsCta: { label: 'ドキュメント', href: '#method' },
    command: 'npx arch-insight install-release',
    commandLabel: 'クイックスタート',
    cards: [
      { title: 'コア抽象', detail: 'ディレクトリのノイズより先に安定軸を特定。' },
      { title: 'アーキテクチャレポート', detail: 'Why -> What -> Evidence で読みやすく提示。' },
      { title: 'トレードオフ', detail: '境界・コスト・代替案を明示。' },
      { title: '証拠パス', detail: '結論を実ファイルとコード断片に結び付ける。' },
      { title: 'クリティカルパス', detail: 'ノイズから実行可能な判断経路を抽出。' }
    ],
    visual: {
      coreSnippetLines: ['class EventBus {', '  subscribe (...) {', '  publish (...)', '}'],
      coreSnippetPath: 'src/core/bus.ts:12',
      reportBullets: ['設計思想', 'コア抽象', 'トレードオフ分析', '要約', '証拠'],
      reportScore: '87%',
      tradeoffLines: ['非同期な疎結合は', '実装複雑性を高めるが', '信頼性を確保できる。'],
      evidenceRef: 'src/flows/order.ts:87',
      evidencePath: 'src/flows/order.ts -> services/payment.ts -> core/bus.ts'
    }
  },
  problem: {
    title: '同じリポジトリを何度も読み直さない。',
    items: [
      { title: 'Token の浪費', description: '文脈圧縮がないため、再読コストが増え続ける。' },
      { title: '反復作業', description: '毎回ゼロから再分析し、再利用可能な構造がない。' },
      { title: '浅い分析', description: '目次レベルの要約では設計意図を説明できない。' },
      { title: 'スタイル不一致', description: '出力が汎用テンプレート風で、チーム文体に合わない。' },
      { title: '次アクション不足', description: '結論が実装行動へつながりにくい。' }
    ]
  },
  method: {
    title: '目次要約ではなく、アーキテクチャ洞察へ。',
    subtitle: '広く浅い走査をやめ、意思決定がある経路に時間を集中します。',
    items: [
      { title: '段階的 Intake', description: '目的を定義してから重要ファイルへ絞り込む。' },
      { title: '文脈パック最適化', description: 'フォルダ構造ではなく意図単位で証拠を整理。' },
      { title: 'Why から What へ', description: '実装詳細より先に意思決定を説明。' },
      { title: '証拠優先レポート', description: 'すべての主張をコードに遡及可能にする。' },
      { title: '誠実なトレードオフ', description: '利点・コスト・リスクを同時に記録。' }
    ],
    noiseLabel: 'ディレクトリツリー（ノイズ）',
    signalLabel: 'クリティカルパス（信号）'
  },
  output: {
    title: '必要なアウトプットを選ぶ。',
    items: [
      { title: 'アーキテクチャレポート', description: '技術責任者向けに仕組みと進化方向を提示。', href: '#' },
      { title: 'ナラティブ記事', description: '複雑なシステムを共有しやすい技術ストーリーに。', href: '#' },
      { title: 'リポジトリ概観', description: '新メンバーのオンボーディングを高速化。', href: '#' }
    ]
  },
  platform: {
    title: '普段使うプラットフォームでそのまま使える。',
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
    title: 'リポジトリ理解を、再現可能な運用に。',
    text: '1つのコマンドから、構造化洞察を継続的に出力。',
    primary: { label: '今すぐダウンロード', href: 'https://github.com/LienJack/arch-insight/releases', external: true },
    secondary: { label: 'GitHub を見る', href: 'https://github.com/LienJack/arch-insight', external: true },
    command: 'npx arch-insight install-release'
  },
  footerLinks: [
    { label: 'GitHub', href: 'https://github.com/LienJack/arch-insight', external: true },
    { label: 'ブログ', href: 'https://blog.lienjack.com/', external: true },
    { label: 'ドキュメント', href: '#method' }
  ]
};
