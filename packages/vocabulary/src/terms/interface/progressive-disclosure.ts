import type { Term } from '../../types/term.ts';

export default {
  slug: 'progressive-disclosure',
  term: 'Progressive disclosure',
  category: 'Interface',
  definition:
    'Show only the few options most people need first. Reveal the advanced ones when the user asks for them, for example behind an "Advanced options" row.',
  prompt: {
    before: 'Make a form to export a video with all the settings.',
    after:
      'Build the export form with progressive disclosure: show only format, quality and file name at first. Put codec, bitrate and the other advanced settings behind an "Advanced options" row that expands on click.',
  },
  effect:
    'The AI splits the options into a short main view and a hidden advanced part. The form looks simple for most users, and the advanced options are still one click away.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
