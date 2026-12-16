'use client';

import { Icon } from '@/shared/components/icons/Icon';
import { Button } from '@/shared/components/ui/button/Button';
import s from './theme-toggle.module.css';

function currentTheme() {
  const saved = document.documentElement.dataset.theme;
  if (saved === 'light' || saved === 'dark') return saved;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeToggle() {
  function toggle() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  // Both icons render; CSS shows the one for the active theme, so the server HTML is always right.
  return (
    <Button variant="ghost" iconOnly onClick={toggle} aria-label="Switch light or dark theme" title="Switch theme">
      <Icon name="moon" className={s.moon} />
      <Icon name="sun" className={s.sun} />
    </Button>
  );
}
