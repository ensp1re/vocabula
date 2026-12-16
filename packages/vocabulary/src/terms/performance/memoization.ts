import type { Term } from '../../types/term.ts';

export default {
  slug: 'memoization',
  term: 'Memoization',
  category: 'Performance',
  definition:
    'Save the result of a function for the inputs it got. When it is called again with the same inputs, return the saved result instead of working it out again.',
  prompt: {
    before: 'Typing in the note field is slow. Fix it.',
    after:
      'Use memoization for the order total: save the result by the items list, so it is worked out again only when the items change. Typing in the note field must not run it again.',
  },
  effect:
    'The AI saves the result of the costly work and ties it to its inputs. Unrelated changes, like typing, no longer repeat it.',
} satisfies Term;
