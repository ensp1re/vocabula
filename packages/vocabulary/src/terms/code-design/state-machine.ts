import type { Term } from '../../types/term.ts';

export default {
  slug: 'state-machine',
  term: 'State machine',
  category: 'Code design',
  definition:
    'A list of every state a thing can be in, and the events that move it from one state to the next. An event that is not allowed in the current state does nothing.',
  prompt: {
    before: 'People sometimes get charged twice. Fix the pay button.',
    after:
      'Write checkout as a state machine with the states idle, paying, paid, and failed. Pay is allowed only in idle and failed, so a second click while paying does nothing. Keep all states and allowed events in one table.',
  },
  effect:
    'The AI puts the allowed moves in one place instead of if checks spread across click handlers. A double click or an event in the wrong order has nowhere to go.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2118416074601545968' },
} satisfies Term;
