import type { Term } from '../../types/term.ts';

export default {
  slug: 'eval',
  term: 'Eval',
  category: 'Testing',
  definition:
    'A fixed set of test questions with expected answers, run through an AI feature to get a score. You run it before and after a change, and compare the two scores.',
  prompt: {
    before: 'I changed the prompt of our support bot. Is it better now?',
    after:
      'I changed the prompt of our support bot. Build an eval: run 50 saved questions through the old and the new prompt, score each answer pass or fail against the expected answer, and show both totals and every question that got worse.',
  },
  effect:
    'The AI builds a saved question set and a scorer, not a quick try by hand. It reports the questions that got worse, so a gain in one place does not hide a loss in another.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
