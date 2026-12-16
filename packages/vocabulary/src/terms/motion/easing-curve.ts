import type { Term } from '../../types/term.ts';

export default {
  slug: 'easing-curve',
  term: 'Easing curve',
  category: 'Motion',
  definition:
    'A curve that sets how fast something moves at each moment of an animation. It decides if the motion starts fast and ends slow, or moves at one steady speed.',
  prompt: {
    before: 'Make the side panel slide in.',
    after:
      'Make the side panel slide in with an easing curve: ease-out, cubic-bezier(0.22, 1, 0.36, 1), over 400 ms. It starts fast and stops softly. Do not use linear.',
  },
  effect:
    'The AI picks a named curve and a time instead of the default. The panel starts fast and slows to a soft stop, so it feels natural and not mechanical.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
