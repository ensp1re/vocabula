import type { Term } from '../../types/term.ts';

export default {
  slug: 'batching',
  term: 'Batching',
  category: 'Performance',
  definition:
    'Group many small drawing jobs into one. Each request to the graphics card has a fixed cost, so one big request is faster than many small ones.',
  prompt: {
    before: 'The screen has 100 sprites and it runs slowly. Speed it up.',
    after:
      'Use batching for the 100 sprites: pack them into one texture atlas and draw them in a single draw call. Show the draw calls and the frame time before and after.',
  },
  effect:
    'The AI puts the images into one sheet and sends one drawing request instead of many. It reports the draw calls to show the gain.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
