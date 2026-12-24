import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { isLocale, type Locale } from '@/i18n/routing';
import { texts, whatsappLink, WORK_MEDIA } from '@/content/site';
import { LEGAL, PRODUCTS } from '@/lib/legal';
import { buildMetadata } from '@/lib/seo';
import { ContactBand } from '@/components/ContactBand';
import { controlArt, pathArt, PlanArt, stepArt } from '@/components/home/art';
import { Changes } from '@/components/home/Changes';
import { Demo } from '@/components/home/Demo';
import { HomeJsonLd } from '@/components/seo/JsonLd';
import styles from '@/components/home/home.module.css';

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  return buildMetadata({ ...texts[locale].seo, path: '/', locale });
}

export default async function HomePage({ params }: Params) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = texts[locale];
  const steps = stepArt(t.steps);
  const controls = controlArt(t.control);
  const path = pathArt(t.hero);
  const [edit, ...control] = t.control.items;
  const number = (value: number) => value.toLocaleString(locale === 'ru' ? 'ru-RU' : 'en-US');

  return (
    <>
      <HomeJsonLd locale={locale} />

      <section className={styles.hero}>
        <div className="container">
          {/* The topic line is what people search for, so it is part of the heading. */}
          <h1>
            <span className={styles.topic}>{t.hero.topic}</span>
            <span className="sr-only">. </span>
            {t.hero.title}
          </h1>
          <p className={styles.lead}>{t.hero.lead}</p>
          <div className={styles.go}>
            <a className="btn btn--primary" href={whatsappLink(t.hello)}>
              {t.hero.cta}
            </a>
            <a className={styles.more} href="#how">
              {t.hero.more}
            </a>
          </div>
          {/* data-nosnippet: the sample shop must never be quoted in search as if it were alcha.dev. */}
          <ol className={styles.path}>
            {t.hero.path.map((label, i) => (
              <li key={label}>
                <div className={styles.pathArt} aria-hidden="true" data-nosnippet="">
                  {path[i]}
                </div>
                <p>
                  <span>{i + 1}</span>
                  {label}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <h2>{t.gain.title}</h2>
          <Changes rows={t.gain.rows} now={t.gain.now} then={t.gain.then} />
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} id="how">
        <div className="container">
          <h2>{t.steps.title}</h2>
          <ol className={styles.steps}>
            {t.steps.items.map((step, i) => (
              <li key={step.h}>
                <div className={styles.art} aria-hidden="true">
                  {steps[i]}
                </div>
                <h3>
                  {i + 1}. {step.h}
                </h3>
                <p>{step.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.dark}`}>
        <div className="container">
          <h2>{t.control.title}</h2>
          <div className={styles.tryit}>
            <div>
              <h3>{edit.h}</h3>
              <p>{edit.p}</p>
            </div>
            <Demo locale={locale} />
          </div>
          <ul className={styles.controls}>
            {control.map((item, i) => (
              <li key={item.h}>
                <div className={styles.art} aria-hidden="true">
                  {controls[i]}
                </div>
                <h3>{item.h}</h3>
                <p>{item.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} id="works">
        <div className="container">
          <h2>{t.works.title}</h2>
          <ul className={styles.works}>
            {t.works.items.map((work) => (
              <li key={work.slug}>
                <Link href={`/works/${work.slug}`}>
                  <span className={styles.cover}>
                    <Image
                      src={WORK_MEDIA[work.slug].cover}
                      alt={`${work.name}: ${t.works.cover}`}
                      fill
                      sizes="(max-width: 760px) 100vw, 600px"
                    />
                  </span>
                  <h3>
                    {work.name}. {work.title}
                  </h3>
                  <p>{work.line}</p>
                  <span className={styles.open}>{t.works.open}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Names the legal entity next to the link on purpose: a Meta App Review reviewer
              has to see that the app belongs to the verified business. */}
          <article className={styles.product} id="products">
            <div>
              <p className={styles.label}>{t.product.label}</p>
              <h3>{t.product.title}</h3>
              <p>{t.product.line}</p>
              <a className="btn btn--primary" href={PRODUCTS[0].href}>
                {t.product.open}
              </a>
              <p className={styles.small}>
                {t.product.owner.replace('{name}', LEGAL.name[locale])}
              </p>
            </div>
            <Image
              src="/products/tomo-chat.webp"
              alt={t.product.alt}
              width={1200}
              height={932}
              sizes="(max-width: 900px) 100vw, 620px"
            />
          </article>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} id="pricing">
        <div className="container">
          <h2>{t.prices.title}</h2>
          <ul className={styles.plans}>
            {t.prices.plans.map((plan, i) => (
              <li key={plan.name} className={i === 1 ? styles.best : undefined}>
                {i === 1 && <span className={styles.tag}>{t.prices.best}</span>}
                <PlanArt kind={i} />
                <h3>{plan.name}</h3>
                <p>{plan.p}</p>
                <p className={styles.price}>
                  {plan.from && `${t.prices.from} `}
                  <b>{number(plan.som)}</b> {t.prices.currency}
                </p>
                <p className={styles.term}>{plan.term}</p>
                <a
                  className={`btn ${i === 1 ? 'btn--primary' : 'btn--ghost'}`}
                  href={whatsappLink(t.prices.ask.replace('{plan}', plan.name))}
                >
                  {t.prices.cta}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.pay}>
            <h3>{t.prices.pay}</h3>
            <ol>
              {t.prices.parts.map((part) => (
                <li key={part.when} style={{ flexGrow: part.share }}>
                  <b>{part.share}%</b>
                  {part.when}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.faq}`}>
          <h2>{t.faq.title}</h2>
          <div>
            {t.faq.items.map(([question, answer], i) => (
              <details key={question} open={i === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
