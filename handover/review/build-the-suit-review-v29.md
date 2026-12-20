# Build the Suit — Consolidated Review Sheet (v29)
**Updated:** Saturday, Dec 12, 2026 · 10:10 PM ET
**Live site:** https://albucur.github.io/physics-workshop/index.html (`build v29`, cache `pw-v29`, published 9:19 PM ET)

## At a Glance
- **What's new since v28:** `v29` is live with all 11 updates from your Chapter IX bug list (return links, IX.3 undo-token rework, banner docking, Vector-explainer audit, `ƒ` math buttons, gravity-well splashes).
- **New review PDFs:** a Jupiter-only Checkride PDF (36 pages, 43 questions) and a planet-grouped Checkrides PDF (157 pages, all 216 questions, Moon → Mars → Earth → Jupiter).
- **Your current focus:** story-card narration is parked; bugs and checkride difficulty calibration come first.
- **Still open:** the Chapter IX polish (`[P1]`, `[P2]`), the quick bug/doc bundle, the bigger content items, and a real-iPad pass on `v28` + `v29`.

| Item | Status |
|---|---|
| Live build | `v29` · cache `pw-v29` · published Sat Dec 12, 9:19 PM ET |
| v29 updates shipped | 11 of 11 |
| Checkride questions (all planets) | 216 (Moon 61 · Mars 56 · Earth 56 · Jupiter 43) |
| HEAVIER MATH items in checkrides | 12 (Moon 0 · Mars 1 · Earth 5 · Jupiter 6) |
| Open patch items | 16 (13 carried + 3 new from v29) |
| Questions for you | 9 (reply by number) |

## 1. Morning Decision Log (v22–v25 — Chapters VI, VII, VIII + Suit Finale)
*Carried forward from this morning's 7:05 AM ET summary; full logs also in `docs/plans/V23-DECISION-LOG.md`, `V24-DECISION-LOG.md`, `V25-DECISION-LOG.md`.*

1. **Intro caption sync (`v22`):** Counted **26** distinct physicists across Chapters I–VIII (Maxwell counted once) and updated the intro caption from *"EIGHT SYSTEMS. EIGHT GIANTS."* to *"EIGHT SYSTEMS. 26 GIANTS."* to match the Workshop headline.
2. **Script prose defaults (`v23`–`v25`):** Kept all scripted story panels, patch notes, and archive records verbatim from `ch6-script.md`, `ch7-script.md`, and `ch8-script.md` (fixing `VI.4` Field Test Pluto flyby first-news time from `318` to `498 min` to match `20:18`). For `ch8-script.md`'s open questions, took the defaults: Vera's one full smile on `p53`, closing line `"NEXT: you."`, Chien-Shiung Wu tagged `BONUS:`, final Ledger `15–2`, `STRETCH` files built, and dedicated `chapters/finale/` screen.
3. **Checkrides (`v23`–`v25`) — 6 flagged HEAVIER MATH items:**
   - **Ch VI:** `C6J3` (solving relativistic velocity addition backwards).
   - **Ch VII:** `C7E5` (two-reading photoelectric exit fee), `C7J2` (`1/n²` fractions to wavelength), `C7J4` (powers-of-ten division).
   - **Ch VIII:** `C8E6` (`Δm·c²` powers of ten), `C8J4` (multi-step mass defect → % → MeV).
4. **Toy & Field Test simplifications:**
   - **Ch VI:** All 5 toys + `VI.4` Field Test are full canvas sims; other 4 Field Tests are numeric forms (`VI.1`–`VI.3`, `VI.5`); `VI.1` M2 shows time difference directly; `VI.4` M3 takes `0` for "never flips".
   - **Ch VII:** All 7 toys are real canvas sims with light trims: no 90 s glow timer (`VII.1`), optional Expert M4 omitted (`VII.2`), slider radius (`VII.3`), wrong-count stars (`VII.4`), unenforced test-photon budget (`VII.5`), POSSIBLE/IMPOSSIBLE verdict (`VII.6`), no 3:00 timer + dropdown labels (`VII.7`); Field Tests are numeric forms.
   - **Ch VIII:** All 7 toys are real canvas sims; omitted optional OVERDRIVE missions (`VIII.3`/`VIII.4`), hub spine glow / hub banner (shown on picker + finale instead), difficulty sub-modes, and `VIII.4` metronome audio. Field Tests use pick-lists rather than drag-and-drop.
