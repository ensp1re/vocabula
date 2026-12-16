import Link from 'next/link';
import { site } from '@/shared/config/site';
import { Icon } from '@/shared/components/icons/Icon';
import s from './site-footer.module.css';

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.about}>
          <Link href="/" className={s.name}>{site.name}</Link>
          <p>Open source, MIT license. Anyone can add a word.</p>
        </div>
        <nav className={s.links} aria-label="Footer">
          <a href={site.contributingUrl}>
            <Icon name="plus" size={14} /> Add a word
          </a>
          <a href={site.newWordIssueUrl}>Suggest a word</a>
          <a href={site.repoUrl}>
            <Icon name="github" size={14} /> GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
