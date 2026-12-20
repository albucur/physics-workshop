# Physics Workshop: "Build the Suit"

A static web game for an iPad (Safari) that turns George Gamow's *The Great Physicists from Galileo to Einstein* into an inventor's-lab adventure. The learner, Avram (14, a boy), builds a red-and-silver suit; each of the book's 8 chapters unlocks a suit part. His lab assistant VERA keeps him honest. Every lesson has a comic **STORY**, a challenging **TOY**, the **SOURCE CODE** (the real laws, as a vault of cards), a **FIELD TEST**, and **PATCH NOTES**. Chapters II to VIII each have a **VERA ASKS** checkride, and Chapter IX is the capstone.

**Live:** https://albucur.github.io/physics-workshop/index.html (GitHub Pages, from `main`)
**Repo:** https://github.com/albucur/physics-workshop (public)
**State:** **v32 live** (published Sun 2026-12-13, 3:00 AM ET). The v32 zero-start handover was committed on `main` on Sun 2026-12-20 (docs and `handover/` only; the app itself is unchanged since `f1ea7f5`). Chapters **I to IX** are built, every chapter from II to IX has a VERA ASKS checkride (tiers Preflight, Moon, Mars, Earth; Jupiter locked), the teaser video is the app intro, and Professor Mode and Demo Mode exist. Not yet tested on a real iPad.
**Owner:** Gerry Hendley. He approves content and every publish.

## New bot? Start here (zero context needed)
This README is the first file of the **v32 zero-start handover** (Dec 20, 2026). It is the bookend of the v18 handover this project's last bot started from.

