import type { Term } from '../../types/term.ts';

export default {
  slug: 'fitts-law',
  term: "Fitts's law",
  category: 'Interface',
  definition:
    "The time to reach a target depends on how far it is and how big it is. Big targets that are close to the cursor are fast to hit. Small targets that are far away are slow.",
  prompt: {
    before: "Add a Save link to the form.",
    after:
      "Add a Save control that follows Fitts's law: make it a button at least 120 px wide, and put it right under the last field, where the cursor already is. Do not use a small text link in the far corner.",
  },
  effect:
    "The AI makes the main action large and puts it near where the user is already working. It stops using small links in far corners.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
