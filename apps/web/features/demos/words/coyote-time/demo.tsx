import s from './demo.module.css';

function Scene({ coyote }: { coyote: boolean }) {
  return (
    <div className={s.scene}>
      <svg className={s.svg} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <rect x="0" y="200" width="140" height="100" fill="#3a4a3a" />
        <rect x="0" y="200" width="140" height="6" fill="#7bd36b" />
        <rect x="250" y="200" width="150" height="100" fill="#3a4a3a" />
        <rect x="250" y="200" width="150" height="6" fill="#7bd36b" />
        <g className={s.run}>
          <g className={coyote ? s.jump : s.fall}>
            <rect x="-13" y="-34" width="26" height="34" rx="6" fill="#ffb347" />
            <circle cx="5" cy="-24" r="3.5" fill="#1b232b" />
          </g>
        </g>
      </svg>
      <div className={s.key}>
        <b>JUMP</b> pressed
        <br />
        after the edge
      </div>
      <div className={s.caption}>{coyote ? 'Late jump works' : 'Late jump fails'}</div>
    </div>
  );
}

export const Before = () => <Scene coyote={false} />;
export const After = () => <Scene coyote />;
