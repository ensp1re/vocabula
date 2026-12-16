import type { Term } from '../../types/term.ts';

export default {
  slug: 'preview-deployment',
  term: 'Preview deployment',
  category: 'Shipping',
  definition:
    'A temporary copy of the app, built from one pull request (a set of code changes waiting for review). It has its own web address, so reviewers can open the change and click through it before it is merged.',
  prompt: {
    before: 'Make reviewing pull requests safer.',
    after:
      'Set up a preview deployment for every pull request: build the branch, post its own URL as a comment, and delete it when the pull request closes. Reviewers must open the preview before they approve.',
  },
  effect:
    'The AI adds a build step that deploys each branch to its own URL and posts the link on the pull request. Reviewers can see a broken page before it reaches production.',
} satisfies Term;
