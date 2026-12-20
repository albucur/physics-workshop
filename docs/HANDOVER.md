# HANDOVER v4: Physics Workshop ("Build the Suit"): zero-start handover at v32

**Audience: a bot with ZERO prior knowledge, in another account.** You have no access to the previous bot's chat, memory, computer or persistent store. **Everything you need is on GitHub in this repository** (`albucur/physics-workshop`), either on `main` or in the `handover/` folder that ships with this handover. Where something lives elsewhere on GitHub (another branch), [`docs/HANDOVER-MAP.md`](HANDOVER-MAP.md) says exactly where.

This v4 (Sun Dec 20, 2026, ET) is the bookend of HANDOVER v3 (Dec 11, 2026), the handover the previous bot started from at build v18. v3's structure is kept; every section is updated to v32. v3's chapter-I-era detail still lives in `docs/SCRIPT-PIPELINE.md`, `docs/CHAPTER-PLANS.md` and `docs/STYLE-FINGERPRINT.md` (method and history).

**Status of this handover:** approved by Gerry and committed on `main` on Sun Dec 20, 2026 (ET), as a docs-and-`handover/` commit only. The app itself is unchanged since v32 (`f1ea7f5`), so the live site still serves v32. The same package is available as one zip, `build-the-suit-handover-v32.zip`, on the GitHub release handover-v32: https://github.com/albucur/physics-workshop/releases/tag/handover-v32

Contents: 0 Read this first · 1 What it is · 2 People and hosting · 3 HARD RULES (standing rules) · 4 Architecture and file map · 5 Save model · 6 SOURCE CODE vault · 7 VERA ASKS · 8 Professor Mode and Demo Mode · 9 Offline cache and versions · 10 Intro teaser and coded intro · 11 Geo · 12 Chapter IX · 13 How to build a chapter · 14 Art pipeline and refs · 15 Tests · 16 Build and publish procedure · 17 Current state (v32) · 18 History v18 to v32 · 19 Roadmap (including chapters 3.5 and 5.5) · 20 Pending patches and logged plans · 21 The book source · 22 Where everything is · 23 Lessons learned · 24 Caveats and contradictions.

---

## 0. Read this first

Reading order:
1. This file, top to bottom.
2. `docs/HANDOVER-MAP.md` (where every artifact is).
3. `STATUS.md` (live state, pending items, iPad checklist, open questions).
4. `PATCH-LIST.md`, then `CHANGES.md`.
5. `handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.pdf` (the chapters 3.5 / 5.5 plan; future build, not scheduled).
6. For content work: `docs/VERA-ASKS-AUTHORING.md`, `docs/OWNER-RULES-LEDGER.md`, `docs/authoring/`.

If you received this as a zip (`build-the-suit-handover-v32.zip`): unzip it. It is a full copy of `main` at the handover commit: the v32 site, the handover docs and the `handover/` folder, without `.git`. Cloning `main` from GitHub gives you the same tree with history. **Do not push anything without Gerry's OK.**

## 1. What it is

**"Build the Suit"** (repo name `physics-workshop`) is a static web game for an iPad (Safari) that turns George Gamow's book *The Great Physicists from Galileo to Einstein* (Dover; 8 chapters) into an inventor's lab. The learner is **Avram (14, a boy)**, who plays drums and volleyball and likes video games; he uses **iPad Safari**. In the lab he builds a red-and-silver armoured suit; **each of the book's 8 chapters unlocks a suit part**. His lab assistant is **VERA**, a dry, witty teen peer. **Geo** is George Gamow as a hologram (Chapters VII to IX). **Fen Pell** is the absent-minded lab-coat colleague in VERA ASKS and Chapter IX.

It is not a teaser or a quiz: the aim is to get ALL of the book's content (physics ideas, history, biographies) across, edgy and funny, never schoolish. What does not fit the suit goes to the **Lab Archive**. **Patch notes** (people written up as versioned software changelogs) are a core recurring format the owner loves.

Every lesson ("holo-file", e.g. III.2) has these tabs, in this order: **STORY** (painted comic panels with captions) · **TOY** (an interactive sim with a challenge) · **SOURCE CODE** (the real laws as a vault of cards, encrypted until the lesson is done) · **FIELD TEST** (a harder follow-up in a new setting, optional, from Chapter II on) · **PATCH NOTES** (changelog plus the suit part card going ONLINE). Chapter I has no Field Tests.

Since v18 the game also has: VERA ASKS checkrides for Chapters II to IX, Chapter IX (capstone), the Suit Finale, the teaser video as the intro, Professor Mode SHOW ANSWERS / PLUG THEM IN, Demo Mode, and the hub launchers ALL TOYS & FIELD TESTS and ALL CHECKRIDES.

Tech: plain HTML/CSS/JS, **no build step, no CDNs**, works offline (service worker), touch-first, one vendored lib (KaTeX in `assets/vendor/katex/`). Audience device: **iPad Safari, landscape-first, portrait kept.**

## 2. People and hosting

