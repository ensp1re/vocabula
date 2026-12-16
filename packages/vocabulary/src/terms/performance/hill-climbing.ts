import type { Term } from '../../types/term.ts';

export default {
  slug: 'hill-climbing',
  term: 'Hill climbing',
  category: 'Performance',
  definition:
    'A way to improve a number step by step. Make one small change, measure, keep the change only if the number got better, and repeat.',
  prompt: {
    before: 'Make the search page faster.',
    after:
      'Use hill climbing on search page load time: measure it with the benchmark script, try one change at a time, keep it only if the median of 5 runs gets faster, undo it if not, and log every try with its number.',
  },
  effect:
    'The AI measures before it changes anything and tests each change alone. Changes that do not help are undone, so the code does not fill up with "speedups" that do nothing.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
