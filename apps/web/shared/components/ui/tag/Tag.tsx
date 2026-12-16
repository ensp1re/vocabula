import type { ReactNode } from 'react';
import s from './tag.module.css';

export function Tag({ children }: { children: ReactNode }) {
  return <span className={s.tag}>{children}</span>;
}
