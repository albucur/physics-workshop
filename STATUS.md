# STATUS: Build the Suit (Physics Workshop)

## v35 (2026-12-23 ET) — Jupiter (2.53 g) Vera Asks Tier & Gold TEST PILOT Badge
- **Live build:** `build v35`, Service Worker `pw-v35`.
- **Jupiter unlocked:** `vera-config.js` unlocks Jupiter (`2.53 g`, draw 3, pass 2) immediately after clearing Earth (`unlock: 'earth'`), keeping Earth as the Suit Part `FLIGHT CERTIFIED` checkride and awarding the gold **★ TEST PILOT** badge on Jupiter clear (completion screen, checkride home, chapter Vera tile, `checkrides.html`, and Workshop hub).
- **Full 10-chapter Jupiter bank:** 50 Core Jupiter items (5 per chapter across all 10 Core chapters: Ch II, III, 3.5, IV, V, 5.5, VI, VII, VIII, IX) + 1 Booster bonus item (`C7J1`). All 8 plug-and-chug / `heavy: 1` items dropped; 12 clever existing synthesis items kept; 38 new lower-high-school creative items added. Zero calculus; zero save migration needed.
- **Backups:** `backup/v34-pre-v35-20261223` pushed to GitHub (all prior backup branches `v31`, `v32`, `v33` untouched).


Kept by the bot and updated after every step. Last updated: Sun 2026-12-20, ~4 PM ET (v32 zero-start handover committed on GitHub `main`; v32 is LIVE on GitHub Pages, app unchanged).
Repo: `albucur/physics-workshop`. Store root (current bot): `/cursor/stores/store-13b0c2c3-487f-4374-bcd2-26c007576d80/backups/` (short: **store:**). The previous bot's store root was `/cursor/stores/store-0832725b-2bd6-43a9-94af-bfa3304a39d0/backups/`; the older store folders named below (`build-vera3`, `handover-1`, `handover-2`, …) live there.

| Where | Meaning |
|---|---|
| GitHub | branch + path, with the commit that last touched it |
| store | copy in the persistent store (survives box updates) |
| box | working copy on the bot's computer (lost if the computer is updated) |

**New here? Read `docs/HANDOVER.md` first (everything a zero-knowledge bot needs), then this file.**

## ★ v35 ZERO-START HANDOVER · Wed 2026-12-23, evening (ET)
- Zero-start handover updated from v34 to **v35** on `main` (docs and `handover/` only; app unchanged, still v35 live). **Start at [`handover/ONBOARDING.md`](handover/ONBOARDING.md).**
- `handover/ONBOARDING.md` and `handover/README.md` now describe v35 (Jupiter `2.53 g` VERA ASKS tier after Earth, 50 Core Jupiter items / 51 total, gold ★ TEST PILOT badge, `tools/test_v35_jupiter.py` 49/49, backup branch `backup/v34-pre-v35-20261223`, all four backup branches kept).
- Added `handover/pdfs/`: `Build-the-Suit-Checkrides-by-Planet-v35.pdf` (237 pp, 305 questions) and `Build-the-Suit-Toys-and-Field-Tests-v35.pdf` (72 pp, 107 cards). Keep the two separate; keep nested bookmarks.
- `handover/teaser/README.md`: new **Suno v6.1 Soundtrack Notes** (account, prompting rules, v3 finalist candidates, clean-stem swap rule).

## ★ v34 ZERO-START HANDOVER · Wed 2026-12-23 (ET)
- Full zero-start handover for a new bot on a different account committed on `main` (docs and `handover/` only; app unchanged, still v34 live). **Start at [`handover/ONBOARDING.md`](handover/ONBOARDING.md).**
- Added to `handover/`: `ONBOARDING.md`, canonical refs `refs/a1.png`, `refs/a2.png`, `refs/v.jpg`, `review/curriculum-benchmark/curriculum-attached.txt`, the v4 trailer `teaser/video/build-the-suit-teaser-v4.mp4`, the v4 rebuild pipeline `teaser/v4/`, and the original ~100 s teaser scripts `teaser/sources/original-100s/`.
- The v4 trailer is a separate share video; the app intro is still the v32 720p teaser. Backup branches `backup/v31-pre-v32-20261213`, `backup/v32-pre-v33-20261220`, `backup/v33-pre-v34-20261222` kept.

## 0. v34 RELEASE (Option A Suit Boosters + Core Finale + 10-System Chapter IX) · Tue 2026-12-22 (ET)
- **Live target:** `main` v34, cache `pw-v34`, `PW_BUILD='build v34'`. Previous live v33 (`9deecf4`) backed up to `backup/v33-pre-v34-20261222` while keeping `backup/v31-pre-v32-20261213` and `backup/v32-pre-v33-20261220`.
- **Suit Boosters Experimental Bay (`boosters/`):** 3-file arc beyond serious high school — **B1** (*Holes in Nothing*, from VII.7), **B2** (*The Looking-Glass Zoo*, particle half of VIII.7 + Referee rulings 9.6/9.7), and **B3** (*The Unfinished Blueprints*, from IX.5). Automatic v33→v34 save migration in `store.js`.
- **In-world hardware switch:** `CORE SUIT | SUIT + BOOSTERS` toggle in the Workshop Suit Status header (amber OFF-SPEC LED + Experimental Bay strip + amber schematic hardpoint + Booster filtering in Source Code, Lab Archive, Vera Asks, and Toys). `DEEP CODE` stays untouched as the independent math-depth switch.
- **Core Suit Finale:** VII.6 carries CHAPTER VII COMPLETE; VIII.7 rewritten as Core *Full-Suit Diagnostics* (10/10 systems green, Rossi muon callback, SUIT COMPLETE → Chapter IX); `markComplete()` checks all 10 Core chapters.
- **10-System Chapter IX Rebuild:** Hub updated to ten systems (IX.1–IX.4; IX.5 moved to B3; `INTEGRATED ✓` fires on IX.1–IX.3). IX.1 folds 3.5 & 5.5 into Stages 1, 2, 4 and adds 2 new *Kill One Law* breakers (**ANGULAR MOMENTUM** with `fail-spin-tumble.jpg`, **DOPPLER & OPTICS** with `fail-doppler-optics.jpg`, 11 active + Aristotle). IX.2 swaps 9.6/9.7 to **3.5.2 Circles need a pull** and **5.5.3 The pitch that shifts**. IX.3 adds Hooke, du Châtelet, Euler, Kirchhoff, Doppler to the tech tree. IX.4 ALL-UP TEST adds 6 cross-chapter 3.5 & 5.5 questions across Moon/Mars/Earth.
- **QA:** `tools/test_v34_m1.py`, `tools/test_v34_m2.py`, `tools/test_m1.py`, `tools/test_m2.py`, `tools/test_m3.py` — all green on Desktop (1280×800) and iPad landscape (1024×768).

## 0. v33 STAGING (branch `ch3.5-5.5-staging`, NOT on `main`) · Sun 2026-12-20, ~10:50 PM ET
`main` is still v32 (live). v33 staging = Chapters 3.5 (internal ID 10, `chapters/ch10/`) and 5.5 (ID 11, `chapters/ch11/`), built in three milestones (M1 v32 patches + 3.5, M2 5.5, M3 hub/suit integration + QA). Store archives: `backups/ch3.5-5.5-code/` (milestone tarballs + .sha256 + manifests).
- **M3 (hub + suit):** Workshop wall = ten blueprints in curriculum order I, II, III, 3.5, IV, V, 5.5, VI, VII, VIII (two rows of five) + the IX tile. Interstitial chapters live in `PW_CHAPTERS_X` (chapters.js; `PW_CHAPTERS` stays the eight I-VIII so admin `PW_CHAPTERS[n-1]` indexing is unchanged); order in `PW_ORDER`, helpers `PW_CH`, `PW_CH_ALL`, `PW_CHPOS`. Suit schematic: 3.5 = waist zone, 5.5 = new legs zone; three new modules (`PW_MODULES`): Reaction Wheel Mk I (waist, file 3.5.4), Pulse Bank Mk I (legs, 5.5.1), Zoom Visor Mk II (helmet, 5.5.4), each with its own SVG shape + callout. Counts: 10 systems, 42 giants (computed from tile names), N of 10 parts online (hub, SUIT LOG, save restore, admin console). Toys / Checkrides / SOURCE CODE vault (169 cards) / Lab Archive list 3.5 after III and 5.5 after V. sw.js CACHE `pw-v33` precaches ch10/ch11; admin `PW_BUILD='build v33'`.
- **Fixed (live v32 bug):** `archive/index.html` closed its list.js script tag with an escaped tag, which swallowed the inline renderer, so the Lab Archive index listed nothing. Now a normal closing tag.
- **Not changed (flag for owner):** teaser/intro copy ("A physics workshop in eight chapters", caption "EIGHT SYSTEMS. 26 GIANTS.") and the IX tile line "All eight systems" are left as they were.
- **QA:** tools/test_m3.py (new, 72 checks), test_m1, test_m2, plus legacy suites updated for 10 blueprints / 10 checkrides (test_ch9, test_teaser, test_v28, test_v30, test_v31, test_ch7).

## ★ HANDOVER v32 AND PENDING ITEMS · Sun 2026-12-20 (ET)
- **Live: v32** (published Sun 2026-12-13, 3:00 AM ET). Nothing has been built or published since. The zero-start handover (README, `docs/HANDOVER.md` v4, `docs/HANDOVER-MAP.md`, this file, `handover/`) was approved by Gerry and committed on `main` on Dec 20 (docs and `handover/` only; no app file changed). Start at `README.md`. The same package is in one zip, `build-the-suit-handover-v32.zip`, on the GitHub release handover-v32: https://github.com/albucur/physics-workshop/releases/tag/handover-v32
- **Pending (logged Tue 2026-12-15, 12:33 PM ET; no rebuild yet):** bug: V.4 Field Test scenario text in `chapters/ch5/f4/index.html` has stray markdown asterisks in the HTML (`*Scenario.** *The suit...`); they likely show on screen. Still present in v32. Fix in the next patch.
- **Pending (logged Tue 2026-12-15, 7:55 PM ET; scheduled for the next rebuild):** feature: make the learner's name a setting instead of hard-wired "Avram". About 460 hard-coded mentions in roughly 110 files (story dialogue, speaker labels, image alt text, VERA ASKS questions, Lab Archive records). Plan: one name placeholder and a single name setting that stays Avram by default (no name prompt for now; a generic-user onboarding may come in a future build); test with an unusual name to catch misses. The learner stays a boy and the art does not change. The recorded teaser and intro narration say "Avram", so a generic user would need a name-free narration version (same locked voices).
- **Future build, not scheduled (Dec 16 plan; Dec 20 work plan v4):** chapters "3.5" (after III, Applied Newton, suit system Gyros & Suspension) and "5.5" (after V, Wires, Waves and Lenses, suit system Comms & Optics). Plan: `handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.pdf` (+ .docx). Summary and open decisions: `docs/HANDOVER.md` section 19.
- **Backup branches on GitHub:** after the handover commit, the two newest backups are kept: `backup/main-f1ea7f5` (main just before the handover commit) and `backup/v31-pre-v32-20261213`. On Dec 20, with Gerry's OK, the seven older backup branches were pruned (`backup/v30-pre-v31-20261213` and six older ones); every state remains in `main`'s git history. See README branch map.
- Source of the Dec 15 entries: the previous bot's local `/workspace/v32-build/STATUS.md` and store `backups/status/STATUS-20261215.md` (identical), copied to `handover/status-history/`.

