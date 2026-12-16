import type { Term } from '../../types/term.ts';

export default {
  slug: 'frame-budget',
  term: 'Frame budget',
  category: 'Performance',
  definition:
    'The time one frame is allowed to take. At 60 frames per second, each frame has 16.7 ms (milliseconds) for all its work. If the work takes longer, the frame is late and motion stutters.',
  prompt: {
    before: 'The game stutters when many enemies show up. Fix it.',
    after:
      'Fix the stutter in the enemy wave with a frame budget of 16.7 ms (60 fps). Measure update time and draw time in every frame, keep the total under 12 ms, and move heavy work such as pathfinding out of the frame.',
  },
  effect:
    'The AI measures the work in each frame against a time limit. It then cuts or moves the work that goes over, instead of guessing at small speed-ups.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
