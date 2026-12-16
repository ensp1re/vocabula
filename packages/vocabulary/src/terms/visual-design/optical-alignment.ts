import type { Term } from '../../types/term.ts';

export default {
  slug: 'optical-alignment',
  term: 'Optical alignment',
  category: 'Visual design',
  definition:
    'Place an item so it looks centered to the eye, even when the math says otherwise. A play triangle centered by its box looks too far left, so it needs a small nudge.',
  prompt: {
    before: 'The play button looks wrong. Center the icon.',
    after:
      'Use optical alignment on the play button: the triangle looks off-center when its box is centered. Move it 4 px to the right, so the weight of the shape sits at the center of the circle.',
  },
  effect:
    'The AI adds a small manual offset to shapes with uneven weight, such as play icons and arrows. It trusts how the result looks over the numbers.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
