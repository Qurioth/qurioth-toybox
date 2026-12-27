/** 中心から見た、軸ごとの頂点。0番目の軸は真上 */
const radarPoints = (radii: number[]) =>
  radii
    .map((radius, index) => {
      const angle = (index / radii.length) * Math.PI * 2 - Math.PI / 2;
      const x = 270 + radius * Math.cos(angle);
      const y = 105 + radius * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

/** レーダーチャート(charaeno-chart) */
export const RadarMotif = () => (
  <svg aria-hidden="true" viewBox="0 0 400 210">
    <g fill="none" stroke="#a5b4fc" strokeOpacity="0.35">
      {[35, 70, 105, 140].map((radius) => (
        <polygon key={radius} points={radarPoints(Array(8).fill(radius))} />
      ))}
      {radarPoints(Array(8).fill(140))
        .split(" ")
        .map((point) => (
          <polyline key={point} points={`270,105 ${point}`} />
        ))}
    </g>
    <polygon
      points={radarPoints([84, 50, 98, 62, 76, 100, 88, 54])}
      fill="#f472b6"
      fillOpacity="0.35"
      stroke="#f9a8d4"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

const PEOPLE = [
  { x: 150, y: 150, r: 9 },
  { x: 205, y: 50, r: 13 },
  { x: 268, y: 128, r: 17 },
  { x: 340, y: 40, r: 10 },
  { x: 365, y: 160, r: 13 },
];

/** 結ぶ2人と、つながりの強さ(線の太さ) */
const TIES = [
  [0, 1, 1.5],
  [0, 2, 3],
  [1, 2, 5],
  [1, 3, 1.5],
  [2, 3, 3],
  [2, 4, 4],
  [3, 4, 1.5],
];

/** 人と人を結ぶ線(connection-table) */
export const TieMotif = () => (
  <svg aria-hidden="true" viewBox="0 0 400 210">
    <g fill="none" stroke="#fdba74" strokeOpacity="0.65" strokeLinecap="round">
      {TIES.map(([from, to, width]) => {
        const a = PEOPLE[from];
        const b = PEOPLE[to];
        // 2人の中点を少しずらして、線をゆるく曲げる
        const bendX = (a.x + b.x) / 2 + (b.y - a.y) * 0.18;
        const bendY = (a.y + b.y) / 2 - (b.x - a.x) * 0.18;
        return (
          <path
            key={`${from}-${to}`}
            d={`M${a.x} ${a.y}Q${bendX} ${bendY} ${b.x} ${b.y}`}
            strokeWidth={width}
          />
        );
      })}
    </g>
    {PEOPLE.map(({ x, y, r }) => (
      <circle key={x} cx={x} cy={y} r={r} fill="#ffedd5" />
    ))}
  </svg>
);

/** ログの1行。発言者と本文の長さ。hit は抜き出された行 */
const LOG_LINES = [
  { name: 34, text: 150 },
  { name: 46, text: 96, hit: true },
  { name: 28, text: 176 },
  { name: 46, text: 128 },
  { name: 34, text: 112, hit: true },
  { name: 40, text: 164 },
  { name: 28, text: 84 },
  { name: 46, text: 140, hit: true },
  { name: 34, text: 120 },
];

/** ログの中から拾い出した行(ccfolia-grep) */
export const LogMotif = () => (
  <svg aria-hidden="true" viewBox="0 0 400 210">
    {LOG_LINES.map(({ name, text, hit }, index) => (
      <g
        key={`${name}-${text}`}
        fill={hit ? "#6ee7b7" : "#a7f3d0"}
        fillOpacity={hit ? 1 : 0.18}
        transform={`translate(${hit ? 150 : 170} ${index * 24 + 4})`}
      >
        <rect width={name} height="10" rx="5" />
        <rect x={name + 10} width={text} height="10" rx="5" />
      </g>
    ))}
  </svg>
);
