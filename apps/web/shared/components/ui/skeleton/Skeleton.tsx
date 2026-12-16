import type { CSSProperties } from 'react';
import s from './skeleton.module.css';

/** A placeholder block shaped like the content it stands for. */
export function Skeleton({ width, height, radius, className, style }: {
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  radius?: CSSProperties['borderRadius'];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden
      className={[s.skeleton, className].filter(Boolean).join(' ')}
      style={{ width, height, borderRadius: radius, ...style }}
    />
  );
}
