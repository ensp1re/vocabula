import type { Term } from '../../types/term.ts';

export default {
  slug: 'camera-look-ahead',
  term: 'Camera look-ahead',
  category: 'Game feel',
  definition:
    'The camera moves a little ahead of the player, in the direction of movement. The player sees more of what is coming, so there is more time to react.',
  prompt: {
    before: 'The player runs right, but the obstacles show up too late on screen. Fix the camera.',
    after:
      'Add camera look-ahead: when the player runs right, shift the camera 60 pixels to the right of the player. Move it over 0.4 seconds, so it does not snap. When the player stops or turns, ease the camera back or to the other side the same way.',
  },
  effect:
    'The AI adds an offset to the camera target in the move direction and eases it in and out. The view shows more of the path ahead.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
