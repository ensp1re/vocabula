import type { Term } from '../../types/term.ts';

export default {
  slug: 'design-by-contract',
  term: 'Design by contract',
  category: 'Code design',
  definition:
    'Each function states what it needs from the caller (preconditions) and what it promises back (postconditions). A call that breaks the contract fails at once, with a clear message.',
  prompt: {
    before: 'Write a function that gives the total for an order.',
    after:
      'Write orderTotal(quantity, price) with design by contract. Precondition: quantity is a whole number of 1 or more, and price is 0 or more. Postcondition: the total is never negative. If a precondition fails, throw an error that names the bad value, like quantity -3.',
  },
  effect:
    'The AI adds checks at the start and the end of the function. A bad call fails right there, so a wrong value does not travel on to the invoice.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
