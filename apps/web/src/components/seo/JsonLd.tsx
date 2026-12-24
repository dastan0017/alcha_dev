import type { Locale } from '@/i18n/routing';
import { CONTACT, texts, WORK_MEDIA, type Work } from '@/content/site';
import { env, SITE_ALTERNATE_NAMES, SITE_NAME } from '@/lib/env';
import { LEGAL } from '@/lib/legal';

function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/** Root URL with its slash, the form Google lists for site names and the sitemap uses. */
const ROOT_URL = `${env.siteUrl}/`;
const BUSINESS_ID = `${env.siteUrl}/#business`;
const PERSON_ID = `${env.siteUrl}/#person`;
const WEBSITE_ID = `${env.siteUrl}/#website`;
/** A stable file (not `app/icon.png`, whose URL carries a content hash). */
const LOGO_URL = `${env.siteUrl}/brand/logo-512.png`;

/**
 * The founder's own profiles. They describe the person, not the studio — on the
 * business node they told search engines «alcha.dev» is a personal account, and a
 * personal Instagram is no evidence for either.
 */
const PERSON_SAME_AS = [CONTACT.github, CONTACT.linkedin, CONTACT.telegram];

function homeUrl(locale: Locale): string {
  return locale === 'ru' ? ROOT_URL : `${env.siteUrl}/en`;
}

function offerCatalog(locale: Locale) {
  return {
    '@type': 'OfferCatalog',
    name: locale === 'ru' ? 'Услуги' : 'Services',
    itemListElement: texts[locale].prices.plans.map((plan) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: plan.name, description: plan.p },
      // «от $300» is a floor, not a price: minPrice says exactly that.
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: plan.som,
        priceCurrency: 'KGS',
      },
    })),
  };
}

function businessNode(locale: Locale) {
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    legalName: LEGAL.name[locale],
    taxID: LEGAL.taxId || undefined,
    url: ROOT_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
    image: LOGO_URL,
    description: texts[locale].footer.tagline,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    priceRange: locale === 'ru' ? 'от 10 000 сом' : 'from 10,000 som',
    areaServed: [
      { '@type': 'City', name: locale === 'ru' ? 'Бишкек' : 'Bishkek' },
      { '@type': 'Country', name: locale === 'ru' ? 'Кыргызстан' : 'Kyrgyzstan' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bishkek',
      addressRegion: 'Chüy',
      addressCountry: 'KG',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactType: 'sales',
      areaServed: 'KG',
      availableLanguage: ['ru', 'en'],
    },
    founder: { '@id': PERSON_ID },
  };
}

function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Dastan Rakhmanzhanov',
    alternateName: 'Дастан Рахманжанов',
    jobTitle: 'Senior Frontend Engineer',
    worksFor: { '@id': BUSINESS_ID },
    knowsAbout: ['React', 'TypeScript', 'Next.js', 'Node.js', 'NestJS', 'GraphQL'],
    sameAs: PERSON_SAME_AS,
  };
}

export function HomeJsonLd({ locale }: { locale: Locale }) {
  const business = { ...businessNode(locale), hasOfferCatalog: offerCatalog(locale) };

  // Site name: Google reads `name`, then `alternateName`, from the home page only.
  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: ROOT_URL,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    inLanguage: locale,
    publisher: { '@id': BUSINESS_ID },
  };

  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@graph': [website, business, personNode()],
      }}
    />
  );
}

export function WorkJsonLd({ work, locale }: { work: Work; locale: Locale }) {
  const url = `${env.siteUrl}${locale === 'ru' ? '' : '/en'}/works/${work.slug}`;
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: homeUrl(locale) },
      { '@type': 'ListItem', position: 2, name: work.name, item: url },
    ],
  };
  const creativeWork = {
    '@type': 'CreativeWork',
    name: work.name,
    headline: work.name,
    description: work.seoDescription,
    url,
    image: `${env.siteUrl}${WORK_MEDIA[work.slug].cover}`,
    creator: { '@id': BUSINESS_ID },
    author: { '@id': PERSON_ID },
    inLanguage: locale,
  };
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@graph': [breadcrumb, creativeWork, personNode()],
      }}
    />
  );
}
