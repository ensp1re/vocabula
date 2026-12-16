import s from './highlight.module.css';

export function Highlight({ text, range }: { text: string; range?: [number, number] }) {
  if (!range) return <>{text}</>;
  const [a, b] = range;
  return (
    <>
      {text.slice(0, a)}
      <mark className={s.mark}>{text.slice(a, b)}</mark>
      {text.slice(b)}
    </>
  );
}
