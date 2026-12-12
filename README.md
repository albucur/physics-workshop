# Physics Workshop: "Build the Suit"

A static web game for an iPad (Safari) that turns George Gamow's *The Great Physicists from Galileo to Einstein* into an inventor's-lab adventure. Avram (14) builds a red-and-silver suit; each of the book's 8 chapters unlocks a part. His lab assistant VERA keeps him honest. Every lesson has a comic **STORY**, a challenging **TOY**, the **SOURCE CODE** (the real laws, as a vault of cards), a **FIELD TEST**, and **PATCH NOTES**. Chapter III also has the **VERA ASKS** checkride.

**Live:** https://albucur.github.io/physics-workshop/index.html (GitHub Pages, from `main`)
**Repo:** https://github.com/albucur/physics-workshop (public)
**State:** v18 live. Chapters **I to V** are complete; VI to VIII are scripted (`docs/plans/`) and not built. Not yet tested on a real iPad.

## New bot? Start here (zero context needed)
1. Read **[`docs/HANDOVER.md`](docs/HANDOVER.md)** first, all of it: what the project is, the standing rules, the architecture and file map, how to build a chapter, tests, the publish procedure, the roadmap.
2. Then **[`STATUS.md`](STATUS.md)**: what is live right now, the owner's iPad test checklist, open questions and decisions.
3. Then **[`PATCH-LIST.md`](PATCH-LIST.md)** (known issues) and **[`CHANGES.md`](CHANGES.md)** (per-version changes).
4. To write a new VERA ASKS checkride, read **[`docs/VERA-ASKS-AUTHORING.md`](docs/VERA-ASKS-AUTHORING.md)** (the owner's authoring rules, tier by tier, with the Chapter III examples).
4. Run it and look: `python3 -m http.server 8000` in this folder, open http://localhost:8000/. Run the tests: `pip install playwright`, Chrome at `/usr/bin/google-chrome`, then `python3 tools/test_vera.py` etc. (HANDOVER section 14).

Hard rules in one line each (the full list is HANDOVER section 3): paraphrase the book only · brands are a soft rule (keep them out) · Vera is dry, teen-appropriate, never romantic · lab art passes both Avram refs in `refs/` · anything outside the book is marked BONUS · no credentials in any file (only the admin password HASH is in code) · calculus only in DEEP CODE · iPad Safari landscape-first · never push to `main` without the owner's OK · keep only the last one or two backup branches.

## Repository layout
| Path | What |
|---|---|
| `index.html`, `sw.js` | Hub (the suit wall, tiles, intro, save/restore) and the offline service worker (`pw-vNN`) |
| `chapters/chN/` | Chapter pickers and lessons `fK/` (`story.js`, `toys.js`, `field.js`); `ch3/vera.html` + `vera-data.js` = VERA ASKS |
| `assets/js`, `assets/css` | Engine, store (`PW_STORE`), SOURCE CODE vault and data, VERA ASKS engine and config, intro, save code, Professor Mode |
| `assets/art`, `assets/audio`, `assets/vendor/katex` | Images (per chapter, `intro/`, `vera/`), intro audio, KaTeX |
| `archive/` | Lab Archive (records, reader) |
| `source/`, `admin/` | The SOURCE CODE vault page; the Professor Mode console |
| `refs/` | Reference images (the canonical Avram likenesses, style swatch). **Keep.** |
| `art-sources/` | Original character and Chapter I source sheets |
| `docs/HANDOVER.md` | **The onboarding doc.** Plus `CHAPTER-PLANS`, `SCRIPT-PIPELINE`, `STYLE-FINGERPRINT`, `SOURCE-OUTLINE` (method and history) |
| `docs/VERA-ASKS-AUTHORING.md` | How to write a VERA ASKS checkride to the owner's taste (rules, tiers, traps, formats, schema, process) |
| `docs/plans/` | All planning scripts: `ch2` to `ch8-script.md`, `SUIT-PLAN`, `SOURCE-CODE`, `GEO`, `ADMIN-MODE`, `INTRO-AND-SAVE`, `VERA-ASKS-ch3-*`, `stretch/` |
| `docs/source-notes/`, `docs/style/` | Paraphrased book notes (Chapter I; II to VIII on `book-notes`); swatches and model sheets |
| `tools/` | Tests (`test_*.py`), image prompts (`prompts-chN/`, `PROMPTS*.md`), art sheets (`sheets/`), `crop_sheet.py`, `overflow.js`, chapter generators (`gen/`) |
| `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` | Live state and the test checklist; known issues; per-version changes |

## Branch map
| Branch | Meaning |
|---|---|
| `main` | The live site. Pages builds from here. Push only with the owner's OK, after a backup branch exists. |
| `book-notes` | Paraphrased book notes (`docs/source-notes/ch1..ch8`) and script backups (`docs/content-scripts/`), plus a mirror of `docs/STATUS.md`. Not the site. |
| `backup/main-<sha>` | The site just before a publish. Before each publish, create `backup/main-<sha>`, then keep only the previous one or two and prune the older ones. Kept now: `backup/main-c73622c` and `backup/main-b23f8d5`. |

## Rules of the repo
- Public repo: everything derived from the book is paraphrased in our own words, never quoted at length.
- No credentials, tokens, vault ids or personal emails in any file; the grep in HANDOVER 15.1 must stay clean.
- Plain HTML/CSS/JS, no build step, no CDNs, works offline after the first load.
