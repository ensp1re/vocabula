import type { Term } from '../../types/term.ts';

export default {
  slug: 'contrast-ratio',
  term: 'Contrast ratio',
  category: 'Visual design',
  definition:
    'A number that compares how light the text is with how light its background is. It goes from 1:1 (no difference) to 21:1 (black on white). Normal text needs at least 4.5:1 to be easy to read.',
  prompt: {
    before: 'The gray text on the sign-in card is hard to read. Fix it.',
    after:
      'Make the text on the sign-in card meet a contrast ratio of at least 4.5:1 on the white card. Check the helper text and the button label. Keep the soft look: darken the gray, do not make the text bigger.',
  },
  effect:
    'The AI measures each text and background pair and darkens the weak ones until they pass. It does not just make the text bigger or bolder.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
