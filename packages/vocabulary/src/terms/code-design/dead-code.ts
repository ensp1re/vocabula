import type { Term } from '../../types/term.ts';

export default {
  slug: 'dead-code',
  term: 'Dead code',
  category: 'Code design',
  definition:
    'Code that nothing uses any more. It stays in the files, so people and AI read it and may copy it.',
  prompt: {
    before: 'Add a date label to the report page.',
    after:
      'Delete the dead code first: remove formatDateOld from utils.ts, because nothing calls it. Then add the date label to the report page with formatDate. Check that no file still imports the old helper.',
  },
  effect:
    'The AI removes unused code before it builds. The old pattern is gone, so it copies the one that is left.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
