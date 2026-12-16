import type { Term } from '../../types/term.ts';

export default {
  slug: 'visual-hierarchy',
  term: 'Visual hierarchy',
  category: 'Visual design',
  definition:
    'The order in which the eye reads a screen. Size, weight, and color show what matters most, what comes next, and what can stay quiet.',
  prompt: {
    before: 'Make the order summary look better.',
    after:
      'Give the order summary a clear visual hierarchy: show the total in 22 px bold, show the item lines in 11 px muted gray, and use one filled Pay now button. Make Save for later a plain text button.',
  },
  effect:
    'The AI picks one thing to lead on the screen. It ranks the rest with size, weight, and color, and makes only one button the main action.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
