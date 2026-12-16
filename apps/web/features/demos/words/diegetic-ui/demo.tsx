import s from './demo.module.css';

function Scene({ diegetic }: { diegetic: boolean }) {
  return (
    <div className={s.scene}>
      <svg className={s.svg} viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden>
        {/* corridor lines */}
        <g stroke="#ffffff14">
          <line x1="0" y1="300" x2="170" y2="150" />
          <line x1="400" y1="300" x2="230" y2="150" />
          <line x1="170" y1="150" x2="230" y2="150" />
        </g>
        <g className={s.walker}>
          {/* character seen from behind */}
          <rect x="176" y="232" width="18" height="58" rx="8" fill="#26313b" />
          <rect x="206" y="232" width="18" height="58" rx="8" fill="#26313b" />
          <rect x="166" y="138" width="68" height="102" rx="22" fill="#33414d" />
          <rect x="150" y="146" width="16" height="74" rx="8" fill="#2b3742" />
          <rect x="234" y="146" width="16" height="74" rx="8" fill="#2b3742" />
          <circle cx="200" cy="116" r="24" fill="#3c4b58" />
          {/* gun in right hand */}
          <rect x="240" y="206" width="46" height="12" rx="3" fill="#1b232b" />
          {diegetic && (
            <>
              <g>
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect key={i} className={s.segment} x="195" y={156 + i * 15} width="10" height="11" rx="2" />
                ))}
              </g>
              <text className={s.holo} x="266" y="200" textAnchor="middle">24</text>
            </>
          )}
        </g>
      </svg>
      {!diegetic && (
        <>
          <div className={s.hud}>
            HEALTH
            <div className={s.bar}><div className={s.fill} /></div>
          </div>
          <div className={s.ammo}>AMMO 24 / 120</div>
        </>
      )}
    </div>
  );
}

export const Before = () => <Scene diegetic={false} />;
export const After = () => <Scene diegetic />;