- **Owner: Gerry Hendley** (a pilot). He directs the project, approves content and decides every publish. He reviews in Word (.docx) files on Windows. He is usage-conscious: build lean, one milestone at a time. (HANDOVER v3 named the owner differently; the current owner is Gerry.)
- **Learner: Avram, 14**, iPad Safari. Difficulty is judged by his playtests (he is the "guinea pig").
- **Live site:** https://albucur.github.io/physics-workshop/index.html
- **Repo:** https://github.com/albucur/physics-workshop (public). **Hosting is GitHub Pages** (from `main`, root folder). It is NOT Vercel. The `.nojekyll` file stays.
- **GitHub account:** `albucur` (commit identity used so far: `-c user.name=albucur -c user.email=albucur@users.noreply.github.com`). Pushing needs a login the OWNER authorises; **never put tokens or passwords in any file.** If you cannot push, hand the finished archive and the publish steps (section 16) to whoever can.
- Related projects: sister science/math apps (The Proof Foundry, Keep It Alive, Matter Kitchen, Run the Planet) and **Get Home** (Get Home Bot, formerly Engineering Lab Bot). Shared packs, including the kids character kit, are in `handover/shared-packs/`. Get Home may reuse Build the Suit functionality, but it must be restyled for Get Home and not copy the Build the Suit look.
- **The owner approves before anything goes live on `main`.** Publish only after Gerry says "publish".

## 3. HARD RULES (standing rules; do not break any)

### 3a. Workflow HARD RULES (Gerry's standing workflow)
W1. **Build on your own computer, not with a Cursor cloud agent.** All coding, tests, builds, screenshots and screenshot review happen on the bot's own computer. A cloud agent **only** does small, exact publish jobs on verified archives: (a) create `backup/main-<current main sha>` first; (b) verify the archive's SHA-256 and stop if it does not match; (c) replace `main` (keep `refs/` and `.nojekyll`); (d) update `STATUS.md`; (e) run live checks.
W2. **Build releases from clean clones** (for example `/workspace/vNN-build`), never from an old working copy that may lag.
W3. **Work in conservative milestones**, each saved as a numbered archive with its SHA-256 (in your persistent storage). Never publish partial milestones.
W4. **Publish only after Gerry says "publish".** (For video changes he may skip the preview.)
W5. **Before each publish create a backup branch**; **keep only the previous one or two backups** (branches and archives) and propose pruning older ones; deleting needs Gerry's OK. Staging work goes on a **non-main branch** so live `main` stays untouched.
W6. **Always back up generated art** to persistent storage **and** push a copy to GitHub, on a non-main branch while it is in staging.
W7. **Keep `STATUS.md`, `docs/HANDOVER.md`, `README.md` and `PATCH-LIST.md` current.** If Gerry says "don't rebuild anything, just add to the Status file", edit `STATUS.md` only: no rebuild, no publish.
W8. **Run long jobs in the background.** Send progress updates only at real milestones, about every 10 to 20 minutes. View screenshots and logs once.
W9. **After a clean publish that follows the approved flow, do not report backup branch names, commit SHAs or archive hashes.** Mention them only if something deviated or failed.
W10. **No plaintext passwords or passcodes** in chat, files or the repo. SHA-256 hashes only. No credentials, tokens, cookies or personal emails in files.
W11. **Deliver review sheets, briefs and plans as Word (.docx)**, because Markdown is a pain for Gerry on Windows. Also attach the .md when the file is meant for pasting into bots. Zip bundles are welcome.
W12. **Report all times in America/New_York (ET)** with the zone label.
W13. Sister-app briefs must be self-contained. The middle-school baseline and the Chapter 0 Bench Check belong ONLY in The Proof Foundry (math).
W14. Documentation-only refreshes (such as this handover) stay local until Gerry approves publishing them.

### 3b. Content and tone
1. **Paraphrase the book, never quote it at length.** The repo is public.
2. **Brands are a SOFT rule** (owner, 2026-12-11): avoid third-party brands and franchise names in UI, text and art (no logos). The suit is an original red-and-silver armour with a **smooth, blank red chest plate: no badge, no circle**.
3. **Vera is teen-appropriate, witty and dry, never romantic or flirty or sexualised.** She smiles rarely (one full smile at the very end of the whole game).
4. **Lab art always passes BOTH canonical Avram refs** (`refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`) plus the swatch and model sheets. **Historical-only sheets never get the Avram refs.** Never redraw Avram's face from a description. Avram's canon: `handover/characters/AVRAM-CANON.md`.
5. **Anything outside the book is labelled `BONUS`** (or `BONUS DATA` on a SOURCE CODE card). **Never label outside material with any phrase other than `BONUS` (any case), anywhere**: UI, copy, PDFs, docx, briefs, code or comments. Use "BONUS:" alone.
6. **Keep `refs/`** in the repo.
7. **No credentials in files.** Only SHA-256 hashes of the Professor Mode password and the Demo Mode passcode are in code (`assets/js/admin.js`).
8. Teen-safe handling: deaths told calmly, no gore, no nudity; one duck per chapter is a running gag.

### 3c. Lesson design
9. Tab order STORY, TOY, SOURCE CODE, FIELD TEST, PATCH NOTES; SOURCE CODE cards encrypted until the lesson is done.
10. Lessons open in any order inside an open chapter.
11. Toys must be challenging: a real goal that can be failed, a constraint, a hidden quantity, a par for stars, a failure that teaches.
12. Field Tests are one level up, **no multiple choice**, about 3 to 5 minutes, scored in stars. Chapter I has none.
13. Story, toys and Field Tests are calculus-free. Calculus only in **DEEP CODE**.
14. Stretch lessons stay required. OVERDRIVE = optional expert missions, labelled BONUS.
15. **Suit Boosters**: originally planned as an optional section for lessons that prove too hard. On Dec 20, 2026 Gerry used "Suit Boosters" for **entire chapters that would be too much for high school**; that is a change **under consideration, not planned**, and outside step 1 of the interlude plan (section 19).

