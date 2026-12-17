import type { Term } from '../../types/term.ts';

export default {
  slug: 'x-height',
  term: 'X-height',
  category: 'Visual design',
  definition:
    'The height of the small letters, like x, a, and n, without the parts that go up or down. At the same font size, a font with a taller x-height looks bigger and is easier to read when the text is small.',
  prompt: {
    before: 'The small labels in the app are hard to read. Use a better font.',
    after:
      'Pick a font with a large x-height for the 12 px labels: the x-height should be about half the font size or more, as in Inter or Atkinson Hyperlegible. Keep the labels at 12 px.',
  },
  effect:
    'The AI compares fonts by their x-height, not only by font size. It picks one with tall small letters, so 12 px text looks bigger and stays easy to read.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
