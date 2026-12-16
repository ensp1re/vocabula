import type { Term } from '../../types/term.ts';

export default {
  slug: 'skeleton-screen',
  term: 'Skeleton screen',
  category: 'Responsiveness',
  definition:
    'Gray shapes that show the outline of the page while the real content loads. The shapes sit in the exact spots of the final content, so nothing moves when it arrives.',
  prompt: {
    before: 'The profile page shows a spinner while it loads. Make it feel better.',
    after:
      'Replace the profile page spinner with a skeleton screen: gray shapes with the same size and place as the avatar, the name, the bio, and the three stat boxes. Fill them with the real content when it loads, and keep the page height fixed so nothing jumps.',
  },
  effect:
    'The AI builds placeholder shapes that copy the real layout, and fills them in place when the data arrives. The page keeps its size, so nothing shifts.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
