import type { Term } from '../../types/term.ts';

export default {
  slug: 'differential-testing',
  term: 'Differential testing',
  category: 'Testing',
  definition:
    'A way to test by running two versions of a program, or two programs that should act the same, on the same inputs. Then you compare the outputs. Any difference shows a bug in one of them.',
  prompt: {
    before: 'Test the new markdown converter.',
    after:
      'Test the new markdown converter with differential testing: run the old and the new version on the same 1,000 sample documents and compare the HTML they make. List every document where the two outputs are different.',
  },
  effect:
    'The AI uses the old version as the answer key and compares both outputs on many inputs. It lists each difference for you to review, so a change that nobody planned is not missed.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
