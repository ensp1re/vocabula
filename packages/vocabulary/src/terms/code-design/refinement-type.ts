import type { Term } from '../../types/term.ts';

export default {
  slug: 'refinement-type',
  term: 'Refinement type',
  category: 'Code design',
  definition:
    'A normal type with a rule added, such as a number from 0 to 100. A value that breaks the rule cannot be created.',
  prompt: {
    before: 'Add a discount percent to the checkout.',
    after:
      'Make the discount a refinement type named Percent: a number from 0 to 100. Create it only with makePercent(n), which rejects 150 or -5 with an error. Price code takes Percent, not number, so a $40 price can never go below $0.',
  },
  effect:
    'The AI creates a named type that checks its range when a value is made. Later code takes that type, so a value out of range is stopped at the start.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
