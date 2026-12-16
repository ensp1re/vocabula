import s from './demo.module.css';

const essential = [['Format', 'MP4'], ['Quality', '1080p'], ['Name', 'intro.mp4']];
const advanced = [
  ['Codec', 'H.264'], ['Bitrate', '8 Mbps'], ['Frame rate', '30 fps'],
  ['Color', 'Rec.709'], ['Audio', 'AAC'], ['Keyframes', '2 s'],
];

const Field = ({ k, v, wide }: { k: string; v: string; wide?: boolean }) => (
  <div className={wide ? `${s.field} ${s.wide}` : s.field}>
    <span>{k}</span>
    <b>{v}</b>
  </div>
);

function Form({ progressive }: { progressive: boolean }) {
  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>Export video</div>
        {progressive ? (
          <>
            <div className={s.grid}>
              {essential.map(([k, v]) => <Field key={k} k={k} v={v} wide={k === 'Name'} />)}
            </div>
            <div className={s.toggle}>
              <span className={s.chev}>›</span> Advanced options <i>6</i>
            </div>
            <div className={s.panel}>
              <div className={s.panelInner}>
                <div className={s.grid}>
                  {advanced.map(([k, v]) => <Field key={k} k={k} v={v} />)}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className={s.grid}>
            {[...essential, ...advanced].map(([k, v]) => <Field key={k} k={k} v={v} />)}
          </div>
        )}
        <div className={s.btn}>Export</div>
      </div>
    </div>
  );
}

export const Before = () => <Form progressive={false} />;
export const After = () => <Form progressive />;