## 0. v32 milestone (LIVE on GitHub Pages) · Sun 2026-12-13, 3:00 AM ET
**v32 = higher-bitrate 720p intro teaser (15,968,160 bytes, 1280x720 Main L3.1, ~609 kb/s video, 96 kb/s AAC, faststart) shown in a centered window capped at its native 1280x720 (scales down on iPad/phone, never upscales), with the full-screen button removed.** Published on GitHub Pages. Built on main v31 (`1e9f8de`). Backup branch `backup/v31-pre-v32-20261213` points at `1e9f8dede6607e0f9111f9e23ba3aac66971e50b` (main just before this publish). Overlay archive: store `backups/v32-teaser-hq/site-v32-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`), sha256 `a118510f77a0c217f8bfbde69851306c661122a150e3fe35e6327a47073a7094`. Cache `pw-v32`, `PW_BUILD='build v32'`. Details: CHANGES.md v32.

## 0. v31 milestone (published) · Sun 2026-12-13, 2:31 AM ET
**v31 = compressed 720p intro teaser (7.4 MB, was 20.6 MB) + Safari streaming guard in sw.js + removal of the big Jupiter-locked banner on the Checkride landing.** Published on GitHub Pages. Built on main v30 (`1920fc3`). Backup branch `backup/v30-pre-v31-20261213` points at `1920fc3e5369ab6e54d97028410099513ea36fbc` (main just before this publish). Overlay archive: store `backups/v31-video-cleanup/site-v31-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`), sha256 `41ac4c17727de7f8c4b1bb7db580299dc2ca27871fb5d13905e98c50c86aadc3`. 1080p master video: store `backups/v31-video/build-the-suit-teaser-1080p-master.mp4`. Cache `pw-v31`, `PW_BUILD='build v31'`. Details: CHANGES.md v31.

## 0a. v30 milestone (published) · Sun 2026-12-13, 1:41 AM ET
**v30 = PREFLIGHT CHECK tier (29 conceptual items moved out of Jupiter) + Jupiter LOCKED (14 numeric items banked) + Preflight splash + active-tier totals.** Published on GitHub Pages. Built on main v29 (`1fa3e92`). Backup branch `backup/v29-pre-v30-20261213` points at `1fa3e924b70b98941dd81d62a893c7beaa323269` (main just before this publish). Overlay archive: store `backups/v30-preflight/site-v30-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`), sha256 `e6eb700462ecb90b65d3cb1b631a19ac0b6d1fe7358ebe8cabd46b71fd349932`. Cache `pw-v30`, `PW_BUILD='build v30'`. Details: CHANGES.md v30.

## 0a. v29 milestone (published) · Sat 2026-12-12, 9:18 PM ET
**v29 = Chapter IX bug fixes (t91u), shared return links, banner docking, Vector-explainer audit, math-function helpers in Toys/Field Tests, VERA ASKS gravity-well splash.** Published on GitHub Pages. Built on main v28 (`fa89117`). Backup branch `backup/v28-pre-v29-20261212` points at `fa89117949f1710da3623088dcec885113652550` (main just before this publish). Overlay archive: store `backups/v29-ch9-fixes/site-v29-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`), sha256 `a7618a7cadb427b65acbf3088a600f4b28aec91f1b83005be91e4df48013c037`. Cache `pw-v29`, `PW_BUILD='build v29'`. Details: CHANGES.md v29.

## 0. v28 milestone (published) · Sat 2026-12-12, 7:07 PM ET
**v28 = Professor/Demo SHOW ANSWERS + PLUG THEM IN, Demo Mode (button + magic link), Workshop shortcuts (toys.html, checkrides.html), chapter Lab Archive cards, heavy-math UI strip.** Published on GitHub Pages. Built on main v27 (`77df007`). Backup branch `backup/v27-pre-v28-20261212` points at `77df0077f1ca641a3161abb0fc30915074cf179c` (main just before this publish). Overlay archive: store `backups/v28-demo-prof/site-v28-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`), sha256 `a64540fa03432a6b1aa62beed90a8597d15f8f5aaac16a75fdc32f273df8fc79`. Cache `pw-v28`, `PW_BUILD='build v28'`. Details: CHANGES.md v28. Tests: test_v28 1096/1096 (4 viewports, 192 answer pop-ups, 173 plugs), test_ch9 331/331, test_teaser 107/107.

## 0. v27 milestone (published) · Sat 2026-12-12, 5:26 PM ET
**v27 = Chapter IX · INTEGRATION: THE WHOLE MACHINE.** Built on top of main v26 (48ed692). Overlay archive: store backups/v27-ch9/site-v27-ch9-overlay.tar.gz (+ .sha256, .manifest.txt). Cache pw-v27, PW_BUILD build v27. Details: CHANGES.md v27. Tests: test_ch9 331/331 (4 viewports), test_teaser 107/107, test_ch8 199/199.

## 0. v26 milestone (published) · Sat 2026-12-12, 4:11 PM ET
**v26 = the Build the Suit teaser is the app intro** (owner t67u). Published on `main` at `7e22cf5ff477ab2aff024098b73dc22a549e9c7b` (`7e22cf5`). Backup branch `backup/main-f8bb111` points at `f8bb11168e35f1708322ede67af3bae8017fcf1c` (main just before this publish). Archive: store `backups/v26-teaser/site-v26-teaser-overlay.tar.gz` (+ `.sha256`), sha256 `4f90219535a77880502e465e3b497fdaac1b846684f0791cdd7d58addc7e0b74`. Cache `pw-v26`, `PW_BUILD='build v26'`.
- Gate poster + WATCH THE TEASER / SKIP TO WORKSHOP, theater (assets/js/teaser.js) with play/pause, scrub, mute, full screen, Esc; seen state in pw.ui.v1.teaserSeen; hub WATCH INTRO replay; coded 40 s intro kept as the offline fallback; MP4 20.6 MB at 1920x1080 (not precached, the service worker passes /video/ through). Tests: tools/test_teaser.py (3 viewports + service worker + offline), results in CHANGES.md v26.

## 0. v25 milestone (published) · Sat 2026-12-12, 7:02 AM ET
**v25 = 10 v22 patches + Chapters VI–VIII + Geo + Suit Finale + all VERA ASKS checkrides.** Published on `main` at `3ca0b680e853b17d6e0563f0b5e41e27f24a9001` (`3ca0b68`). Backup branch `backup/main-2f19548` points at `2f195480e87224fb5b1cf065a3d769ee75c309cb` (main just before this publish). Archive: store `backups/v25-ch8/site-v25-ch8.tar.gz` (+ `.sha256`), sha256 `3432c3b4847368830eb3a1106c3eb10718edd36a6db0ac674e9bd88f53f57f92`. Cache `pw-v25`, `PW_BUILD='build v25'`.
- Chapter VIII (The Atomic Nucleus and Elementary Particles) + Suit Finale + final VERA ASKS. File VIII picker (STRETCH on VIII.3/VIII.4, FINAL on VIII.7), VIII.1–VIII.7 (53 story panels incl. Geo in VIII.2/4/5/6 and the p52 finale cameo, 6 archive images), seven real canvas toys, seven Field Tests, 18 Archive records, 16 SOURCE CODE cards (topic Nucleus), chapters/finale/, Professor Mode built list I–VIII. VERA ASKS Ch VIII: 30 items 8/8/8/6 (10 tools / 5 commit / 15 argue). HEAVIER MATH flags: C8E6, C8J4. Decisions: docs/plans/V25-DECISION-LOG.md.

