# Physics Workshop: "Build the Suit"

A small static web experience that turns George Gamow's *The Great Physicists from Galileo to Einstein* into an inventor's-workshop game for a teenager on an iPad. Each of the book's 8 chapters is a suit part; each part is a "holo-file" with a short comic, one toy, and gamer-style patch notes.

**Live:** https://albucur.github.io/physics-workshop/
**Status:** hub, Chapter I (all four holo-files I.1 to I.4, each with a painted comic, one toy and patch notes) and two Chapter I Lab Archive records are playable. Chapters II to VIII are planned and need the next part of the book (Kindle sign-in by the owner). Cast: Avram + his lab assistant Vera.

## Read these first (in order)
1. [`docs/HANDOVER.md`](docs/HANDOVER.md) (v2, 2026-12-10): everything a new bot needs, starting with a "first 30 minutes" quick start: concept, owner decisions, exact current state, data model, cast and voice guide, art pointers, file map, how to get the book text, deploy and account migration, next steps, lessons.
1b. [`docs/SCRIPT-PIPELINE.md`](docs/SCRIPT-PIPELINE.md) (book to chapters method) and [`docs/STYLE-FINGERPRINT.md`](docs/STYLE-FINGERPRINT.md) (art style, refs, prompts).
2. [`docs/CHAPTER-PLANS.md`](docs/CHAPTER-PLANS.md): story beats, the one toy, and patch-note drafts for all 8 chapters.
3. [`docs/SOURCE-OUTLINE.md`](docs/SOURCE-OUTLINE.md): our own condensed outline of the book (not book text).
4. [`tools/PROMPTS_V2.md`](tools/PROMPTS_V2.md) (I.1 and model sheets) and [`tools/PROMPTS_V3.md`](tools/PROMPTS_V3.md) (I.2 to I.4 and the archive): the image prompts.

## Run locally
No build step. `python3 -m http.server 8000` in this folder, then open http://localhost:8000/.
Tests + screenshots: `python3 tools/test_headless.py` (needs playwright + Chrome; see HANDOVER).

## Rules of the repo
- Public repo. Anything derived from the book is **paraphrased in our own words**, never quoted at length.
- No third-party brands, logos or trademarked names in the UI or art. The workshop look is original.
- Plain HTML/CSS/JS, no CDNs, works offline after first load.
