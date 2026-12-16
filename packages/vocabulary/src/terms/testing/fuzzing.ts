import type { Term } from '../../types/term.ts';

export default {
  slug: 'fuzzing',
  term: 'Fuzzing',
  category: 'Testing',
  definition:
    'A way to test code by sending it a huge number of random or broken inputs, to see if it crashes. A computer makes the inputs, so it tries strange cases that a person would not think of.',
  prompt: {
    before: 'Write tests for the name parser.',
    after:
      'Write tests for the name parser, and add fuzzing: send it 10,000 random strings, including empty text, odd letters, and names with 10,000 characters. It must never crash. Print the first input that breaks it.',
  },
  effect:
    'The AI adds a loop that makes thousands of strange inputs, not only a few nice examples. It also prints the exact input that crashed the code, so you can fix it.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
