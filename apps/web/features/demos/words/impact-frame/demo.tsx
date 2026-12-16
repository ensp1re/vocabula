import s from './demo.module.css';

const [CX, CY, R] = [255, 151, 500];
const point = (a: number) => `${CX + R * Math.cos(a)},${CY + R * Math.sin(a)}`;
const LINES = Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  const w = i % 2 ? 0.03 : 0.07;
  return `${CX},${CY} ${point(a - w)} ${point(a + w)}`;
});

function Scene({ frame }: { frame: boolean }) {
  return (
    <div className={s.scene}>
      <svg className={s.svg} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <rect x="0" y="250" width="400" height="50" fill="#d9ccb0" />
        <g fill="#3d4a6b">
          <rect x="55" y="130" width="50" height="100" rx="10" />
          <circle cx="80" cy="102" r="22" />
          <rect x="70" y="230" width="22" height="22" />
        </g>
        <g className={s.punch}>
          <rect x="100" y="144" width="130" height="14" fill="#3d4a6b" />
          <circle cx="222" cy="151" r="14" fill="#e8a87c" />
        </g>
        <g className={s.target} fill="#b8452f">
          <rect x="255" y="130" width="50" height="100" rx="10" />
          <circle cx="280" cy="102" r="22" />
          <rect x="268" y="230" width="22" height="22" />
        </g>
      </svg>
      {frame && (
        <div className={s.flash}>
          <svg className={`${s.svg} ${s.swap}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <rect width="400" height="300" fill="#000" />
            {LINES.map((p, i) => <polygon key={i} points={p} fill="#fff" />)}
            <circle cx={CX} cy={CY} r="16" fill="#000" />
          </svg>
        </div>
      )}
      <div className={s.caption}>{frame ? '2 inverted frames on hit' : 'Plain hit'}</div>
    </div>
  );
}

export const Before = () => <Scene frame={false} />;
export const After = () => <Scene frame />;
