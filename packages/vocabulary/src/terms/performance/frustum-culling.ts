import type { Term } from '../../types/term.ts';

export default {
  slug: 'frustum-culling',
  term: 'Frustum culling',
  category: 'Performance',
  definition:
    'Skip drawing objects that are outside the camera view. The area the camera can see is a shape like a cone, called the frustum. Anything outside it cannot be seen, so it is not drawn.',
  prompt: {
    before: 'The map has 4,000 objects and the game is slow. Make it faster.',
    after:
      'Add frustum culling to the map: each frame, test every object against the camera view with a simple bounding box, and draw only the ones inside. Show the draw count on screen so I can see the change.',
  },
  effect:
    'The AI adds a visibility test before drawing. It skips what the camera cannot see and shows the draw count to prove it.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
