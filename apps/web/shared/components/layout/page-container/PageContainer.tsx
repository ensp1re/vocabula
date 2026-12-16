import type { ReactNode } from 'react';
import s from './page-container.module.css';

export function PageContainer({ children }: { children: ReactNode }) {
  return <div className={s.container}>{children}</div>;
}