## 0. v24 milestone (LOCAL, store archive only) · Sat 2026-12-12, ~5:40 AM ET
**v24 = Chapter VII (The Law of Quantum) + Chapter VII VERA ASKS.** Built: File VII picker (7 cards, STRETCH on VII.2/VII.7), VII.1–VII.7 pages (55 story panels + Geo's kayak entrance k1–k5 + 7 archive images), Geo speaker g (GEO (HOLO), glitch, reduced-motion safe), seven real canvas toys (beam tube, crystal turntable, gold-foil gallery, photoelectric gate, electron stairs, Heisenberg microscope, track reader), seven Field Tests, 16 Archive records (incl. BONUS kayak), 15 SOURCE CODE cards (topic Quantum, deck 119), hub Chapter VII open (atom icon, helmet zone), Ch VI finale links File VII. VERA ASKS Ch VII: 30 items 8/8/8/6 (18 tools / 4 commit / 8 argue), sims photogate/bohrjump/uncert/pair. HEAVIER MATH flags: C7E5, C7J2, C7J4. Owner to check: Geo's look (tools/sheets/ch7-H0/geo-model.jpg). Shipped inside the v25 publish (not its own `main` release). Store: backups/v24-ch7/site-v24-ch7.tar.gz. Decisions: docs/plans/V24-DECISION-LOG.md.
- Secret grep (HANDOVER 15.1), Sat 2026-12-12, ~5:40 AM ET: clean (no token strings, no emails besides the noreply identity; only docs prose hits).
## 0. v23 milestone (LOCAL, store archive only) · Sat 2026-12-12, ~4:20 AM ET
**v23 = Chapter VI (Relativistic Revolution) + Chapter VI VERA ASKS.** Built: File VI picker, VI.1–VI.5 pages (story with 44 new panels + 5 archive images, patch notes, part cards, chapter-done box), toys as real touch canvas sims on the mission engine (river race + cogwheel, train sync + light clock, speed adder + suit scale, cone dispatcher with drag-and-drop, curved billiard table with peg triangles), FT64 light-delay dial, 12 Archive records, 14 SOURCE CODE cards (deck 104), hub Chapter VI open. VERA ASKS Ch VI: chapters/ch6/vera.html + vera-data.js (30 items 8/8/8/6; 21 tools, 4 commit, 5 argue), sims lightclock/veladd/elevator/emc2, tile on File VI, hub FLIGHT CERTIFIED (Clocks & Navigation). ⚠️ HEAVIER MATH: C6J3 only. Archive cross-links mercury ↔ mercuryClosed and gravityCold ↔ gravityCold6. Still to do: 4 art flaws; FT61/62/63/65 still form-based. Shipped inside the v25 publish (not its own `main` release). Store: backups/v23-ch6/site-v23-ch6.tar.gz. Decisions: docs/plans/V23-DECISION-LOG.md.

## 0. v22 milestone (LOCAL, store archive only) · Sat 2026-12-12, ~3:45 AM ET
**v22 = Milestone 1 patch rebuild** (10 owner patches: PICK YOUR TOOLS chapter/topic tabs + toolbelt, single scroller, 26-giants Workshop line, tile labels on top, BONUS-only wording, static intro gate, drag cues, VECTOR chip, ELLIPSE tool, LITE in-card DEEP CODE preview). Shipped inside the v25 publish (not its own `main` release; owner t33u: progressive backups only). Store: backups/v22-patches/site-v22-patches.tar.gz. Details: CHANGES.md v22.
- **iPad checklist for v22:** fresh load, gate, ENGAGE (music + voices on) / JUMP · SKIP mid-intro · hub tiles (labels on top, portrait too) · a checkride PICK YOUR TOOLS: switch chapters, badges, toolbelt pills · Kepler 1 ELLIPSE drag · a LITE card with a deeper form: SEE IN DEEP CODE, BACK / close.

## 0. v21 milestone (published) · Sat 2026-12-12, 2:46 AM ET
**v21 = Chapter V VERA ASKS checkride, Standing Order removal, and Ch V cleanups.** Published on `main` at `ef49c8716f7e666ce0eef00edef55c4e53c30028` (`ef49c87`). Backup branch `backup/main-e2da7b3` points at `e2da7b37d27e65ffa237749fe10033525537e3b7` (main just before this publish). Archive: store `backups/v21-ch5-vera/site-v21-ch5-vera.tar.gz` (+ `.sha256`), sha256 `3d1076b679e51cd6a0426419f9628313b6beae59e4719c9bc19728bc12601e26`. Cache `pw-v21`, `PW_BUILD='build v21'`.
- Chapter V VERA ASKS + t25u Standing Order removal. All 9 Playwright suites green; 200-seed numeric sanity green; secret grep clean.

## 0. v20 milestone (published) · Sat 2026-12-12, 1:34 AM ET
**v20 = owner t17u–t23u patches (Milestone 1) + Chapter IV VERA ASKS checkride (Milestone 2).** Published on `main` at `794f0769b609ee08cbf1aefa50c52986cd10c3e1` (`794f076`). Backup branch `backup/main-cdd31b7` points at `cdd31b71cbc70ca3135f7ba8bbba7d5586bb42de` (main just before this publish). Archive: store `backups/v20-ch4-vera/site-v20-ch4-vera.tar.gz` (+ `.sha256`), sha256 `f8fae4d16b34a30991eb62e19581c3acd07e671ebfb3b03f3bcd477dccc8ce1a`. Cache `pw-v20`, `PW_BUILD='build v20'`.
- Chapter IV checkride (part **Heat Management**): `chapters/ch4/vera.html`, `chapters/ch4/vera-data.js` (30 items C4M1–8, C4R1–8, C4E1–8, C4J1–6), sims `plateau`, `echo`, `walk`, `fringes`; File IV tile; hub stamp.
- Milestone 1: Law-card return, SHOW ANSWER, Jupiter ending, briefing copy, crew strip, gravity pun, Spaceport Ferrum, `fieldlines`, tile copy.
- Tests: new `tools/test_vera_ch4.py`, `tools/test_v20m1.py`. Results: CHANGES.md v20.
- **iPad checklist for v20:** finish IV.1–IV.5 → File IV tile → Moon/Mars/Earth (sims plateau, echo, walk, fringes readable) · Professor Mode SHOW ANSWER → BACK / NEXT · a REVIEW card → ✕ returns to VERA ASKS · crew strip thumbnails · hub stamp Heat Management.

## 0. v19 milestone (published) · Fri 2026-12-11, 11:21 PM ET
**v19 = Chapter II VERA ASKS checkride + owner t14u engine/UI patches.** Published on `main` at `11427889c0a049ab9ef6af58629b6f11606136fb` (`1142788`). Backup branch `backup/main-c1495a3` points at `c1495a3c405830784847dd1f5ce98f55d00126ea` (main just before this publish). Built and tested in the box working copy `/workspace/physics-workshop`; archive in store `backups/v19-ch2-vera/site-v19-ch2-vera.tar.gz` (+ `.sha256`), sha256 `df4fada3a65af717f3a2ce97a5063acd0a83b5fc307006650262c205ae64daef`. Cache `pw-v19`, `PW_BUILD='build v19'`.
- Chapter II checkride (tests Chapters I + II; suit part **Targeting & Trajectory**): `chapters/ch2/vera.html`, `chapters/ch2/vera-data.js` (23 items C2M1–C2M8, C2R1–C2R6, C2E1–C2E5, C2J1–C2J4; owner t12u swaps: C2E4 crown alloy, C2M8 bug-only), 3 new sims `drips`, `canshot`, `mirror`; tile on File II (locked until II.1–II.4 are done), hub stamp.
- t14u patches: Professor Mode ribbon SKIP QUESTION; START CHECKRIDE no longer covers the planets (Ch II + III, shared `assets/js/vera-tile.js`); PRE-FLIGHT BRIEFING with Fen + altitude/pass rules + fuel/hints + certification; stem with good habits; tap-to-enlarge portraits.
- Tests: new `tools/test_vera_ch2.py`; version strings bumped in `test_vera`, `test_v18`, `test_ch5m2`, `test_ch5m3`. Results: CHANGES.md v19.
- **iPad checklist for v19:** File II tile after finishing II.1–II.4 (planets visible above the button) · read the briefing, tap Fen's and Vera's portraits (lightbox opens; closes on ✕ / tap outside) · fly Moon → Mars → Earth (sims drips / canshot / mirror readable, plan drag works) · FLIGHT CERTIFIED on the hub's Chapter II tile · Professor Mode: SKIP QUESTION in the top ribbon walks through a run · File III tile button no longer covers the planets.

## 1. Live now

**https://albucur.github.io/physics-workshop/index.html: v32 is LIVE** (published Sun 2026-12-13, 3:00 AM ET: higher-bitrate 15.9 MB 720p Main-profile faststart intro teaser in a centered theater window capped at native 1280x720, with the fullscreen stretch removed; cache `pw-v32`, build label `build v32`). Backup `backup/v31-pre-v32-20261213` at `1e9f8de`. Archive: store `v32-teaser-hq/site-v32-overlay.tar.gz`, sha256 `a118510f77a0c217f8bfbde69851306c661122a150e3fe35e6327a47073a7094`. Earlier: v31 (compressed 720p Main-profile faststart intro teaser at 7.4 MB, Safari service worker media Range bypass, and removal of the redundant horizontal Jupiter-locked banner on the Checkride landing) published Sun 2026-12-13, 2:31 AM ET. Before that, v30 (VERA ASKS Preflight Check tier with the 29 conceptual Jupiter questions, sleek armored flight suit Preflight Check splash with Vera's line, and Jupiter locked for now with its 14 numeric items banked) published Sun 2026-12-13, 1:41 AM ET. Before that, v29 (Chapter IX navigation and Option A restore UI, Hub Toys/Checkrides return links, Professor/Demo banner sticky offset, Vector explainer audit keeping Newton 2 in LITE, Toys/Field Tests math-function pop-ups, VERA ASKS per-planet skippable gravity-well splashes with banded Jupiter) published Sat 2026-12-12, 9:18 PM ET.

**Handover pass (2026-12-11 evening, `handover-1`):** docs and tools only, **no game file changed, no version bump** (still v18). New: rewritten `docs/HANDOVER.md` (v3) and `README.md`; all planning scripts copied into `docs/plans/`; chapter generators in `tools/gen/`; this STATUS refreshed. Tarball: store `handover-1/site-final.tar.gz` (its sha256 is in `handover-1/site-final.tar.gz.sha256` beside it and in the hand-off report, since a file cannot contain its own hash). Published on `main` at `cf8c1d1`. Backup branch `backup/main-c73622c` pointed at `c73622c` (the site just before this docs pass); it was pruned on the v19 publish.

| In the live site | GitHub |
|---|---|
| Chapter I (I.1–I.4), pulley-ship toy with 3 jobs in I.2 | `main` `chapters/ch1/` |
| Chapter II (II.1–II.4) + **VERA ASKS** checkride | `main` `chapters/ch2/`, `chapters/ch2/vera.html` |
| Chapter III (III.1–III.6, two STRETCH) + **VERA ASKS** checkride (23 questions, 4 tiers) | `main` `chapters/ch3/`, `assets/js/vera-*.js` |
| Chapter IV (IV.1–IV.5) + **VERA ASKS** checkride, hub zone `back` | `main` `chapters/ch4/`, `chapters/ch4/vera.html` |
| Chapter V (V.1–V.5) + **VERA ASKS** checkride, VECTOR tool, hub right arm | `main` `chapters/ch5/`, `chapters/ch5/vera.html` |
| Chapter VI (VI.1–VI.5) + **VERA ASKS** checkride | `main` `chapters/ch6/`, `chapters/ch6/vera.html` |
| Chapter VII (VII.1–VII.7) + **VERA ASKS** checkride, Geo | `main` `chapters/ch7/`, `chapters/ch7/vera.html` |
| Chapter VIII (VIII.1–VIII.7) + **VERA ASKS** checkride, Suit Finale | `main` `chapters/ch8/`, `chapters/ch8/vera.html`, `chapters/finale/` |
| SOURCE CODE vault: 135 cards, LITE / DEEP CODE, sin/cos/tan/ln/VECTOR/ELLIPSE tools | `main` `assets/js/sourcecode*.js`, `source/` |
| Lab Archive (records for Chapters I–VIII) | `main` `archive/` |
| Teaser intro (gate, theater, hub WATCH INTRO; coded intro is the offline fallback), save/restore code, Professor Mode, hub tiles | `main` `assets/js/teaser.js`, `intro.js`, `save.js`, `admin.js`, `index.html` |
| PATCH-LIST.md, CHANGES.md, this file | `main` (root) |

**Versions and archives** (store root `backups/`; each folder holds `site-final.tar.gz`):

| Version | What | Store folder |
|---|---|---|
| v10–v11 | SOURCE CODE vault; fonts +14%, intro rule, SOURCE CODE tab, Chapter III art | `build-ch3b` |
| v12 | III.2–III.4 | `build-ch3c` |
| v13 | Chapter III complete | `build-ch3d` (sha `a21251ad…5aac81` for the earlier live build `build-ch3`) |
| v14 | Chapter IV IV.1–IV.3 | `build-ch4a` (`26579cd1…b3f5`) |
| v15 | Chapter IV complete | `build-ch4b` (`fd070a68…f45f2`) |
| v16 | milestone: V.1–V.3 (GitHub branch pruned; archive only) | `build-ch5a` |
| v17 | Chapter V complete | `build-ch5b` |
| v18 | VERA ASKS (Chapter III) | `build-vera3` (`4a2dac6d…95cf9`) |
| handover-1 | v18 + docs only | `handover-1` |
| v19 | Chapter II VERA ASKS + t14u engine/UI patches | `v19-ch2-vera` (`df4fada3…4daef`) |
| v20 | Chapter IV VERA ASKS + Spaceport Ferrum and t17u–t23u engine/UI patches | `v20-ch4-vera` (`f8fae4d1…8ce1a`) |
| v21 | Chapter V VERA ASKS checkride, Standing Order removal, and Ch V cleanups | `v21-ch5-vera` (`3d1076b6…01e26`) |
| v22 | 10 owner patches (shipped in v25; not its own release) | `v22-patches` |
| v23 | Chapter VI + Chapter VI VERA ASKS (shipped in v25) | `v23-ch6` |
| v24 | Chapter VII + Geo + Chapter VII VERA ASKS (shipped in v25) | `v24-ch7` |
| v25 | 10 v22 patches + Chapters VI–VIII + Geo + Suit Finale + all VERA ASKS checkrides | `v25-ch8` (`3432c3b4…57f92`) |
| v26 | teaser video is the app intro (gate, theater, hub replay) | `v26-teaser` (`4f902195…e0b74`) |
| v27 | Chapter IX · INTEGRATION: THE WHOLE MACHINE | `v27-ch9` |
| v28 | Professor Mode Show Answers + Plug Them In, Demo Mode + magic link, Workshop hub Toys/Checkrides launchers, Chapter Lab Archive thumbs, heavy-math UI strip | `v28-demo-prof` (`a64540fa…8fc79`) |
| v29 | Chapter IX navigation and Option A restore UI, Hub Toys/Checkrides return links, Professor/Demo banner sticky offset, Vector explainer audit (Newton 2 stays in LITE), Toys/Field Tests math-function pop-ups, VERA ASKS gravity-well splashes (published) | `v29-ch9-fixes` (`a7618a7c…13c037`) |
| v30 | VERA ASKS Preflight Check tier (29 conceptual items), sleek Preflight Check splash, Jupiter locked (14 numeric items banked) (published) | `v30-preflight` (`e6eb7004…fd349932`) |
| v31 | compressed 720p intro teaser (7.4 MB, Main-profile faststart), Safari service worker media Range bypass, redundant horizontal Jupiter-locked banner removed from the Checkride landing (published) | `v31-video-cleanup` (`41ac4c17…6aadc3`) |
| **v32** | **higher-bitrate 720p intro teaser (15.97 MB) in a window capped at native 1280x720, fullscreen stretch removed (LIVE)** | `v32-teaser-hq` (`a118510f…3a7094`) |

**Backup branches** (retention, owner 2026-12-12: before each publish create `backup/main-<sha>`, then keep only the previous one or two backup branches and prune the older ones): `backup/v31-pre-v32-20261213` (`1e9f8dede6607e0f9111f9e23ba3aac66971e50b`, main just before the v32 publish; left on origin untouched), `backup/v30-pre-v31-20261213` (`1920fc3e5369ab6e54d97028410099513ea36fbc`, main just before the v31 publish; left on origin untouched), `backup/v29-pre-v30-20261213` (`1fa3e924b70b98941dd81d62a893c7beaa323269`, main just before the v30 publish; left on origin untouched), `backup/v28-pre-v29-20261212` (`fa89117949f1710da3623088dcec885113652550`, main just before the v29 publish; left on origin untouched), `backup/v27-pre-v28-20261212` (`77df0077f1ca641a3161abb0fc30915074cf179c`, main just before the v28 publish; left on origin untouched), `backup/main-f8bb111` (`f8bb11168e35f1708322ede67af3bae8017fcf1c`, main just before the v26 publish) and `backup/main-2f19548` (`2f195480e87224fb5b1cf065a3d769ee75c309cb`, main just before the v25 publish). Older `backup/main-*` branches were pruned (`backup/main-e2da7b3`, `backup/main-cdd31b7`, `backup/main-c1495a3`, `backup/main-6dcac5c`, `backup/main-c73622c`, and `backup/main-79f3dff` deleted); `milestone/v16` was already deleted. `book-notes` holds the paraphrased book notes (`docs/source-notes/`), script backups (`docs/content-scripts/`) and a mirror of this file; it is not the site.

**VERA ASKS authoring guide (2026-12-12, `handover-2`):** new `docs/VERA-ASKS-AUTHORING.md` (docs only, no game file changed, still v18), linked from `docs/HANDOVER.md` section 7 and `README.md`. Published on `main` at `2deb916`. Tarball: store `handover-2/site-final.tar.gz`, sha256 `acbe4f3ea4b93b38eb96aa6ebcb0ae6bca2cf3f79d76999df2af4374e2e85aa1`.

**Local baseline pass (Fri 2026-12-11, ~9:30 to 9:50 PM ET; docs only, no game file changed, no version bump, nothing committed or pushed):** the current bot took over under the owner's new standing workflow (build, test, screenshot and review locally on the bot's own computer; the Cursor cloud agent only publishes finished, verified store archives; rules 25 to 31 in `docs/HANDOVER.md` section 3, publish job in section 15).
- **Baseline `main`:** pulled `79f3dff`, then `main` moved to **`6dcac5cc4beb42607aabb3d3f68ec1ac96bafb97`** (`6dcac5c`, STATUS follow-up after the VERA ASKS authoring guide `2deb916`). Fast-forwarded cleanly; `git diff --stat 79f3dff..6dcac5c` touched docs only (`README.md`, `STATUS.md`, `docs/HANDOVER.md`, new `docs/VERA-ASKS-AUTHORING.md`), so the regression was not re-run.
- **Baseline archive:** store `v18-baseline/site-v18-baseline.tar.gz` (`git archive` of `6dcac5c`, no `.git`, no `tools/shots/`), sha256 `b879b62456fa0c40c9c63540e3da53a432edbf72ad47fb1dc00fa499c3475ac6` (also in `v18-baseline/site-v18-baseline.tar.gz.sha256`). The earlier archive of `79f3dff` (sha256 `cd3db8c5…5a1991`) is kept in `v18-baseline/superseded-79f3dff/` for now.
- **Local regression** (box `/workspace/physics-workshop`, Playwright in `/workspace/pw-venv`, Google Chrome 157 at `/usr/bin/google-chrome`, headless at 1366×1024, 1024×768, 768×1024): `test_vera` 346/346, `test_v18` 726/726, `test_toggle` 183/183, `test_ch5m2` 202/202, `test_ch5m3` 217/217; exit code 0 for all; **0 overflow, 0 page errors** in every suite. `test_v18` shows 726 instead of the recorded 727 because its extra check (admin hash vs `PW_ADMIN_PASSWORD`) is skipped when that environment value is unset, and it was unset here.
- **Local edits, now published** in the authoring-pack commit `17366a9620738ac45c573ed307ed095dd1f07d02`: this section and the store root above in `STATUS.md`; the workflow rules in `docs/HANDOVER.md` sections 3, 15 and 19.
- **Secret grep (HANDOVER 15.1), Fri 2026-12-11, 9:48 PM ET, whole tree excluding `.git`:** clean. No `ghp_`/`github_pat` or other token strings; the only email address is `albucur@users.noreply.github.com`; no vault ids; no Amazon/Kindle login strings (only instructions that the owner signs in by hand); the only password-like assignment hits are prose in `docs/plans/ADMIN-MODE.md` and minified KaTeX code; `assets/js/admin.js` holds only the 64-hex SHA-256 admin hash. `PW_ADMIN_PASSWORD` was not set in this shell, so the hash was not compared against the password value.


