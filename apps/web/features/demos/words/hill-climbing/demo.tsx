'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7600;
const OUT = 7000;
const START = 600;
const STEP = 750;
const X0 = 32;
const DX = 29.5;
const TOP = 10;
const HEIGHT = 110;
const x = (i: number) => X0 + i * DX;
const y = (ms: number) => TOP + ((900 - ms) / 700) * HEIGHT;
const at = (i: number) => START + (i - 1) * STEP;

// Load time of try 0 (the start) and of each try after it.
const BEFORE = [820, 760, 880, 790, 850, 800, 870, 815];
const AFTER = [820, 760, 840, 640, 690, 480, 520, 310];

type Step = { from: number; to: number; value: number; kind: 'plain' | 'kept' | 'undone' };

function steps(values: number[], judge: boolean): Step[] {
  let level = values[0];
  return values.slice(1).map((value) => {
    const kept = !judge || value < level;
    const step: Step = { from: level, to: kept ? value : level, value, kind: !judge ? 'plain' : kept ? 'kept' : 'undone' };
    level = step.to;
    return step;
  });
}

function Demo({ measured }: { measured: boolean }) {
  const { t, n } = useLoop(LOOP);
  const values = measured ? AFTER : BEFORE;
  const list = steps(values, measured);
  const k = list.filter((_, j) => t >= at(j + 1)).length;
  const last = k > 0 ? list[k - 1].kind : 'plain';

  return (
    <div className={s.root}>
      <div key={n} className={s.run} data-out={t >= OUT}>
        <div className={s.wrap}>
          <div className={s.head}>
            <span className={s.title}>Load time (ms)</span>
            <span className={s.readout} data-kind={last}>{values[k]} ms</span>
          </div>
          <svg className={s.chart} width="260" height="138" viewBox="0 0 260 138" aria-hidden>
            {[900, 550, 200].map((v) => (
              <g key={v}>
                <line x1="30" x2="256" y1={y(v)} y2={y(v)} className={s.grid} />
                <text x="26" y={y(v) + 3.5} textAnchor="end" className={s.tick}>{v}</text>
              </g>
            ))}
            {values.map((_, i) => (
              <text key={i} x={x(i)} y="134" textAnchor="middle" className={s.tick}>{i}</text>
            ))}
            <circle cx={x(0)} cy={y(values[0])} r="2.5" className={s.dot} data-kind="plain" data-on />
            {list.map((st, j) => {
              const i = j + 1;
              const dotAt = at(i) + (st.kind === 'undone' ? 0 : 300);
              const dotOn = t >= dotAt && (st.kind !== 'undone' || t < dotAt + 650);
              const labelOn = t >= dotAt && t < dotAt + 650;
              const dotY = y(st.kind === 'undone' ? st.value : st.to);
              return (
                <g key={i}>
                  <path
                    d={`M${x(i - 1)} ${y(st.from)}H${x(i)}V${y(st.to)}`}
                    pathLength={1}
                    className={s.seg}
                    data-on={t >= at(i)}
                  />
                  <circle cx={x(i)} cy={dotY} r={st.kind === 'plain' ? 2.5 : 3.5} className={s.dot} data-kind={st.kind} data-on={dotOn} />
                  {st.kind !== 'plain' && (
                    <text
                      x={x(i)}
                      y={st.kind === 'kept' ? dotY + 14 : dotY - 7}
                      textAnchor="middle"
                      className={s.label}
                      data-kind={st.kind}
                      data-on={labelOn}
                    >
                      {st.kind}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <div className={s.foot}>
            <span>Tries</span>
            <span>{measured ? 'Keep if faster, undo if not' : 'Every change stays'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo measured={false} />;
export const After = () => <Demo measured />;
