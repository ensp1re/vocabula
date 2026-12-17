import type { Term } from '../../types/term.ts';

export default {
  slug: 'leading',
  term: 'Leading',
  category: 'Visual design',
  definition:
    'The space between lines of text, measured from the baseline (the line the letters sit on) of one line to the baseline of the next. In CSS you set it with line-height.',
  prompt: {
    before: 'The lines in the care guide look squashed together. Fix it.',
    after:
      'Set the leading of the care guide to 1.5: line-height 1.5 on the 12 px body text, so the lines sit 18 px apart. Use about 1.2 for headings. Write line-height as a number without a unit, so it follows the font size.',
  },
  effect:
    'The AI sets line-height as a plain number, such as 1.5 for body text and about 1.2 for headings, instead of the browser default. Letters that reach up or down no longer touch the line next to them.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
