import { terms } from '@word-for-it/vocabulary';
import { site } from '@/shared/config/site';

export const dynamic = 'force-static';

// A plain-text index for AI tools: every word, its meaning, and the better prompt.
export function GET() {
  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Words',
    '',
    ...terms.map((t) => `- [${t.term}](${site.url}/words/${t.slug}): ${t.definition} Prompt: "${t.prompt.after}"`),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
