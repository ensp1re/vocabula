import type { Term } from '../../types/term.ts';

export default {
  slug: 'scrim',
  term: 'Scrim',
  category: 'Visual design',
  definition:
    'A soft dark layer between a photo and the text on top of it. It is often a gradient that fades out, so the text stays easy to read and the photo still shows.',
  prompt: {
    before: 'The title on the hero photo is hard to read. Fix it.',
    after:
      'Add a scrim under the title on the hero photo: a gradient from black at 70 percent opacity at the bottom to clear at the middle. Keep the title white. Do not dim the whole photo.',
  },
  effect:
    'The AI adds a gradient layer behind the text and keeps the rest of the photo clear. The text stays readable on any photo.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
