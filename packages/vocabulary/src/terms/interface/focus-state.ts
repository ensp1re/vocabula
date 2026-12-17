import type { Term } from '../../types/term.ts';

export default {
  slug: 'focus-state',
  term: 'Focus state',
  category: 'Interface',
  definition:
    'The visible style, often a ring, that a button, link or field shows when it has keyboard focus. Keyboard focus marks the element that gets the next key press. Without it, people who use the Tab key cannot see where they are.',
  prompt: {
    before: 'Style the buttons and links on the settings page.',
    after:
      'Style the buttons and links on the settings page, with a clear focus state on each one. Use :focus-visible to show a 2 px outline in the accent color with a 2 px offset, so mouse clicks do not show it. The ring needs at least 3:1 contrast with the background. Never set outline: none without a replacement.',
  },
  effect:
    'The AI adds a :focus-visible style to every control instead of removing the default outline. Keyboard users see a ring on the control they are on, and mouse users see no change.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
