import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { isLocale, type Locale } from '@/i18n/routing';
import { texts, whatsappLink, WORK_MEDIA } from '@/content/site';
import { buildMetadata } from '@/lib/seo';
import { ContactBand } from '@/components/ContactBand';
import { Changes } from '@/components/home/Changes';
import { WorkJsonLd } from '@/components/seo/JsonLd';
import styles from '@/components/home/home.module.css';

type Params = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(WORK_MEDIA).map((slug) => ({ slug }));
}

const findWork = (locale: Locale, slug: string) =>
  texts[locale].works.items.find((work) => work.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const work = isLocale(locale) ? findWork(locale, slug) : undefined;
  if (!work) return {};
  return buildMetadata({
    title: work.seoTitle,
    description: work.seoDescription,
    path: `/works/${slug}`,
    locale: locale as Locale,
    ogImageUrl: WORK_MEDIA[work.slug].cover,
  });
}

export default async function WorkPage({ params }: Params) {
  const { locale, slug } = await params;
  const work = isLocale(locale) ? findWork(locale, slug) : undefined;
  if (!isLocale(locale) || !work) {
    notFound();
  }
  setRequestLocale(locale);
  const t = texts[locale];
  const media = WORK_MEDIA[work.slug];
  const next = t.works.items.find((other) => other.slug !== work.slug);

  return (
    <>
      <WorkJsonLd work={work} locale={locale} />
      <article className={`container ${styles.case}`}>
        <Link href="/#works" className={styles.more}>
          {t.works.back}
        </Link>
        <h1>
          {work.name}. {work.title}
        </h1>
        <p className={styles.lead}>{work.line}</p>
        <dl className={styles.facts}>
          <div>
            <dt>{t.works.facts.kind}</dt>
            <dd>{work.kind}</dd>
          </div>
          <div>
            <dt>{t.works.facts.where}</dt>
            <dd>{t.works.facts.whereValue}</dd>
          </div>
          <div>
            <dt>{t.works.facts.did}</dt>
            <dd>{t.works.facts.didValue}</dd>
          </div>
        </dl>
        <Image
          src={media.cover}
          alt={`${work.name}: ${t.works.cover}`}
          width={media.width}
          height={media.height}
          sizes="(max-width: 1000px) 100vw, 960px"
          priority
        />
        <h2>{t.works.open}</h2>
        <Changes rows={work.rows} now={t.works.before} then={t.works.after} />

        <h2>{t.works.builtTitle}</h2>
        <ul className={styles.built}>
          {work.built.map(([name, line]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{line}</p>
            </li>
          ))}
        </ul>

        {/* Real names for those who know them, plain words for everyone else. */}
        <h2>{t.works.techTitle}</h2>
        <ul className={styles.tech}>
          {t.works.tech.map(([name, line]) => (
            <li key={name}>
              <b>{name}</b>
              {line}
            </li>
          ))}
        </ul>
        <div className={styles.go}>
          <a className="btn btn--primary" href={whatsappLink(t.hello)}>
            {t.works.cta}
          </a>
          <a className="btn btn--ghost" href={media.appStore}>
            App Store
          </a>
          <a className="btn btn--ghost" href={media.googlePlay}>
            Google Play
          </a>
        </div>
        {next && (
          <p className={styles.next}>
            {t.works.next}: <Link href={`/works/${next.slug}`}>{next.name}</Link>
          </p>
        )}
      </article>
      <ContactBand locale={locale} />
    </>
  );
}
