import type { Term } from '../../types/term.ts';

export default {
  slug: 'property-based-testing',
  term: 'Property-based testing',
  category: 'Testing',
  definition:
    'A test checks a rule that must be true for every input, like "the parts always add up to the total". The tool tries hundreds of random inputs, and when one fails, it shrinks it to the smallest input that still fails.',
  prompt: {
    before: 'Write tests for the split-the-bill function.',
    after:
      'Use property-based testing for the split-the-bill function: for any total from 0.01 to 10,000 and any group of 1 to 20 people, the parts must add up to the total exactly and differ by at most one cent. Run 1,000 random cases.',
  },
  effect:
    'The AI writes one rule and lets the tool search for inputs that break it, instead of three examples it already knows will pass. It finds cases like a total that does not divide evenly.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
