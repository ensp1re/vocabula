import type { Term } from '../../types/term.ts';

export default {
  slug: 'blue-green-deployment',
  term: 'Blue-green deployment',
  category: 'Shipping',
  definition:
    'Run two copies of your live system, called blue and green. Put the new version on the idle copy, then switch all traffic to it at once. To undo, switch traffic back.',
  prompt: {
    before: 'Deploy the new version of the site.',
    after:
      'Deploy the new version as a blue-green deployment: start it next to the old version, check that it is healthy, switch all traffic at once, and keep the old version running for 30 minutes so we can switch back in seconds.',
  },
  effect:
    'The AI starts the new version beside the old one instead of updating it in place. It adds a health check, one traffic switch, and a fast way back.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