### 3d. VERA ASKS difficulty
16. **Never dumb down VERA ASKS or checkride difficulty.** Keep the `heavy: 1` / `heavyNote` flags in the source: hidden from the student UI (since v28), shown in Gerry's review PDFs.
17. Flag any question that needs heavier mid-high-school math (logarithms, quadratics, trig beyond basic ratios, multi-step algebra), and ask Gerry when in doubt.
18. Chapters VI to IX checkrides stay at about grade 9–10 level; no quantum-physics equations. Difficulty is tuned only after Avram's playtests, through `assets/js/vera-config.js`.
19. Plan first: draft a compact per-tier plan and get Gerry's approval before writing full checkride content.

### 3e. Platform and look
20. iPad Safari landscape-first, portrait kept; touch targets about 46 px; `touch-action:none` on drags.
21. Fonts +14% (`html{font-size:114%}`).
22. The intro plays only on a fresh load, a refresh, or an outside arrival.
23. SOURCE CODE pop-ups scroll only when they overflow.
24. Videos start with a title-card frame and stay under 50 MB.

### 3f. Process
25. Feel free to improve Gerry's lines: sharpen jokes and wording.
26. Log every new owner rule in `docs/OWNER-RULES-LEDGER.md` the same day.
27. Never touch intro item #17 until Gerry says what bothers him.
28. Learner name (Dec 15 plan): the name stays Avram by default; the learner stays a boy; the art does not change.

## 4. Architecture and file map

```
index.html                  Hub: suit wall, 8 chapter tiles (I-VIII) + wide Chapter IX tile, ALL TOYS & FIELD TESTS, ALL CHECKRIDES,
                            SOURCE CODE, LAB ARCHIVE, SAVE / RESTORE, DEMO MODE button, WATCH INTRO, teaser gate, build label (long-press = Professor Mode)
sw.js                       Service worker. CACHE='pw-v32'. PRE = precache list. Bump on every release. Never intercepts Range requests, media files, /audio/ or /video/.
toys.html                   ALL TOYS & FIELD TESTS launcher (data: assets/js/toys-index.js)
checkrides.html             ALL CHECKRIDES launcher (per chapter: Preflight, Moon, Mars, Earth pills, JUPITER locked pill, progress over 4 active tiers)
STATUS.md  PATCH-LIST.md  CHANGES.md  README.md     The living docs
assets/js/
  chapters.js               PW_CHAPTERS: the table of 8 chapters (n, roman, part, people, status, icon, hub zone, subs) + PW_CH9 (Chapter IX tile)
  store.js                  PW_STORE (save model), REQ (lessons per chapter, incl. 9:[1,2,3]), PW_EXPERT_LABEL
  intro.js                  The coded 40 s intro (offline fallback when the teaser MP4 cannot load)
  teaser.js                 The teaser theater (gate, play/pause, scrub, mute; no full-screen button since v32)
  save.js  savepanel.js     PWS1 save code (accepts chapter keys 1-9 only: /^[1-9]$/); SAVE / RESTORE panel
  admin.js  admin-console.js  Professor Mode + Demo Mode (SHA-256 hashes only), return links (?from=...), banner docking
  prof-answers.js           SHOW ANSWERS + PLUG THEM IN on toys and Field Tests (loaded only in Professor/Demo Mode)
  arch-thumbs.js            LAB ARCHIVES half-size cards on chapter pickers
  grav-splash.js            VERA ASKS tier splashes (Preflight launch pad; planet gravity wells), skippable
  icons.js                  PW_ICON(name): SVG icon set
  sourcecode-data.js        window.PW_SC: every SOURCE CODE card (135 cards)
  sourcecode.js             PW_SCX: vault engine, KaTeX, LITE/DEEP CODE, math tools
  sctab.js                  SOURCE CODE tab in every lesson; math-function explainer buttons in toys/Field Tests
  vera-config.js  vera-asks.js  vera-tile.js   VERA ASKS tuning (all tiers incl. Preflight, Jupiter locked), engine, checkride tile
assets/css/                 shared.css, sourcecode.css, intro.css, teaser.css, save.css, admin.css, vera-asks.css
assets/art/chN/             Story panels and archive images per chapter; art/intro/, art/vera/, art/ch9/ (34 JPEGs)
assets/audio/intro/         Coded-intro voice and music clips (not in the offline cache on purpose)
assets/video/               build-the-suit-teaser.mp4 (v32: 15,968,160 bytes, 1280x720 H.264 Main, ~609 kb/s, AAC 96 kb/s, faststart), teaser-poster.jpg
assets/vendor/katex/        KaTeX, offline
chapters/chN/               index.html picker; chN.css + chNlib.js; fK/ (index.html, story.js, toys.js, field.js); vera.html + vera-data.js (ch2-ch8)
chapters/ch9/               Capstone: f1 (IX.1 8 Minutes to Orbit + KILL ONE LAW), f2 (IX.2 Referee Rulings), f3 (IX.3 Kill One System),
                            vera.html + vera-data.js (IX.4 ALL-UP TEST), f5 (IX.5 Unfinished Blueprints + Avram's card)
chapters/finale/            Suit Finale after Chapter VIII
archive/                    Lab Archive: index.html, record.html, records.js, list.js
source/index.html           SOURCE CODE vault page
admin/                      Professor Mode console
refs/                       Reference images (Avram canonicals, swatch). KEEP.
art-sources/                Original character sheets and Chapter I source sheets
docs/                       HANDOVER, HANDOVER-MAP (v32), authoring/, plans/, source-notes/, style/, OWNER-RULES-LEDGER, VERA-ASKS-AUTHORING
tools/                      Tests (test_*.py), rangeserver.py, crop_sheet.py, overflow.js, prompts-chN/, sheets/, gen/
handover/                   v32 handover material (plans, review packs, shared packs and character kit, teaser sources, masters, archives). See docs/HANDOVER-MAP.md.
  teaser/video/             build-the-suit-teaser-1080p-master.mp4 (1080p master) and build-the-suit-teaser-final-2560x1440.mp4 (2560x1440 final render)
```

