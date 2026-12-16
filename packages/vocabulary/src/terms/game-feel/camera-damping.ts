import type { Term } from '../../types/term.ts';

export default {
  slug: 'camera-damping',
  term: 'Camera damping',
  category: 'Game feel',
  definition:
    'A smoothing step for the camera. Each frame (one picture drawn by the game) it moves only part of the way to the player, so quick moves do not jerk the view.',
  prompt: {
    before: 'The camera feels jerky when the player dashes or jumps. Make it smooth.',
    after:
      'Add camera damping: each frame, move the camera a fraction of the way to the player, about 10 percent at 60 frames per second, instead of setting it to the player position. Use the frame time, so it feels the same at 30 and 144 frames per second. Stop when it is within 0.5 pixels.',
  },
  effect:
    'The AI replaces the direct copy of the player position with a smooth follow, a blend between the camera and the player. The camera trails a little and then settles.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
