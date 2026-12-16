import type { Term } from '../../types/term.ts';

export default {
  slug: 'feature-flag',
  term: 'Feature flag',
  category: 'Shipping',
  definition:
    'An on and off switch for one feature that you can flip while the app runs, with no new release. You can also turn it on for only some users.',
  prompt: {
    before: 'Ship the new checkout page.',
    after:
      'Ship the new checkout page behind a feature flag called new_checkout, off by default. Keep the old page working, read the flag on each page load, and let us turn it on for staff first, then for everyone, from the admin panel.',
  },
  effect:
    'The AI keeps the old and new paths side by side and checks the switch while the app runs. If the new page breaks, you turn it off in seconds instead of waiting for a fix and a new release.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