1. **[`docs/HANDOVER.md`](docs/HANDOVER.md)** (HANDOVER v4), all of it: where the project stands, people, the **HARD RULES** (section 3), architecture and file map, save model, SOURCE CODE, VERA ASKS, Professor/Demo Mode, teaser, Chapter IX, tests, build and publish procedure, history v18 to v32, roadmap (including the chapters 3.5 / 5.5 plan) and pending patches.
2. **[`docs/HANDOVER-MAP.md`](docs/HANDOVER-MAP.md)**: the map of every artifact: what it is, where it is on GitHub (branch + path), where it used to live only on the previous bot's computer or store, and whether it is in `handover/`.
3. **[`STATUS.md`](STATUS.md)**: what is live right now, pending items (including the Dec 15 items), the owner's iPad test checklist, open questions and decisions.
4. **[`PATCH-LIST.md`](PATCH-LIST.md)** (known issues) and **[`CHANGES.md`](CHANGES.md)** (per-version changes).
5. Future work: **[`handover/plans/future/`](handover/plans/future/)**: the chapters 3.5 and 5.5 interlude work plan v4 (PDF and Word), a work plan for a future build, **not scheduled**.
6. To write a new VERA ASKS checkride, read **[`docs/VERA-ASKS-AUTHORING.md`](docs/VERA-ASKS-AUTHORING.md)** (the owner's authoring rules, tier by tier).
7. For any authoring work, read the owner's **authoring pack**: the rules ledger **[`docs/OWNER-RULES-LEDGER.md`](docs/OWNER-RULES-LEDGER.md)** and the guides in `docs/authoring/` (listed below), alongside the VERA ASKS guide.
8. Run it and look: `python3 -m http.server 8000` in this folder, open http://localhost:8000/. Run the tests: `pip install playwright`, Chrome at `/usr/bin/google-chrome`, then `python3 tools/test_v31.py` etc. (HANDOVER section 14). Use `python3 tools/rangeserver.py` if you need video seeking.

Hard rules in one line each (the full list is HANDOVER section 3): paraphrase the book only · brands are a soft rule (keep them out) · Vera is dry, teen-appropriate, never romantic · lab art passes both Avram refs in `refs/` · anything outside the book is marked **BONUS** only · no credentials or plaintext passwords anywhere (SHA-256 hashes only) · calculus only in DEEP CODE · never dumb down VERA ASKS · iPad Safari landscape-first · build on your own computer, publish only after Gerry says "publish" · keep only the last one or two backup branches.

## Repository layout
| Path | What |
|---|---|
| `index.html`, `sw.js` | Hub (the suit wall, chapter tiles I–VIII plus the wide IX tile, intro teaser gate, save/restore, ALL TOYS / ALL CHECKRIDES, DEMO MODE) and the offline service worker (`pw-v32`) |
| `toys.html`, `checkrides.html` | Hub launchers listing every toy and Field Test, and every checkride with its tiers |
| `chapters/chN/` | Chapter pickers and lessons `fK/` (`story.js`, `toys.js`, `field.js`); `ch2`…`ch8` each have `vera.html` + `vera-data.js` (VERA ASKS); `ch9/` is the capstone (IX.1–IX.5, ALL-UP TEST = `ch9/vera.html`) |
| `chapters/finale/` | The Suit Finale screen after Chapter VIII |
| `assets/js`, `assets/css` | Engine, store (`PW_STORE`), SOURCE CODE vault and data, VERA ASKS engine and config, teaser theater, coded intro fallback, save code, Professor/Demo Mode, SHOW ANSWERS |
| `assets/art`, `assets/audio`, `assets/video`, `assets/vendor/katex` | Images (per chapter, `intro/`, `vera/`, `ch9/`), intro audio, the intro teaser MP4 (15.9 MB, 1280x720) and poster, KaTeX |
| `archive/` | Lab Archive (records, reader) |
| `source/`, `admin/` | The SOURCE CODE vault page; the Professor Mode console |
| `refs/` | Reference images (the canonical Avram likenesses, style swatch). **Keep.** |
| `art-sources/` | Original character and Chapter I source sheets |
| `docs/HANDOVER.md`, `docs/HANDOVER-MAP.md` | **The onboarding doc and the artifact map** (v32 handover). Plus `CHAPTER-PLANS`, `SCRIPT-PIPELINE`, `STYLE-FINGERPRINT`, `SOURCE-OUTLINE` (method and history, Chapter I era) |
| `docs/VERA-ASKS-AUTHORING.md` | How to write a VERA ASKS checkride to the owner's taste (rules, tiers, traps, formats, schema, process) |
| `docs/OWNER-RULES-LEDGER.md` | Owner rules ledger: every recoverable owner instruction (t1–t78) with status and where it is documented |
| `docs/authoring/` | `MATH-POPUPS`, `SOURCE-CODE-CARDS`, `CHAPTER-FROM-GAMOW`, `GEO`, `ART-AND-CHARACTERS`, `UI-AND-PLATFORM`, `LAB-ARCHIVE-AND-PATCH-NOTES`, `OWNER-WORKING-STYLE` |
| `docs/plans/` | All planning scripts: `ch2` to `ch8-script.md`, `SUIT-PLAN`, `SOURCE-CODE`, `GEO`, `ADMIN-MODE`, `INTRO-AND-SAVE`, `VERA-ASKS-ch2..ch5-plan`, `V23`/`V24`/`V25-DECISION-LOG`, `stretch/` |
| `docs/source-notes/`, `docs/style/` | Paraphrased book notes (Chapter I; II to VIII on `book-notes`); swatches, model sheets |
| `tools/` | Tests (`test_*.py`), `rangeserver.py`, image prompts (`prompts-chN/`, `PROMPTS*.md`), art sheets (`sheets/`), `crop_sheet.py`, `overflow.js`, chapter generators (`gen/`) |
| `handover/` | **v32 handover material** copied from the previous bot's computer and store: future plans (chapters 3.5 / 5.5), status history, review packs, shared packs (including the Avram/Yohan kids character kit), teaser sources, audio, video masters, milestone archives v30–v32. Not part of the app; public like the rest of the repo. |
| `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4` | **1080p teaser master** (1920x1080, 20,565,225 bytes), the v26 published encode; kept in case 720p looks soft on an iPad Pro |
| `handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4` | **2560x1440 final render** of the teaser (41,624,768 bytes), the source of all encodes, including the live 720p one |
| `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` | Live state and the test checklist; known issues; per-version changes |

## Handover zip
The whole handover package (this repo tree at the handover commit: site + docs + `handover/`, no `.git`) is in **one zip**, `build-the-suit-handover-v32.zip`, attached to the GitHub release **handover-v32**: https://github.com/albucur/physics-workshop/releases/tag/handover-v32 . The zip is about 260 MB, over GitHub's 100 MB per-file limit, so it is a release asset, not a file in the repo. It is the same content as `main` at the handover commit, so cloning `main` gives you everything too.

## Branch map (after the Dec 20, 2026 handover and backup pruning)
| Branch | Tip | Meaning |
|---|---|---|
| `main` | handover commit | The live site v32 plus the v32 handover (docs and `handover/`). The app files are unchanged from `f1ea7f5`. Pages builds from here. Change it only through the publish flow, after Gerry says "publish" and a backup branch exists. |
| `book-notes` | `d4b98e5` | Paraphrased book notes `docs/source-notes/ch1..ch8-gamow-notes.md`, script backups `docs/content-scripts/`, and a `docs/STATUS.md` mirror (last synced Dec 12, v18 era). Not the site. |
| `ch9-staging` | `2d43ff4` | Backup of the Chapter IX full art set (`ch9-preview/`: 33 PNGs, 4 sheets, 3 swatches) and the Chapter IX scripts (`chapter-9-broad-script.md`, `chapter-9-narration-scripts.md`). Staging backup, not the site. |
| `backup/main-f1ea7f5` | `f1ea7f5` | main just before the v32 handover commit (v32 as published). **Keep** (newest backup). |
| `backup/v31-pre-v32-20261213` | `1e9f8de` | main just before the v32 publish (v31). **Keep** (second newest backup). |

On Dec 20, 2026, with Gerry's OK, the older backup branches were pruned so that only the last two remain: `backup/v30-pre-v31-20261213`, `backup/v29-pre-v30-20261213`, `backup/v28-pre-v29-20261212`, `backup/v27-pre-v28-20261212`, `backup/v26-pre-v27-20261212`, `backup/main-f8bb111` and `backup/main-2f19548`. Every old state is still reachable in `main`'s git history, so the pruning lost nothing that git history does not already hold. `book-notes` and `ch9-staging` are not backups and stay.

## Rules of the repo
- Public repo: everything derived from the book is paraphrased in our own words, never quoted at length.
- No credentials, tokens, plaintext passwords or passcodes, vault ids or personal emails in any file; the grep in HANDOVER 15.1 must stay clean.
- Plain HTML/CSS/JS, no build step, no CDNs, works offline after the first load.
- GitHub limits: 100 MB per file hard limit (warns above 50 MB). The teaser masters (20.6 MB and 41.6 MB) are on `main` under `handover/teaser/video/`, as Gerry decided on Dec 20, 2026.
