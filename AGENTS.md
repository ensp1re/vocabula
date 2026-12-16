# Word for it

A list of words that change what AI builds. Each word has a plain meaning, a prompt without
and with the word, and a live before/after demo.

## Start here

1. `npm install`
2. `npm test` (checks every word entry and the search and text helpers)
3. `npm run typecheck`
4. `npm run dev` and open http://localhost:3000

Before you finish any change, run `npm test`, `npm run typecheck` and `npm run build`.
CI runs the same three on every pull request.

## Layout

```
packages/vocabulary/            the words as typed data. No React, so other tools can import it.
  src/types/term.ts             the Term type
  src/categories/categories.ts  the four groups
  src/terms/<group>/<slug>.ts   one file per word
  src/terms/index.ts            the list of all words (a test checks it matches the files)
  src/queries/terms.ts          sorted list, getTerm, getNeighbors, getRelated
  test/                         node --test

apps/web/                       the Next.js site (App Router)
  app/                          routes only. Pages put feature components together.
  features/<feature>/           code for one feature:
    components/<name>/          Name.tsx + name.module.css
    hooks/  utils/  registry/   only when the feature needs them
  features/demos/words/<slug>/  demo.tsx (exports Before and After) + demo.module.css
  features/demos/components/    DemoStage (the 4:3 box) and DemoCard (a word with its live demo)
  shared/                       code that two or more features use
    components/ui/<name>/       small parts: button, kbd, skeleton, copy-button
    components/layout/<name>/   site header, site footer, page container
    styles/                     tokens.css (colors, sizes) and base.css (reset, focus, scrollbar)
    config/site.ts              site name, URLs
    utils/<topic>/              plain functions with their *.test.ts next to them
```

`apps/web/AGENTS.md` has notes on this Next.js version. Read the docs in
`node_modules/next/dist/docs/` before you use a Next.js API you are not sure about.

## Rules

- **Folders.** One component per folder, with its CSS module next to it. Put code in the
  feature that uses it. Move it to `shared/` only when a second feature needs it. No flat
  folders with many unrelated files.
- **Imports.** Use `@/` for paths inside `apps/web` and `@word-for-it/vocabulary` for the words.
- **Styles.** Plain CSS modules and the tokens in `shared/styles/tokens.css`. No new colors
  outside the tokens. Every color must work in light and dark (`light-dark()`).
- **No layout shift.** The page must not move when the scrollbar shows or hides, a dialog
  opens, a font loads, or a demo loads. Loading states use `Skeleton` in the shape of the real
  content.
- **Mobile.** Check every change at 320, 390, 768, 1024 and 1440 px. No sideways scroll.
- **Text.** Readers are often not programmers and often speak English as a second language.
  Short sentences, common words, no hype, no em dashes. Labels in sentence case.
- **Icons.** Use `shared/components/icons/Icon.tsx`. Add new icons there as Lucide path data.
  No emoji or text symbols as icons.
- **Dependencies.** Do not add a package without asking the maintainer first.

## Skills

- To add a word, follow `.claude/skills/add-word/SKILL.md`.
- To add or change a component, follow `.claude/skills/add-component/SKILL.md`.
