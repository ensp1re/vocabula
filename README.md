<div align="center">

# Word for it

**Words that change what AI builds.**

Each word has a plain meaning, the same prompt without and with the word,
and a live demo of both results side by side.

[Add a word](CONTRIBUTING.md) · [Suggest a word](https://github.com/ensp1re/word-for-it/issues/new?template=suggest-a-word.yml) · [MIT license](LICENSE)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/word-page-dark.png">
  <img alt="The Diegetic UI page: the meaning, then two live demos side by side, without the word (a health bar on top of the screen) and with it (a health light on the suit)" src=".github/assets/word-page-light.png" width="860">
</picture>

</div>

## Why

You can only ask for what you can name. "Make the sword hit feel stronger" can mean many
things. "Add hitstop: freeze both characters for 90 ms on contact" says exactly what you
want. This site collects words like that, so you can learn them and use them in your prompts.

## What is inside

| | |
|---|---|
| **143 words** | In 10 groups: game feel, interface, visual design, motion, responsiveness, systems, performance, testing, code design, shipping. |
| **A live demo for each** | Without the word on the left, with the word on the right. |
| **Prompts you can copy** | The vague prompt and the better one, with the word marked. |
| **Search** | Press <kbd>⌘</kbd> <kbd>K</kbd> (<kbd>Ctrl</kbd> <kbd>K</kbd> on Windows) or <kbd>/</kbd> on any page. |
| **Light and dark theme** | Follows your system. You can switch it in the header. |

## Run it on your computer

You need [Node.js](https://nodejs.org) 26 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add a word

You do not need to write code to suggest a word.
[Open an issue](https://github.com/ensp1re/word-for-it/issues/new?template=suggest-a-word.yml)
with the word, what it means, and where you saw it.

To add the word yourself, read [CONTRIBUTING.md](CONTRIBUTING.md). In short:

1. Add `packages/vocabulary/src/terms/<group>/<slug>.ts` and list it in `terms/index.ts`.
2. Add a demo in `apps/web/features/demos/words/<slug>/`. A demo is optional.
3. Run `npm test`, `npm run typecheck` and `npm run build`, then open a pull request.

## Use the words in your own tools

The words are typed data with no React in them:

```ts
import { terms, getTerm } from '@word-for-it/vocabulary';

getTerm('hitstop')?.prompt.after;
```

## Project layout

```
packages/vocabulary    the words as data, with tests
apps/web               the Next.js site
  app/                 routes
  features/            one folder per feature (glossary, word, demos, search, theme)
  shared/              code that two or more features use
```

[AGENTS.md](AGENTS.md) has the full rules for the folders and the code style.

## License

[MIT](LICENSE)
