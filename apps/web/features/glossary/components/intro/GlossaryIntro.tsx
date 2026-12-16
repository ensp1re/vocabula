import s from './glossary-intro.module.css';

export function GlossaryIntro({ count }: { count: number }) {
  return (
    <section className={s.intro}>
      <h1 className={s.title}>The word for what you want.</h1>
      <p className={s.lede}>
        AI builds better when you use the right word. Each of these {count} words has a plain meaning, a prompt
        without it and with it, and a live demo of both results.
      </p>
    </section>
  );
}
