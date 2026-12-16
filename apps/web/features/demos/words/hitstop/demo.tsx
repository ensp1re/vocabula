import s from './demo.module.css';

function Scene({ stop }: { stop: boolean }) {
  const k = stop ? s.after : s.before;
  return (
    <div className={`${s.scene} ${k}`}>
      <svg className={s.svg} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden>
        <rect x="0" y="240" width="400" height="60" fill="#2a2f3a" />
        <g fill="#5b6b8c">
          <rect x="62" y="150" width="46" height="90" rx="10" />
          <circle cx="85" cy="122" r="20" />
        </g>
        <g className={s.sword}>
          <rect x="120" y="146" width="22" height="8" fill="#8a5a2b" />
          <rect x="140" y="138" width="6" height="24" fill="#c9ced6" />
          <rect x="146" y="147" width="116" height="6" fill="#e6eaf0" />
        </g>
        <g className={s.knock}>
          <g className={s.shake}>
            <g fill="#c8553d">
              <rect x="255" y="150" width="46" height="90" rx="10" />
              <circle cx="278" cy="122" r="20" />
            </g>
            <g className={s.white} fill="#fff">
              <rect x="255" y="150" width="46" height="90" rx="10" />
              <circle cx="278" cy="122" r="20" />
            </g>
          </g>
        </g>
        <g className={s.spark} stroke="#ffd84d" strokeWidth="4" strokeLinecap="round">
          <line x1="256" y1="184" x2="232" y2="162" />
          <line x1="256" y1="184" x2="228" y2="188" />
          <line x1="256" y1="184" x2="238" y2="210" />
        </g>
      </svg>
      <div className={s.caption}>{stop ? 'Both freeze on hit' : 'No pause on hit'}</div>
    </div>
  );
}

export const Before = () => <Scene stop={false} />;
export const After = () => <Scene stop />;
