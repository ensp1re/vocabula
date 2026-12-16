'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const START = 800; // upload starts
const FAIL = 3200; // upload fails, the card stays like this until the loop ends
const FILE = 'photo.jpg';
const ERROR = 'File is too big';

const Spinner = () => <span className={s.spin} />;

function ErrorLine() {
  return (
    <div className={`${s.row} ${s.error}`}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 17h.01" />
      </svg>
      {ERROR}
    </div>
  );
}

function Demo({ unrepresentable }: { unrepresentable: boolean }) {
  const { t } = useLoop(LOOP);
  const uploading = t >= START && t < FAIL;
  const failed = t >= FAIL;
  const progress = Math.min(1, (t - START) / (FAIL - START)) * 0.65;

  // Before: three separate fields. The failure sets error but forgets to clear loading.
  const loading = uploading || failed;
  const hasFile = uploading || failed;
  const bar = (
    <div className={s.bar}>
      <i className={s.fill} style={{ width: `${Math.max(0, progress) * 100}%` }} />
    </div>
  );

  return (
    <div className={s.root}>
      <div className={s.card}>
        {unrepresentable ? (
          failed ? (
            <>
              <ErrorLine />
              <button type="button" tabIndex={-1} className={s.retry}>
                Try again
              </button>
            </>
          ) : (
            <>
              <div className={`${s.row} ${uploading ? '' : s.muted}`}>{uploading ? FILE : 'No file'}</div>
              <div className={s.row}>{uploading && <><Spinner /> Uploading</>}</div>
              {uploading && bar}
            </>
          )
        ) : (
          <>
            <div className={`${s.row} ${hasFile ? '' : s.muted}`}>{hasFile ? FILE : 'No file'}</div>
            <div className={s.row}>{loading && <><Spinner /> Uploading</>}</div>
            {loading ? bar : <div className={s.bar} />}
            <div className={s.row}>{failed && <ErrorLine />}</div>
          </>
        )}
      </div>

      <div className={s.state}>
        {unrepresentable ? (
          <>
            <div className={failed ? '' : s.dim}>
              status: <b>{failed ? '"failed"' : uploading ? '"uploading"' : '"idle"'}</b>
            </div>
            {failed && <div>error: <b>"Too big"</b></div>}
          </>
        ) : (
          <>
            <div className={failed ? s.clash : ''}>loading: <b>{String(loading)}</b></div>
            <div className={failed ? s.clash : ''}>error: <b>{failed ? '"Too big"' : 'null'}</b></div>
            <div className={failed ? s.clash : ''}>file: <b>{hasFile ? `"${FILE}"` : 'null'}</b></div>
          </>
        )}
      </div>
    </div>
  );
}

export const Before = () => <Demo unrepresentable={false} />;
export const After = () => <Demo unrepresentable />;
