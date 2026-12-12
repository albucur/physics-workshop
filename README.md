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
5. For any authoring work, read the owner's **authoring pack**: the rules ledger **[`docs/OWNER-RULES-LEDGER.md`](docs/OWNER-RULES-LEDGER.md)** and the guides in `docs/authoring/` (listed below), alongside the VERA ASKS guide.
6. Run it and look: `python3 -m http.server 8000` in this folder, open http://localhost:8000/. Run the tests: `pip install playwright`, Chrome at `/usr/bin/google-chrome`, then `python3 tools/test_vera.py` etc. (HANDOVER section 14).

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
| `docs/OWNER-RULES-LEDGER.md` | Owner rules ledger: every recoverable owner instruction (t1–t78) with status and where it is documented; appendix with the audit gaps |
| `docs/authoring/MATH-POPUPS.md` | Math pop-ups: MATH TOOLs (sin, cos, tan, ln, vector), OPS rows, the auto-attach rule, how to add one |
| `docs/authoring/SOURCE-CODE-CARDS.md` | SOURCE CODE cards: schema, tone, DEPRECATED cards, LITE / DEEP CODE, unlock rules, per-card checklist |
| `docs/authoring/CHAPTER-FROM-GAMOW.md` | Writing a chapter from the book: pipeline, story, toys, Field Tests, stretch lessons, OVERDRIVE, chapter wrap, milestones |
| `docs/authoring/GEO.md` | Geo (Gamow's hologram): owner decisions, writing rules, adding him in later chapters, build checklist |
| `docs/authoring/ART-AND-CHARACTERS.md` | Art and characters: style, suit, locked characters, lab vs historical sheets, workflow, video rules |
| `docs/authoring/UI-AND-PLATFORM.md` | iPad and UI: platform, fonts, tabs, intro, save model, Professor Mode, UI checklist |
| `docs/authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md` | Patch notes format and numbering; Lab Archive record types, unlocks, cross-chapter payoffs |
| `docs/authoring/OWNER-WORKING-STYLE.md` | How the owner likes to work: milestones, backups and pruning, no partial publishes, pings, status file, platform hygiene |
| `docs/plans/` | All planning scripts: `ch2` to `ch8-script.md`, `SUIT-PLAN`, `SOURCE-CODE`, `GEO`, `ADMIN-MODE`, `INTRO-AND-SAVE`, `VERA-ASKS-ch3-*`, `stretch/` |
| `docs/source-notes/`, `docs/style/` | Paraphrased book notes (Chapter I; II to VIII on `book-notes`); swatches and model sheets |
| `tools/` | Tests (`test_*.py`), image prompts (`prompts-chN/`, `PROMPTS*.md`), art sheets (`sheets/`), `crop_sheet.py`, `overflow.js`, chapter generators (`gen/`) |
| `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` | Live state and the test checklist; known issues; per-version changes |

## Branch map
| Branch | Meaning |
|---|---|
| `main` | The live site. Pages builds from here. Push only with the owner's OK, after a backup branch exists. |
| `book-notes` | Paraphrased book notes (`docs/source-notes/ch1..ch8`) and script backups (`docs/content-scripts/`), plus a mirror of `docs/STATUS.md`. Not the site. |
| `backup/main-<sha>` | The site just before a publish. Before each publish, create `backup/main-<sha>`, then keep only the previous one or two and prune the older ones. Kept now: `backup/main-79f3dff` and `backup/main-c73622c`. |

## Rules of the repo
- Public repo: everything derived from the book is paraphrased in our own words, never quoted at length.
- No credentials, tokens, vault ids or personal emails in any file; the grep in HANDOVER 15.1 must stay clean.
- Plain HTML/CSS/JS, no build step, no CDNs, works offline after the first load.
