import type { Term } from '../../types/term.ts';

export default {
  slug: 'aim-assist',
  term: 'Aim assist',
  category: 'Game feel',
  definition:
    'Help for the player’s aim. Near a target, the crosshair slows down and is pulled a little toward it, so a shot that is a few pixels off still hits.',
  prompt: {
    before: 'Players miss targets by a tiny bit and say the aiming feels bad. Help them.',
    after:
      'Add aim assist: when the crosshair is within 45 pixels of a target, slow it down and pull it toward the target center by up to 80 percent. Fade the effect to zero at 45 pixels, so the crosshair never jumps. Do not apply it when no target is near.',
  },
  effect:
    'The AI changes the crosshair movement near a target: slower, and bent toward the center. The aim stays smooth, and small misses become hits.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
