import type { Locale } from '@/i18n/routing';
import { CONTACT, texts, whatsappLink } from '@/content/site';
import styles from './home/home.module.css';

export function ContactBand({ locale }: { locale: Locale }) {
  const { end, hello } = texts[locale];
  return (
    <section className={styles.end}>
      <div className="container">
        <h2>{end.title}</h2>
        <p>{end.line}</p>
        <div className={styles.go}>
          <a className={styles.light} href={whatsappLink(hello)}>
            {end.whatsapp}
          </a>
          <a className={styles.outline} href={CONTACT.telegram}>
            {end.telegram}
          </a>
        </div>
      </div>
    </section>
  );
}
