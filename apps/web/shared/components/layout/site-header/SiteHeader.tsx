import Link from 'next/link';
import { site } from '@/shared/config/site';
import { Icon } from '@/shared/components/icons/Icon';
import { ThemeToggle } from '@/features/theme/components/theme-toggle/ThemeToggle';
import { SearchPalette } from '@/features/search/components/search-palette/SearchPalette';
import s from './site-header.module.css';

export function SiteHeader() {
  return (
    <header className={s.header}>
      <div className={s.inner}>
        <Link href="/" className={s.brand}>
          <span className={s.logo}>
            <Icon name="book" size={16} />
          </span>
          {site.name}
        </Link>
        <nav className={s.nav} aria-label="Main">
          <Link href="/" className={s.link}>Words</Link>
          <a href={site.contributingUrl} className={s.link}>Add a word</a>
        </nav>
        <div className={s.actions}>
          <SearchPalette />
          <a href={site.repoUrl} className={s.iconLink} aria-label="GitHub repository">
            <Icon name="github" size={18} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
