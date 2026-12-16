import type { Term } from '../../types/term.ts';

export default {
  slug: 'screen-shake',
  term: 'Screen shake',
  category: 'Game feel',
  definition:
    'A short shake of the whole camera when something hits hard, like a hit or an explosion. The shake is strong at first and fades out fast.',
  prompt: {
    before: 'The explosion looks weak. Make the hit feel stronger.',
    after:
      'Add screen shake to the explosion: shake the camera at once with a strong push, then fade it to zero over 300 ms. Move the camera by a small random offset each frame. Shake the game view only, not the buttons and text.',
  },
  effect:
    'The AI adds a short camera offset that starts large and shrinks to zero. The hit now has weight without any new art.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
