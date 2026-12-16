# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who builds or changes things with AI: people who ask Claude Code, Cursor, or a chat
model to make an app, a game, or a page. Most are not designers or engineers and do not know
the names for what they want. Many read English as a second language. The owner is one of
these users and learns from the site too.

## Product Purpose

A list of words that change what AI builds. Each word shows the same request without the word
and with it, and a live demo of both results side by side, so a reader sees the difference
before they use the word. Success: a reader finds a word, understands it in under a minute,
and copies a better prompt.

## Positioning

Every word has a working before/after demo, not only a definition. The list is open source and
grows through pull requests that the owner reviews.

## Operating Context

Readers arrive from a shared link (often on X) to one word, or browse the list to learn. They
read on phones as often as on desktops. They copy the improved prompt into their AI tool.
Contributors add a word as a data file plus an optional demo, through a pull request.

## Capabilities and Constraints

- Monorepo: `packages/vocabulary` (typed word data, no UI) and `apps/web` (Next.js site).
- Static site; no accounts, no backend.
- Words have: term, category, plain definition, prompt without/with the word, what changes,
  optional public source link, optional live demo.
- The name "Word for it" is temporary; a rebrand is planned. The repo is private for now.
- License: MIT.

## Brand Commitments

- Voice: casual, simple, clear English for second-language readers. Short sentences, common
  words. No AI-sounding words, no hype.
- Useful before pretty: the site is a reference tool, not a showcase.
- Light and dark themes with a switch.

## Evidence on Hand

- 143 words with demos in `apps/web` and `packages/vocabulary`.
- Source posts on X linked from each word's data. No testimonials, users, or usage numbers
  exist; do not invent them.

## Product Principles

1. Show, then tell: the demo carries the meaning, the text supports it.
2. One minute per word: a reader gets the idea and a usable prompt fast.
3. Plain words for every reader, exact enough for an engineer.
4. Easy to add a word: the contribution path stays short and checked by CI.

## Accessibility & Inclusion

Readers with English as a second language. Respect reduced motion. Works from 320 px phones to
wide desktops.
