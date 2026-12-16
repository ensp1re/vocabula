---
name: add-word
description: Add a new word to the Word for it vocabulary, with its data entry and a live before/after demo. Use when someone asks to add, suggest, or contribute a word or term to this repo.
---

# Add a word

A word is worth adding when using it in a prompt changes what an AI builds. Search
`packages/vocabulary/src/terms/` first. If the word or a close synonym is there, stop and say so.

## 1. Data entry

Create `packages/vocabulary/src/terms/<group>/<slug>.ts`.

- `<group>` is a category slug from `src/categories/categories.ts`: `game-feel`, `interface`,
  `visual-design`, `motion`, `responsiveness`, `systems`, `performance`, `testing`, `code-design` or `shipping`. If none fits, ask the maintainer before you add a group.
- `<slug>` is kebab-case, for example `coyote-time`. It must equal the `slug` field.

Copy the shape of `terms/game-feel/hitstop.ts`. The type is in `src/types/term.ts`.

- `definition`: one or two plain sentences, correct in the field's real meaning.
- `prompt.before`: the vague request a person types without the word.
- `prompt.after`: the same request with the word, plus the concrete details (numbers, names).
  It must contain the exact word (a test checks this), because the site marks it.
- `effect`: what the AI does differently. Start with "The AI".
- `source`: only if the word came from a public post. Use the real URL. Never invent one.

Write for readers with English as a second language: short sentences, common words, real
numbers, no hype words, no em dashes.

Register the word in `packages/vocabulary/src/terms/index.ts`: import it and add it to
`allTerms`. `npm test` fails until you do.

## 2. Demo

Create `apps/web/features/demos/words/<slug>/demo.tsx` and `demo.module.css` in the same
folder. The site finds the folder by name, so there is nothing to register.
Copy the pattern of `words/hitstop/`.

- `demo.tsx` exports `Before` and `After`, with no props.
- The root element is `position: absolute; inset: 0`. The stage is 4:3 and 280 to 460 px wide.
- Before and After show the same scene and differ only in what the word changes.
- The point is visible without a click: loop every 3 to 8 s, the same length on both sides.
  Use `useLoop` from `features/demos/hooks/use-loop.ts` for timing.
- Use theme variables (`--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--good`, `--bad`).
- Text in the demo is short and in sentence case. Monospace only for code or an in-game display.
- No images, external assets, or new packages.

A word without a demo still works (the page asks for a demo), so a data-only PR is fine.

## 3. Check

```bash
npm test
npm run typecheck
npm run build
```

Then run `npm run dev`, open `http://localhost:3000/words/<slug>`, and look at both demos
at desktop width and at 375 px, in light and dark theme.
