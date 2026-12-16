import type { Term } from '../../types/term.ts';

export default {
  slug: 'guard-clause',
  term: 'Guard clause',
  category: 'Code design',
  definition:
    'A check at the top of a function that ends it early when the input is bad, for example with a return. The rest of the function then handles only the good case.',
  prompt: {
    before: 'Write charge(order). It needs a user, items, and a valid card.',
    after:
      'Write charge(order) with a guard clause for each bad case. Check the user, the items, and the card at the top, and return early when one is missing. Keep the charge itself at the end, with no nested if blocks.',
  },
  effect:
    'The AI handles each bad case first and returns at once. The main logic is flat at the end, not buried inside nested blocks.',
} satisfies Term;
