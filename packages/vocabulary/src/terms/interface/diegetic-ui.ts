import type { Term } from '../../types/term.ts';

export default {
  slug: 'diegetic-ui',
  term: 'Diegetic UI',
  category: 'Interface',
  definition:
    'Interface that exists inside the game world, so the character could see it too: a health light on the suit, ammo on the gun, a map in their hands.',
  prompt: {
    before: 'Make the health bar look better.',
    after:
      'Make the health bar diegetic: show health as a light strip on the back of the character’s suit, not as an overlay on the screen.',
  },
  effect:
    'The AI moves the information into the scene instead of styling a floating bar. The screen gets cleaner and the player keeps their eyes on the action.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
