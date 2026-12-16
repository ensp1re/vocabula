import type { Term } from '../../types/term.ts';

export default {
  slug: 'inline-validation',
  term: "Inline validation",
  category: 'Interface',
  definition:
    "Check each form field as soon as the user leaves it, and show the result next to that field. People fix a mistake at once, not after they press Submit.",
  prompt: {
    before: "Make a sign-up form that checks the input.",
    after:
      "Build the sign-up form with inline validation: when the user leaves a field, show a green check if it is valid, or a short message under it, like \"Use 8 or more characters\". Do not wait for Submit.",
  },
  effect:
    "The AI checks each field when the user leaves it and puts the message next to the field. Errors are not saved for the end and not grouped at the top.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
