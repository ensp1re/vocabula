import type { Term } from '../../types/term.ts';

export default {
  slug: 'forgiving-format',
  term: "Forgiving format",
  category: 'Interface',
  definition:
    "Accept input in any common format, and clean it up for the user. The person should not have to guess the one right way to type it.",
  prompt: {
    before: "Add a phone number field that only accepts digits.",
    after:
      "Make the phone number field a forgiving format: accept \"(555) 123-4567\", \"555-123-4567\" and \"555 123 4567\", remove the extra characters, and show the clean number, 555 123 4567. Show an error only if there are not 10 digits.",
  },
  effect:
    "The AI accepts many ways to type the value and cleans it up in code. It stops rejecting input that a person could read.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
