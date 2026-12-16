import type { Term } from '../../types/term.ts';

export default {
  slug: 'information-scent',
  term: 'Information scent',
  category: 'Interface',
  definition:
    'The hints that tell people what they will find behind a link or button before they click it: a label, a preview, a count, an icon. Strong scent helps people find things fast. Weak scent makes them guess.',
  prompt: {
    before: 'Make a sidebar menu for my dashboard.',
    after:
      'Build the sidebar with strong information scent: use specific labels like "Invoices" and "Team members", and add a short hint or count under each one, such as "3 unpaid".',
  },
  effect:
    'The AI writes specific labels with hints instead of vague words like "Stuff" or "More". People find the right item on the first try.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
