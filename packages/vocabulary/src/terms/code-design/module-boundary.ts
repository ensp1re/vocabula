import type { Term } from '../../types/term.ts';

export default {
  slug: 'module-boundary',
  term: 'Module boundary',
  category: 'Code design',
  definition:
    'A rule about which parts of the code may use which other parts. For example, the UI may use the API, but not the database.',
  prompt: {
    before: "Show the user's orders on the dashboard.",
    after:
      "Show the user's orders on the dashboard and respect the module boundary: UI code may import only from api, and api may import only from db. The dashboard must call getOrders in api, never db. Add a check that fails on any other import.",
  },
  effect:
    'The AI calls through the allowed layer and adds a check for the rule. A direct import from the wrong layer now fails the check.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
