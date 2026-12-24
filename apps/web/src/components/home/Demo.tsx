'use client';

import { useState } from 'react';
import type { Locale } from '@/i18n/routing';
import { texts } from '@/content/site';
import { Bouquet } from './Bouquet';
import styles from './home.module.css';

const STEP = 100;
const MIN = 500;
const MAX = 9900;

/**
 * The whole offer in one toy: the owner turns the knobs on the right, the customer's
 * phone on the left changes at once, and «Order» comes back to the owner.
 */
export function Demo({ locale }: { locale: Locale }) {
  const t = texts[locale].demo;
  const [item, setItem] = useState(0);
  const [prices, setPrices] = useState(t.prices);
  const [sale, setSale] = useState(false);
  const [order, setOrder] = useState<{ n: number; text: string } | null>(null);

  const money = (value: number) =>
    `${value.toLocaleString(locale === 'ru' ? 'ru-RU' : 'en-US', { useGrouping: 'always' as never })}\u00a0${t.currency}`;
  const price = prices[item];
  const total = sale ? Math.round((price * 0.9) / 10) * 10 : price;
  const change = (by: number) =>
    setPrices((all) =>
      all.map((p, i) => (i === item ? Math.min(MAX, Math.max(MIN, p + by)) : p)),
    );

  return (
    // data-nosnippet: the sample shop must never be quoted in search as if it were alcha.dev.
    <div className={styles.demo} data-nosnippet="">
      <div className={styles.client}>
        <p className={styles.side}>{t.client}</p>
        <div className={styles.phone}>
          <div className={styles.photo}>
            <Bouquet kind={item} />
            <span className={styles.shop}>{t.shop}</span>
            {sale && <span className={styles.badge}>−10%</span>}
          </div>
          <div className={styles.buy}>
            <b>{t.items[item]}</b>
            <span className={styles.cost}>
              {sale && <s>{money(price)}</s>}
              <span key={total} className={styles.fresh}>
                {money(total)}
              </span>
            </span>
            <button
              type="button"
              className={styles.order}
              onClick={() =>
                setOrder({ n: (order?.n ?? 0) + 1, text: `${t.items[item]}, ${money(total)}` })
              }
            >
              {t.order}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.owner}>
        <p className={styles.side}>{t.you}</p>
        <div className={styles.panel}>
          <div className={styles.knob}>
            <span>{t.price}</span>
            <span className={styles.stepper}>
              <button type="button" aria-label={t.less} onClick={() => change(-STEP)}>
                −
              </button>
              <b>{money(price)}</b>
              <button type="button" aria-label={t.more} onClick={() => change(STEP)}>
                +
              </button>
            </span>
          </div>
          <div className={styles.knob}>
            <span>{t.photo}</span>
            <span className={styles.thumbs}>
              {t.items.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={i === item}
                  onClick={() => setItem(i)}
                >
                  <Bouquet kind={i} />
                </button>
              ))}
            </span>
          </div>
          <div className={styles.knob}>
            <span id="demo-sale">{t.sale}</span>
            <button
              type="button"
              role="switch"
              aria-checked={sale}
              aria-labelledby="demo-sale"
              className={styles.switch}
              onClick={() => setSale(!sale)}
            />
          </div>
          <div className={styles.inbox} aria-live="polite">
            <span>{t.orders}</span>
            {order ? (
              <p key={order.n} className={styles.ping}>
                <b>
                  {t.customer} <small>{t.just}</small>
                </b>
                {order.text}
              </p>
            ) : (
              <p className={styles.quiet}>{t.empty}</p>
            )}
          </div>
        </div>
      </div>
      <p className={styles.sample}>{t.sample}</p>
    </div>
  );
}