**Lesson wiring facts** (unchanged from v3)
- A lesson page loads, in order: `store.js`, `admin.js`, KaTeX, `sourcecode-data.js`, `sourcecode.js`, `sctab.js`, `icons.js`, an inline script setting `CHN_K` and `CHN_CARD`, then `chNlib.js`, `story.js`, `toys.js`, `field.js` and `CHN.page()`.
- Deep links `#story #toy #code #field #patch`; return links use `?from=toys`, `?from=checkrides`, `?from=ch9f1..5`.
- Completion: a toy calls `CHN.win(stars)` → `PW_STORE.sub(n,k)`; Field Tests call `CHN.ft(stars)`.
- Adding a lesson touches: its `chapters/chN/fK/` folder, the picker, `PW_STORE` `REQ`, `PW_CHAPTERS`, the `sw.js` precache list, `archive/records.js`, `admin-console.js`, `sourcecode-data.js`, `toys-index.js`, and the tests.
- Hub zones on the suit drawing, all used now: `head` (I), `armL` (II), `boots` (III), `back` (IV), `armR` (V), `wrist` (VI), `helmet` (VII), `spine` (VIII). The interlude plan suggests the unused **waist band** for 3.5 and a **new legs zone** for 5.5.
- Test hooks on `window` per toy. Add one per new toy.

**Chapter table (hub = `assets/js/chapters.js`)**

| Ch | Suit part | People | Lessons | Checkride | Status |
|---|---|---|---|---|---|
| I | Sensor Suite | Pythagoras, Archimedes, Ptolemy | I.1–I.4 | none (too thin) | LIVE |
| II | Targeting & Trajectory | Kepler, Stevinus, Galileo | II.1–II.4 | 23 items | LIVE |
| III | Thrust & Flight | Newton, Pascal, Huygens, Young | III.1–III.6 (III.4, III.6 STRETCH) | 23 items | LIVE |
| IV | Heat Management | Rumford, Joule, Carnot, Maxwell | IV.1–IV.5 | 30 items | LIVE |
| V | Power, Coils & Radio | Franklin, Volta, Ohm, Faraday, Maxwell | V.1–V.5 | 30 items | LIVE |
| VI | Clocks & Navigation | Michelson, Einstein, Minkowski | VI.1–VI.5 (VI.4 STRETCH) | 30 items | LIVE |
| VII | Imaging Suite · Quantum Chips | Thomson, Rutherford, Planck, Bohr, Heisenberg, Dirac | VII.1–VII.7 (VII.2, VII.7 STRETCH), Geo | 30 items | LIVE |
| VIII | Core | Becquerel, Curie, Rutherford, Gamow, Fermi, Yukawa | VIII.1–VIII.7 (VIII.3, VIII.4 STRETCH) + Suit Finale | 30 items | LIVE |
| IX | Integration: The Whole Machine (no new suit part) | all eight systems | IX.1–IX.5 | IX.4 ALL-UP TEST, 20 items | LIVE |

Checkride item counts are the pools in each `vera-data.js` (including the banked Jupiter items).

## 5. The save model (`assets/js/store.js`, `PW_STORE`)

- One localStorage key **`pw.v1`**, JSON `{"ch":{"1":{...}}}`. `pw.ui.v1` holds UI prefs (intro mute, `teaserSeen`); `pw.scmode` holds LITE / DEEP CODE. Professor/Demo Mode state lives in sessionStorage (`pw.admin`, `pw.admin.demo`).
- Per chapter: `subs`, `toy`, `ft`, `ex` (OVERDRIVE), `vera:{tiers:{...}}` for checkrides; Chapter IX also stores Avram's card `ch[9].card`.
- `REQ` lists required lessons: `{2:[1..4],3:[1..6],4:[1..5],5:[1..5],6:[1..5],7:[1..7],8:[1..7],9:[1,2,3]}`.
- Save code `PWS1.<base64url JSON>.<6-hex CRC-32>`. **`save.js` accepts chapter keys 1 to 9 only** (`/^[1-9]$/`); chapters 10 and 11 (the interlude plan) would need that widened. Gerry said old save codes do not matter because nothing was deployed yet.

## 6. SOURCE CODE vault (`sourcecode-data.js`, `sourcecode.js`, `sctab.js`, `source/index.html`)

- **135 cards** for Chapters I to VIII in `window.PW_SC`: `{id,ch,sub,kind,title,plain,eq,sym,who,when,limits,bonus,...}`; wrong old laws are DEPRECATED cards.
- Cards are ENCRYPTED until the lesson is done. Equations typeset with KaTeX.
- **LITE / DEEP CODE** switch; LITE is the default. Calculus lives only in DEEP CODE.
- Math tools: sin, cos, tan, ln / e, VECTOR, ELLIPSE (ELLIPSE added in v22). Since v29 the VECTOR explainer needs real vector use, and toys/Field Tests get the same sin/cos/tan/ln explainer buttons. Square roots have no explainer yet (PATCH-LIST v29 open item).
- BONUS cards carry the BONUS marking.
- Authoring: `docs/authoring/SOURCE-CODE-CARDS.md`, `docs/authoring/MATH-POPUPS.md`.

