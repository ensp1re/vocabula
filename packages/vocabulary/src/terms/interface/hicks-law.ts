import type { Term } from '../../types/term.ts';

export default {
  slug: 'hicks-law',
  term: "Hick's law",
  category: 'Interface',
  definition:
    "The more choices you show, the longer people take to decide. Fewer options, or options in clear groups, make the choice faster.",
  prompt: {
    before: "Make a menu with all 14 actions.",
    after:
      "Build the menu with Hick's law in mind: show 4 groups, put the most common action first, and hide the rare ones under \"More\". Never show all 14 actions at the same level.",
  },
  effect:
    "The AI groups the actions and puts the common one first. It hides the rare ones, so people decide faster.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
