import type { Term } from '../../types/term.ts';

export default {
  slug: 'invariant',
  term: 'Invariant',
  category: 'Code design',
  definition:
    'A rule that must always be true while the program runs, like "the cart total equals the sum of its lines". The code can check it after every change and stop at the first step that breaks it.',
  prompt: {
    before: 'The cart total is sometimes wrong. Find out why.',
    after:
      'Write down the invariants of the cart, like "total equals the sum of the line prices" and "quantity is never below 1". Check them after every cart action in development, and throw an error that names the broken rule and the action.',
  },
  effect:
    'The AI turns hidden rules into checks that run all the time. The bug shows up at the exact action that caused it, not later on the payment page.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2126754224843473374' },
} satisfies Term;