5. **Art items worth a quick glance (`v23`–`v25`):**
   - **Geo's model sheet** (`tools/sheets/ch7-H0/geo-model.jpg`): rerolled once to match `GEO.md`.
   - **Minor panel flaws left un-rerolled:** Ch VI `p22`/`p23`/`p42` (stray legible text `Bike/Total`, `Fizeau`, `MERCURY`), `p21` (Lorentz resembles elderly Einstein); Ch VIII `p20` (Fermi legible blackboard chalk), `p53` (finale cover shows suit from behind — great spine glow + Vera's full smile, chest plate not visible).
6. **Housekeeping left for your call:**
   - Local backup store holds `v19` through `v29` (unpruned).
   - Pre-existing quirk spotted during `v22`: in Deep Code, the `"String length"` card auto-detects a `VECTOR` chip. Still present after the `v29` Vector audit (see `[P5]`).

## 2. Afternoon Releases (v26 Teaser Intro + v27 Chapter IX)

### v26 — Teaser Video as App Intro
- **Live:** Static gate (**WATCH THE TEASER** / **SKIP TO WORKSHOP**), inline theater (`1920×1080`, `20.6 MB`, `faststart`), `localStorage` seen-state, hub **▶ WATCH INTRO** replay button, `40 s` coded intro kept as offline fallback, `/video/` uncached so install stays light.
- **Known iPad display note:** 16:9 teaser letterboxes slightly top/bottom on 4:3 iPads so captions and holo-flashes never crop. (Easy optional polish: ambient blurred backdrop behind the player on 4:3 screens.)

### v27 — Chapter IX · INTEGRATION: THE WHOLE MACHINE
- **Live:** Full-width 9th hub tile (`OPEN FILE` → `INTEGRATED ✓` + `FLIGHT CERTIFIED`), Finale link to Chapter IX, `IX.1`–`IX.5`, 34 optimized JPEGs in `assets/art/ch9/`, `pw-v27` SW.
- **Design choices / flags in `v27`:**
  - **IX.2 (Nature Is the Ultimate Referee):** Zero duplicate story panels; all 8 rulings (`v9.1`–`v9.8`) stay strictly on the hidden assumption & scope limit. Quantum items `v9.5` (atom), `v9.6` (fine-structure 137), and `v9.7` (Wu parity) carry accessible framing (`[ACCESSIBILITY FLAG]` for your review).
  - **IX.3 (Kill One System):** Heat-wave gag uses Vera in loose tee & shorts with towel/fan (per approved script note R4). The delivery gag now names Amazon again (restored in `v29`).
  - **IX.4 (ALL-UP TEST) — 6 flagged HEAVIER MATH items** (every constant given in the stem; gentler fallbacks from the script not wired in yet; optional Core item included as `C9J5`):
    - `C9R1` (logarithm, `ln` table given)
    - `C9E1` (`π` and large numbers)
    - `C9E2` (scientific notation)
    - `C9E6` (multi-step algebra with large numbers)
    - `C9J2` (square root / quadratic)
    - `C9J5` (scientific notation — `E = mc²` for 1 g)
  - **IX.5 (The Unfinished Blueprints):** All 4 frontier problems tagged `BONUS:`, Avram's card persists in localStorage + save code; non-default picks (`DARK MATTER`, `ARROW OF TIME`, `COLD FUSION`) use a title plate over the closer art.

## 3. Evening Releases (v28 Professor/Demo + v29 Bug-Fix Pass)

### v28 — Professor/Demo Answers, Demo Mode, Workshop Shortcuts (7:07 PM ET)
- **SHOW ANSWERS + PLUG THEM IN:** in Professor or Demo Mode, every Toy and Field Test (I–IX) gets a SHOW ANSWERS button in the top ribbon. It follows the tab and mission you are on, opens a pop-up with the winning values, and PLUG THEM IN fills them in and closes the pop-up. A few skill toys (Motor Rhythm, Shake the Magnet M1) only explain the timing; some others show the answer without a plug (listed in `PATCH-LIST.md`).
- **Heavy-math cautions:** gone from every checkride screen. The flags stay in the content files (`heavy:1` + a short note) and drive the PDFs.
- **Workshop buttons:** ALL TOYS & FIELD TESTS and ALL CHECKRIDES sit under Suit Status, above Source Code.
- **Lab Archive cards:** each chapter page (I–VIII) has half-size LAB ARCHIVES cards under the main files; tap one to open that record, and Back returns to the chapter. (Chapter IX has no archive records yet.)
- **Demo Mode:** a DEMO MODE button on the Workshop header opens the password box and takes the parent passcode you chose (or your own password). The magic link `index.html?demo=<passcode>` unlocks right away, skips the intro and removes the passcode from the address bar. To hide the button, set `window.PW_DEMO_BTN = false` at the top of `assets/js/admin.js`; to change the passcode, swap the demo hash there. Demo Mode is always read-only.

### v29 — Chapter IX Fixes, Return Links, Helpers, Gravity-Well Splash (9:19 PM ET)
All 11 updates from your list shipped:

| # | Area | What changed |
|---|---|---|
| 1 | IX.1 law cards | Law chips open Source Code and closing the card (X, Esc, backdrop or Back) returns you to IX.1 on the stage you left. |
| 2 | IX.1 stage guidance | FLY IT auto-play removed; static how-to copy sits above the clock and PREV/NEXT STAGE stay. Nothing moves by itself. |
| 3 | IX.2 rulings | Ruling thumbnails open the original file; its Back button reads "Back to IX.2" and returns to the rulings tab with your calls kept and scrolled to that ruling. |
| 4 | IX.3 breakers | "Pick another breaker ↑" button after each domino run scrolls back to the breaker cards; unstamped ones pulse. |
| 5 | IX.3 joke | Amazon restored in the tea-clipper joke. |
| 6 | IX.3 undo tokens (Option A) | Restore card inside the defense box: "VERA HANDS YOU 3 UNDO TOKENS", live counter, 4 big lever cards, 1ST/2ND/3RD · RESTORED badges, STAYS BANNED on the 4th, tap to refund; FILE IT unlocks after 3 levers + a sentence. |
| 7 | Hub return links | Opening a file from ALL TOYS & FIELD TESTS or ALL CHECKRIDES gives a Back link to that list (student, Professor and Demo modes). |
| 8 | Professor/Demo banner | The banner now measures itself; sticky tab bars, the VERA ASKS sidebar and Source Code overlays dock below it instead of hiding under it. |
| 9 | Vector explainer audit | Removed from 25 scalar cards in LITE + DEEP (including the II.3 projectile parabola) and from LITE only on 7 more; Newton's 2nd Law keeps it in LITE + DEEP, per your call. |
| 10 | ƒ math buttons | Toys & Field Tests get the same sin / cos / tan / ln / e explainer pop-ups as Source Code via a small ƒ button (today in I.4, VI.5 Field Test, VIII.7; appears automatically elsewhere). |
| 11 | VERA ASKS splash | Each planet tile plays a ~2.6 s skippable gravity-well splash (funnel depth scales with g; Jupiter is banded with the Great Red Spot). SKIP or tap anywhere; reduced-motion shows one still frame. |

### Review PDFs Delivered Since v28
- **Master PDF (v28):** all Checkride questions, Toys and Field Tests for Chapters I–IX with answers and HEAVIER MATH flags (`build-the-suit-checkrides-toys-fieldtests-v28.pdf`).
- **Jupiter-only Checkride PDF:** `build-the-suit-jupiter-questions-v29.pdf` — 36 pages, 43 Jupiter questions across Ch II–IX, 6 flagged HEAVIER MATH, 29 conceptual / 14 numeric.
- **Planet-grouped Checkrides PDF:** `build-the-suit-checkrides-by-planet-v29.pdf` — 157 pages, all 216 checkride questions grouped Moon → Mars → Earth → Jupiter, with the calibration matrix below.

### Checkride Calibration Matrix (all chapters)

| Planet | Questions | Numeric | Conceptual | HEAVIER MATH |
|---|---|---|---|---|
| Moon | 61 | 46 | 15 | 0 |
| Mars | 56 | 44 | 12 | 1 |
| Earth | 56 | 46 | 10 | 5 |
| Jupiter | 43 | 14 | 29 | 6 |
| Total | 216 | 150 | 66 | 12 |

- **What stands out:** Moon → Earth ramp mostly through numbers (75–82% numeric), then Jupiter flips to mostly conceptual (67%) while carrying the most heavier-math items. Heavier math clusters on Earth and Jupiter, which fits the ramp; Moon has none.

### Decisions Since v28
- **Story-card narration:** parked for now. Focus is bugs and calibration first.
- **Newton's 2nd Law:** keeps the Vector explainer in LITE too (swinging a ball changes only the direction of the velocity).
- **IX.3 undo tokens:** Option A (3-token restore card inside the defense box) chosen and shipped.
- **Now in progress:** you are reviewing checkride difficulty calibration across the planets using the two v29 PDFs.

## 4. Consolidated Open Patch List & Polish Queue

### New Open Items (v29)
- **[P14] Square-root explainer:** `√` in the `IV.4` and `V.5` toys has no explainer pop-up yet (none exists in Source Code either). Say if you want one.
- **[P15] Gravity-well splash on real Safari:** check frame rate and the SKIP tap on an actual iPad.
- **[P16] IX.3 Option A lever cards in portrait:** check layout on an actual iPad.

### Still Open from v26–v27
- **[P1] IX.1 Failure Log → Lab Archive:** Failure Log cards still live inside `IX.1` only; not yet filed as `FIELD NOTE` records in the Lab Archive.
- **[P2] IX.5 Avram's Closer Card → Source Code Vault:** saved in `IX.5` and save codes; not yet the final tile in the Source Code vault.
- **[P3] Teaser 4:3 iPad letterboxing:** optional subtle ambient blurred backdrop behind the 16:9 teaser on 4:3 iPads.
- **[P4] `STATUS.md` cleanup:** the lower "Live now" section now lags at `v28` (the top milestone list has `v29`).

### Earlier Open Items Still in PATCH-LIST.md
- **[P5] Deep Code `"String length"` card:** auto-detects a `VECTOR` chip (pre-existing quirk from `v22`).
- **[P6] II.1 toy stars:** brute-forcing the forecast slider burns attempts and drops stars to 1; should count only committed checks or reset per mission.
- **[P7] Ch II Field Test scoring:** repeats `ft()` on every attempt so tab stars can appear after a 0-point try.
- **[P8] Ch I Field Tests:** designed in `SUIT-PLAN` (`I.1`–`I.4`) but not yet built (Ch I still has 3 tabs).
- **[P9] Ch II toys drag-and-dial upgrade:** still sliders/taps/dropdowns instead of direct drag (orbit pins, ramp flags, launcher, Field Test dials).
- **[P10] `III.6` OVERDRIVE mission (Mystery Lamp):** `BONUS:` mission (gap 0.50 mm, hidden 610 nm lamp) awaiting your confirm/replace.
- **[P11] Old docs cleanup:** "Repulsors" wording still in legacy docs (`CHAPTER-PLANS.md`, `SCRIPT-PIPELINE.md`, `SOURCE-OUTLINE.md`, `HANDOVER.md`); `INTRO-AND-SAVE.md` example save codes predate the `t` timestamp field.
- **[P12] Minor art re-rolls (whenever image budget allows):** Ch II (`p9`, `p14`, `p17`, `p18`, `p27`, `p28`), Ch III (`p5`, `p8`, `p12`, `p13`, `p32`, `p40`, `p41`, `p48`), Ch IV (`p7`, `p16`, `p25`–`p27`, `p29`, `p36`, `p42`, `a1`, `a2`), Ch VI (`p21`–`p23`, `p42`), Ch VIII (`p20`, `p53`).
- **[P13] Offline intro/teaser media caching:** intentionally uncached for iPad Safari range requests; offline falls back to the silent/coded intro unless we add a range-aware SW handler.

### Parked (Your Call)
- **Story-card narration:** on hold until bugs and calibration are settled.

### Real-iPad Playtest Checklist
- `v29`: IX.1 law card → back to the same stage; IX.2 ruling → "Back to IX.2"; IX.3 "Pick another breaker ↑" + Option A lever cards in portrait; Professor/Demo banner not covering tab bars; ƒ buttons in I.4 / VI.5 / VIII.7; gravity-well splash smoothness + SKIP on each planet.
- `v28`: PLUG THEM IN on 3–4 toys, the Demo magic link on a parent's phone, Lab Archive cards in portrait.
- `v27`: Kill One Law flip animation & overlays, Kill One System split-image wipe, ALL-UP TEST difficulty & 6 heavier-math items, IX.5 first-swing toys in portrait, Avram card title plate for non-default picks.
- `v26`: Teaser sound on first tap (Safari), full-screen native player, scrub bar, landscape/portrait controls.
- Earlier: Ch II/IV/V checkride difficulty balance, `v22` PICK YOUR TOOLS tabs + Ellipse drag + Lite→Deep preview return, `COPY SAVE CODE` / `SHARE…`.

## 5. Direct Questions for Gerry (Reply by Number)

1. **Checkride calibration (new):** Jupiter is 67% conceptual while Moon–Earth are 75–82% numeric. Keep that "concepts at the top" shape, or rebalance Jupiter toward more numeric items (or Moon–Earth toward more conceptual ones)? Note any chapters or question IDs that feel too hard or too easy as you read the PDFs.
2. **The 12 HEAVIER MATH items** (`C6J3`, `C7E5`, `C7J2`, `C7J4`, `C8E6`, `C8J4`, `C9R1`, `C9E1`, `C9E2`, `C9E6`, `C9J2`, `C9J5`): keep all as-is with their flags (targets stay where they are), or move any off Jupiter/Earth, or swap any to the gentler fallbacks?
3. **Chapter IX polish (`[P1]` & `[P2]`):** wire Kill One Law Failure Log cards into the Lab Archive (`FIELD NOTE` records) and add Avram's closer card as the final tile in the Source Code vault?
4. **Quick bug/doc bundle (`[P4]`–`[P7]`, `[P11]`):** bundle the `STATUS.md` live section, Deep Code "String length" `VECTOR` chip, `II.1` star-burn fix, Ch II `ft()` star fix, and the "Repulsors" / `INTRO-AND-SAVE.md` doc cleanup into the next rebuild? (Fits your bugs-first focus.)
5. **Square-root explainer (`[P14]`, new):** add a `√` explainer pop-up (Source Code + the ƒ button in `IV.4` / `V.5`)?
6. **IX.2 quantum framing (`v9.5` atom, `v9.6` 137, `v9.7` Wu parity):** keep as built, or simplify any of those three?
7. **Teaser on 4:3 iPad (`[P3]`):** keep clean black letterboxing, or add a subtle blurred ambient backdrop?
8. **Bigger content items (`[P8]` Ch I Field Tests, `[P9]` Ch II direct-drag toys, `[P10]` `III.6` Mystery Lamp confirm, `[P12]` art re-rolls):** which (if any) for the next rebuild vs. a later pass?
9. **Backup store pruning:** keep all `v19`–`v29` backups, or prune and keep only the latest 3?

## Task List
- [x] Master PDF with all Checkride questions, Toys and Field Tests (Chapters I–IX, with answers; heavier-math flags preserved).
- [x] Jupiter-only Checkride PDF and planet-grouped Checkrides PDF (v29).
- [ ] Your checkride calibration read-through (questions 1–2 above).
- [ ] iPad pass on v28 + v29 (checklist in section 4).
- [ ] Story-card narration (parked).
