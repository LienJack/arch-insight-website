import type { Locale } from '@/i18n/config';

export interface LinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface LocalizedMeta {
  title: string;
  description: string;
}

export interface HeroCard {
  title: string;
  detail: string;
}

export interface HeroVisualContent {
  coreSnippetLines: string[];
  coreSnippetPath: string;
  reportBullets: string[];
  reportScore: string;
  tradeoffLines: string[];
  evidenceRef: string;
  evidencePath: string;
}

export interface FeatureCard {
  title: string;
  description: string;
}

export interface OutputCard {
  title: string;
  description: string;
  href: string;
}

export interface PlatformItem {
  name: string;
}

export interface LandingContent {
  locale: Locale;
  meta: LocalizedMeta;
  ui: {
    skipToMain: string;
    menu: string;
    primaryNav: string;
    heroVisual: string;
    mascotAlt: string;
    platformAria: string;
    learnMore: string;
    cliLabel: string;
    copy: string;
    copying: string;
    copied: string;
    copyFailed: string;
    languageSwitcher: string;
    nextSection: string;
    mainFlow: string;
  };
  brand: {
    eyebrow: string;
    product: string;
  };
  nav: {
    links: LinkItem[];
    starCta: LinkItem;
  };
  hero: {
    headline: string;
    summary: string;
    primaryCta: LinkItem;
    secondaryCta: LinkItem;
    docsCta: LinkItem;
    command: string;
    commandLabel: string;
    cards: HeroCard[];
    visual: HeroVisualContent;
  };
  problem: {
    title: string;
    items: FeatureCard[];
  };
  method: {
    title: string;
    subtitle: string;
    items: FeatureCard[];
    noiseLabel: string;
    signalLabel: string;
  };
  output: {
    title: string;
    items: OutputCard[];
  };
  platform: {
    title: string;
    items: PlatformItem[];
  };
  finalCta: {
    title: string;
    text: string;
    primary: LinkItem;
    secondary: LinkItem;
    command: string;
  };
  footerLinks: LinkItem[];
}
