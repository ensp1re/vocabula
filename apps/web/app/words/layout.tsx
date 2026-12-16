import { WordLayout } from '@/features/word/components/layout/WordLayout';
import { WordSidebar } from '@/features/word/components/sidebar/WordSidebar';

// The sidebar lives in the layout, so it stays still (and keeps its scroll) while words change.
export default function WordsLayout({ children }: { children: React.ReactNode }) {
  return <WordLayout sidebar={<WordSidebar />}>{children}</WordLayout>;
}
