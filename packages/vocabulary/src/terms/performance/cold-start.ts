import type { Term } from '../../types/term.ts';

export default {
  slug: 'cold-start',
  term: 'Cold start',
  category: 'Performance',
  definition:
    'The first launch of an app, when nothing is in memory or in the cache yet. It is usually the slowest start, and it is the one people remember.',
  prompt: {
    before: 'The notes app takes too long to open. Make it faster.',
    after:
      'Cut the cold start of the notes app: show the window frame (sidebar and top bar) in under 300 ms, load the note list after the frame, and do not load the settings and export code until someone opens them. Measure launch to first usable screen before and after.',
  },
  effect:
    'The AI measures the time from launch to the first usable screen, then shows the frame first and delays code that is not needed at start. It reports the number before and after.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2096786161981366338' },
} satisfies Term;
