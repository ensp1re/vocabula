import type { Term } from '../../types/term.ts';

export default {
  slug: 'codemod',
  term: 'Codemod',
  category: 'Code design',
  definition:
    'A small script that rewrites code in many files at once. It works on the structure of the code, not on plain text, so it changes only the real matches.',
  prompt: {
    before: 'Rename getUser to fetchUser everywhere in the project.',
    after:
      'Write a codemod that renames getUser to fetchUser in all 120 files. Work on the structure of the code, not on text, so getUserName and comments stay the same and calls split over two lines are still found. Run it, then show the count of changed calls.',
  },
  effect:
    'The AI writes a script that finds real calls and changes only those. It does not do a blind text replace, which hits similar names and comments and misses split lines.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
