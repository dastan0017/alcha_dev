/** Drawn bouquets for the demo shop: 0 is tulips, 1 is roses. Decorative, the name stands beside. */
const HEADS = [
  [62, 62, -16],
  [100, 46, 0],
  [138, 62, 16],
  [80, 86, -7],
  [120, 86, 7],
] as const;

function Tulip({ tone }: { tone: string }) {
  return (
    <>
      <path d="M-15-8c0 20 6 27 15 27S15 12 15-8L7 0 0-15-7 0Z" fill={tone} />
      <path d="M0-15 7 0 0 19-7 0Z" fill="#fff" opacity=".28" />
    </>
  );
}

function Rose({ tone }: { tone: string }) {
  return (
    <>
      <circle r="18" fill={tone} />
      <path
        d="M-11-4a12 12 0 0 1 22 1M-13 5a14 14 0 0 0 26-1M-5 1a5.5 5.5 0 0 1 11 0c0 5-7 7-11 3"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity=".6"
      />
    </>
  );
}

export function Bouquet({ kind }: { kind: number }) {
  const roses = kind === 1;
  const Flower = roses ? Rose : Tulip;
  const tones = roses ? ['#d6336c', '#b92558'] : ['#e8930c', '#d6336c'];
  return (
    <svg viewBox="0 0 200 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path fill={roses ? '#f7dbe6' : '#e6dcfb'} d="M0 0h200v180H0z" />
      <circle cx="100" cy="82" r="72" fill="#fff" opacity=".55" />
      {HEADS.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}Q${x} 112 100 134`} stroke="#3f8f5f" strokeWidth="4" fill="none" />
      ))}
      <path d="M46 92c10-10 24-6 30 10-14 4-26 0-30-10ZM154 92c-10-10-24-6-30 10 14 4 26 0 30-10Z" fill="#56a876" />
      {HEADS.map(([x, y, turn], i) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
          <Flower tone={tones[i % 2]} />
        </g>
      ))}
      <path d="M52 104q48 26 96 0l-32 66q-16 8-32 0Z" fill="#fff" />
      <path d="M52 104q48 26 96 0l-32 66q-7 4-14 4Z" fill="#ece5f3" />
      <path d="M80 142q20 9 40 0" stroke="#5b34c9" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}
