'use client';

import NextLink from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';
import { LOCALES } from '@/i18n/routing';

/**
 * Real links, not buttons: they are the only crawlable path between the RU and EN
 * versions of a page.
 * A plain Next link to the final URL: next-intl's `<Link locale>` writes `/ru/…`
 * for the default locale, which now 308s to the unprefixed path.
 */
export function LocaleSwitch() {
  const active = useLocale();
  const pathname = usePathname();
  const t = useTranslations('locale');

  return (
    <div className="locale-switch" role="group" aria-label={t('switchLabel')}>
      {LOCALES.map((locale) => {
        if (locale === active) {
          return (
            <span key={locale} className="locale-switch__btn" aria-current="true">
              {t(locale)}
            </span>
          );
        }
        const href = getPathname({ href: pathname, locale });
        return (
          <NextLink
            key={locale}
            href={href}
            hrefLang={locale}
            replace
            className="locale-switch__btn"
          >
            {t(locale)}
          </NextLink>
        );
      })}
    </div>
  );
}
