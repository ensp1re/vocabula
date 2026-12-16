import { ImageResponse } from 'next/og';
import { OgCard } from '@/shared/components/og-card/OgCard';

export const alt = 'Word for it: words that change what AI builds';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <OgCard title="The word for what you want." text="Words that change what AI builds, with a live demo of each." />,
    size,
  );
}
