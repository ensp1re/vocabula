import type { Term } from '../../types/term.ts';

export default {
  slug: 'ci-gate',
  term: 'CI gate',
  category: 'Shipping',
  definition:
    'CI (continuous integration) runs checks like tests on every change. A CI gate blocks a change from being merged until all the required checks pass.',
  prompt: {
    before: 'Make sure nobody breaks the main branch.',
    after:
      'Add a CI gate on the main branch: run lint, type check, and tests on every pull request, make all three required, and block the merge until they pass. Also block direct pushes to main.',
  },
  effect:
    'The AI turns "please run the tests" into a rule the repository enforces. A failing change cannot be merged, even when someone is in a hurry or forgets.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