## 7. VERA ASKS (the checkrides)

> **WRITING NEW CHECKRIDES? Read [`docs/VERA-ASKS-AUTHORING.md`](VERA-ASKS-AUTHORING.md) first.**

Purpose: an independent, no-scratch-pad test run by Vera in examiner look. Passing the certifying tier stamps the suit part **FLIGHT CERTIFIED**. Setting: **Spaceport Ferrum**. Chapter I has no checkride. Each chapter from II to IX has its own checkride page `chapters/chN/vera.html` and its own pool `chapters/chN/vera-data.js`; each tier draws from that chapter's own pool for that tier.

**Tiers (v30 onward), in `assets/js/vera-config.js`:**

| Tier | What | Draw / pass | Unlock |
|---|---|---|---|
| **Preflight Check** | concepts only, no numeric answers (the 29 conceptual items moved out of Jupiter); launch-pad splash; badged START HERE | up to 4 drawn, pass 75% of drawn (rounded to half) | chapter done |
| **Moon** 0.17 g | warm-up | 5 drawn, pass 4 | chapter done |
| **Mars** 0.38 g | | 4 drawn, pass 3 | Moon cleared |
| **Earth** 1.00 g | certifies | 3 drawn, pass 2 | Mars cleared |
| **Jupiter** 2.53 g | **LOCKED (CLASSIFIED)**, never playable, even in Professor/Demo Mode; its 14 numeric items (Ch VI–IX) stay banked with `tier:'jupiter'` | 3 drawn, pass 2 | (locked) |

Preflight pool sizes per chapter (`preflightCounts`): II 4, III 4, IV 6, V 6, VI 2, VII 2, VIII 3, IX 2. Credit: 1 clean, 0.5 partly right or after a hint, 0 wrong. One hint costs 25 fuel. Each tier tile plays a skippable splash (v29/v30). The redundant Jupiter banner on the checkride landing was removed in v31; the lock shows only on the tier tile.

Pools per chapter (items per tier, counted from the data files; P = Preflight, J = banked Jupiter): II 23 (P4 M8 R6 E5) · III 23 (P4 M8 R6 E5) · IV 30 (P6 M8 R8 E8) · V 30 (P6 M8 R8 E8) · VI 30 (P2 M8 R8 E8 J4) · VII 30 (P2 M8 R8 E8 J4) · VIII 30 (P3 M8 R8 E8 J3) · IX 20 (P2 M5 R4 E6 J3). Heavy-math flags in source: VI 1, VII 3, VIII 2, IX 7.

Six formats: `tools`, `mc`, `commit`, `bug`, `plan`, `argue`. Heavy-math flags `heavy:1` + `heavyNote` stay in the data, hidden from students, shown in Gerry's review PDFs (`handover/review/`).

Professor Mode adds SKIP QUESTION and SHOW ANSWER on the checkride ribbon.

## 8. Professor Mode and Demo Mode (`assets/js/admin.js`, `admin-console.js`, `prof-answers.js`, `admin/`)

- **Professor Mode:** press and hold the build label for 3 s, enter the password (only its SHA-256 is stored). Unlocks everything for review; CONSOLE page; WRITES off unless switched on.
- **Demo Mode (v28):** the same Professor Mode for parent demo testers, unlocked by a second parent passcode (SHA-256 only), a visible **DEMO MODE** button on the hub (`PW_DEMO_BTN`), or a `?demo=<passcode>` magic link (the passcode is stripped from the URL at once).
- **SHOW ANSWERS + PLUG THEM IN (v28):** in Professor/Demo Mode, toy and Field Test pages get a ribbon button that lists the winning answers and can fill them in.
- The Professor/Demo banner docks above sticky tab bars (v29).

## 9. Offline cache and versions

- `sw.js` `CACHE='pw-v32'`; bump it and `PW_BUILD='build v32'` in `assets/js/admin.js` together on every release.
- The service worker serves the previous version once after a release; test in a fresh browser context.
- Media: Range requests and media files are never intercepted (v31 Safari streaming guard). The teaser MP4 is not precached, so it needs a connection; offline first visit falls back to the coded intro.

## 10. Intro teaser and coded intro

- **Since v26 the app intro is the ~3-minute teaser video** (`assets/video/build-the-suit-teaser.mp4`, poster `teaser-poster.jpg`). The gate shows the poster with **WATCH THE TEASER** (the tap starts the video with sound) and **SKIP TO WORKSHOP**. `assets/js/teaser.js` + `assets/css/teaser.css` are the theater; the hub's **WATCH INTRO** replays it. Seen state: `pw.ui.v1.teaserSeen`; `?intro=on` forces the gate.
- **v31:** compressed to 720p 7.4 MB; **v32 (live):** higher-bitrate 720p (15,968,160 bytes, ~609 kb/s video, AAC 96 kb/s, faststart) shown in a centered window **capped at its native 1280x720** (scales down, never up), **no full-screen button**. The 227 kb/s encode was rejected as too soft.
- The **coded 40-second intro** (`intro.js`, `assets/audio/intro/`) stays as the offline fallback. Its rules (fresh load / refresh only, SKIP always visible, title card first, sound on first tap) still apply to it.
- Teaser content: six sims (III.2 Newton's Cannon, III.6 Wave vs Bullet, IV.4 Maxwell's Demon, VI.5 curved-spacetime billiards, VII.5 Electron Stairs, VIII.1 half-life dice); the finale narrates and flashes counts ("364 stories of discovery", laws, "26 giants"). Voices (edge-tts, locked): **Vera = en-US-AvaMultilingualNeural, rate +0%, pitch −2 Hz** (Gerry found +4% too fast); **Avram = en-US-AndrewMultilingualNeural, rate +4%, pitch +2 Hz**. Music: the locked loop `music-loop-full.mp3` (111.1 s).
- Sources to rebuild or re-voice the teaser: `handover/teaser/` (scripts, `vo/lines.json`, voice clips, music loop). The video masters are on `main`: `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4` (1080p master) and `handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4` (2560x1440 final render, the source of all encodes). See `handover/teaser/README.md`.
- The recorded narration says "Avram"; a generic learner later would need a name-free narration (Dec 15 plan). The interlude plan notes teaser caption/speech changes for later ("eight chapters", the flashed counts); notes only.

