import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { CONTACT, texts } from '@/content/site';
import { legalLine, PRODUCTS } from '@/lib/legal';
import { Logo } from './Logo';

const SOCIALS = [
  { label: 'GitHub', href: CONTACT.github },
  { label: 'LinkedIn', href: CONTACT.linkedin },
  { label: 'Telegram', href: CONTACT.telegram },
  { label: 'Instagram', href: CONTACT.instagram },
];

/** Meta verified the business against this footer: keep the phone, products and legal line as they are. */
export function Footer({ locale }: { locale: Locale }) {
  const { footer: t, nav } = texts[locale];
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Logo variant="dark" size={22} />
          <p className="site-footer__tagline">{t.tagline}</p>
          {/* The phone as text, matching the JSON-LD `telephone`: search engines and
              directories compare the two. */}
          <a className="site-footer__phone" href={`tel:${CONTACT.phone}`}>
            {CONTACT.phone.replace(/^(\+996)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4')}
          </a>
          <a className="site-footer__email" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </div>

        <nav className="site-footer__col" aria-label={t.nav}>
          <p className="site-footer__heading">{t.nav}</p>
          <Link href="/#works" className="site-footer__link">
            {nav.works}
          </Link>
          <Link href="/#pricing" className="site-footer__link">
            {nav.prices}
          </Link>
        </nav>

        <div className="site-footer__col">
          <p className="site-footer__heading">{t.products}</p>
          {PRODUCTS.map((p) => (
            <a key={p.href} className="site-footer__link" href={p.href}>
              {p.label}
              <span className="site-footer__note">{p.description[locale]}</span>
            </a>
          ))}
        </div>

        <div className="site-footer__col">
          <p className="site-footer__heading">{t.contacts}</p>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              className="site-footer__link"
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>
          © {new Date().getFullYear()} Alcha Dev (alcha.dev) — {t.rights}
        </span>
        <span className="mono">{t.madeIn}</span>
        {/* The legal entity, exactly as on the certificate: Meta verification checks it. */}
        <p className="site-footer__legal">{legalLine(locale).join(' · ')}</p>
      </div>
    </footer>
  );
}
