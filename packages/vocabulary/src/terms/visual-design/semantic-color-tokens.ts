import type { Term } from '../../types/term.ts';

export default {
  slug: 'semantic-color-tokens',
  term: 'Semantic color tokens',
  category: 'Visual design',
  definition:
    'Colors named by their job, such as text, surface, or danger, instead of by their value, such as #333333. Each theme gives every name its own value, so a theme switch changes all colors together.',
  prompt: {
    before: 'Add a dark mode to the app.',
    after:
      'Add dark mode with semantic color tokens: text, surface, border, and danger. Give each token one value for light and one for dark. Components may use only the tokens, with no hex values inside them.',
  },
  effect:
    'The AI makes one table of names with a light value and a dark value for each. It replaces every hard-coded color with a name, so no text or border is left behind in dark mode.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
