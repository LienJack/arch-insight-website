import type { Locale } from '@/i18n/config';

export function homePath(locale: Locale): string {
  return `/${locale}/`;
}

export function sectionPath(locale: Locale, sectionId: string): string {
  return `/${locale}/#${sectionId}`;
}
