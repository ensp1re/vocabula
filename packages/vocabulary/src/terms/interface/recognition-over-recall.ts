import type { Term } from '../../types/term.ts';

export default {
  slug: 'recognition-over-recall',
  term: "Recognition over recall",
  category: 'Interface',
  definition:
    "It is easier to pick a thing you can see than to remember it. Show the options on screen. Do not make people type from memory.",
  prompt: {
    before: "Add a field where the user types the product code to reorder.",
    after:
      "Build the reorder form with recognition over recall: list the last 3 items the user ordered, each with its name and code, and let the user tap one. Do not ask them to type a product code from memory.",
  },
  effect:
    "The AI replaces the empty field with a list of recent choices. People pick what they see, so they make fewer mistakes.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
