import { lazy, type ComponentType } from 'react';

interface DemoModule {
  Before: ComponentType;
  After: ComponentType;
}

// Every features/demos/words/<slug>/demo.tsx is found by its folder name and loaded only when shown.
const loaders = import.meta.glob<DemoModule>('../words/*/demo.tsx');
const cache = new Map<string, DemoModule>();

export function getDemo(slug: string): DemoModule | undefined {
  const load = loaders[`../words/${slug}/demo.tsx`];
  if (!load) return undefined;
  if (!cache.has(slug)) {
    cache.set(slug, {
      Before: lazy(() => load().then((m) => ({ default: m.Before }))),
      After: lazy(() => load().then((m) => ({ default: m.After }))),
    });
  }
  return cache.get(slug);
}
