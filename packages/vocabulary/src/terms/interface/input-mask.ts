import type { Term } from '../../types/term.ts';

export default {
  slug: 'input-mask',
  term: 'Input mask',
  category: 'Interface',
  definition:
    'A text field that shows its format and adds the spaces or slashes for you while you type. A card expiry field shows "MM / YY" and turns 1225 into 12 / 25.',
  prompt: {
    before: 'Make the card expiry field less confusing.',
    after:
      'Add an input mask to the card expiry field. Show "MM / YY" as the placeholder, accept digits only, add " / " after the month while the user types, and stop at 4 digits, so 1225 becomes 12 / 25.',
  },
  effect:
    'The AI adds a formatter that runs on every key press and shows the pattern in the field. The user cannot type a wrong shape.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
