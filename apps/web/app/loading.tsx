import { PageContainer } from '@/shared/components/layout/page-container/PageContainer';
import { GlossarySkeleton } from '@/features/glossary/components/skeletons/GlossarySkeleton';

export default function Loading() {
  return (
    <PageContainer>
      <GlossarySkeleton />
    </PageContainer>
  );
}
