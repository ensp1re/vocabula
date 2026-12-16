import type { Term } from '../../types/term.ts';

export default {
  slug: 'corner-correction',
  term: 'Corner correction',
  category: 'Game feel',
  definition:
    'A small sideways push that lets a character slip past the corner of a block when it misses by only a few pixels. The jump is not blocked, so it does what the player meant.',
  prompt: {
    before: 'My character jumps up and hits the corner of a ceiling by a tiny bit, then falls back. It feels unfair. Fix it.',
    after:
      'Add corner correction to the jump: if the head hits a ceiling corner and overlaps it by 6 pixels or less, move the player sideways to the free side and keep the jump going. If the overlap is larger, stop the jump as before. Do not change the jump speed.',
  },
  effect:
    'The AI checks how far the head overlaps the corner when it hits. If the overlap is small, it moves the player sideways past the corner instead of stopping the jump.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
