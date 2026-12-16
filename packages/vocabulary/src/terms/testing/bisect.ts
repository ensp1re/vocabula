import type { Term } from '../../types/term.ts';

export default {
  slug: 'bisect',
  term: 'Bisect',
  category: 'Testing',
  definition:
    'Find which commit (one saved change in the code history) broke the app. Test the commit in the middle, then keep the half that holds the bug. Each test cuts the range in half.',
  prompt: {
    before: 'The app worked last week and now it crashes. Find which change broke it.',
    after:
      'The app crashes now, but it worked at commit 1 of 64. Bisect the history: test the middle commit each time, keep the half that has the crash, and stop at the first bad commit. Use git bisect run with the crash test.',
  },
  effect:
    'The AI runs git bisect with a test script, and does not read the commits one by one. It finds the bad commit in 6 steps for 64 commits, not in dozens.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
