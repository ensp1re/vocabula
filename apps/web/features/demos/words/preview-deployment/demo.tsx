'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const MERGE = 2400; // Before: the reviewer merges
const BREAK = 3000; // Before: production breaks
const PREVIEW = 1000; // After: the preview link appears
const OPEN = 2000; // After: the reviewer opens it

const URL = 'pr-42.preview.dev';

function Demo({ preview }: { preview: boolean }) {
  const { t } = useLoop(LOOP);
  const merged = !preview && t >= MERGE;
  const broken = preview ? t >= OPEN : t >= BREAK;
  const dim = preview && t < OPEN;

  let label = 'Reviewer reads the code';
  let tone = s.muted;
  if (preview) {
    if (t >= OPEN) [label, tone] = ['Broken page found before merge', s.good];
    else if (t >= PREVIEW) label = 'Preview is ready';
  } else if (broken) [label, tone] = ['Broken page in production', s.bad];
  else if (merged) label = 'Merged';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>Update pricing page</span>
          <span className={`${s.badge} ${merged ? s.merged : ''}`}>{merged ? 'Merged' : 'Open'}</span>
        </div>
        <div className={s.row}>
          <span>Code</span>
          <span className={s.value}>3 files changed</span>
        </div>
        <div className={s.row}>
          <span>Preview</span>
          <code className={`${s.mono} ${preview && t >= PREVIEW ? s.link : s.none}`}>{preview && t >= PREVIEW ? URL : 'none'}</code>
        </div>
      </div>

      <div className={s.frame} data-dim={dim}>
        <div className={s.bar}>
          <code className={s.mono}>{preview ? URL : 'app.dev'}</code>
          <span className={s.tag}>{preview ? 'Preview' : 'Production'}</span>
        </div>
        <div className={s.page}>
          <div className={s.ok} data-show={!broken}>
            <i className={s.title2} />
            <i className={s.line} />
            <i className={s.line2} />
            <i className={s.btn} />
          </div>
          <div className={s.err} data-show={broken}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            Page error
          </div>
        </div>
      </div>

      <div className={`${s.label} ${tone}`}>{label}</div>
    </div>
  );
}

export const Before = () => <Demo preview={false} />;
export const After = () => <Demo preview />;
