import type { Term } from '../../types/term.ts';

export default {
  slug: 'frame-pacing',
  term: 'Frame pacing',
  category: 'Performance',
  definition:
    'How evenly frames reach the screen. Two games can both average 30 frames per second, but if the gaps are uneven (16 ms, then 50 ms), motion looks rough. Even gaps look smooth.',
  prompt: {
    before: 'The game says 30 fps but it looks jerky. Fix it.',
    after:
      'Fix the frame pacing: cap the game at 30 fps with an even 33 ms between frames, move objects with a fixed time step, and draw a small frame-time graph so I can see any frame that is early or late.',
  },
  effect:
    'The AI looks at the time between frames, not only the average. It makes the gaps even and adds a graph that shows spikes.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
