import type { Term } from '../../types/term.ts';

export default {
  slug: 'empty-state',
  term: "Empty state",
  category: 'Interface',
  definition:
    "What a screen shows when it has no data yet, for example a new account with no projects. A good one says why it is empty and what to do next.",
  prompt: {
    before: "Make a projects page with a table of projects.",
    after:
      "Build the projects page, and design the empty state: when there are no projects, hide the table header and show a short message, \"No projects yet\", and one button, \"Create your first project\".",
  },
  effect:
    "The AI adds a screen for the zero-data case. It shows a message and one clear next step, not a blank area.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
