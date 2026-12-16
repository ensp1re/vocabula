import type { Term } from '../../types/term.ts';

export default {
  slug: 'interaction-to-next-paint',
  term: 'Interaction to Next Paint',
  category: 'Performance',
  definition:
    'Interaction to Next Paint (INP) is the time from a click, tap, or key press to the next frame the screen draws. Under 200 ms is good. Over 500 ms feels stuck.',
  prompt: {
    before: 'The filter checkboxes feel slow. Fix it.',
    after:
      'Get Interaction to Next Paint under 200 ms on the filter checkboxes: tick the box in the same frame as the click, then filter the 5,000 products after the paint, in small chunks, so the page never freezes.',
  },
  effect:
    'The AI shows the result of the click first and moves the slow work after the paint. The page answers at once, even when the work behind it takes longer.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2096786161981366338' },
} satisfies Term;
