import type { Term } from '../../types/term.ts';

export default {
  slug: 'acceleration-curve',
  term: 'Acceleration curve',
  category: 'Game feel',
  definition:
    'How a character’s speed changes over time when it starts and stops. A short ramp up and a short slide down feel smoother than an instant jump to full speed.',
  prompt: {
    before: 'The player starts and stops too suddenly. Make the running feel better.',
    after:
      'Add an acceleration curve to running: speed up from 0 to full speed over 150 ms, and slow down to 0 over 300 ms after the key is released. Change the speed along a smooth curve, not in one step. Show the speed over time in a small debug graph.',
  },
  effect:
    'The AI moves the speed toward a target over several frames instead of setting it at once. The character gets a short ramp up, and a short slide when the key is released.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
