import type { Term } from '../../types/term.ts';

export default {
  slug: 'press-feedback',
  term: 'Press feedback',
  category: 'Motion',
  definition:
    'A small visual change that shows a control is being pressed, while the finger or the mouse button is still down. It tells the person that the press was received.',
  prompt: {
    before: 'Make a nice Save button.',
    after:
      'Make the Save button with press feedback: while it is pressed, it scales to 0.97 and gets 12 percent darker, in 100 ms. It goes back to normal when released.',
  },
  effect:
    'The AI adds an active state to the button. The button reacts at the moment of the press, before the action runs.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
