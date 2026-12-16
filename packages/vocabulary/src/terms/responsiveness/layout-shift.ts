import type { Term } from '../../types/term.ts';

export default {
  slug: 'layout-shift',
  term: 'Layout shift',
  category: 'Responsiveness',
  definition:
    'Content that moves on the page after it was shown, for example when a late image pushes the text down. People then tap the wrong thing. To prevent it, reserve the space before the content loads.',
  prompt: {
    before: 'The article page jumps around while it loads. Fix it.',
    after:
      'Remove the layout shift on the article page: give the top image a fixed 16:9 box before it loads, so the text stays in place. Late content must never push the Read more button.',
  },
  effect:
    'The AI sets a size or an aspect ratio for images and other late content. The space is held from the start, so nothing moves when the content loads.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