**Authoring pack published (Fri 2026-12-11, 10:22 PM ET; docs only, no game file changed, no version bump):** the owner's 725-line authoring pack is on `main` at `17366a9620738ac45c573ed307ed095dd1f07d02` (`17366a9`). Backup branch `backup/main-6dcac5c` pointed at `6dcac5cc4beb42607aabb3d3f68ec1ac96bafb97` (main just before this docs update); it was pruned on the v20 publish. Content unchanged apart from short filing notes.
- **New:** [`docs/OWNER-RULES-LEDGER.md`](docs/OWNER-RULES-LEDGER.md) (the pack header, table of contents and owner rules ledger t1–t78, with sections 10 "Gaps found by the audit" and 11 as an appendix); [`docs/authoring/MATH-POPUPS.md`](docs/authoring/MATH-POPUPS.md); [`docs/authoring/SOURCE-CODE-CARDS.md`](docs/authoring/SOURCE-CODE-CARDS.md); [`docs/authoring/CHAPTER-FROM-GAMOW.md`](docs/authoring/CHAPTER-FROM-GAMOW.md); [`docs/authoring/GEO.md`](docs/authoring/GEO.md); [`docs/authoring/ART-AND-CHARACTERS.md`](docs/authoring/ART-AND-CHARACTERS.md); [`docs/authoring/UI-AND-PLATFORM.md`](docs/authoring/UI-AND-PLATFORM.md); [`docs/authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md`](docs/authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md); [`docs/authoring/OWNER-WORKING-STYLE.md`](docs/authoring/OWNER-WORKING-STYLE.md) (with a cross-reference to HANDOVER §3 rules 25–31 and §15 for the later local-build / cloud-agent-publish-only workflow). Indexed in `README.md` and `docs/HANDOVER.md` section 12, alongside [`docs/VERA-ASKS-AUTHORING.md`](docs/VERA-ASKS-AUTHORING.md).
- **Stale docs fixed:** `docs/HANDOVER.md` §12 "Never delete older tarballs" → keep only the previous one or two backup branches and store archives, prune older ones (rule 23, t70u). `docs/STYLE-FINGERPRINT.md` line 13 "(in the portable zip only; NOT in the public repo)" → the Avram refs are in `refs/` in the public repo and kept on every publish. Same fix in `tools/PROMPTS_V2.md` line 3.
- **Audit gaps still open (not doc contradictions, left for the owner or later work):** `docs/plans/SOURCE-CODE.md` says it is generated from the data file, but no generator is in the repo (update by hand); brand words remain in ban lists (`docs/HANDOVER.md` rule 2, `docs/SCRIPT-PIPELINE.md`, `docs/STYLE-FINGERPRINT.md`, brand-check lines in `docs/plans/ch6-script.md` and `ch7-script.md`, the word list in `tools/test_vera.py`), edits held until the owner approves; early messages t1–t16 survive only as summaries; Suit Boosters section and Geo are not built; undocumented owner details: what bothers him about the intro (#17), Fen's age, the final "Suit Boosters" name. Chapter II VERA ASKS plan: `docs/plans/VERA-ASKS-ch2-plan.md` (awaiting the owner's review).

## ★ OWNER: PLEASE TEST ON iPAD

Nothing below has been tried on a real iPad yet; the bot tests headless only. Open the live site from the **Home Screen icon** unless a line says otherwise. Tick what works and tell me what doesn't (a screenshot helps).

| # | Where to go | What to look for | Patch |
|---|---|---|---|
| 1 | Hub → SAVE / RESTORE | COPY SAVE CODE, paste it into Notes, then paste it back with RESTORE (ideally on a second device or in Safari vs the Home Screen app): progress comes back, the code's date shows; SHARE… opens the share sheet; any clipboard prompt is OK. | #7 |
| 2 | First tap anywhere on the intro | Sound starts on the first tap; the mute button works and is remembered next time. | #7 |
| 3 | Any toy with a slider or drag (I.2 pulley ship, II toys) | Dragging moves the control, **not** the page; the I.2 Job 3 feels hard but fair. | #7, #12 |
| 4 | Close the app fully, then open it from the Home Screen icon | The intro plays (first frame is the title card). Then open a lesson and press **Back**: the intro must **not** replay. Pull to refresh: it plays again (by design). | #17, #18 |
| 5 | Hub tiles, lesson text, toy panels | Fonts (+14% in v11) read comfortably at arm's length; nothing overlaps or is cut off. | #18 |
| 6 | Any lesson → **SOURCE CODE** tab, then tap a card | The pop-up scrolls with one finger **only when it is too long**, the page behind stays still, and a **"more below"** hint shows when there is more; it disappears at the bottom. Vault → card → Back returns to the lesson tab. | #15, #18 |
| 7 | Hub → SOURCE CODE vault | LAW DECRYPTED hologram after finishing a lesson; FILE IT animation; tap symbols and the small chips; on the slope/refraction card tap **sin** and drag the triangle handle with a finger; equations look right with Wi-Fi off. | #15 |
| 8 | Turn the iPad to **portrait** in any lesson | All five lesson tabs fit and tap; nothing overlaps. | #18 |
| 9 | III.4 Pressure Points → TOY, mission LIFT IT | **Hold-to-pump**: holding the pump button keeps pumping; letting go stops; no text selection or callout pops up. Also try the OVERDRIVE · HOLD THE CARD mission (check the label fits). | #18 |
| 10 | III.5 → TOY | **Band taps**: each tap on the bands registers on the first try (no double-tap zoom, no page jump). | #18 |
| 11 | III.6 → TOY | **Live band drag**: the interference bands move smoothly while you drag; the OVERDRIVE · MYSTERY LAMP mission is playable. | #18, #19 |
| 12 | Hub → press and hold the small build label at the bottom for 3 s | **Admin long-press**: the password box opens; no text selection or iOS callout appears; your password works; Exit returns to normal. | admin |
| 13 | Hub tiles, especially locked (dim) ones | Big icons read well in both orientations. | #11 |
| 14 | Hub → tile **IV** → File IV | Five playable cards (v15: IV.4 and IV.5 are no longer dashed). After finishing all five, the hub suit lights the new **back** panels (either side of the torso), not the waist. | v15 |
| 15 | IV.1 Hot or Not → TOY, M1 | After 3 readings, drag the two **white handles** with a thumb: the line moves, the page does not scroll, the red "zero" marker follows. LOCK near −273 passes. | #22 |
| 16 | IV.1 / IV.2 → FIELD TEST | The forecast boxes open the **number keypad**; sliders stay within the stock bars. | #22 |
| 17 | IV.2 The Cannon Borer → TOY | DROP and WIND ×5 feel responsive; the notebook scrolls; the BORE race runs smoothly (about 20 s). | #22 |
| 18 | IV.3 The Engine Law → TOY | Valve slider, hot-side and fuel sliders; the green needle never passes the red ceiling line; tap parts into a loop and SPIN UP. Is tap-to-add OK, or do you want drag-and-drop (#21)? | #21, #22 |
| 19 | IV.4 Crowd Physics → TOY, M1 Demon | **Press and hold** the HOLD TO OPEN DOOR button with a thumb: the door opens instantly, no text selection or callout; the gas animation stays smooth. Can you reach a 40 % gap in 60 s? (Too hard / too easy? #24) | #23, #24 |
| 20 | IV.4 → M2 Tiny Demon, M3 Smell Clock | Tiny Demon feels jittery and usually fails; after two failed runs the explanation card appears and M2 is ticked. The time dials open the number keypad. | #23 |
| 21 | IV.5 Rainbow Fingerprints → TOY and FIELD TEST | Sodium yellow and copper green are easy to tell apart; tap library cards to overlay lines; the ±50 K buttons help fine-tune; finish all five Chapter IV files → the **CHAPTER IV COMPLETE** box shows on IV.5's PATCH NOTES with "◀ Back to the suit". | #23, #25 |
| 22 | Hub → SOURCE CODE vault, then any lesson → SOURCE CODE tab (build-ch5 and later) | The **LITE / DEEP CODE** switch at the top: LITE on first visit; tap DEEP CODE and cards with a deeper form get an amber DEEP tag and show the real notation (e.g. Newton’s 2nd law as F = dp/dt). Open one: the amber note, the SYMBOL KEY chips (d, ∂, ∇·, ∫, ∮, δ) and tapping d or ∫ inside the equation explain it in plain words; long ones (string wave equation, Stefan) scroll sideways if needed and nothing is cut off. Cards with no deeper form say “Same in LITE and DEEP CODE”. Flip it in a lesson, open the vault: it remembers. Works in flight mode. | #26 |
| 23 | Hub, both orientations | **SOURCE CODE** button now sits **above** LAB ARCHIVE; both tap easily, nothing overlaps the build label. | #27 |
| 24 | SOURCE CODE vault → The rocket rule (and Polarisation, The rainbow, Entropy) | Tap **ln** (or cos / tan) in the equation or its green “what is it?” chip: the math tool opens. In **ln**, drag the orange point on the ln curve with a finger: the blue twin on eˣ follows, mirrored across the dashed y = x line; the page does not scroll; the box scrolls if it is taller than the screen. cos and tan: drag the triangle corner; the sides used light up. | #29 |
| 25 | Hub → tile **V** → File V (v16 milestone, not live) | Five cards: V.1–V.3 playable, V.4–V.5 marked “IN THE NEXT BUILD”. | v16 |
| 26 | V.1 Sparks & Fluids → TOY | Coulomb's Balance: slider + MEASURE, the dial wobbles; find n ≈ 2 with 3 readings (RECHARGE adds 3), predict 4 cm and 12 cm; M3 electroscope: charge it without touching (near → ground → off → away). FIELD TEST Levitation Contract: ± steppers give fine control. | v16 |
| 27 | V.2 Frog Legs & the Pile → TOY | Add cells with +/− **and by dragging from the tray** with a finger (page must not scroll); pick a wire; LIT / DIM / BURNOUT; M2 bench: work out the hidden resistance. FIELD TEST Brown-Out Triage: the copper budget caps the sliders. | v16 |
| 28 | V.3 The Compass Twitch → TOY Motor Rhythm | **Most important:** tap the big TAP TO FLIP zone with a thumb on the beat: every tap registers instantly (no zoom, no callout, no delay); 60 and 120 rpm are fair; 180 rpm with no marker is hard but possible (watch the brush spark, or SOUND ON). Too hard / too easy? FIELD TEST Hidden Cable: tap the strip to place the compass. | v16 |
| 29 | V.4 The Bookbinder → TOY Shake the Magnet (landscape) | **Two thumbs at once:** one drags the magnet in and out of the coil, the other holds the big FLIP pad on the out-strokes. Both must work together (no page scroll, no zoom, no callout). Shaking without FLIP gets nowhere (NET ≈ 0); with FLIP the battery fills in under 20 s. M2: TEST the three windings, then fill in 12 s with “eight joined at the ends”. In portrait a “turn the iPad sideways” hint shows. | v17 |
| 30 | V.4 → FIELD TEST Plating Shop | − / + set each metal’s charge per ion; the timer slider and ±1 buttons; PLATE gives grams. | v17 |
| 31 | V.5 The Field Becomes a Wave → TOY Tune the Station | Turn the dial with a **one-finger circular drag** (outer ring coarse, small centre knob fine); the signal bar and waveform clean up at a station; hold on the voice for 2 s: the message appears as text (and is read aloud only if SOUND is on). M2: pick spheres and coil; the energy bar sloshes; the pendulum ghost shows the target. | v17 |
| 32 | V.5 → FIELD TEST Moon Ping | The forecast and speed boxes open the number keypad; drag the orange gate on the trace with a finger. | v17 |
| 33 | Finish V.5 → PATCH NOTES, then the hub | **CHAPTER V COMPLETE** box with “◀ Back to the suit”; on the hub the right arm of the suit lights. Archive: 13 Chapter V records open. | v17 |
| 34 | SOURCE CODE → Newton’s 2nd law (or Coulomb, Oersted, Maxwell in DEEP CODE) | The new **VECTOR** chip (“what is it?”): drag the orange arrow tip (size, angle, x and y parts update; the dimmed legs follow); in the second picture drag A or B and watch the green A + B. In DEEP CODE, tap E or B in Maxwell’s equations: the symbol line offers “a vector ›”. | #33 |
| 35 | V.2 → FIELD TEST Brown-Out Triage | Push a wire slider past the copper budget: it stops, the number beside it shows the real (capped) value and the header says BUDGET FULL. | #34 |
| 36 | File III → bottom tile **VERA ASKS · CHECKRIDE** (finish all six III files first; locked before) | Tile opens the checkride; Moon open, Mars/Earth locked, a dashed “?” planet; gravity labels 0.17 g / 0.38 g / 1.00 g; the STANDING ORDER units line. | v18 |
| 37 | Checkride → Moon, answer a few | Numeric answers: the iPad number keyboard, the unit and direction pickers; a wrong answer shakes the screen with a white flash and the suit dips on the ALT bar; HINT costs fuel and shows Vera's sarcasm. | v18 |
| 38 | A PLAN THE FLIGHT question (M5, R1, R5) | Tap steps into the plan, then **drag the ⋮⋮ grip** with a finger to reorder: the page must not scroll while dragging; ✕ removes a step. | v18 |
| 39 | A COMMIT, THEN SEE question (M3, R4) | Lock a prediction: the mini animation plays smoothly, then the numeric part appears. | v18 |
| 40 | Clear Earth (Avram's real test: is Earth too hard?) | FLIGHT CERTIFIED stamp, Vera takes her glasses off and smiles (first time only); the hub's Thrust & Flight tile shows FLIGHT CERTIFIED. Tune difficulty in one place: `assets/js/vera-config.js`. | v18 |
| 41 | Portrait, any checkride question | ALT bar turns horizontal on top; nothing overlaps; the card deck scrolls inside its box. | v18 |
| 42 | Checkride → Earth, clear it perfectly | Jupiter appears as **CLOAKED** until a perfect Earth run, then shows 2.53 g; Jupiter pool now 4 (J1–J4), 3 drawn. Also: a wrong card pick (M1) collapses the card list to the chosen + correct cards, with Vera's line cleanly below it; in portrait the ALT bar no longer covers the question. | v18 |

## ★ OPEN QUESTIONS AND ITEMS FOR THE OWNER

Short list of what I need from you now, each with my recommendation. The full numbered list (all chapters) is in section 5.

1. **#19 Mystery Lamp (III.6 Expert, my design, the script had none): keep or replace?** → **Keep.** It reuses the III.6 toy, teaches a real skill (measure the band spacing, then work out the colour), is labelled BONUS, and costs nothing more. Replace only if you have a specific idea.
2. ~~**Expert Mission name.**~~ **Decided (owner, 2026-12-11, 3:44 PM ET): OVERDRIVE.** `PW_EXPERT_LABEL='OVERDRIVE'` in `assets/js/store.js` (v14): the III.4 and III.6 missions now read “OVERDRIVE · HOLD THE CARD” / “OVERDRIVE · MYSTERY LAMP”, badges “OVERDRIVE · OPTIONAL · BONUS”; checked to fit at all three test sizes.
3. ~~**"FULL VERSION" label in SOURCE CODE.**~~ **Decided (owner, 2026-12-11, 4:35 PM ET / 16:35): DEEP CODE.** `PW_SC_FULL_LABEL='DEEP CODE'`. Built in build-ch5 M1 as a two-position **LITE / DEEP CODE** switch at the top of the vault and of every lesson SOURCE CODE tab (LITE is the default; the choice is remembered and shared). 23 cards have a DEEP CODE form (list in CHANGES.md); the story, toys and Field Tests stay calculus-free.
4. **"Suit Boosters"** (optional section for lessons that turn out too hard; working name, not final). → Keep "Suit Boosters" unless you prefer "Hyper Features"; I'd avoid "Weapons".
5. **Intro rework (#17).** You said it needs more work; I'm waiting for details. → Tell me what bothers you (length, music, text, the art, Skip); meanwhile I won't touch it.
6. **#16 Chapter III art flaws** (eight minor ones, listed in section 6). → **Fix later**, in one reroll pass after Chapter IV, so image budget goes to new chapters first. Chapter IV flaws are logged in `tools/sheets/ch4-ART-REVIEW.md` the same way.
7. **Plan questions still open (SUIT-PLAN 5.4):** "Repulsors" → **Coil Drive** and "Chest Reactor" → **Core** (P1, recommend yes); keep or fold the STRETCH lessons (P2, recommend keep, already building them); patch-note numbering "chapter = major version" (P3, yes); hub layout (P4, keep chapter slots with pips); Field Tests optional for completion but needed for 3 stars (P5, yes); Vera's smile scheme (P6, about one in three, always on chapter finales, one full smile at the very end); "THEN VS NOW" BONUS records (P8, yes, fact-checked); Chapter I Field Tests (P9, yes, with patch #10); Ledger and Avram effect from Chapter II on (P10, yes); one duck per chapter (P11, yes, IV.3's dunking duck is the highlight); one calm Hiroshima sentence in the Archive only (P12, yes).
8. **Chapter IV script questions** (I'm building with these defaults unless you say otherwise): IV.4 installs two parts, Acoustic Sensors Mk II + Flow Governor (keep both); IV.4's "Tiny Demon" mission is meant to fail and then auto-completes (keep, that is the joke); Joule's toy uses pounds/feet/°F while the Field Test uses SI (keep, the Field Test shows the conversion); spectral lines and star chemistry are labelled BONUS (keep); Vera's "You're going to be shocked." / "No." pun (keep); Chapter IV hub zone `waist` or `back` (recommend `back`, where the new heat parts sit).
9. **Admin password** (question 48): please confirm it works on the iPad (test 12 above).
10. ~~**Chapter IV hub zone.**~~ **Decided (owner, 2026-12-11, 3:56 PM ET): `back`.** Done in v15: `chapters.js` zone `back`, and the hub suit drawing gained a `back` zone (two back-pack panels beside the torso).
11. **IV.3 Perpetual Loop controls (#21):** I used tap-to-add parts instead of drag-and-drop (more reliable on iPad). → Keep tap unless you prefer drag.
12. **Chapter IV difficulty:** IV.1's line-drawing and IV.2's exchange-rate measurement are deliberately noisy (you must spread readings / take enough drops). → Keep; tune after your iPad test.
13. **IV.4 Shutter Duty tuning (#24, new in v15):** script targets kept (M1 40 %, M2 15 %); I tuned speeds, door size and noise so luck alone can't pass. A perfect robot demon reaches 44–60 %, a careless one 21–31 %. → Playtest M1; if it's too hard I'll use the script's "easier" setting (30 %).
14. **IV.5 library cards (#25):** tap to overlay instead of drag-and-drop, same as #21. → Keep tap unless you prefer drag.

15. **Chapter V script questions (script section 9): built with the script's defaults, my recommendation in each case is to keep them:** (a) new `coil` hub icon (done; V.4 and V.5 got new `regen` and `radio` part icons) → keep; (b) Vera's first personal line in V.4 (“Nobody gave him a lab. He washed bottles.” → “…You okay?” / “Fine.”), as scripted → keep (it's one beat, then she moves on); (c) V.4 two-thumb toy, landscape with a rotate hint in portrait → keep, simplify only if your iPad test (row 29) says it's awkward (the fallback would be an auto-flip “rectifier” upgrade); (d) Ampère's Napoleon joke → keep; (e) Moon Ping's BONUS cable-slowed pulse → keep (labelled BONUS, it teaches that the speed depends on the medium); (f) both Chapter VI setups (radio delay in the finale, gravity cold case assigned to Einstein) → keep. Also: the V.1 electroscope uses tap buttons, not free drag (PATCH-LIST #31).

6. **VERA ASKS tuning (v18).** Pass rules sit in `assets/js/vera-config.js` (Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3, hint cap 0.5, hint 25 fuel). → Let Avram fly Earth 2–3 times before changing anything; if he fails it twice, lower Earth to 1.5/3 rather than cutting questions.
7. **VERA ASKS deck size.** PICK YOUR TOOLS shows every Chapter I–III card plus any later card he has unlocked (up to ~90). → Keep: it's the honest test. If it feels like a haystack on the iPad, I can group by topic.
8. ~~**Jupiter draw.**~~ **Done (owner, 8:14 PM ET):** the bubble-in-the-boosters question (J4, VERA ARGUES BACK) was added as a 4th Jupiter item; each Jupiter run still draws 3 of 4.
9. **Vera's examiner portraits** (glasses low, bun, clipboard) and **Fen** (lab coat, goggles, sticky notes) are in `assets/art/vera/`. → Look at `tools/sheets/vera/`; say if Fen should look younger/older.

## 2. Built but not yet checked by the owner

All of these are in the live site, tested only by the bot (headless and desktop). None has been tried on a real iPad.

| Item | What to test, especially on a real iPad |
|---|---|
| Chapter II (II.1–II.4, toys, Field Tests, archive) | All four files open and finish; toys respond to touch; the II.4 moons toy is hard but fair; images look right; chapter-done banner. Note patch #1: toys use sliders and taps instead of drag-and-dial. |
| Intro | Sound starts on the first tap anywhere; Skip works; mute toggle works and is remembered; plays every visit; the first frame shows the title card. |
| Save and restore | COPY SAVE CODE, paste it on another browser, SHARE…; iPad Safari clipboard permission prompts; a code from an older build still loads; progress survives a reload. |
| Pulley-ship jobs (I.2) | Is Job 3 (one coil, two ships, only 4 then 8 strands works) hard but fair? Strands lock once hauling starts; stars match the hauls used. |
| **Professor Mode (admin)**, live in v9; password changed in v10 (patch #14) | Built and tested headless only. On the hub, press and hold the small build label (bottom) for 3 seconds, enter the password; check on the real iPad that the long-press does not select text or show a callout. Then: banner and Exit; locked tiles tap; sealed archive records open; the CONSOLE save-code viewer decodes a code from the SAVE / RESTORE panel and shows what Avram has done; WRITES stays OFF unless you turn it on. Sources: box `/workspace/build-admin/site`, store `build-admin/`. |
| **SOURCE CODE vault (live since v10; now 90 cards, LITE/DEEP CODE, math tools)** | Finish a lesson you haven't done: the LAW DECRYPTED hologram shows its laws with one Vera line, FILE IT flies them away. Hub: SOURCE CODE (under Lab Archive): 22 cards for Chapters I and II, locked ones ENCRYPTED; topic chips; tap a card, tap a symbol (or its chip) to see its meaning and unit; on the slope and refraction cards tap **sin** for the MATH TOOL triangle (drag the white handle). Works offline. Script: `content-scripts/SOURCE-CODE.md`. |
| Hub tiles | Icons read well in portrait and landscape, including the locked (dim) ones; tiles still tap easily. |

## 3. Prepared, not built

All chapter scripts are now ALSO in this repo under **`docs/plans/`** (copied in the handover pass, checked for private data). Older copies: GitHub `book-notes` under `docs/content-scripts/` (commit `e782ee5` for ch3, ch6, ch7, ch8 after the stretch audit; `c2bb0f4` and earlier for the rest), store `content-scripts/`, box `/workspace/content-scripts/`. **Chapters II to V are BUILT (live); VI to VIII are scripted only.** The table lists the script of each chapter; sha256s are of the store copies.

| Chapter | Script | sha256 (store copy) | Images | Generation calls | Prompts extracted? |
|---|---|---|---|---|---|
| III Newton (BUILT, v11–v13) | `ch3-script.md` | `90e24fd2…03d683` | 51 (48 story + 3 archive) | 14 | **Yes**: `tools/prompts-ch3/` in build-ch3 (15 files: H0–H6, L1–L7, sheets.json); H0 Newton model sheet done (`tools/sheets/ch3-H0/`) |
| IV Heat (BUILT, v14–v15) | `ch4-script.md` | `b6d58608…7e715c` | 47 (43 + 4) | 12 (+5 single rerolls) | **Chapter IV built: IV.1–IV.3 live in v14 (build-ch4a), IV.4–IV.5 in v15 (build-ch4b)**: `tools/prompts-ch4/`, `tools/sheets/ch4-*`, `assets/art/ch4/`, review `tools/sheets/ch4-ART-REVIEW.md` |
| V Electricity (BUILT, v16–v17) | `ch5-script.md` | `a6817913…e95c34` | 49 (43 + 6) | 14 | Extracted with `tools/gen/gen45.py` + `apply45.py`; `tools/prompts-ch5/` |
| VI Relativity | `ch6-script.md` | `c311449f…31fed08` | 49 (44 + 5) | 14 | No |
| VII Quantum | `ch7-script.md` | `5816a7b3…9d7005` | 67 (60 + 7; includes Geo's 5 kayak panels) | 18 | No |
| VIII Nucleus + finale | `ch8-script.md` | `5073705c…e37e89` | 59 (53 + 6) | 17 | No |

Each chapter's full sha is in the store; the 12-character starts above are unique. Nothing is blocked; the next chapter to build is **VI** (prompt extraction first).

| Other prepared item | Where |
|---|---|
| Stretch lessons III.4, III.6, VI.4, VII.2, VII.7, VIII.3, VIII.4 (already inside the chapter scripts) and the audit | `book-notes` `docs/content-scripts/stretch/STRETCH-INDEX.md` @ `e782ee5` · store: `content-scripts/stretch/STRETCH-INDEX.md` (`d58b3aa9…f5a8`) · box: `/workspace/content-scripts/stretch/` |
| SUIT-PLAN.md (14 systems, 43 sub-lessons) | `book-notes` `docs/content-scripts/SUIT-PLAN.md` @ `e9b2d32` · store: `content-scripts/SUIT-PLAN.md` (`b0d5f715…eff61e`) |
| INTRO-AND-SAVE.md (intro and save design) | `book-notes` `docs/content-scripts/INTRO-AND-SAVE.md` @ `b306e80` · store: `content-scripts/INTRO-AND-SAVE.md` (`a8b2a782…a4cb7a`) |
| **Geo bible, model-sheet prompt and kayak facts** | store: `content-scripts/GEO.md` (`5cc71f58…0058e1`) · box: `/workspace/content-scripts/GEO.md` |
| **ADMIN-MODE.md** (build-ready spec; implemented) | store: `content-scripts/ADMIN-MODE.md` (`50a87859…04b5`) · box: `/workspace/content-scripts/ADMIN-MODE.md` |
| Chapter II script (built) | `book-notes` `docs/content-scripts/ch2-script.md` @ `5ef48a2` · store: `content-scripts/ch2-script.md` (`470afbdf…58bb02`) |
| Book notes, Chapters I–VIII (paraphrased) | `book-notes` `docs/source-notes/ch1…ch8-gamow-notes.md` · store: `book-notes/ch2…ch8-gamow-notes.md` (ch1 not in the store) · box: `/workspace/book-notes/` (ch2–ch8) and `/workspace/build-ch3/site/docs/source-notes/` (ch1) |
| Teaser videos and assets | box only: `/workspace/teaser/` (latest cut `build-the-suit-teaser.mp4`, sha `a7fa0650…f483`; smaller `…-small.mp4` under 50 MB) |

### To build (everything scripted, nothing built yet), in this order

1. **Geo model sheet** (`tools/sheets/ch7-H0/geo-model.jpg`, prompt in `GEO.md`) and **regeneration of every Geo panel**: ch7 p17, p18, p33, p34, p47, p50 (6) and ch8 p10, p11, p13, p14, p24, p33, p34, p40, p52 (9), 15 existing prompts changed. **Chapters I and II contain no Geo panels, so no already-built chapter needs regenerating.**
2. **Geo's kayak entrance** in VII.3: new panels k1 to k5 (5 images, sheet K1 + one slot in L10) and the archive record `kayak` (net +1 generation call for ch7, 18 in total).
3. **The Geo glitch effect** in `story.js` (about 300 ms, reduced-motion safe) when chapters VII and VIII are built.
4. **Chapters VI to VIII** (scripted; Chapters III to V are built, so next is Chapter VI prompt extraction, then VII with Geo, then VIII + finale).
6. **Suit Boosters section**, only if a lesson proves too hard (question 43).

Admin mode is already built (section 2); it is not on this list.

## 4. Blocked

- Nothing blocked. (Chapter III art done in build-ch3b; Chapter IV art done in build-ch4 Milestone 1.)

## 5. Open questions for the owner

Each shows my recommendation. Sources: chapter scripts section 9 (Q numbers), SUIT-PLAN 5.4 (P), INTRO-AND-SAVE 5 (I).

**Chapter II**
1. Second smile for Vera in II.3 at her sincere "Correct"? (ch2 Q1) → Recommend no; keep her smile for the finale.
2. Trial panels p34–p35, "Avram stops joking": keep two panels? (ch2 Q2) → Keep.
3. II.4 moons toy is the hardest so far: keep or tune easier? (ch2 Q3) → Keep; revisit after playtesting (see the bonus-section plan).
4. II.3 Field Test says "something dropped from a plane" for the book's example: OK? (ch2 Q4) → Keep.

**Chapter III**
5. Hub: one chapter slot with 6 pips, or 3 system tiles? (ch3 Q1; P4) → One slot with pips, same as other chapters.
6. Cut STRETCH III.4 and III.6? (ch3 Q2) → No; build them (decided: build the stretch lessons).
7. III.1 rocket mission uses the real rocket equation, labelled BONUS: OK? (ch3 Q3) → Keep, labelled.
8. Mercury cold case links two chapters (editorial link, labelled): OK? (ch3 Q4) → Keep.
9. Vera's first visible excitement is a stamp thump she denies: right size? (ch3 Q5) → Keep.
10. Newton's cat-door joke in the main story, or move it to the Archive? (ch3 Q6) → Keep in the story.

**Chapter IV**
11. IV.4 installs two parts (Acoustic Sensors Mk II + Flow Governor): keep both? (ch4 Q1) → Keep both.
12. "Tiny Demon" mission is designed to fail and auto-completes: OK? (ch4 Q2) → Keep; that is the joke.
13. Joule's toy uses pounds, feet, °F while the Field Test uses SI: keep the mix? (ch4 Q3) → Keep; honours the book, and the Field Test shows the conversion.
14. Spectral lines and star chemistry are BONUS data: OK? (ch4 Q4) → Keep, labelled.
15. Vera's pun "You're going to be shocked." / "No.": keep? (ch4 Q5) → Keep.
16. Hub zone for Chapter IV: keep `waist` or move to `back`? (ch4 Q6) → Move to `back`.

**Chapter V**
17. New `coil` hub icon, or reuse one? (ch5 Q1) → New `coil`.
18. Vera's Faraday line "Nobody gave him a lab. He washed bottles." then "You okay?": right size? (ch5 Q2) → Keep as written.
19. V.4 two-thumb toy (drag plus hold) in landscape: fine, or simplify? (ch5 Q3) → Keep; decide from the iPad playtest.
20. Ampère's "ghosted Napoleon" joke: keep? (ch5 Q4) → Keep.
21. Moon Ping Field Test adds a cable-slowed pulse as BONUS: keep? (ch5 Q5) → Keep, labelled.
22. Two Chapter VI setups planted (radio delay, gravity cold case): keep both? (ch5 Q6) → Keep.

**Chapter VI**
23. VI.4 spacetime STRETCH lesson: build or cut? (ch6 Q1) → Build.
24. Vera's first Ledger entry is four words: enough? (ch6 Q2) → Keep.
25. Atomic-bomb letter as a calm archive record: too heavy? (ch6 Q3) → Keep; it matches plan P12.
26. New `OPEN CASE` archive type: add the chip? (ch6 Q4) → Add it.
27. VI.2 Field Test teases the satellite-clock gravity correction: keep? (ch6 Q5) → Keep.
28. New `clock` hub icon? (ch6 Q6) → Yes.

**Chapter VII**
29. ~~Gamow hologram cameo~~ → **Decided** (see Decided: Geo).
30. Cut STRETCH VII.2 and VII.7? (ch7 Q2) → No; build both.
31. "Avram effect" log separate from the Ledger? (ch7 Q3) → Keep separate.
32. 15 archive records: keep all? (ch7 Q4) → Keep all.
33. Compton record filed as FIELD NOTE FROM GAMOW though Gamow wasn't there: keep the type? (ch7 Q6) → File it as HOLO-RECORD.
34. New `atom` icon and `helmet` zone? (ch7 Q7) → Yes.
35. VII.2 archive record has BONUS extras about Röntgen: keep? (ch7 record note) → Keep, labelled.

**Chapter VIII and finale**
36. Vera's single full smile on p53, the last image: OK? (ch8 Q1) → Yes.
37. Last line "NEXT: you." or "Suit complete."? (ch8 Q2) → "NEXT: you."
38. ~~Gamow in the finale?~~ → **Decided: yes, Geo appears in the finale.**
39. Name Chien-Shiung Wu as BONUS? (ch8 Q4) → Yes, labelled.
40. Final Ledger 15–2, Vera's second point last: OK? (ch8 Q5) → Keep.
41. Cut STRETCH VIII.3 and VIII.4? (ch8 Q6) → No; build both.
42. Separate finale screen? (ch8 Q7) → Yes.

**Whole project**
48. **Admin password.** The password you set (`PW_ADMIN_PASSWORD`) is used only to make a hash at build time; the password itself is never in a file or chat. Because the repo is public, the hash is public: a short or common password could be guessed offline. **Recommend a long passphrase (four or more random words).** To change it, set a new value and I rebuild the hash in one small patch. Please confirm the entry works on your iPad.
43. Final name of the optional bonus section for lessons that prove too hard: "Suit Boosters", "Hyper Features" or "Weapons"? → **Recommend "Suit Boosters"**.
44. A replacement for Avram's cut intro line ("So I just aim where it isn't yet")? Slot a2 is free. → Leave the slot empty unless a better line comes up.
45. Plan questions not yet answered: patch-note numbering "chapter = major version" (P3); Field Tests optional for completion, needed for a 3-star badge (P5); modern "THEN VS NOW" BONUS records (P8); Chapter I Field Tests (P9); Ledger and Avram effect from Chapter II on (P10); one duck per chapter (P11); one calm Hiroshima sentence in the Archive (P12). → Recommend the plan's defaults: yes to each.
46. Intro, later visits: short title card or straight to the hub? (I1) → Short title card.
47. INTRO-AND-SAVE save-location question (I5): not answered, so the default stands (see Decided).

**Decided**
- **Geo (owner, [pt37u]):** the Gamow hologram is named **Geo** on screen and in speaker labels (his real nickname among friends); the narrator and Archive still say "George Gamow" for the real person; Vera calls him "Professor" when dry. **He appears, including in the finale** (no switch-off or Vera fallback; the code flag stays as a dev toggle only).
- **Geo's look:** a lanky, rumpled giant (about 1.9 m), untidy fair hair, crooked mischievous grin, a cartoonist's pen behind one ear; a hologram that glitches when he tells a joke; playful, not an academic in tweed.
- **Geo's entrance is the kayak escape** (his "splash" intro): the 1932 Black Sea attempt, five panels at the start of VII.3, BONUS, plus an archive record `kayak`. Script: `GEO.md`; facts checked against his memoir.
- **Admin mode ("Professor Mode")** approved and built (see sections 2 and 3).
- **SOURCE CODE** (owner [t42u]): a vault of the real laws, one card per law, unlocked by finishing lessons; wrong old laws kept as DEPRECATED cards; equations typeset for real; a hidden "full version" slot for later (label to be renamed). **sin gets its own MATH TOOL pop-up** (owner t43u).
- Vera can smile.
- Lessons are open-selection.
- Toys get judged by playtesting.
- The intro plays every visit with Skip.
- The save code has a timestamp.
- Sound starts on, with mute.
- Avram's intro line is cut.
- Save lives on the hub only (my default; he did not answer).
- Build the stretch lessons.
- **Stretch lessons are required for chapter completion, as scripted** (owner, [t35u]: "Good as scripted").
- **Planned: any lesson that proves too difficult in playtesting moves into an optional bonus section** ("Suit Boosters" is the working name; final name open, question 43).
- Publish to GitHub Pages.
- Backups (owner, later rule): before each publish create `backup/main-<sha>`, then keep only the previous one or two backup branches and prune older ones.
- Dirac's year is dropped from VII p51.

## 6. Open patches

Mirrors `PATCH-LIST.md` (the file in this repo is authoritative; this list was last synced at v18; items #15 to #37 are summarised in `docs/HANDOVER.md` section 16). Numbers are the patch-list numbers.

**Bug**
- #3 II.1 toy stars count every attempt; count only committed checks.
- #7 No real-iPad test yet (save copy/paste/share, first-tap sound and mute, toy drags, pulley jobs).

**Polish**
- #1 Chapter II toys use sliders and taps instead of the scripted drag-and-dial controls.
- #4 Intro audio is not cached for offline (plays silent offline).
- #11 Hub tiles: check the big icons on a real iPad, especially locked ones.
- #12 Pulley toy (I.2): playtest Job 3 for hard-but-fair.
- #13 Chapter II Field Test scoring repeats `ft()` on every attempt.
- #15 SOURCE CODE vault and MATH TOOL: check on a real iPad (hologram, symbol taps, sine drag, offline fonts).
- #21 IV.3 Perpetual Loop uses tap-to-add, not drag-and-drop.
- #22 Chapter IV checks on a real iPad (line handles, number keypad, sliders).
- #23 IV.4 / IV.5 checks on a real iPad (hold-to-open door, sim smoothness, spectrum colours, chapter-done box).
- #24 IV.4 Shutter Duty tuning (playtest M1).
- #25 IV.5 tap-to-overlay library cards.
- #18 v11–v13 checks on a real iPad (also: hold-to-pump in III.4, band taps in III.5, live bands in III.6): intro from the Home Screen icon, bigger fonts, five tabs in portrait, pop-up scrolling, vault Back.

**Content**
- #2 Chapter II image imperfections (p9, p14, p17, p18, p27, p28).
- #5 "Repulsors" wording still in old docs.
- #6 INTRO-AND-SAVE.md example save codes are out of date (no timestamp).
- #8 Avram's intro line was cut; slot a2 is free.
- #19 III.6 Expert mission (Mystery Lamp) designed by the bot; the script has none. Owner to confirm or replace.
- #20 Chapter IV art: minor flaws kept (see `tools/sheets/ch4-ART-REVIEW.md`).
- #16 Chapter III art: minor flaws kept (p8, p40, p41, p32, p48, p5, p12, p13).
- #17 Intro needs more work (owner, 2026-12-11); details to come from the owner.
- #10 Chapter I Field Tests designed but not built.

Done: pulley-ship toy rebuilt; hub tiles with large icons; Professor Mode; **#14 admin password changed (v10)**; SOURCE CODE vault (v10); **v11: fonts one size up (+14%), intro only on fresh load/refresh, SOURCE CODE tab on every lesson, SOURCE CODE pop-ups scroll only where needed, Chapter III art with Vera's full expression range.** Portrait kept (the five tabs fit at 768 px). **v12: III.2 The Apple Question, III.3 Gravity's Receipts, III.4 Pressure Points (STRETCH, with Expert); Ice Rink label overlap fixed. **v13: III.5 and III.6, Chapter III complete (#9 resolved); same-page #field links (hashchange).** **v14: Chapter IV opens (IV.1–IV.3); PW_EXPERT_LABEL = OVERDRIVE; all Chapter IV art; 640/640 tests at 3 sizes.** **v15: Chapter IV complete (IV.4, IV.5, wrap); hub zone back.**

## 7. Rules in force

- Paraphrase the book only; never paste book text.
- No third-party brands or trademarks: **a SOFT rule for this private version** (owner, 2026-12-11, 3:44 PM ET). A public release later would rename brands, Avram’s name, etc.
- Plain chest on the suit: no badge, no circle.
- Vera is dry and teen-appropriate, never romantic or sexualised.
- Anything outside Gamow's book is marked "BONUS".
- Lab art passes both canonical Avram refs.
- `refs/` stays in the repo.
- No credentials in files.
- Backups (owner, later rule): before each publish create `backup/main-<sha>`, then keep only the previous one or two backup branches and prune older ones; no GitHub push to `main` without the owner's approval.
- Full list of standing rules: `docs/HANDOVER.md` section 3.

## v21 (published) · Sat 2026-12-12, 2:46 AM ET
- Chapter V VERA ASKS + t25u Standing Order removal. All 9 Playwright suites green; 200-seed numeric sanity green; secret grep clean.
- Archive: backups/v21-ch5-vera/site-v21-ch5-vera.tar.gz (+ .sha256), sha256 `3d1076b679e51cd6a0426419f9628313b6beae59e4719c9bc19728bc12601e26`. Published main SHA: `ef49c8716f7e666ce0eef00edef55c4e53c30028` (`ef49c87`).

## v25 (published) · Sat 2026-12-12, 7:02 AM ET
- 10 v22 patches + Chapters VI–VIII + Geo + Suit Finale + all VERA ASKS checkrides.
- Archive: backups/v25-ch8/site-v25-ch8.tar.gz (+ .sha256), sha256 `3432c3b4847368830eb3a1106c3eb10718edd36a6db0ac674e9bd88f53f57f92`. Published main SHA: `3ca0b680e853b17d6e0563f0b5e41e27f24a9001` (`3ca0b68`). Backup `backup/main-2f19548`.

## v26 (published) · Sat 2026-12-12, 4:11 PM ET
- Teaser video is the app intro (gate, theater, hub replay).
- Archive: backups/v26-teaser/site-v26-teaser-overlay.tar.gz (+ .sha256), sha256 `4f90219535a77880502e465e3b497fdaac1b846684f0791cdd7d58addc7e0b74`. Published main SHA: `7e22cf5ff477ab2aff024098b73dc22a549e9c7b` (`7e22cf5`). Backup `backup/main-f8bb111`.

## v28 (published) · Sat 2026-12-12, 7:07 PM ET
- Professor Mode Show Answers + Plug Them In, Demo Mode + magic link, Workshop hub Toys/Checkrides launchers, Chapter Lab Archive thumbs, heavy-math UI strip.
- Archive: backups/v28-demo-prof/site-v28-overlay.tar.gz (+ .sha256), sha256 `a64540fa03432a6b1aa62beed90a8597d15f8f5aaac16a75fdc32f273df8fc79`. Backup `backup/v27-pre-v28-20261212` at `77df0077f1ca641a3161abb0fc30915074cf179c`.
