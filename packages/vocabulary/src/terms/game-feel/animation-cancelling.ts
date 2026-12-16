import type { Term } from '../../types/term.ts';

export default {
  slug: 'animation-cancelling',
  term: 'Animation cancelling',
  category: 'Game feel',
  definition:
    'Letting the player stop one action early to start another. For example, a dodge can cut off the end of an attack, the part where the character recovers.',
  prompt: {
    before: 'The player gets hit while the sword attack is still finishing. The dodge feels slow.',
    after:
      'Add animation cancelling: if the player presses dodge during the recovery of the sword attack (after the hit frame, about 1.5 seconds long), stop the attack at once and start the dodge. Do not allow it during the swing itself.',
  },
  effect:
    'The AI marks which part of the attack can be cut short and lets the dodge input end it. The player no longer waits for the full animation.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
