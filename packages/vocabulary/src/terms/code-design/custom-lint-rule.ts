import type { Term } from '../../types/term.ts';

export default {
  slug: 'custom-lint-rule',
  term: 'Custom lint rule',
  category: 'Code design',
  definition:
    "A code check you write for your own team's rule. A linter, which is a tool that flags problems in code, runs it in the editor and on every change, so the rule is enforced, not only written down.",
  prompt: {
    before: 'Add a save button to the settings page.',
    after:
      'Add a custom lint rule that bans the raw button element and says: use Button from @/ui. Make it run in the editor and in CI. Then add the save button to the settings page, and fix every error the rule reports.',
  },
  effect:
    'The AI writes the rule as code and runs it. A raw button shows an error that the AI fixes, instead of a doc line that it may forget.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
