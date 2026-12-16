import type { Term } from '../../types/term.ts';

export default {
  slug: 'concentric-radii',
  term: 'Concentric radii',
  category: 'Visual design',
  definition:
    'Rounded corners that share one center, so the curves run parallel. A radius is the size of a corner curve. The inner radius is the outer radius minus the gap between the two shapes.',
  prompt: {
    before: 'The image inside the card has odd corners. Fix it.',
    after:
      'Use concentric radii for the card and the image inside it. The card has a 24px radius and 12px padding, so the image gets a 12px radius. Calculate the inner radius as the outer radius minus the padding.',
  },
  effect:
    'The AI calculates the inner radius from the outer radius and the padding, instead of using the same radius on both. The gap then looks even all the way around the corner.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
