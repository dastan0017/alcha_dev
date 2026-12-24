import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { Locale } from '@alcha/shared';
import { LEGAL, PRODUCTS } from '@/lib/legal';
import styles from './home.module.css';

const FACTS = ['fact1', 'fact2', 'fact3'] as const;

/**
 * TOMO Chat as the studio's own product. It names the legal entity next to the
 * link on purpose: a Meta App Review reviewer has to see that the app belongs to
 * the verified business. Static like the footer's legal line, not CMS content.
 */
export function OwnProduct({ locale }: { locale: Locale }) {
  const t = useTranslations('product');
  const product = PRODUCTS[0];

  return (
    <section className={styles.productSection} id="products">
      <div className="container">
        <div className={styles.sectionHead}>
          <div>
            <p className={`eyebrow eyebrow--muted ${styles.lockupEyebrow}`}>{t('eyebrow')}</p>
            <h2 className="section-title">{t('heading')}</h2>
          </div>
        </div>

        <article className={`${styles.workCard} ${styles.workCardWide}`}>
          <div className={`${styles.workMedia} ${styles.workMediaCover}`}>
            <Image
              src="/products/tomo-chat.webp"
              alt={t('screenshotAlt')}
              fill
              sizes="(max-width: 980px) 100vw, 520px"
              className={`${styles.workCoverImg} ${styles.productShot}`}
            />
          </div>

          <div className={`${styles.workBody} ${styles.workBodyWide}`}>
            <div className={styles.workMetaRow}>
              <span className={`mono ${styles.workDomain}`}>{t('type')}</span>
              <span className={`mono ${styles.workTag} ${styles.workTagOwn}`}>{t('badge')}</span>
            </div>

            <h3 className={styles.workTitleWide}>{t('title')}</h3>
            <p className={styles.workMeta}>{t('description')}</p>

            <ul className={styles.workFactList}>
              {FACTS.map((fact) => (
                <li key={fact} className={styles.workFact}>
                  <span aria-hidden="true" className={styles.workFactCheck}>
                    ✓
                  </span>
                  <span>{t(fact)}</span>
                </li>
              ))}
            </ul>

            <p className={styles.productOwner}>{t('owner', { name: LEGAL.name[locale] })}</p>

            <div className={styles.workFooter}>
              <a href={product.href} className={styles.workLink}>
                {t('open', { site: product.label })} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
