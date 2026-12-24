import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { texts, whatsappLink } from '@/content/site';
import { Logo } from './Logo';
import { LocaleSwitch } from './LocaleSwitch';

/** No burger: on a phone the page is one scroll, so the bar keeps only the language and the button. */
export function Header({ locale }: { locale: Locale }) {
  const t = texts[locale];
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" aria-label="alcha.dev">
          <Logo />
        </Link>
        <nav className="site-header__nav" aria-label={t.nav.label}>
          <Link href="/#how" className="nav-link">
            {t.nav.how}
          </Link>
          <Link href="/#works" className="nav-link">
            {t.nav.works}
          </Link>
          <Link href="/#pricing" className="nav-link">
            {t.nav.prices}
          </Link>
        </nav>
        <div className="site-header__actions">
          <LocaleSwitch />
          <a className="btn btn--primary btn--compact" href={whatsappLink(t.hello)}>
            {t.nav.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
