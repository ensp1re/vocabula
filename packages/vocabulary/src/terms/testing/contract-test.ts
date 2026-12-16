import type { Term } from '../../types/term.ts';

export default {
  slug: 'contract-test',
  term: 'Contract test',
  category: 'Testing',
  definition:
    'A test that checks the agreement between two parts of a system, such as the names and types of the fields that an API sends to an app. If one side breaks the agreement, the test fails before the change ships.',
  prompt: {
    before: 'Make sure the web app and the user API work together.',
    after:
      'Add a contract test for the user API. The agreed shape is id as a number and name as text. Test the web app against this shape, and fail the API build if a field is renamed or removed, for example name changed to fullName.',
  },
  effect:
    'The AI writes down the agreed data shape once and checks both sides against it. A renamed field now fails a build, not a customer.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
