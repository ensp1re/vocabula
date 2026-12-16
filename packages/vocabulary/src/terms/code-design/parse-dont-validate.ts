import type { Term } from '../../types/term.ts';

export default {
  slug: 'parse-dont-validate',
  term: "Parse, don't validate",
  category: 'Code design',
  definition:
    'Turn raw input into a specific type once, at the edge of the program, where input comes in. After that, the other functions take only that type, so they never check again and bad input cannot get in.',
  prompt: {
    before: 'Add email checking to the signup form.',
    after:
      "Parse, don't validate: parse the email once where it comes in, into an Email type. Make save, send, and every other function take only Email, never a plain string. Then the signup form and the CSV import cannot save a bad address, because it is a type error.",
  },
  effect:
    'The AI makes the check return a new type, and uses that type in later functions. A path that skips the check is now a type error, not a bad address in the database.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
