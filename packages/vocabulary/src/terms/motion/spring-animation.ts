import type { Term } from '../../types/term.ts';

export default {
  slug: 'spring-animation',
  term: 'Spring animation',
  category: 'Motion',
  definition:
    'Motion that follows the rules of a physical spring, not a fixed time and curve. The object can pass its target a little, then settle.',
  prompt: {
    before: 'Make the card snap into place when I let go.',
    after:
      'Make the card snap into place with a spring animation: stiffness 170, damping 15, mass 1. It should overshoot the slot by about 10 percent, then settle in under 1 second.',
  },
  effect:
    'The AI sets spring values (stiffness and damping) instead of a duration. The card moves a little past its slot and settles, like a real object.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
