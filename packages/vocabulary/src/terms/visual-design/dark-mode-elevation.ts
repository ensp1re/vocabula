import type { Term } from '../../types/term.ts';

export default {
  slug: 'dark-mode-elevation',
  term: 'Dark mode elevation',
  category: 'Visual design',
  definition:
    'In dark mode, surfaces that sit higher are drawn lighter. Shadows are hard to see on a dark background, so the lightness shows which layer is on top.',
  prompt: {
    before: 'The menu on the dark screen blends into the page. Fix it.',
    after:
      'Use dark mode elevation: the page is #121212, the card is about 5 percent lighter, and the open menu is about 10 percent lighter than the card. Do not rely on shadows to show height.',
  },
  effect:
    'The AI gives each layer its own lighter surface color and keeps only a faint shadow. Menus and dialogs now stand out from what is under them.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
