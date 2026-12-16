import type { Term } from '../../types/term.ts';

export default {
  slug: 'sensible-defaults',
  term: 'Sensible defaults',
  category: 'Interface',
  definition:
    'Start a form with the most likely answer already filled in, so most people only check it and go on. A good default comes from the clock, the place, or the person’s past choices.',
  prompt: {
    before: 'Make the new meeting form faster to fill.',
    after:
      'Use sensible defaults in the new meeting form. Fill in the next free half hour for the date and time, 30 minutes for the length, and the user’s own time zone. The user can still change every field.',
  },
  effect:
    'The AI fills each field with a likely value from the clock, the calendar, and the user’s settings. Most people only press Create.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
