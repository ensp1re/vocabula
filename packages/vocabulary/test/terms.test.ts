import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { terms, categories, categorySlug, getNeighbors } from '../src/index.ts';

const termsDir = new URL('../src/terms/', import.meta.url);
const files = readdirSync(termsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .flatMap((d) => readdirSync(new URL(`${d.name}/`, termsDir)).map((f) => `${d.name}/${f.replace(/\.ts$/, '')}`));

test('every word file is registered in src/terms/index.ts', () => {
  assert.deepEqual(terms.map((t) => `${categorySlug(t.category)}/${t.slug}`).sort(), files.sort());
});

test('every category folder is a known category', () => {
  const known = categories.map((c) => c.slug as string);
  for (const file of files) assert.ok(known.includes(file.split('/')[0]), file);
});

test('slugs are unique', () => {
  assert.equal(new Set(terms.map((t) => t.slug)).size, terms.length);
});

test('previous and next wrap around the list', () => {
  assert.equal(getNeighbors(terms[0].slug).previous, terms.at(-1));
  assert.equal(getNeighbors(terms.at(-1)!.slug).next, terms[0]);
});

for (const t of terms) {
  test(t.slug, () => {
    assert.match(t.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const field of [t.term, t.definition, t.prompt.before, t.prompt.after, t.effect]) {
      assert.ok(field.trim().length > 0);
    }
    assert.notEqual(t.prompt.before, t.prompt.after);
    // The site marks the word inside the better prompt, so the prompt must use the exact word.
    assert.ok(t.prompt.after.toLowerCase().includes(t.term.toLowerCase()), `prompt.after must contain "${t.term}"`);
    if (t.source) assert.match(t.source.url, /^https:\/\//);
  });
}
