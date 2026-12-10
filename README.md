# Physics Workshop: "Build the Suit"

A small static web experience that turns George Gamow's *The Great Physicists from Galileo to Einstein* into an inventor's-workshop game for a teenager on an iPad. Each of the book's 8 chapters is a suit part; each part is a "holo-file" with a short comic, one toy, and gamer-style patch notes.

**Live:** https://albucur.github.io/physics-workshop/
**Pilot status:** hub + holo-file I (Acoustic Sensors) playable. Chapter I story panels and all painted art are placeholders for now.

## Read these first (in order)
1. [`docs/HANDOVER.md`](docs/HANDOVER.md): everything a new bot needs: audience, concept, art style, file map, how to add a chapter, test, deploy, status, next steps.
2. [`docs/CHAPTER-PLANS.md`](docs/CHAPTER-PLANS.md): story beats, the one toy, and patch-note drafts for all 8 chapters.
3. [`docs/SOURCE-OUTLINE.md`](docs/SOURCE-OUTLINE.md): our own condensed outline of the book (not book text).
4. [`tools/PROMPTS.md`](tools/PROMPTS.md): exact image prompts used so far.

## Run locally
No build step. `python3 -m http.server 8000` in this folder, then open http://localhost:8000/.
Tests + screenshots: `python3 tools/test_headless.py` (needs playwright + Chrome; see HANDOVER).

## Rules of the repo
- Public repo. Anything derived from the book is **paraphrased in our own words**, never quoted at length.
- No third-party brands, logos or trademarked names in the UI or art. The workshop look is original.
- Plain HTML/CSS/JS, no CDNs, works offline after first load.
