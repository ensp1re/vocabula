import type { Term } from '../../types/term.ts';

export default {
  slug: 'exit-animation',
  term: 'Exit animation',
  category: 'Motion',
  definition:
    'An animation that plays when something leaves the screen, such as a toast or a dialog, so it does not vanish in one frame. The element stays in the page until the animation ends.',
  prompt: {
    before: 'Add a toast that says Saved, with a close button.',
    after:
      'Add a toast that says Saved, with a close button. Give it an exit animation: when it closes, it fades out and slides down 8 px over 150 ms. Remove it from the page only after that.',
  },
  effect:
    'The AI delays the removal of the element until the exit animation ends. The toast fades away and does not blink out.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
