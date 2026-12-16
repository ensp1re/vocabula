import type { ButtonHTMLAttributes } from 'react';
import s from './button.module.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'primary' | 'ghost';
  size?: 'sm' | 'md';
  iconOnly?: boolean;
};

export function Button({ variant = 'default', size = 'md', iconOnly, className, ...props }: Props) {
  const cls = [s.button, s[variant], s[size], iconOnly && s.iconOnly, className].filter(Boolean).join(' ');
  return <button type="button" className={cls} {...props} />;
}

export { s as buttonStyles };
