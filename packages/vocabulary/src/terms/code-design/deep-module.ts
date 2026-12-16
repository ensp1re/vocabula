import type { Term } from '../../types/term.ts';

export default {
  slug: 'deep-module',
  term: 'Deep module',
  category: 'Code design',
  definition:
    'A part of the code that is simple to use but does a lot inside. The caller makes one simple call and does not need to know the steps behind it.',
  prompt: {
    before: 'Add file upload to the profile page.',
    after:
      'Build upload as a deep module. Callers make one call, upload(file), and get back a URL or an error. Hide the validation, the resize to 1024 px, the signing, the send, the 3 retries, and the logging inside it. No caller may run these steps itself.',
  },
  effect:
    'The AI puts all the steps in one place behind one function. A caller cannot run them in the wrong order or forget one.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
