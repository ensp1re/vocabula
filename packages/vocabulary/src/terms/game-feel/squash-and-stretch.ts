import type { Term } from '../../types/term.ts';

export default {
  slug: 'squash-and-stretch',
  term: 'Squash and stretch',
  category: 'Game feel',
  definition:
    'Change the shape of a moving object. It gets long and thin when it moves fast, and short and wide when it hits something. The area stays the same, so the object still looks solid.',
  prompt: {
    before: 'Make the bouncing ball look less stiff.',
    after:
      'Add squash and stretch to the bouncing ball: stretch it tall while it falls fast, and flatten it for about 100 ms when it hits the ground. Keep the same area by making it wider as it gets shorter.',
  },
  effect:
    'The AI makes the ball taller and thinner when it is fast, and shorter and wider on impact. It anchors the change at the ground point, so the ball does not sink into the floor.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
