import type { Term } from '../../types/term.ts';

export default {
  slug: 'variable-jump-height',
  term: 'Variable jump height',
  category: 'Game feel',
  definition:
    'The jump gets higher the longer the player holds the button. A short tap gives a small hop, and a long hold gives the full jump.',
  prompt: {
    before: 'The jump feels stiff. Give the player more control.',
    after:
      'Use variable jump height for the jump: a short tap gives a small hop of about 20 px, and holding the button gives the full jump of about 60 px. If the player lets go while the character still goes up, cut the upward speed.',
  },
  effect:
    'The AI reads how long the jump button is held. It cuts the upward speed when the player lets go early, so the player chooses the height.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
