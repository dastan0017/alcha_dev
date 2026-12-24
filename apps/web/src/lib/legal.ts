import type { Locale } from '@/i18n/routing';

/**
 * The legal entity behind the brand, spelled exactly as on the registration
 * certificate. Meta Business Verification (and banks, directories) compare the
 * site's footer with the certificate letter by letter, so change these only
 * together with the documents. Empty fields are not shown.
 */
export const LEGAL = {
  name: {
    ru: 'ИП Рахманжанов Дастан Мыктыбекович',
    en: 'IE Rakhmanzhanov Dastan Myktybekovich',
  },
  /** ИНН of the ИП. */
  taxId: '20611200200279',
  address: {
    ru: 'Таласская обл., Таласский р-н, Козучак с., Кулан Атаев ул.',
    en: 'Kulan Ataev St., Kozuchak village, Talas district, Talas region, Kyrgyzstan',
  },
} as const;

/** Products the business runs under its own brand, linked from the footer. */
export const PRODUCTS = [
  {
    href: 'https://chat.alcha.dev',
    label: 'chat.alcha.dev',
    description: {
      ru: 'ИИ-ассистент для WhatsApp и Instagram',
      en: 'AI assistant for WhatsApp and Instagram',
    },
  },
] as const;

export function legalLine(locale: Locale): string[] {
  const parts: string[] = [
    locale === 'ru'
      ? `Alcha Dev — бренд ${LEGAL.name.ru}`
      : `Alcha Dev is a brand of ${LEGAL.name.en}`,
  ];
  if (LEGAL.taxId) parts.push(`${locale === 'ru' ? 'ИНН' : 'TIN'} ${LEGAL.taxId}`);
  if (LEGAL.address[locale]) parts.push(LEGAL.address[locale]);
  return parts;
}
