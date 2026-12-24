/** Centralised env access. NEXT_PUBLIC_* values are inlined into the client bundle. */
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_ID ?? '',
    yandexMetrikaId: process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID ?? '',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? '',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? '',
  },
} as const;

export const SITE_NAME = 'alcha.dev';
/**
 * The brand as people write it. Never «Alcha» alone or «Алча»: those already
 * name a residential complex in Bishkek and other businesses.
 */
export const SITE_ALTERNATE_NAMES = ['Alcha Dev'];