## 11. Geo (Gamow's hologram)

Built in v24/v25. Geo is George Gamow as a hologram (speaker `g`, label GEO (HOLO)); narrator and Archive still say "George Gamow". Look: lanky, rumpled, about 1.9 m, untidy fair hair, crooked grin, pen behind one ear; glitches when he tells a joke (reduced-motion safe). Entrance: the kayak escape at the start of VII.3 (BONUS). He appears in Chapters VII, VIII, the finale and Chapter IX. He never explains lesson physics. Authoring: `docs/authoring/GEO.md`.

## 12. Chapter IX · INTEGRATION: THE WHOLE MACHINE (v27, fixes v29)

No new suit part; a wide hub tile under the eight chapters. IX.1 **8 Minutes to Orbit** (scrubbable clock, six stages) + toy **KILL ONE LAW**; IX.2 **Nature Is the Ultimate Referee** (Referee Rulings in Patch Notes format); IX.3 **Kill One System** (institutional breakers, undo tokens); IX.4 **ALL-UP TEST** (VERA ASKS, 20 items, unlocks after IX.1–IX.3); IX.5 **The Unfinished Blueprints** (four BONUS frontier blueprints, Avram's card, last frame STILL OPEN). Art sources: branch `ch9-staging`, folder `ch9-preview/`. The interlude plan says the new chapters 3.5 and 5.5 propagate into Chapter IX ("eight systems" becomes "ten systems", stages and breakers include the new systems).

## 13. How to build a chapter (the method)

Unchanged from v3: script from the paraphrased book notes → owner approves → art sheets → crop → pages → toys → Field Tests → SOURCE CODE cards → archive records → checkride plan (approve) → checkride → tests → milestone archive. Read `docs/authoring/CHAPTER-FROM-GAMOW.md` (it wins over `docs/SCRIPT-PIPELINE.md`), `docs/OWNER-RULES-LEDGER.md` and the other `docs/authoring/` guides. Planning docs: `docs/plans/` (`SUIT-PLAN.md`, `ch2`–`ch8-script.md`, decision logs `V23`/`V24`/`V25-DECISION-LOG.md`). Generators in `tools/gen/` are historical templates.

## 14. Art pipeline and refs

Same as v3. References (all on `main`): `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png` (always both for lab art), `refs/avram-ref-earlier-supporting.png`, `refs/swatch-v2.jpg`, `refs/ref-hist-pythagoras.jpg` (historical-only), model sheets in `docs/style/characters/` and `art-sources/`, suit look `docs/style/ref-swatch-suit.jpg`. Extra Avram variations: `handover/shared-packs/`. Workflow: 2×2 sheets at 4:3, "NO labels", crop with `tools/crop_sheet.py` to 576 px wide JPEG q80. **Back up every generated art set to persistent storage and push a copy to GitHub on a non-main branch while staging** (as was done for Chapter IX on `ch9-staging`).

## 15. Tests (`tools/`)

Headless Chrome through Playwright, from the site root. `pip install playwright`; Chrome at `/usr/bin/google-chrome` (tests pass `executable_path`). Viewports: iPad 1024x768, 1180x820, 768x1024 portrait, desktop 1440x900 (older suites use 1366x1024). Screenshots go to `tools/shots/` (git-ignored).

| Suite | Covers |
|---|---|
| `test_v31.py` | v31/v32 teaser spec (bytes, bitrate, faststart, capped window, no full-screen button), Range 206, Jupiter banner gone |
| `test_v30.py` | Preflight tier, Jupiter locked, preflight counts |
| `test_v28.py` | Professor/Demo Mode, SHOW ANSWERS / PLUG THEM IN, hub launchers, archive cards |
| `test_ch9.py` | Chapter IX |
| `test_teaser.py` | teaser gate, theater, hub replay, service worker, offline |
| `test_ch6.py`, `test_ch7.py`, `test_ch8.py` | Chapters VI–VIII |
| `test_vera.py`, `test_vera_ch2.py` … `test_vera_ch8.py` | VERA ASKS engine and chapter checkrides |
| `test_v18.py`, `test_toggle.py`, `test_ch5m2.py`, `test_ch5m3.py`, `test_v20m1.py`, `test_v22.py` | regressions |
| older `test_v11`…`test_v17`, `smoke4*` | history; version-numbered ones assert their own build label |

Run the current regression before every release (the suites above for v28–v31 plus the checkride suites). When bumping a version, update the build-label and cache assertions. `tools/rangeserver.py` serves Range requests for video tests. Some tests contain hard-coded paths from earlier computers; adjust them on yours.

## 16. Build and publish procedure

**Publish only after Gerry says "publish".**

**A. Local work (building bot):**
1. Fresh clone of `main` into a new folder (e.g. `/workspace/vNN-build`). Never build on an old copy.
2. Build in conservative milestones; run the regression; bump `sw.js` `pw-vNN` and `PW_BUILD`; update `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md`; secret grep clean (16.1).
3. After each milestone: archive (full tree or overlay) + `sha256sum` + manifest, saved to persistent storage. Staging art goes to a non-main branch.

**B. Publish job (a fresh, short cloud-agent run, or whoever Gerry authorises):**
  a. Create `backup/main-<current main sha>` and push it; confirm it exists. Propose pruning so only the previous one or two backups remain (delete only with Gerry's OK).
  b. Verify archive X against SHA-256 Y; **stop if it does not match**.
  c. Replace `main`'s content with the archive, keeping `refs/` and `.nojekyll`; commit "vNN: <what>"; push.
  d. Follow-up commit updating `STATUS.md`.
  e. Live checks: the live URL returns 200; `sw.js` shows the new `pw-vNN`; `PW_BUILD` shows the new label.
  Report: a clean publish is reported without branch names, SHAs or hashes (rule W9).

**16.1 Secret grep:** search the tree excluding `.git` for token strings (`ghp_`, `github_pat`), password/passcode/token/secret assignments, emails other than the noreply identity, vault ids, login strings. Compare passwords only by hash, never print them.

Rollback: force-pushing a backup branch to `main` only with Gerry's explicit approval.

## 17. Current state (v32, Dec 20, 2026)

- **LIVE: v32** on GitHub Pages, published Sun 2026-12-13, 3:00 AM ET. `main` tip `f1ea7f5`. Cache `pw-v32`, label `build v32`. Verified Dec 20, 2026: live `sw.js` shows `pw-v32`.
- Chapters I–IX built; SOURCE CODE 135 cards; checkrides II–IX; teaser intro; Professor + Demo Mode.
- Nothing built or published since Dec 13. Two items were **logged only** on Dec 15 (section 20).
- Future plan filed: chapters 3.5 and 5.5 (section 19), not scheduled.
- Real iPad testing: still not confirmed in the records.

## 18. History v18 to v32

| Version | Date (ET) | What |
|---|---|---|
| v18 | Dec 11 | VERA ASKS Chapter III. The starting point of the previous bot (handover v3). |
| handover / authoring pack | Dec 11–12 | HANDOVER v3, VERA ASKS authoring guide, owner authoring pack (docs only). |
| v19 | Dec 11, 11:21 PM | Chapter II VERA ASKS + engine/UI patches (briefing, SKIP QUESTION). |
| v20 | Dec 12, 1:34 AM | Chapter IV VERA ASKS + Spaceport Ferrum art and patches. |
| v21 | Dec 12, 2:46 AM | Chapter V VERA ASKS, Standing Order removal. |
| v22 | Dec 12 (local) | 10 owner patches (PICK YOUR TOOLS tabs, BONUS-only wording, ELLIPSE tool, ...). Shipped in v25. |
| v23 | Dec 12 (local) | Chapter VI + checkride. Shipped in v25. |
| v24 | Dec 12 (local) | Chapter VII + Geo + checkride. Shipped in v25. |
| v25 | Dec 12, 7:02 AM | v22 patches + Chapters VI–VIII + Geo + Suit Finale + all checkrides. |
| v26 | Dec 12, 4:11 PM | The teaser video becomes the app intro. |
| v27 | Dec 12, 5:26 PM | Chapter IX · INTEGRATION: THE WHOLE MACHINE. |
| v28 | Dec 12, 7:07 PM | Professor SHOW ANSWERS + PLUG THEM IN, Demo Mode + magic link, hub launchers, archive cards, heavy-math UI strip. |
| v29 | Dec 12, 9:18 PM | Chapter IX and navigation fixes, banner docking, vector audit, math pop-ups in toys, gravity-well splashes. |
| v30 | Dec 13, 1:41 AM | Preflight Check tier, Jupiter locked, Preflight splash. |
| v31 | Dec 13, 2:31 AM | 720p compressed teaser, Safari Range guard, Jupiter banner removed. |
| v32 | Dec 13, 3:00 AM | HQ 720p teaser in native-capped window, no full-screen. |
| (logged) | Dec 15 | V.4 Field Test asterisk bug; learner-name setting plan. STATUS only, not on GitHub. |
| (plan) | Dec 16, Dec 20 | Curriculum benchmark; interlude chapters plan and work plan v2–v4. |

## 19. Roadmap

1. **Next rebuild (logged, scheduled for the next rebuild):**
   - Bug: V.4 Field Test scenario text in `chapters/ch5/f4/index.html` has stray markdown asterisks (`*Scenario.** *The suit...`), still present in v32.
   - Feature: learner name as one setting (default Avram, no prompt for now); "Avram" is hard-wired about 460 times in about 110 files. Learner stays a boy, art unchanged. Teaser/intro narration would need a name-free version for a generic user later.
2. **Open patches** in `PATCH-LIST.md` (real-iPad checks, Chapter I Field Tests, art flaws, etc.).
3. **Future build, not scheduled: chapters 3.5 and 5.5 (interlude chapters).** Plan: [`handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.pdf`](../handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.pdf) (and .docx). Earlier plan of Dec 16: `build-the-suit-interlude-chapters-plan.pdf/.docx`. Superseded v2 and v3 are in `handover/plans/future/superseded/`.

   **Work plan for a future build, not scheduled.** Decisions so far (Gerry, Dec 20, 2026):
   - Two new full chapters, displayed **"3.5"** and **"5.5"** (Gerry: "nice tongue in cheek"). Chapters I–IX keep their numbers. Internal IDs 10 and 11, folders `chapters/ch10`, `chapters/ch11` (recommended).
   - **3.5** comes after III: topic **Applied Newton** (mechanical energy, circular motion, springs/SHM, rotation); suit system **"Gyros & Suspension"** (confirmed); suggested zone: the unused **waist band**.
   - **5.5** comes after V: topic **Wires, Waves and Lenses** (circuits beyond Ohm, Doppler, lenses, sound beyond strings); suit system **"Comms & Optics"** (confirmed); suggested zone: a **new legs zone**.
   - Both count toward suit completion: suit parts go from **8 to 10**.
   - Each gets its **own VERA ASKS checkride**, with the same tiers (Preflight, Moon, Mars, Earth; Jupiter locked) and **its own per-tier pools**, like the existing chapters.
   - Changes **propagate into the Chapter IX capstone**.
   - A new suit zone is drawn and the hub chapters are rearranged (suggested 5 columns × 2 rows in story order, IX wide underneath; phones stay 2 columns).
   - Old save codes do not matter (nothing deployed yet); save/restore must accept IDs 10 and 11.
   - Teaser: notes only; captions and speech to be changed later.
   - **Suit Boosters** (entire chapters too advanced for high school): under consideration, not planned, outside step 1.
   - Step 1 = the 3.5 / 5.5 chapters, their checkrides, Chapter IX propagation, suit zone, hub, completion, save IDs, teaser notes.
   - **Still open:** build order (3.5 first?); confirmation of the suggested suit placement; confirmation of the 5×2 hub layout.
4. Longer term: generic-user onboarding (name), public release questions (rename brands and Avram, `refs/`, private repo).

## 20. Pending patches and logged plans

- `PATCH-LIST.md` is the source of truth for open patches. Its header and its v31/v32 notes still say "built locally, awaiting owner sign-off"; both are live (stale wording).
- Dec 15 items (in `STATUS.md`, and in `handover/status-history/STATUS-20261215.md`): V.4 asterisks bug; learner-name setting.
- Interlude plan open decisions (above).

## 21. The book source

The book is on the owner's Kindle account (read with Kindle Cloud Reader). The owner signs in by hand; no credentials may be stored. Paraphrased notes: `main` `docs/source-notes/ch1-gamow-notes.md`; **`book-notes` branch** `docs/source-notes/ch1..ch8-gamow-notes.md` and script backups `docs/content-scripts/`.

## 22. Where everything is

See **[`docs/HANDOVER-MAP.md`](HANDOVER-MAP.md)** for the full artifact map, branches, and what was copied from the previous bot's computer and store into `handover/`.

Branches after the Dec 20, 2026 handover: `main` (live v32 plus the handover), `book-notes`, `ch9-staging`, and the two newest backups, `backup/main-f1ea7f5` (main just before the handover commit) and `backup/v31-pre-v32-20261213`. Older backup branches were pruned on Dec 20, 2026 with Gerry's OK. The previous bot's persistent store and computer are **not** accessible to you; everything needed from them is copied into `handover/` or already on GitHub.

## 23. Lessons learned (keep these)

- Historical-only sheets with only the historical style ref stop Avram's face leaking.
- "Panel one/two" + "NO labels" stops sheets printing position words.
- Say "a person, not an animal" when a human must appear.
- CSS `.banner{display:flex}` overrides `hidden`: add `.banner[hidden]{display:none}`.
- Pointer-event drags on iPad: `touch-action:none`, no text selection or callouts on hold controls.
- Local checkouts can lag origin: `git fetch && git status` before any reset; build from clean clones.
- The service worker serves the previous version once after a release.
- Safari needs real Range responses for video: never let the service worker intercept media.
- Very compressed video looks soft on large screens; cap the window at native size instead of stretching.
- Usage: prefer one clear pass over repeated rerolls.

## 24. Caveats and contradictions (be honest with the next bot)

- **Real iPad testing** is not confirmed in the records.
- **Stale docs:** before this handover, repo `README.md` said v18 and HANDOVER was v3 (both replaced by this handover). `PATCH-LIST.md` and `CHANGES.md` still label v31/v32 "built locally, awaiting owner sign-off". `STATUS.md` section "Live now" still carries v18-era text (e.g. the "to build" list of Chapters VI–VIII, which are built). `book-notes` `docs/STATUS.md` is a v18-era mirror.
- **Local-only STATUS:** `/workspace/v32-build/STATUS.md` on the previous bot's computer still said "v32 built locally, awaiting sign-off; v31 is LIVE", and holds the Dec 15 entries. The GitHub `STATUS.md` correctly says v32 live but lacks the Dec 15 entries. The current `STATUS.md` merges both.
- **Owner name:** HANDOVER v3 named the owner differently; the owner is Gerry Hendley.
- **Publish rule history:** an older rule said never push to `main` without the owner's OK; a Dec 12 rule allowed publishing a verified complete milestone directly. The current standing rule: **publish only after Gerry says "publish"**.
- **Teaser generator paths:** the teaser scripts use absolute paths of the previous computer (`/workspace/teaser-build/...`, `/workspace/tts-venv/bin/edge-tts`); adjust them.
- `tools/gen/` scripts expect an old work-folder layout.
