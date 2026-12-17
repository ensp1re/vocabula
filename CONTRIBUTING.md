# Add a word

Thank you for helping. This page tells you how to add a word with a pull request.

If you only want to suggest a word, you do not need any of this.
[Open an issue](https://github.com/ensp1re/vocabula/issues/new?template=suggest-a-word.yml)
and a maintainer will add it.

## Is the word a good fit?

Add a word when all of these are true:

- Using the word in a prompt changes what an AI builds.
- The word has one clear meaning in its field.
- The difference is easy to show in a small demo, or easy to explain in one sentence.
- The word is not on the site yet, and no close synonym is.

## 1. Set up

You need [Node.js](https://nodejs.org) 26 or newer.

```bash
git clone https://github.com/ensp1re/vocabula.git
cd vocabula
npm install
npm test
```

## 2. Add the word

Create `packages/vocabulary/src/terms/<group>/<slug>.ts`.

- `<group>` is one of `game-feel`, `interface`, `visual-design`, `motion`, `responsiveness`, `systems`,
  `performance`, `testing`, `code-design`, `shipping`.
- `<slug>` is the word in lowercase with dashes, for example `coyote-time`.

Copy an existing file, for example `terms/game-feel/hitstop.ts`, and change the fields:

| Field | What to write |
|---|---|
| `definition` | One or two short sentences. What the word means, in plain words. |
| `prompt.before` | The vague request a person types when they do not know the word. |
| `prompt.after` | The same request with the word and the concrete details. Use the exact word, so the site can mark it. |
| `effect` | What the AI does differently when the prompt has the word. Start with "The AI". |
| `source` | Optional. The public post where the word came from, with its real URL. |

Then import the file in `packages/vocabulary/src/terms/index.ts` and add it to `allTerms`.
The test fails if you forget this step.

### How to write

Many readers speak English as a second language, and many are not programmers.

- Use short sentences and common words.
- Give real numbers ("about 100 ms"), not words like "fast" or "smooth".
- Do not use hype words ("seamless", "powerful", "magic").
- Do not use em dashes. Use a period or a comma.

## 3. Add a demo (optional)

A word without a demo still works. The page then shows a link that asks for one.

Create a folder `apps/web/features/demos/words/<slug>/` with two files:

- `demo.tsx` exports two components, `Before` and `After`, with no props.
- `demo.module.css` holds the styles for both.

The site finds the folder by its name. You do not need to register it.
Copy `words/hitstop/` to start.

Rules for a demo:

- The root element is `position: absolute; inset: 0`. The stage is 4:3 and 280 to 460 px wide.
- `Before` and `After` show the same scene. Only the thing the word changes is different.
- The difference is visible without a click. Loop every 3 to 8 seconds, the same length on
  both sides. `features/demos/hooks/use-loop.ts` gives you the time in the loop.
- Use the theme colors (`--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--good`,
  `--bad`), so the demo works in light and dark.
- No images, no files from other sites, no new packages.

## 4. Check your work

```bash
npm test
npm run typecheck
npm run build
```

Then run `npm run dev` and open `http://localhost:3000/words/<slug>`. Look at the page:

- at desktop width and at phone width (375 px),
- in the light theme and the dark theme.

## 5. Open the pull request

Fill in the template. Add a short screen recording or screenshot of the demo if you can.
A maintainer reads the meaning, tries the prompt, and watches the demo before the merge.

What happens next:

- The `check` job runs `npm test`, `npm run typecheck` and `npm run build`. On your first
  pull request here, a maintainer starts the job for you.
- The pull request needs one approval from the maintainer, and every review comment must be
  resolved.
- The merge squashes or rebases your commits, so `main` keeps a straight history.

Please follow the [code of conduct](CODE_OF_CONDUCT.md). To report a security problem, read
[SECURITY.md](SECURITY.md).

## Other changes

For changes to the site itself, read [AGENTS.md](AGENTS.md) first. It explains the folders
and the code rules.
