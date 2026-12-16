import type { ReactNode } from 'react';
import s from './word-layout.module.css';

export function WordLayout({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return (
    <div className={s.layout}>
      <aside className={s.sidebar}>{sidebar}</aside>
      <div className={s.main}>{children}</div>
    </div>
  );
}
