import type { Term } from '../../types/term.ts';

export default {
  slug: 'circuit-breaker',
  term: 'Circuit breaker',
  category: 'Systems',
  definition:
    'A guard around a call to another service. After several failures it stops sending calls for a while and fails at once. Later it sends one test call to see if the service is back.',
  prompt: {
    before: 'The payment provider is down and my checkout pages hang. Fix it.',
    after:
      'Add a circuit breaker around the payment provider call. After 5 failures in a row, open it: fail at once with the message "Payments are down, try again soon" and send no calls. After 30 seconds, send one test request. If it works, close the breaker.',
  },
  effect:
    'The AI wraps the call in a small state machine: closed, open, and half open (one test call). Users see a clear error at once, and the provider gets time to recover.',
} satisfies Term;
