import Link from 'next/link';
import { PageContainer } from '@/shared/components/layout/page-container/PageContainer';
import { Icon } from '@/shared/components/icons/Icon';
import s from './not-found.module.css';

export default function NotFound() {
  return (
    <PageContainer>
      <div className={s.box}>
        <h1>This page does not exist.</h1>
        <p>The word may have a different name. Try search, or go back to the list.</p>
        <Link href="/" className={s.link}>
          <Icon name="arrowLeft" size={16} /> All words
        </Link>
      </div>
    </PageContainer>
  );
}
