import { landingEn } from '@/data/landing.en';
import { landingJa } from '@/data/landing.ja';
import { landingZh } from '@/data/landing.zh';
import type { LandingContent } from '@/data/types';
import type { Locale } from '@/i18n/config';

export const landingByLocale: Record<Locale, LandingContent> = {
  zh: landingZh,
  en: landingEn,
  ja: landingJa
};
