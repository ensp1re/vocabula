import type { Term } from '../../types/term.ts';

export default {
  slug: 'origin-aware-animation',
  term: 'Origin-aware animation',
  category: 'Motion',
  definition:
    'A menu, popover or dialog grows out of the element that opened it, not out of its own center or the middle of the screen. The motion shows where it came from.',
  prompt: {
    before: 'Add a menu that opens when I click the Share button.',
    after:
      'Add a menu that opens from the Share button with an origin-aware animation. Set transform-origin to the menu corner next to the button (top right). Scale from 0.9 to 1 and fade in over 180 ms, ease-out. If the menu opens above the button, move the origin to the bottom right.',
  },
  effect:
    'The AI sets transform-origin to the side of the menu that touches the button, and changes it when the menu flips. The menu grows out of the button instead of popping up from its own center.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
