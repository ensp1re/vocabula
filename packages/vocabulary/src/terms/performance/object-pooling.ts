import type { Term } from '../../types/term.ts';

export default {
  slug: 'object-pooling',
  term: 'Object pooling',
  category: 'Performance',
  definition:
    'Keep a set of ready objects and reuse them, instead of creating and deleting them again and again. This avoids the short pauses that memory cleanup (garbage collection) can cause.',
  prompt: {
    before: 'The turret game freezes now and then when it fires fast. Fix it.',
    after:
      'Add object pooling for the turret bullets: create 200 bullets at start, reuse a bullet when it hits something or leaves the screen, and never create a new bullet while playing. Show a memory graph that stays flat.',
  },
  effect:
    'The AI creates the objects once and hands them out again when they are free. Memory stays flat, so there are no cleanup pauses.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
