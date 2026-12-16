import type { Term } from '@word-for-it/vocabulary';
import { CopyButton } from '@/shared/components/ui/copy-button/CopyButton';
import { markTerm } from '../../utils/mark-term';
import s from './prompt-pair.module.css';

export function PromptPair({ term }: { term: Term }) {
  return (
    <div className={s.pair}>
      <div className={s.row}>
        <p className={s.label}>Without the word</p>
        <p className={`${s.text} ${s.before}`}>{term.prompt.before}</p>
      </div>
      <div className={`${s.row} ${s.after}`}>
        <div className={s.labelRow}>
          <p className={s.label}>With the word</p>
          <CopyButton text={term.prompt.after} label="Copy prompt" />
        </div>
        <p className={s.text}>
          {markTerm(term.prompt.after, term.term).map((part, i) =>
            part.marked ? <mark key={i} className={s.mark}>{part.text}</mark> : part.text,
          )}
        </p>
      </div>
    </div>
  );
}
