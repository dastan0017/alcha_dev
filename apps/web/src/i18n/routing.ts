import { defineRouting } from 'next-intl/routing';

export const LOCALES = ['ru', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: unknown): value is Locale {
  return LOCALES.includes(value as Locale);
}

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: 'ru',
  // RU (default) lives at the root; EN is prefixed as /en.
  localePrefix: 'as-needed',
  // Never auto-redirect by IP / Accept-Language — bad for SEO crawlers.
  localeDetection: false,
});
