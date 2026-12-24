import type { SiteText } from '@/content/site';
import { Bouquet } from './Bouquet';
import styles from './home.module.css';

/** Small drawings beside the steps and the controls. All decorative: the caption says the same. */
export const TICK = (
  <svg viewBox="0 0 24 24" className={styles.tick}>
    <path d="m5 12.5 5 5 9-11" />
  </svg>
);

export function stepArt(t: SiteText['steps']) {
  return [
    <div key="talk" className={styles.talk}>
      <span>{t.ask}</span>
      <span>{t.answer}</span>
    </div>,
    <div key="look" className={styles.look}>
      <div className={styles.mock}>
        <Bouquet kind={0} />
        <i />
        <i />
      </div>
      <span className={styles.yes}>
        {TICK}
        {t.yes}
      </span>
    </div>,
    <div key="build" className={styles.build}>
      <b>{t.building}</b>
      <span className={styles.bar} />
      <span>{t.days}</span>
    </div>,
    <div key="teach" className={styles.teach}>
      <svg viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="24" />
        <path d="M19 14v20l16-10z" fill="#fff" />
      </svg>
      <b>{t.lesson}</b>
    </div>,
  ];
}

export function controlArt(t: SiteText['control']) {
  return [
    <div key="lead" className={styles.note}>
      <svg viewBox="0 0 24 24" className={styles.bell}>
        <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9ZM10 20h4" />
      </svg>
      <span>
        <b>{t.lead}</b>
        {t.leadText}
      </span>
    </div>,
    <div key="grow" className={styles.grow}>
      <b>{t.site}</b>
      <span>
        {t.add.map((x) => (
          <i key={x}>+ {x}</i>
        ))}
      </span>
    </div>,
    <ul key="own" className={styles.own}>
      {t.own.map((x) => (
        <li key={x}>
          {TICK}
          <b>{x}</b>
          <span>{t.yours}</span>
        </li>
      ))}
    </ul>,
  ];
}

/** The first screen: a customer searches, sees the site, writes. */
export function pathArt(t: SiteText['hero']) {
  return [
    <div key="find" className={styles.find}>
      <span className={styles.query}>
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        {t.query}
      </span>
      <span className={styles.hit}>
        <small>{t.url}</small>
        <b>{t.result}</b>
        {t.resultLine}
      </span>
      <i />
      <i />
    </div>,
    <div key="see" className={styles.shopwin}>
      <span className={styles.winbar}>
        <i />
        <i />
        <i />
        <small>{t.url}</small>
      </span>
      <span className={styles.winbody}>
        <Bouquet kind={0} />
        <span>
          <b>{t.item}</b>
          <strong>{t.price}</strong>
          <em>{t.order}</em>
        </span>
      </span>
    </div>,
    <div key="write" className={styles.notify}>
      <b>{t.time}</b>
      <span className={styles.note}>
        <svg viewBox="0 0 24 24" className={styles.bell}>
          <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9ZM10 20h4" />
        </svg>
        <span>
          <b>{t.lead2}</b>
          {t.leadText}
        </span>
      </span>
    </div>,
  ];
}

/** What a plan is, drawn: one page; several pages; pages with a list of customers. */
export function PlanArt({ kind }: { kind: number }) {
  const page = (x: number, y: number, front: boolean) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <rect width="62" height="80" rx="8" fill="#fff" stroke="#d9ccf6" strokeWidth="2" />
      <rect x="9" y="10" width="44" height="26" rx="4" fill={front ? '#5b34c9' : '#d9ccf6'} />
      <path d="M11 48h40M11 58h28" stroke="#d9ccf6" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 220 100" className={styles.planArt} aria-hidden="true">
      {kind === 0 && page(2, 10, true)}
      {kind > 0 && [page(66, 10, false), page(34, 10, false), page(2, 10, true)]}
      {kind === 2 && (
        <g transform="translate(142 10)">
          <rect width="76" height="80" rx="8" fill="#fff" stroke="#d9ccf6" strokeWidth="2" />
          {[18, 40, 62].map((y, i) => (
            <g key={y}>
              <circle cx="16" cy={y} r="7" fill={['#d6336c', '#e8930c', '#5b34c9'][i]} />
              <path d={`M32 ${y}h32`} stroke="#d9ccf6" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
