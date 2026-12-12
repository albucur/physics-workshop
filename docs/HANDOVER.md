# HANDOVER v3: Physics Workshop ("Build the Suit")

**Audience: a bot with ZERO prior knowledge.** No chat history, no memory of earlier computers, no access to the owner's accounts or vault. **This repo is the source of truth.** Read this file top to bottom once, then `STATUS.md` (live state, test checklist, open questions), then `PATCH-LIST.md` (known issues). For authoring, the owner's rules ledger is [`docs/OWNER-RULES-LEDGER.md`](OWNER-RULES-LEDGER.md) and the how-to guides are in `docs/authoring/` (index in section 12). Everything that used to live only in chat, in a bot's store, or on a box has been moved into the repo (`docs/plans/`, `tools/gen/`, `refs/`).

This v3 replaces v2 (2026-12-10). v2's chapter-I-era detail (panel numbers, I.1 to I.4 internals) is still true and lives in `docs/SCRIPT-PIPELINE.md`, `docs/CHAPTER-PLANS.md` and `docs/STYLE-FINGERPRINT.md`; those three files are method and history, this file is the map and the rules.

Contents: 1 What it is · 2 People and hosting · 3 Standing rules (verbatim list) · 4 Architecture and file map · 5 The save model · 6 SOURCE CODE vault (LITE / DEEP CODE, math tools) · 7 VERA ASKS · 8 Professor Mode (admin) · 9 Offline cache and versions · 10 Intro · 11 Geo · 12 Build a chapter (the method) · 13 Art pipeline and refs · 14 Tests · 15 Release and publish procedure · 16 Current state · 17 Roadmap and next steps · 18 The book source · 19 Where everything is (branches, store, box) · 20 Lessons learned · 21 Not found / caveats.

---

## 1. What it is

**"Build the Suit"** (repo name `physics-workshop`) is a static web game for an iPad (Safari) that turns George Gamow's book *The Great Physicists from Galileo to Einstein* (Dover; 8 chapters) into an inventor's lab. The hero is **Avram (14)**, who plays drums and volleyball and likes video games. In the lab he builds a red-and-silver armoured suit; **each of the book's 8 chapters unlocks a suit part**. His lab assistant is **VERA** ("as in very done with his nonsense"), a dry, witty teen peer.

It is not a teaser or a quiz: the aim is to get ALL of the book's content (physics ideas, history, biographies) across, edgy and funny, never schoolish. What does not fit the suit goes to the **Lab Archive**. **Patch notes** (people written up as versioned software changelogs) are a core recurring format the owner loves.

Every lesson ("holo-file", e.g. III.2) has these tabs, in this order: **STORY** (painted comic panels with captions) · **TOY** (an interactive sim with a challenge) · **SOURCE CODE** (the real laws as a vault of cards, encrypted until the lesson is done) · **FIELD TEST** (a harder follow-up in a new setting, optional, from Chapter II on) · **PATCH NOTES** (changelog plus the suit part card going ONLINE). Chapter I has no Field Tests (its lessons show STORY · TOY · SOURCE CODE · PATCH NOTES).

Tech: plain HTML/CSS/JS, **no build step, no CDNs**, works offline (service worker), touch-first, one vendored lib (KaTeX in `assets/vendor/katex/`). Audience device: **iPad Safari, landscape-first, portrait kept.**

## 2. People and hosting

- **Owner:** Aristotle "Alex" Stagirite, Avram's father. He directs the project and approves content. He is **usage-conscious** (tokens and image budget): build lean, one milestone at a time, no 15-prompt sagas. Avram himself is the only player; the owner relays his playtest feedback.
- **Live site:** https://albucur.github.io/physics-workshop/index.html
- **Repo:** https://github.com/albucur/physics-workshop (public). **Hosting is GitHub Pages** (from `main`, root folder). It is NOT Vercel. The `.nojekyll` file stays.
- **GitHub account:** `albucur` (git identity used for commits: `-c user.name=albucur -c user.email=albucur@users.noreply.github.com`). Pushing needs a login the OWNER authorises; **never put tokens or passwords in any file.** If you cannot push, hand the finished tarball and the publish steps (section 15) to whoever can.
- A GitHub Pro upgrade for the owner may later allow a private repo with Pages; until then, treat everything in the repo as public (see rules).
- **The user-facing owner approves before anything goes live on `main`.** Pushing to `main` without his OK is a standing no.

## 3. STANDING RULES (the full list; do not break any)

