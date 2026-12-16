import type { Term } from '../../types/term.ts';

export default {
  slug: 'expand-and-contract',
  term: 'Expand and contract',
  category: 'Shipping',
  definition:
    'A way to change a database in safe steps. First add the new column next to the old one (expand), move the code and data over, then remove the old column (contract).',
  prompt: {
    before: 'Rename the name column in the users table to full_name.',
    after:
      'Rename name to full_name with expand and contract: add full_name, write to both columns, copy the old data, switch reads to full_name, then remove name in a later deploy. The old app version must keep working at every step.',
  },
  effect:
    'The AI splits one risky change into small steps that each ship alone. App versions that run at the same time during a deploy both keep working.',
} satisfies Term;
