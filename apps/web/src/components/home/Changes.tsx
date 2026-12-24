import styles from './home.module.css';

/** «Before / after» rows: the situation, how it is now, how it becomes. */
export function Changes({
  rows,
  now,
  then,
}: {
  rows: readonly (readonly [string, string, string])[];
  now: string;
  then: string;
}) {
  return (
    <ul className={styles.changes}>
      {rows.map(([when, before, after]) => (
        <li key={when}>
          <h3>{when}</h3>
          <p>
            <small>{now}</small>
            {before}
          </p>
          <p className={styles.then}>
            <small>{then}</small>
            {after}
          </p>
        </li>
      ))}
    </ul>
  );
}
