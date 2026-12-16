---
name: add-component
description: Add or change a UI component in the Word for it web app (apps/web), in the right folder, with tokens, a matching skeleton, and checks for layout shift and mobile. Use when building a new component, page section, or route, or when moving or restyling one.
---

# Add a component

## 1. Look first

Search `apps/web/shared/components/` and the feature's `components/` folder. If a component
does most of the job (`Button`, `Kbd`, `Skeleton`, `CopyButton`, `Icon`, `DemoStage`, `DemoCard`), use it or
extend it. Do not make a second one.

## 2. Pick the folder

- Used by one feature: `apps/web/features/<feature>/components/<name>/`.
- Used by two or more features: `apps/web/shared/components/ui/<name>/` for small parts,
  `shared/components/layout/<name>/` for page frame parts.
- A new feature (a new kind of page or tool): `apps/web/features/<feature>/` with
  `components/`, and `hooks/` or `utils/` only when needed.
- Routes in `apps/web/app/` only put components together. Logic and markup go in features.

The folder holds `Name.tsx` (PascalCase) and `name.module.css` (kebab-case). Helpers that are
plain functions go in `utils/<name>.ts` with a `<name>.test.ts` next to them.

## 3. Write it

- Server component by default. Add `'use client'` only for state, effects, or browser APIs.
- Import with `@/...`. Words come from `@word-for-it/vocabulary`.
- Style with a CSS module and the tokens in `shared/styles/tokens.css` (`--bg`, `--surface`,
  `--ink`, `--ink-2`, `--muted`, `--line`, `--brand`, `--radius`, `--gutter`, and the rest).
  `--brand` is the site's own color. `--accent` is the app blue that demos simulate.
  New colors go into `tokens.css` as `light-dark(light, dark)` pairs, never into the module.
- Type: `--font-serif` (Newsreader) for words and headings, `--font-sans` (Atkinson
  Hyperlegible Next) for everything else, `--font-mono` only for code.
- Everything clickable has `cursor: pointer`, a hover state, and a visible `:focus-visible` ring.
- Icon-only buttons have an `aria-label`. Form fields have a visible label or an `sr-only` one.
- Motion uses `var(--ease-out)`, stays under 300 ms, and stops under `prefers-reduced-motion`.
- Text: short, plain, sentence case. No eyebrow labels above headings, no arrows after link
  text (except `↗` for links that leave the site), no emoji as icons, no em dashes.

## 4. Loading state

If the component waits for data or code, give it a skeleton built from `Skeleton` and the
same CSS module classes as the real component, so the skeleton has the same size at every
width. See `features/word/components/skeletons/WordSkeleton.tsx`.

## 5. Check

```bash
npm test
npm run typecheck
npm run build
```

Then run `npm run dev` and check the page:

- at 320, 390, 768, 1024 and 1440 px: no sideways scroll, nothing cut off;
- in light and dark theme;
- with the keyboard only: you can reach and use every control;
- nothing moves when the component loads, when a dialog opens, or when the scrollbar
  shows or hides.