**Content and tone**
1. **Paraphrase the book, never quote it at length.** The repo is public. Notes are in our own words.
2. **Brands are a SOFT rule** (owner, 2026-12-11): avoid third-party brands and franchise names in UI, text and art (no Iron Man, Stark, Marvel, Pepper, Jarvis, "arc reactor"; no logos). The suit is an original red-and-silver armour with a **smooth, blank red chest plate: no badge, no circle**. A public release later would rename brands and Avram's name.
3. **Vera is teen-appropriate, witty and dry, never romantic or flirty or sexualised.** She smiles RARELY (a rare half-smile at the end of a file; one full smile at the very end of the whole game) and uses her full expression range (eye-roll, stern, sceptic, facepalm, smug, tick-of-approval). She keeps Avram on task and delivers the facts.
4. **Lab art always passes BOTH canonical Avram refs** (`refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`) plus the swatch and model sheets. **Historical-only sheets never get the Avram refs** (his face leaks onto historical figures).
5. **Anything outside the book is labelled `BONUS`** (or `BONUS DATA` on a SOURCE CODE card); keep it fact-checked.
6. **Keep `refs/`** in the repo (the owner decided the reference images stay, and the repo's privacy concern is waived for now).
7. **No credentials in files.** No passwords, tokens, cookies, vault ids, personal emails. Only the SHA-256 hash of the Professor Mode password is in code; **never print or store the password itself** (it reaches the build only as an environment value, `PW_ADMIN_PASSWORD`, read in a fresh shell, never echoed).

**Lesson design**
8. **Tab order is STORY, TOY, SOURCE CODE, FIELD TEST, PATCH NOTES.** SOURCE CODE cards are **encrypted until that lesson is done**, and unlock live.
9. **Lessons open in any order** inside an open chapter (open selection).
10. **Toys must be challenging**: a real goal that can be failed, a constraint, a hidden or derived quantity to work out, a par for stars, a failure that teaches (never a game over). No more "drag to the end" toys. Explore mode may exist, but the lock-in challenge is the game. Toys are judged by playtesting.
11. **Field Tests are one level up from the toy, not school-like, with NO multiple choice** (dials, drags, placements, builds, plans, "run it and see"), about 3 to 5 minutes, scored in stars, optional for completion but needed for 3 stars. **Chapter I has none.**
12. **Story, toys and Field Tests are calculus-free.** Calculus appears only in **DEEP CODE** (the advanced form of SOURCE CODE cards).
13. **Stretch lessons stay required** for chapter completion (owner: "Good as scripted"). Planned, not built: an **optional "Suit Boosters" section** (name not final; alternatives "Hyper Features"; avoid "Weapons") where any lesson that proves too hard in playtesting can move.
14. **Expert missions are called OVERDRIVE** (`window.PW_EXPERT_LABEL='OVERDRIVE'` in `assets/js/store.js`; one constant, one edit to rename). They are optional, labelled BONUS.

**Platform and look**
15. **iPad Safari landscape-first, portrait kept**: the five lesson tabs must fit at 768 px wide. Touch targets about 46 px, pointer events, `touch-action:none` on drag controls, no text selection or iOS callouts on hold controls.
16. **Fonts are +14%** (`html{font-size:114%}` in `assets/css/shared.css`, all sizes in rem) **with the hub tile boxes unchanged**.
17. **The intro plays only on a fresh load, a refresh, or an outside arrival**, never on in-game Back navigation or history back/forward (section 10).
18. **SOURCE CODE pop-ups scroll only when they overflow**, with a pinned header and close button (and a "more below" hint).

**Process**
19. **Videos start with an actual title-card frame** (so the thumbnail is not blank) and stay **under 50 MB** (they are shared through Messages on the iPad), compressed without losing resolution.
20. **The owner said to feel free to improve his lines**: sharpen jokes and wording when you write.
21. **Keep `PATCH-LIST.md` and `STATUS.md` current after every step**, including the sections **"★ OWNER: PLEASE TEST ON iPAD"** and **"★ OPEN QUESTIONS AND ITEMS FOR THE OWNER"** at the top of STATUS.
22. **Milestones, saves, backups**: build one milestone at a time, save each as a numbered version (with a tarball and sha256), and publish live only when a chapter or feature is complete (section 15). Every publish keeps a backup branch.
23. **Backups (owner, 2026-12-11, later rule; replaces "keep every backup"):** before each publish create `backup/main-<sha>`, then **keep only the previous one or two backup branches and prune the older ones**.
24. Report times to the owner in **America/New_York** (ET), with the zone label.

**Workflow (owner's standing workflow rules, 2026-12-11; these change only HOW we work, the working build and the repo stay as they are)**
25. **Build on the bot's own computer, not in a Cursor cloud agent.** Keep the working copy of the repo on the bot's own computer (the box; currently `/workspace/physics-workshop`). Do ALL coding, test runs, typechecks, builds, screenshots and screenshot review there, with the bot's own tools. **The Cursor cloud agent NEVER writes features, NEVER runs the full test and build cycle, and NEVER takes or reads screenshots or images.**
26. **The Cursor cloud agent ONLY publishes finished, verified work**, through a fresh, short, focused run per publish (never one conversation piling up history). It receives a short, exact job: (a) create `backup/main-<current main sha>` before touching `main`; (b) take archive X and verify SHA-256 Y, and STOP if it does not match; (c) replace `main`'s content with the archive, keeping the folders the owner names (normally `refs/` and `.nojekyll`), commit with message Z and push; (d) make a follow-up commit updating `STATUS.md` with the new sha; (e) run quick live checks (the named URLs return 200, the version string shows) and report the shas. If a publish run fails, nothing is lost: the build is already saved in the store. Details: section 15.
27. **Milestones and saves.** Split all work into conservative milestones, not dozens of tiny rebuilds and not one giant one. After each milestone, save a numbered version: an archive in the persistent store with its SHA-256 (optionally a `milestone/vNN` branch). **Never publish partial milestones live:** publish only when a feature or section is complete, or when the owner asks. Never leave large amounts of work uncommitted or unsaved.
28. **Backups:** before every publish create `backup/main-<sha>`; **keep only the previous one or two backups (branches AND archives) and prune older ones** (see rule 23).
29. **Documentation stays current:** keep `STATUS.md` current after every step (what's live, the shas, test results, what's waiting on the owner, open questions, the "please test" checklist); keep `docs/HANDOVER.md` and `README.md` so a bot with zero knowledge could pick up the work (project, links, architecture, file map, build/test/publish procedure, standing rules, current state, roadmap); keep a patch list of open fixes and requests (`PATCH-LIST.md`). Never put credentials, passwords or tokens in any file.
30. **Cost and stability:** avoid re-reading images or long logs over and over (look at a screenshot once, note what you saw, move on); run long jobs in the background and check results rather than re-running everything after an error; if something crashes, resume from the last saved milestone, don't redo work; send the owner progress updates only at real milestones, about every 10 to 20 minutes at most, unless something important happens.
31. **Documentation-only refreshes done locally** (such as this baseline pass) stay local and uncommitted until the owner approves publishing them.

## 4. Architecture and file map

```
index.html                  Hub: suit wall, 8 chapter tiles, SOURCE CODE and LAB ARCHIVE buttons, SAVE / RESTORE, intro overlay, build label (long-press = Professor Mode)
sw.js                       Service worker. CACHE='pw-vNN'. PRE = precache list (every page, script, image). Bump on every release.
STATUS.md  PATCH-LIST.md  CHANGES.md  README.md     The living docs (section 15 rules)
assets/js/
  chapters.js               PW_CHAPTERS: the one table of 8 chapters (n, roman, part, people, status open|locked, icon, hub zone, subs)
  store.js                  PW_STORE (save model), PW_EXPERT_LABEL
  intro.js  save.js  savepanel.js   Intro overlay; PWS1 save code; SAVE / RESTORE panel
  admin.js  admin-console.js        Professor Mode (hash only); the console page logic
  icons.js                  PW_ICON(name): the SVG icon set (hub tiles, part cards)
  sourcecode-data.js        window.PW_SC: every SOURCE CODE card (104 cards for Chapters I to VI)
  sourcecode.js             PW_SCX: vault engine, KaTeX rendering, LITE/DEEP CODE, math tools, unlocked()
  sctab.js                  Injects the SOURCE CODE tab into every lesson page
  vera-config.js  vera-asks.js      VERA ASKS tuning object and engine (section 7)
assets/css/                 shared.css (look, fonts), sourcecode.css, intro.css, save.css, admin.css, vera-asks.css
assets/art/chN/             Story panels pN.jpg (about 576 px wide JPEG q80) and archive images aN.jpg per chapter; art/intro/, art/vera/
assets/audio/intro/         Intro voice and music clips (NOT in the offline cache on purpose)
assets/vendor/katex/        KaTeX (fonts included) for equations; offline
chapters/chN/
  index.html                Chapter picker (cards for each lesson) and the chapter-done box
  chN.css  chNlib.js        Shared styles and helpers (CHN.page() wires tabs, story panels, part card, stars). I and II differ slightly (older layout)
  fK/index.html             One lesson. Sets window.CHN_K=K and the card text (CHN_CARD)
  fK/story.js               window.CHN_FK_STORY = panels [{img,alt,lines:[[who,text]...],stamp?}], who = n narrator, a Avram, v Vera, g Geo
  fK/toys.js  fK/field.js   Toy and Field Test code (Chapter I: toy.js; chapters I and II keep their own f1.js style)
  ch3/vera.html + vera-data.js    The VERA ASKS checkride page for Chapter III
archive/                    Lab Archive: index.html (list), record.html (reader), records.js (all records, ARCHIVE_UNLOCK map)
source/index.html           The SOURCE CODE vault page
admin/                      Professor Mode console page
refs/                       Reference images (Avram canonicals, swatch). KEEP. See section 13.
art-sources/                Original character sheets and Chapter I source sheets
docs/                       HANDOVER (this), CHAPTER-PLANS, SCRIPT-PIPELINE, STYLE-FINGERPRINT, SOURCE-OUTLINE, PENDING-HANDOVER-NOTES,
                            plans/ (all planning scripts, section 12), source-notes/ (Chapter I notes; II to VIII on the book-notes branch), style/ (swatches, model sheets)
tools/                      Tests (test_*.py), crop_sheet.py, overflow.js, prompts-chN/ (image prompts), sheets/ (source sheets, art reviews),
                            gen/ (chapter generators, section 12), PROMPTS*.md; shots/ is git-ignored (screenshots)
```

**Lesson wiring facts**
- A lesson page loads, in order: `store.js`, `admin.js`, KaTeX, `sourcecode-data.js`, `sourcecode.js`, `sctab.js`, `icons.js` (`PW_ICON`), then an inline script setting `CHN_K` and `CHN_CARD`, then `chNlib.js`, `story.js`, `toys.js`, `field.js` and `CHN.page()`; `sctab.js` must load BEFORE the page's tab logic (it inserts the SOURCE CODE tab and renumbers the tab labels).
- Deep links: `#story #toy #code #field #patch` (`#sourcecode` is an alias of `#code`); lesson pages also listen for `hashchange`.
- Completion: a toy calls `CHN.win(stars)`, which does `PW_STORE.sub(n,k)` and `PW_STORE.best(n,'toy',k,stars)` then dispatches the `pw-built` event; Field Tests call `CHN.ft(stars)` (`pw-ft` event). The part card flips to ONLINE; the hub and pickers re-read the store on load and on `pageshow`.
- Adding a lesson means touching: its `chapters/chN/fK/` folder, the chapter picker card, `PW_STORE` `REQ` (if a new chapter), `PW_CHAPTERS`, the `sw.js` precache list, `archive/records.js` (records and `ARCHIVE_UNLOCK`), `admin-console.js` (`ONSITE` map of lessons per chapter), `sourcecode-data.js` (cards), and the tests. `tools/gen/addarch*.py` automate several of these.
- Hub zones on the suit drawing: `head`, `armL`, `boots`, `back`, `armR` are used; `wrist`, `helmet`, `spine` are reserved for Chapters VI to VIII.
- Test hooks are on `window` per toy (`PW_TOY`, `PW_LEVER`, `PW_PULLEY`, `PW_CROWN`, `PW_REFR`, and later per chapter). **Add one per new toy**, so the headless tests stay deterministic.

**Chapter table (hub = `assets/js/chapters.js`)**

| Ch | Suit part | People | Lessons | Status |
|---|---|---|---|---|
| I | Sensor Suite (Acoustic Sensors, Servo Arms, Ballast, Optics HUD) | Pythagoras, Archimedes, Ptolemy | I.1 Strings & Atoms · I.2 The Old Rulebook & the Lever · I.3 Eureka! & the War Machines · I.4 Alexandria Mirror Lab | LIVE |
| II | Targeting & Trajectory | Kepler, Stevinus, Galileo | II.1 The Sky's Rulebook · II.2 Slow-Motion Gravity · II.3 Shots & Ships · II.4 The Star Messenger | LIVE |
| III | Thrust & Flight (also Orbital Guidance, Light Filters) | Newton, Pascal, Huygens, Young | six lessons (III.1 to III.6; III.4 and III.6 are STRETCH, required) + VERA ASKS | LIVE |
| IV | Heat Management (+ Spectral Scanner), hub zone `back` | Rumford, Joule, Carnot, Maxwell | IV.1 Hot or Not · IV.2 The Cannon Borer · IV.3 The Engine Law · IV.4 Crowd Physics · IV.5 Rainbow Fingerprints | LIVE |
| V | Power, Coils & Radio, hub zone `armR` | Franklin, Volta, Ohm, Faraday, Maxwell | V.1 Sparks & Fluids · V.2 Frog Legs & the Pile · V.3 The Compass Twitch · V.4 The Bookbinder · V.5 The Field Becomes a Wave | LIVE |
| VI | Clocks & Navigation | Michelson, Einstein | 5 scripted | scripted only |
| VII | Imaging & Quantum Chips | Planck, Bohr, Heisenberg | 7 scripted | scripted only |
| VIII | Core | Curie, Rutherford, Fermi | 7 scripted | scripted only |

The full plan (14 suit systems, 43 sub-lessons, archive records, Vera's arc) is `docs/plans/SUIT-PLAN.md`. Patch notes: **chapter number = major version** (Chapter II notes are v2.x etc.); Chapter I used a continuous v0.1 to v0.16 sequence.

## 5. The save model (`assets/js/store.js`, `PW_STORE`)

- One localStorage key, **`pw.v1`**, JSON: `{"ch":{"1":{...},"2":{...}}}`. A separate key **`pw.ui.v1`** holds UI prefs (intro mute); `pw.scmode` holds LITE / DEEP CODE. Reset (the hub's small button) removes `pw.v1` only.
- Per chapter `n`: `subs:{k:true}` (lesson k done; Chapter I's I.1 is the legacy flag `built:true`), `toy:{k:stars}`, `ft:{k:stars}`, `ex:{k:n}` (OVERDRIVE missions), and for Chapter III `vera:{tiers:{key:{runs,best,cleared,perfect}},cert,...}`.
- API: `get() raw() write(obj) chapter(n) set(n,patch) built(n) sub(n,k) best(n,bucket,k,stars) chapterDone(n) backup() restoreBackup() reset()`.
- **`REQ`** in `store.js` lists the lessons each chapter needs: `{2:[1,2,3,4],3:[1..6],4:[1..5],5:[1..5]}`; **add `6:[..]` etc. when a chapter is built** (`chapterDone(n)`). Chapter I is special-cased.
- Save / restore (hub only): a code `PWS1.<base64url JSON>.<6-hex CRC-32>`; payload `{v:1,t:<unix seconds>,p:<pw.v1>}`. COPY SAVE CODE, RESTORE (paste), SHARE… (iPad share sheet). `docs/plans/INTRO-AND-SAVE.md` has the design (its example codes are out of date: no timestamp; the checksum method is unchanged).

## 6. SOURCE CODE vault (`sourcecode-data.js`, `sourcecode.js`, `sctab.js`, `source/index.html`)

- Every law gets a card in `window.PW_SC`: `{id,ch,sub,kind,title,plain,eq,sym,who,when,limits,bonus,...}` (`kind` includes the real laws and **DEPRECATED** wrong old laws). `ch`/`sub` tie a card to the lesson that unlocks it. Currently **90 cards** for Chapters I to V. Spec: `docs/plans/SOURCE-CODE.md`.
- Cards are **ENCRYPTED until the lesson is done**; finishing it plays the LAW DECRYPTED hologram (one Vera line) and FILE IT flies the cards to the vault. Equations are typeset with KaTeX (vendored, offline).
- **LITE / DEEP CODE**: a two-position switch at the top of the vault and of every lesson's SOURCE CODE tab (`PW_SC_FULL_LABEL='DEEP CODE'`; remembered in `pw.scmode`, event `pw-scmode`). LITE is the default. 23 cards have a DEEP CODE form (real notation such as F = dp/dt, with a SYMBOL KEY for d, ∂, ∇·, ∫, ∮, δ); others say "Same in LITE and DEEP CODE". **Calculus lives only here.**
- **Math tools** (pop-ups attached automatically to every card whose shown equation or legend contains sin, cos, tan, ln, log, exp or e^; `PW_SCX.toolsOf`): **sin** (draggable triangle), **cos**, **tan**, **ln / e** (drag a point on ln x, a mirrored twin on eˣ), and **VECTOR** (drag an arrow tip; size, angle, x and y parts; a second picture adds A + B).
- Hub: SOURCE CODE button sits above LAB ARCHIVE. Pop-up behaviour: rule 18.
- BONUS cards carry `bonus:'...'` text and the BONUS marking.

## 7. VERA ASKS (the checkride; built for Chapter III only, v18)

> **WRITING NEW CHECKRIDES? Read [`docs/VERA-ASKS-AUTHORING.md`](VERA-ASKS-AUTHORING.md) first.** It holds the owner's authoring rules and nuances for VERA ASKS: purpose, tier definitions and design heuristics, the four multiple-choice traps, limits and hidden assumptions, the six formats, voice and art, the item schema, engine features, tuning knobs, the plan-approval process, a worked Chapter IV plan example, testing and pitfalls, and the checklist for adding a chapter. This section only describes how the built feature works.

Purpose: an independent, no-scratch-pad **test of Chapters I to III** (and later, per chapter) run by Vera in an "examiner" look (glasses low on the nose, hair in a bun, clipboard, stern or sceptical). Passing it stamps the suit part **FLIGHT CERTIFIED** on the hub.

**Tiers** (all gravity is shown as decimals of g and computed as tier g × 9.81 m/s²): **Moon 0.17 g** (easy), **Mars 0.38 g**, **Earth 1.00 g** (the one that certifies), **Jupiter 2.53 g** (shown **CLOAKED**, with a dashed "?" planet, until a PERFECT Earth run; the hardest). Harder tiers must **combine Chapters I, II and III**. There is **no scratch pad** (it does nothing in the game and this is meant to be proper independent work). Every question stem carries the standing order: *Give units with every answer. A number without units is not an answer.* ("the units stem"). Flashes on turbulence are fine (owner: "not big on guardrails").

**Pass rules** (all in `assets/js/vera-config.js`, the ONE place to tune): Moon 5 questions drawn, pass 4 · Mars 4 drawn, pass 3 · Earth 3 drawn, pass 2 · Jupiter 3 drawn (of a pool of 4), pass 2. Credit per question: 1 clean, 0.5 partly right or after a hint, 0 wrong. One hint per question costs 25 fuel (fuel starts at 100) and caps the question's credit at 0.5; a wrong answer is "turbulence" (screen shake, white flash, the suit dips on the ALT bar). The owner does NOT know whether Earth is too hard; Avram is the guinea pig. Advice: let him fly Earth 2 to 3 times before changing anything; if he fails twice, lower Earth to 1.5/3 rather than cutting questions.

**Six formats** (one engine, drawn from the question's `fmt`): `tools` (PICK YOUR TOOLS: choose the SOURCE CODE cards you need from the whole deck of unlocked cards; a wrong pick collapses the deck to the chosen and the correct cards), `mc` (multiple choice with a "trap" explanation per wrong option and an optional follow-up), `commit` (COMMIT, THEN SEE: lock a prediction, a mini animation plays, then the numeric part), `bug` (find the fault), `plan` (PLAN THE FLIGHT: tap steps into a plan and drag-reorder with the ⋮⋮ grip), `argue` (VERA ARGUES BACK). Numeric answers take a value, a unit picker and, where relevant, a direction picker. Simulations: `glide`, `orbit`, `cable`, `filters`. The RNG is seeded, so a test can replay a question.

**Files**: engine `assets/js/vera-asks.js` (boots with `PW_VERA_BOOT()` after the data file sets `window.PW_VERA_DATA`), config `vera-config.js`, styles `assets/css/vera-asks.css`, page `chapters/ch3/vera.html`, **question pool `chapters/ch3/vera-data.js`: 23 items** = Moon M1 to M8, Mars R1 to R6, Earth E1 to E5, Jupiter J1 to J4 (each has `gen(R,g)` for seeded numbers, `text`, `vera` line, `cards`, `ask`, `sol` worked solution, `insight`, `wrong`, `hint`, `snark`). Art: `assets/art/vera/` (12 images at 480 px: examiner poses, v-smile, and **Fen**, the absent-minded lab-coat colleague who "ruins Avram's work when he messes up his little part"; look at `tools/sheets/vera/`). Hub integration: the Chapter III picker (`chapters/ch3/index.html`) has a VERA ASKS · CHECKRIDE tile (locked until all six III files are done); `index.html` shows the `.vcert` FLIGHT CERTIFIED stamp. Test hooks: `PW_VERA.start(tier,seed,ids)`, `autoPart`, `state`.

**Design process the owner expects (keep it):** for any new chapter, **draft the per-tier question PLAN first and get the owner's approval BEFORE writing full question content.** The approved plan for Chapter III is `docs/plans/VERA-ASKS-ch3-plan.md` (draft: `VERA-ASKS-ch3-draft.md`). To add a chapter: write `chapters/chN/vera.html` (copy ch3's), a `vera-data.js`, a picker tile, the hub certificate line, the precache entries, and extend `test_vera.py`. The engine already accepts cards from earlier chapters.

## 8. Professor Mode (admin)

- Hub: **press and hold the small build label ("build vNN") for 3 seconds**, enter the password. It opens everything for review: locked tiles tap, sealed archive records open, a **CONSOLE** page (`admin/index.html`) decodes a save code and shows what Avram has done, and a banner with Exit shows. `WRITES` stays OFF unless switched on (progress is not changed by admin visits). The intro does not play in Professor Mode.
- Code: `assets/js/admin.js` (constants `PW_BUILD`, `PW_ADMIN_HASH`, `window.PW_ADMIN`; SHA-256 via `crypto.subtle`, wrong-password lockout 2/4/8…30 s), `admin-console.js`, `assets/css/admin.css`. Spec: `docs/plans/ADMIN-MODE.md`.
- **Only the SHA-256 hash is in the repo. The password is held by the owner and reaches a build only through the environment value `PW_ADMIN_PASSWORD`, which a bot reads in a fresh `bash -lc` and never prints, logs, writes into a file or sends in chat.** Do not change the hash unless the owner asks (then recompute `printf %s "$PW_ADMIN_PASSWORD" | sha256sum` into `PW_ADMIN_HASH`). Because the repo is public, a short password could be guessed offline; the owner was advised to use a long passphrase.
- `PW_BUILD` ("build v18") is the visible build label: **bump it with the cache name on every release.**

## 9. Offline cache and versions

- `sw.js`: `const CACHE='pw-vNN'` with a precache list `PRE` (all pages, JS, CSS, art, KaTeX, `vera-*` files) and stale-while-revalidate. **Every release bumps `pw-vNN` and `PW_BUILD` together**, and any new file must be added to `PRE`. Visitors see the old version once, then the update.
- Intro audio is deliberately NOT cached (iPad Safari needs real range responses for media), so offline the intro plays silent (PATCH-LIST #4).
- v26: the teaser MP4 (assets/video/, 20.6 MB) is likewise never intercepted by the service worker (sw.js skips /audio/ and /video/) and is not precached; teaser.js, teaser.css and the poster are. Offline the gate falls back to the coded intro.
- Version history (build label → what): v1 to v9 Chapter I, hub, Chapter II, intro, save code, Professor Mode (v9; exact per-version detail for these early builds is only in git history) · v10 SOURCE CODE vault, admin password change · v11 fonts +14%, intro only on a fresh load, SOURCE CODE tab on every lesson, Chapter III art · v12 III.2–III.4 · v13 III.5–III.6, Chapter III complete · v14 Chapter IV (IV.1–IV.3) · v15 Chapter IV complete · v16 milestone V.1–V.3 (not published alone) · v17 Chapter V complete, VECTOR tool · **v18 VERA ASKS (Chapter III checkride)**. Details per version: `CHANGES.md`.

## 10. The intro (`assets/js/intro.js`, `assets/css/intro.css`, `assets/art/intro/`, `assets/audio/intro/`)

**v26: the intro is now the 3-minute teaser video** (assets/video/build-the-suit-teaser.mp4, 1920x1080, 20.6 MB; poster teaser-poster.jpg). The gate (#intro.gated) shows the poster with WATCH THE TEASER (tap = gesture, starts with sound) and SKIP TO WORKSHOP; assets/js/teaser.js is the theater (also opened by the hub's WATCH INTRO button, armed on the poster). Seen/skipped is stored in pw.ui.v1.teaserSeen; returning visitors go straight to the Workshop; ?intro=on forces the gate. The coded 40-second intro described below is kept as the fallback when the MP4 cannot load. Test: tools/test_teaser.py (uses tools/rangeserver.py). Old description follows.

A 40-second, 8-shot in-page overlay on the hub (not a video file): stills with CSS Ken Burns, HTML captions, optional sound. Rules:
- **Plays only on a fresh load** (typed URL, bookmark, Home Screen icon, link from another site) **or a refresh.** It does NOT play on in-game navigation (same-origin referrer, including the Back links), history back/forward or a bfcache restore. Test switches: `?intro=off` (skip) and `?intro=on` (force).
- **SKIP is always visible from the first frame**; **the first frame is a title card** ("BUILD THE SUIT"); sound is on by default, starts on the first tap (iPad blocks autoplay), mute is remembered (`pw.ui.v1`); captions carry the whole story, so it works silently.
- Avram's cut line ("So I just aim where it isn't yet") stays out (slot a2 free, PATCH-LIST #8). **PATCH-LIST #17: the owner said the intro needs more work; details are still to come, do not touch it until he says what bothers him.**
- Design and script: `docs/plans/INTRO-AND-SAVE.md`. Voices were made with a text-to-speech tool (Vera and Avram voices); the generator for the teaser lives on a previous box only (see section 21).

## 11. Geo (Gamow's hologram; scripted for Chapters VII and VIII, not built)

The owner decided (2026-12-11): George Gamow appears as a hologram called **Geo** (his real nickname among friends), in speaker label `g` and on screen; the narrator and Archive still say "George Gamow" for the real person; Vera dry-calls him "Professor". **He appears in the finale.** Look: lanky, rumpled, about 1.9 m, untidy fair hair, crooked mischievous grin, a cartoonist's pen behind one ear; a hologram that **glitches** when he tells a joke (about 300 ms, reduced-motion safe). His entrance is the **kayak escape** (his 1932 Black Sea attempt: five panels at the start of VII.3, marked BONUS, plus the archive record `kayak`). The bible, model-sheet prompt and facts are in `docs/plans/GEO.md`. **Chapters I to V contain no Geo panels, so nothing already built needs regenerating.** To do when building VII: Geo model sheet first, regenerate the 15 scripted Geo panels (ch7 p17, p18, p33, p34, p47, p50 and ch8 p10, p11, p13, p14, p24, p33, p34, p40, p52), the five kayak panels, and the glitch effect in `story.js`.

## 12. How to build a chapter (the method)

**All scripts for Chapters II to VIII already exist** in `docs/plans/chN-script.md` (story panels with image prompts, toys with specs, Field Tests, SOURCE CODE cards, patch notes, archive records, Vera lines, open questions). Chapters II to V are built from them; VI to VIII are built next. The older method doc is `docs/SCRIPT-PIPELINE.md` (still valid for how a script is produced from the book notes).

**The flow (one chapter, one milestone at a time):**
1. **Script.** Read `docs/plans/chN-script.md` end to end, plus `SUIT-PLAN.md` (the chapter's section), `stretch/STRETCH-INDEX.md`, and the book notes (section 18). Check the script's section 9 open questions against `STATUS.md` decisions.
2. **Extract.** Pull the story, patch-note and archive blocks out of the script with the generators in `tools/gen/` (`gen3.py`, `gen4.py`, `gen45.py` + `apply45.py` are the Chapter III, IV, V versions: copy the nearest one and adapt). Extract the **image prompts** into `tools/prompts-chN/` (H = historical sheets, L = lab sheets, plus a `sheets.json`; see `tools/prompts-ch5/`, `tools/gen/mkprompts_ch3.py`). Keep a per-chapter `tools/sheets/chN-ART-REVIEW.md` of kept flaws.
3. **Art.** Make the model sheets and the 2×2 panel sheets (section 13); crop with `tools/crop_sheet.py`; look at every panel before writing captions; reroll only real defects. About 45 to 60 images per chapter.
4. **Lessons.** Per lesson: `fK/index.html` (shell), `story.js`, `toys.js`, `field.js`, the part card text, SOURCE CODE cards (and any DEEP CODE form), archive records, patch notes. Reuse the chapter's `chNlib.js`/`chN.css` (copy from the previous chapter, rename `CH3` to `CHN`). Add the hub icon and zone in `chapters.js` (new icon/zone code is in the hub drawing in `index.html`), `REQ` in `store.js`, and `ONSITE` in `admin-console.js`.
5. **Tests.** Write/extend a `tools/test_*.py` for the new lessons (section 14) and run the full regression at 3 sizes.
6. **Docs.** Update `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` and the iPad test checklist (rule 21).
7. **Save the milestone** (below), then continue.

**The milestone rule.** Build ONE milestone at a time (for example "lessons 1 to 3" or "the SOURCE CODE switch"); **save each as a numbered version** (tarball + sha256 in a store, optionally a `milestone/vNN` branch); **publish live only when a chapter or a whole feature is complete** (the owner is playtesting on a real iPad, so do not push half-chapters). The owner does not want his usage burnt on a long single run, so report after each milestone.

**Store backups and sha256.** After every milestone: `tar czf site-final.tar.gz` of the site (exclude `tools/shots/`), `sha256sum` it, write the sha into `STATUS.md`, and copy the tarball to the persistent store (`backups/<name>/site-final.tar.gz`) and, when you can push, to GitHub (backup branch). **Retention (owner, later rule t70u; replaces "Never delete older tarballs"):** keep only the previous one or two backup branches AND store archives (the current one plus the previous rebuild, at worst one before it) and prune older ones (rules 23 and 28).

**Authoring pack (owner, 2026-12-11; read before writing any content):** [`docs/OWNER-RULES-LEDGER.md`](OWNER-RULES-LEDGER.md) (every owner instruction, with an appendix of audit gaps) · [`authoring/MATH-POPUPS.md`](authoring/MATH-POPUPS.md) · [`authoring/SOURCE-CODE-CARDS.md`](authoring/SOURCE-CODE-CARDS.md) · [`authoring/CHAPTER-FROM-GAMOW.md`](authoring/CHAPTER-FROM-GAMOW.md) (the full chapter method, including Field Tests, stretch lessons, OVERDRIVE and chapter wraps; it wins over `docs/SCRIPT-PIPELINE.md`) · [`authoring/GEO.md`](authoring/GEO.md) · [`authoring/ART-AND-CHARACTERS.md`](authoring/ART-AND-CHARACTERS.md) · [`authoring/UI-AND-PLATFORM.md`](authoring/UI-AND-PLATFORM.md) · [`authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md`](authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md) · [`authoring/OWNER-WORKING-STYLE.md`](authoring/OWNER-WORKING-STYLE.md) (see also rules 25–31 and section 15 for the later local-build workflow) · checkrides: [`VERA-ASKS-AUTHORING.md`](VERA-ASKS-AUTHORING.md).

**Planning docs (all in `docs/plans/`):** `SUIT-PLAN.md` (14 systems, 43 sub-lessons, archive plan, Vera's arc, content flags, BONUS list, owner questions P1 to P12) · `ch2-script.md` … `ch8-script.md` · `SOURCE-CODE.md` · `GEO.md` · `ADMIN-MODE.md` · `INTRO-AND-SAVE.md` · `VERA-ASKS-ch3-plan.md` and `-draft.md` · `stretch/STRETCH-INDEX.md` (audit of the 7 stretch lessons III.4, III.6, VI.4, VII.2, VII.7, VIII.3, VIII.4). `docs/CHAPTER-PLANS.md` is the older, secondary Chapter I-era plan.

**Generators (`tools/gen/`, historical one-shot tools, see `tools/gen/README.md`):** `gen_pages.py` + `ch2data.json` (Chapter II pages), `gen3.py`, `addarch.py` (Chapter III shells and archive rows), `gen4.py`, `addarch4.py`, `panels.json` (Chapter IV), `gen45.py`, `apply45.py` (Chapter V extract and apply), `mkprompts_ch3.py` (prompts), `fontrem.py` (the +14% px-to-rem conversion). They were run from a work folder that held the site as `./site/`; edit the paths at the top before reuse.

## 13. Art pipeline and refs

**Style.** The look is the **"Holo Lab"** swatch v2: a brighter dusk city lab, cyan holograms with warm amber accents, anime/game-cinematic painted style; the owner rejected an all-blue, too-dark look. Edgy, never schoolish. Details and prompt wording: `docs/STYLE-FINGERPRINT.md`, `tools/PROMPTS*.md`.

**Where the references are (all in the public repo; nothing private was found):**

| Reference | Path in repo | Use |
|---|---|---|
| Avram canonical 1 (drums, arena) | `refs/avram-arena-drums.png` | pass with EVERY lab image |
| Avram canonical 2 (bunk, stretching) | `refs/avram-bunk-stretch.png` | pass with EVERY lab image (always BOTH) |
| Avram earlier supporting ref | `refs/avram-ref-earlier-supporting.png` | supporting only |
| Approved style swatch v2 | `refs/swatch-v2.jpg` = `docs/style/holo-lab-swatch-v2-approved.jpg` | style anchor |
| Historical-only style crop | `refs/ref-hist-pythagoras.jpg` = `docs/style/ref-hist-pythagoras.jpg` | the ONLY style ref for historical sheets |
| Avram lab model sheet | `docs/style/characters/avram-lab-model-sheet.jpg` (= `art-sources/`) | lab art |
| Vera model sheet | `docs/style/characters/vera-model-sheet.jpg` (= `art-sources/`) | lab art |
| Suit look reference | `docs/style/ref-swatch-suit.jpg` | the suit: red and silver, **smooth blank red chest plate** |
| Vera examiner look, Fen, scenes | `tools/sheets/vera/` (`vera-exam.jpg`, `fen.jpg`, `scenes.jpg`, `vera-smile-lab-reroll.jpg`), finals in `assets/art/vera/` | VERA ASKS art |
| Per-chapter model sheets and panel sheets | `tools/sheets/chN-H0` (model sheets), `chN-H1..`, `chN-L1..`, `ch1-I1..` | consistency (pass a good panel as a ref) |

The private working copies of the Avram refs (`a1.png`, `a2.png`, model sheets `m.jpg`, `v.jpg`, swatch `s.jpg`) were byte-identical to the files above (checked by sha256), so nothing extra had to be added. **Never redraw Avram's face from a description; always pass both canonicals.** If a future image tool cannot take references, stop and ask the owner.

**Rules that live here:** lab art passes both Avram refs; historical-only sheets pass ONLY the historical style crop (his face leaked onto Democritus once); Vera is always teen-appropriate with her examiner look only on the VERA ASKS tab; the suit's chest is a smooth blank red plate (no badge, no circle); **Fen Pell** (the absent-minded lab-coat colleague, goggles, sticky notes; owner may want him younger or older: open question 9) appears only in VERA ASKS so far.

**Generation workflow (what worked):** 2×2 sheets at 4:3 with the prompt files in `tools/prompts-chN/`; ask for "panel one/two… NO labels" so the tool does not print position words; "a person, not an animal" when a human must appear; state hair and beard in words and pass a good panel as a ref for recurring historical figures (regenerate only the off quadrant); crop with `tools/crop_sheet.py` (trim gutters W//170, resize to 576 wide, JPEG q80); expect to use about 8 of 12 quadrants. Panel size in the repo is about 576×428 (Vera's art 480 px). Image budget matters (the owner watches usage): reroll only real defects, and log kept flaws in the chapter's ART-REVIEW file. Known kept flaws: PATCH-LIST #2, #16, #20, #28.

## 14. Tests (`tools/`)

Headless Chrome through Playwright. **Runs from the site root** (`python3 tools/test_X.py`; each starts its own `python3 -m http.server` on a fixed port). Needs `pip install playwright` and Google Chrome at `/usr/bin/google-chrome` (all tests launch it with `executable_path` and `--no-sandbox`; on the previous box the venv was `/workspace/suit-venv/bin/python`). Each suite runs at **three sizes: 1366×1024, 1024×768 (landscape iPad) and 768×1024 (portrait iPad)** with touch on, writes screenshots into `tools/shots/` (git-ignored) and an overflow check (`tools/overflow.js`: no horizontal scroll, no clipped elements); the page must show zero console/page errors.

| Suite | Covers | v18 result |
|---|---|---|
| `test_vera.py` | VERA ASKS engine and the Chapter III checkride (every item right and wrong, hints, plan drag, sims, FLIGHT CERTIFIED, CLOAKED Jupiter, 200-seed number sanity, overlap scan, 3 sizes) | 346/346 |
| `test_v18.py` | the full site regression (hub, intro rules, save/restore, admin, Chapters I to V pickers, archive, SOURCE CODE, offline cache list, build label v18) | 727/727 |
| `test_toggle.py` | LITE / DEEP CODE switch, hub button order | 183/183 |
| `test_ch5m2.py` | Chapter V lessons V.1 to V.3 | 202/202 |
| `test_ch5m3.py` | V.4, V.5, Chapter V wrap, archive records | 217/217 |
| `test_headless.py`, `test_v11` … `test_v17`, `smoke4*` | older suites (Chapter I, III, IV regressions); keep for history; the version-numbered ones assert their own build label so they are not expected to pass on a later build | n/a |

**Run the full regression before every release:** `python3 tools/test_vera.py && python3 tools/test_v18.py && python3 tools/test_toggle.py && python3 tools/test_ch5m2.py && python3 tools/test_ch5m3.py` (each must end with no failures). **When you bump a version, copy the latest `test_vNN.py` to `test_v(NN+1).py` and update its build-label and cache assertions**, then add tests for the new lessons. Hard-coded caveat: `test_vera.py` writes certification screenshots to `/workspace/build-vera3/shots` (edit that path on a new box). The full regression also checks the Professor Mode hash against the environment value `PW_ADMIN_PASSWORD` when it is set (the check is skipped if it is unset; the value is never printed): export it only in a fresh shell, never write it down. Hooks for deterministic toy testing are listed in section 4.

## 15. Release and publish procedure

Never push to `main` without the owner's explicit OK.

**Division of work (owner's standing workflow, rules 25 to 31).** All building, testing, screenshots and review happen on the bot's own computer. The Cursor cloud agent never writes features, runs the full test/build cycle, or takes or reviews screenshots; it is used ONLY to publish a finished, verified store archive, in a fresh, short, focused run for each publish.

**A. Local work (the building bot, on the box):**

1. **Finish and test** the milestone in the local working copy (`/workspace/physics-workshop`): all suites in section 14 pass; version bumped in `sw.js` (`pw-vNN`) and `admin.js` (`PW_BUILD`) for a release; `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` updated; secret grep clean (section 15.1).
2. **Package and save:** `tar czf site-vNN.tar.gz` of the tree (exclude `.git` and `tools/shots/`; `git archive --format=tar.gz HEAD` works for a committed tree), compute `sha256sum`, write `site-vNN.tar.gz.sha256` beside it, and save both in the persistent store under `backups/<name>/`. Do this after every milestone; do not publish partial milestones.

**B. Publish job for the Cursor cloud agent (only after the owner's OK; one fresh, focused run):**

  a. **Backup first:** create `backup/main-<current main sha>` (the short sha of `main`'s current HEAD) and push it. Confirm it exists on GitHub before continuing. Then prune older `backup/main-*` branches so only the previous one or two remain.
  b. **Take archive X and verify SHA-256 Y** (compare with the recorded `.sha256`). **Stop if it does not match.**
  c. **Replace `main`'s content** with the archive, keeping any folders the owner names (normally **`refs/`** and **`.nojekyll`**), commit with message Z (e.g. "vNN: <what>") and push `main`.
  d. **Follow-up commit** updating `STATUS.md` with the new `main` sha, the backup branch and the archive sha; push (this commit's sha is the `<S>` for the next backup).
  e. **Quick live checks** (Pages takes about a minute): the named URLs return 200 (e.g. `curl -sI https://albucur.github.io/physics-workshop/index.html`), and `sw.js` shows the new `pw-vNN` version string. Report the shas.

(The building bot may prepare the exact job text; a smoke of changed lessons against the live URL is done on the bot's own computer, never by the cloud agent with screenshots.)

**Earlier step list (still valid as the detail behind B; kept for reference):**


1. **Finish and test** the build in a work folder (`site/`): all suites in section 14 pass; version bumped in `sw.js` (`pw-vNN`) and `admin.js` (`PW_BUILD`); `STATUS.md`, `PATCH-LIST.md`, `CHANGES.md` updated; secret grep clean (section 15.1).
2. **Package**: `tar czf site-final.tar.gz` (exclude `tools/shots/`), sha256 into STATUS, copy to the store.
3. **Clone** the repo fresh: `git clone https://github.com/albucur/physics-workshop`, check out `main`, note `STATUS` HEAD sha (the latest commit; this is `<S>`).
4. **Backup first:** `git branch backup/main-<S> <S>` and `git push origin backup/main-<S>` (use the short sha of main's current HEAD, which is the STATUS follow-up commit of the previous release). Confirm the branch exists on GitHub before continuing. Then delete older `backup/main-*` branches so only the latest one or two remain.
5. **Replace main's content** with the new site: remove everything tracked EXCEPT `.git` and **`refs/`** (and keep `.nojekyll`), unpack the tarball over it, `git add -A`, commit "vNN: <what>", push `main`.
6. **STATUS follow-up commit:** `STATUS.md` must name the new `main` sha, the backup branch just made and the tarball sha; commit "STATUS: vNN live <sha>" and push (this commit's sha is the `<S>` for the NEXT release).
7. **Book-notes sync:** on branch `book-notes`, update `docs/STATUS.md` to the same STATUS (and any new `docs/content-scripts/` or `docs/source-notes/` files) and push that branch; do not touch `main` from it. (After this handover the planning docs also live on `main` in `docs/plans/`; keep `book-notes` as the paraphrased book-notes and script backup.)
8. **Live checks** (Pages takes about a minute): `curl -sI https://albucur.github.io/physics-workshop/index.html | head -1` (expect 200); `curl -s https://albucur.github.io/physics-workshop/sw.js | head -3` shows the new `pw-vNN`; open the hub and each changed lesson against the LIVE URL in a headless browser and run a smoke (no console errors, build label matches). Remember a real device sees the previous version once, then the update.
9. **Report** to the owner: sha of main, backup branch, tarball sha, live checks, what to test on the iPad.

**15.1 Secret grep (do it on every release):** search the whole tree, excluding `.git`, for: the admin password value (never print it: compare by hash only), `password`/`passphrase`/`token`/`secret`/`cookie`/`api_key` assignments, `ghp_`/`github_pat`, vault ids, email addresses other than the `users.noreply.github.com` identity, and Amazon/Kindle login strings. The words "password" and "vault" appear legitimately in docs (the admin prompt; the SOURCE CODE vault); look at each hit's context. The expected clean state is recorded in `STATUS.md`.

Rollback: `git push origin backup/main-<S>:main --force` ONLY with the owner's explicit approval (it overwrites main).

## 16. Current state (as of v18)

- **LIVE: v18** (GitHub Pages from `main`): `main` **`09aaabf`** (v18 site) + STATUS follow-up **`c73622c`**. Chapters **I to V** complete and playable; hub; intro; save/restore; Professor Mode; SOURCE CODE vault (90 cards, LITE/DEEP CODE, math tools sin/cos/tan/ln/VECTOR); Lab Archive (Chapter I: 2 records, then II, III, IV (7), V (13), more); and **VERA ASKS for Chapter III only**.
- **Scripted, not built:** Chapter VI (Relativity; 5 files incl. STRETCH VI.4), VII (Quantum; 7 files, Geo's debut), VIII (Nucleus + finale; 7 files). Scripts in `docs/plans/`.
- **Verified by the bot only (headless):** nothing has been tried on a real iPad yet; STATUS has a 42-row iPad checklist ("★ OWNER: PLEASE TEST ON iPAD").
- **Open patches** (`PATCH-LIST.md` is the source of truth; numbers #15 to #37 summarised): #15 SOURCE CODE vault and math tools need a real-iPad check · #16 Chapter III art flaws (eight minor) · #17 intro needs more work (waiting on owner details) · #18 v11 to v13 iPad checks · #19 III.6 OVERDRIVE Mystery Lamp was designed by the bot (owner to confirm or replace) · #20 Chapter IV art flaws · #21 IV.3 tap-to-add instead of drag · #22 to #23 Chapter IV iPad checks · #24 IV.4 Shutter Duty difficulty needs a playtest · #25 IV.5 tap-to-overlay · #26 LITE/DEEP switch iPad check · #27 hub button order (done) · #28 Chapter V art flaws · #29 math tools (done, iPad check) · #30 V.1 to V.3 iPad checks (V.3 Motor Rhythm tap timing is the main risk) · #31 V.1 electroscope is a tap state machine · #32 Chapter V file layout differs from the script (shared `ch5.css`/`ch5lib.js`) · #33 VECTOR pop-up (done) · #34 V.2 budget display (fixed) · #35 V.4/V.5 iPad checks (two-thumb V.4, circular dial V.5) · #36 VERA ASKS built (done) · #37 VERA ASKS iPad checks. Older: #1 Chapter II toys use sliders instead of drag-and-dial, #2 Chapter II image flaws, #3 II.1 stars count every attempt, #4 intro audio not cached, #7 no real-iPad test, #8 intro slot a2 free, #10 Chapter I Field Tests not built, #12 pulley Job 3 playtest, #13 Field Test `ft()` repeats.
- **Waiting on the owner:** playtest feedback from Avram on a real iPad · **#19 Mystery Lamp** keep or replace · **Shutter Duty difficulty** (IV.4 M1) · **Earth difficulty** in VERA ASKS · **Fen's look** (younger or older?) · **the VERA ASKS deck size** (PICK YOUR TOOLS shows every unlocked Chapter I to III card, up to about 90; group by topic if it feels like a haystack) · the intro rework details (#17) · the "Suit Boosters" name · the full numbered list is in `STATUS.md` section 5.
- **Admin console note:** `admin-console.js` has `LC={1:4,2:4,3:6,4:5,5:5,6:5,7:7,8:7}` (lessons per chapter) and `ONSITE={1:4,2:4,3:6,4:5}` (lessons actually built, an override used while a chapter is mid-build); Chapter V falls back to `LC`. When Chapter VI to VIII are built, check both maps.

## 17. Roadmap and suggested next steps (in order)

1. **Get the owner's iPad playtest feedback** (STATUS checklist) and fix what he reports; tune VERA ASKS only in `vera-config.js`.
2. **Decide the small open items** the owner owes: #19, Shutter Duty, Fen, deck size, intro (#17), "Suit Boosters".
3. **Chapter VI "Relativistic Revolution"** (`docs/plans/ch6-script.md`; 5 files incl. STRETCH VI.4; new `clock` icon, zone `wrist`; new `OPEN CASE` archive type): extract prompts, art, lessons, tests, STATUS (section 12). Milestones: M1 art and prompts, M2 lessons 1 to 3, M3 lessons 4 to 5 and the wrap. Publish when complete.
4. **Geo prerequisites** (section 11), then **Chapter VII "The Law of Quantum"** (7 files, Geo's kayak entrance, `atom` icon, zone `helmet`; 15 archive records) and **Chapter VIII + finale** (7 files, a separate finale screen, zone `spine`, last line "NEXT: you.", Vera's single full smile on the last image).
5. **VERA ASKS for later chapters**: plan first, owner approves, then content (section 7); each later chapter combines earlier ones on the hard tiers.
6. **Polish and debt**: the Chapter I Field Tests (#10), Chapter II drag-and-dial controls (#1), art reroll pass for Chapters III and IV (#16, #20, #28) after the chapters are done, the hub art and suit figure (still CSS drawings), the "Suit Boosters" section if a lesson proves too hard, intro audio offline (#4).
7. **Public release (someday):** rename brands and Avram, remove `refs/`, decide on a private repo with Pages (GitHub Pro).

## 18. The book source

- The book is on the owner's Kindle account (ASIN B00A739ZUQ; read with Kindle Cloud Reader at https://read.amazon.com). **Amazon blocks automated password entry: the owner signs in by hand; a browser agent then reads page by page. No credentials, cookies or tokens may ever be stored in the repo or in notes.** The Kindle copy exists; you only need it if a fact must be re-checked.
- **Paraphrased notes for all 8 chapters exist.** On `main`: `docs/source-notes/ch1-gamow-notes.md`. On the **`book-notes` branch**: `docs/source-notes/ch1…ch8-gamow-notes.md` (paraphrased, with Kindle locations), plus the older script backups under `docs/content-scripts/` (now also in `docs/plans/` on `main`). The method for writing notes: `docs/SCRIPT-PIPELINE.md` section A. `docs/SOURCE-OUTLINE.md` is a secondary outline (verify against the notes); `docs/CHAPTER-PLANS.md` is the older Chapter I-era plan.
- Mark uncertain facts "(check)" in notes and keep them out of captions; copy dates and numbers carefully; never invent false history to be funny.

## 19. Where everything is

**Branches of `albucur/physics-workshop`:**

| Branch | What |
|---|---|
| `main` | the live site (GitHub Pages) |
| `book-notes` | paraphrased book notes (`docs/source-notes/`) and script backups (`docs/content-scripts/`), plus a `docs/STATUS.md` mirror; **not the site** |
| `backup/main-<sha>` | the site just BEFORE a publish. Before each publish, create one, then keep only the previous one or two and prune the older ones. Kept now: `backup/main-79f3dff` (`79f3dff`, main just before the VERA ASKS authoring guide) and `backup/main-c73622c` (`c73622c`) |

**Persistent store (the bot's own, survives box replacement):** `backups/<name>/site-final.tar.gz` with sha256s in `STATUS.md`: `build-ch3b/c/d`, `build-ch4a/b`, `build-ch5a` (v16), `build-ch5b` (v17), `build-vera3` (v18, sha256 `4a2dac6d3307bf6e723bd4d2fa8ff77730982f341e679d2a6322f9ea7bc95cf9`), `progress/` (VERA ASKS drafts, saves), `handover-1/` (this handover build). **Box:** `/workspace/build-*` working folders (lost if the box is replaced; the store and GitHub are the durable copies). If a store path is missing, use the GitHub backup branches.

**Current store and box (baseline pass, 2026-12-11):** the current bot's persistent store root is `/cursor/stores/store-13b0c2c3-487f-4374-bcd2-26c007576d80/backups/`. It starts with the verified v18 baseline `v18-baseline/site-v18-baseline.tar.gz` (made with `git archive` from `main` `6dcac5c`, the docs tip that includes `docs/VERA-ASKS-AUTHORING.md`; sha256 in `v18-baseline/site-v18-baseline.tar.gz.sha256` and in `STATUS.md`). The earlier store folders listed above belong to the previous bot's store. **Box working copy:** `/workspace/physics-workshop` (clone of `main`); Playwright venv `/workspace/pw-venv`; `/workspace/build-vera3/shots` exists so `test_vera.py` can write its shots; `/usr/bin/google-chrome` is present.

## 20. Lessons learned (keep these)

- Historical-only sheets with a single historical style ref stop Avram's face leaking onto historical figures.
- "Panel one/two" + "NO labels" stops sheets printing position words; if it happens, crop 44 px off the top of each quadrant.
- Say "a person, not an animal" when a human must appear.
- CSS `.banner{display:flex}` overrides `hidden`: add `.banner[hidden]{display:none}` where used.
- SVG arcs: the sweep flag decides the side; check angle arcs visually.
- Sticky tab bars overlap element screenshots (artifact, not a layout bug).
- Checking overlap needs real tests: `tools/overflow.js` plus the VERA ASKS overlap scan caught deck and feedback collisions; always test every format at all 3 sizes.
- Drag-reorder with `splice`: adjust the target index when moving down (`if(to>from)to--`).
- Pointer-event drags on iPad: `touch-action:none`, avoid text selection and callouts on hold controls (`-webkit-touch-callout:none; user-select:none`).
- Local checkouts can lag origin: `git fetch && git status` before any reset; diff before `reset --hard`.
- Teen-safe handling: deaths (Archimedes, Hypatia) are told calmly in one caption, no gore; no nudity (the Eureka gag uses a barrel lid and amphora); the Marcellus duck (panel p25) is a happy accident and stays; one duck per chapter is a running gag.
- The service worker serves the previous version once after a release; for tests use a fresh browser context.
- Physics notes: an equal-mass gold/silver alloy spills a volume exactly linear in the silver fraction; Ptolemy's table has sin(i)/sin(r) about 1.25 to 1.34 (steady) while i/r climbs.
- Usage: the owner is usage-conscious; prefer one clear pass over repeated rerolls, and say so before an expensive step.

## 21. Not found / caveats (be honest with the next bot)

- **Real iPad testing has never been done.** Every "works on iPad" is a headless guess.
- The **teaser video and intro audio generators** (a text-to-speech setup, `/workspace/teaser/`) lived on a previous box only; the finished intro assets are in `assets/audio/intro/` and `assets/art/intro/`, but the generator scripts and the teaser mp4 are not in the repo.
- `tools/gen/` scripts expect the old work-folder layout (`site/`, `extract/`, `prompts/`); they are templates, not a one-command build.
- Test scripts contain two hard-coded box paths (`/workspace/build-vera3/shots`, and `/usr/bin/google-chrome`); change them on a new machine.
- Book-notes for Chapters II to VIII are only on the `book-notes` branch (and in the owner's store), not on `main`.
- The old `docs/CHAPTER-PLANS.md`, `SOURCE-OUTLINE.md`, `SCRIPT-PIPELINE.md` and `STYLE-FINGERPRINT.md` were written in the Chapter I era (they still say "Chapter II needs the book"); trust this file and `STATUS.md` where they differ.
