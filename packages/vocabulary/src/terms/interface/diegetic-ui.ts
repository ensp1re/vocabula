import type { Term } from '../../types/term.ts';

export default {
  slug: 'diegetic-ui',
  term: 'Diegetic UI',
  category: 'Interface',
  definition:
    'UI that is part of the game world, so the character can see it too, like a health light on the suit. The opposite is a HUD (heads-up display), the bars and numbers on top of the screen that only the player sees.',
  prompt: {
    before: 'Make the health bar look better.',
    after:
      'Use diegetic UI for the health bar: show health as a light strip on the back of the character’s suit, not as an overlay on the screen.',
  },
  effect:
    'The AI moves the information into the scene instead of styling a floating bar. The screen gets cleaner and the player keeps their eyes on the action.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
