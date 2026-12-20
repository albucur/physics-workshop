# Build the Suit — Consolidated Review, Decision Log, Open Patches & Questions (`v22`–`v27`)
**Updated:** Saturday, Dec 12, 2026 · 6:18 PM ET  
**Live site:** https://albucur.github.io/physics-workshop/index.html (`v27`, cache `pw-v27`)

---

## 1. Morning Decision Log (`v22`–`v25` — Chapters VI, VII, VIII + Suit Finale)
*(Carried forward from this morning's 7:05 AM ET summary; full logs also in `docs/plans/V23-DECISION-LOG.md`, `V24-DECISION-LOG.md`, `V25-DECISION-LOG.md`.)*

1. **Intro caption sync (`v22`):** Counted **26** distinct physicists across Chapters I–VIII (Maxwell counted once) and updated the intro caption from *"EIGHT SYSTEMS. EIGHT GIANTS."* to *"EIGHT SYSTEMS. 26 GIANTS."* to match the Workshop headline.
2. **Script prose defaults (`v23`–`v25`):** Kept all scripted story panels, patch notes, and archive records verbatim from `ch6-script.md`, `ch7-script.md`, and `ch8-script.md` (fixing `VI.4` Field Test Pluto flyby first-news time from `318` to `498 min` to match `20:18`). For `ch8-script.md`'s open questions, took the defaults: Vera's one full smile on `p53`, closing line `"NEXT: you."`, Chien-Shiung Wu tagged `BONUS:`, final Ledger `15–2`, `STRETCH` files built, and dedicated `chapters/finale/` screen.
3. **Checkrides (`v23`–`v25`) — 6 flagged `⚠️ HEAVIER MATH` items:**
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
   - Local backup store holds `v19` through `v27` (unpruned).
   - Pre-existing quirk spotted during `v22`: in Deep Code, the `"String length"` card auto-detects a `VECTOR` chip (left untouched).

---

## 2. Afternoon Releases (`v26` Teaser Intro + `v27` Chapter IX)

### `v26` — Teaser Video as App Intro
- **Live:** Static gate (**WATCH THE TEASER** / **SKIP TO WORKSHOP**), inline theater (`1920×1080`, `20.6 MB`, `faststart`), `localStorage` seen-state, hub **▶ WATCH INTRO** replay button, `40 s` coded intro kept as offline fallback, `/video/` uncached so install stays light.
- **Known iPad display note:** 16:9 teaser letterboxes slightly top/bottom on 4:3 iPads so captions and holo-flashes never crop. (Easy optional polish: ambient blurred backdrop behind the player on 4:3 screens.)

### `v27` — Chapter IX · `INTEGRATION: THE WHOLE MACHINE`
- **Live:** Full-width 9th hub tile (`OPEN FILE` → `INTEGRATED ✓` + `FLIGHT CERTIFIED`), Finale link to Chapter IX, `IX.1`–`IX.5`, 34 optimized JPEGs in `assets/art/ch9/`, `pw-v27` SW.
- **Design choices / flags in `v27`:**
  - **IX.2 (`Nature Is the Ultimate Referee`):** Zero duplicate story panels; all 8 rulings (`v9.1`–`v9.8`) stay strictly on the hidden assumption & scope limit. Quantum items `v9.5` (atom), `v9.6` (fine-structure 137), and `v9.7` (Wu parity) carry accessible framing (`[ACCESSIBILITY FLAG]` for your review).
  - **IX.3 (`Kill One System`):** Heat-wave gag uses Vera in loose tee & shorts with towel/fan (per approved script note R4); delivery gag says *"the online megastore"* (note R3).
  - **IX.4 (`ALL-UP TEST`) — 6 flagged `⚠️ HEAVIER MATH` items** (every constant given in the stem; gentler fallbacks from the script not wired in yet; optional Core item included as `C9J5`):
    - `C9R1` (logarithm, `ln` table given)
    - `C9E1` (`π` and large numbers)
    - `C9E2` (scientific notation)
    - `C9E6` (multi-step algebra with large numbers)
    - `C9J2` (square root / quadratic)
    - `C9J5` (scientific notation — `E = mc²` for 1 g)
  - **IX.5 (`The Unfinished Blueprints`):** All 4 frontier problems tagged `BONUS`, Avram's card persists in localStorage + save code; non-default picks (`DARK MATTER`, `ARROW OF TIME`, `COLD FUSION`) use a title plate over the closer art.

---

## 3. Consolidated Open Patch List & Polish Queue

### New Open Items (`v26`–`v27`)
- **[P1] IX.1 Failure Log → Lab Archive:** Currently Failure Log cards live inside `IX.1` only; not yet filed as `FIELD NOTE` records in the Lab Archive.
- **[P2] IX.5 Avram's Closer Card → Source Code Vault:** Currently saved in `IX.5` and save codes; not yet surfaced as the final tile in the Source Code vault.
- **[P3] Teaser 4:3 iPad letterboxing:** Optional subtle ambient blurred backdrop behind the 16:9 teaser on 4:3 iPads.
- **[P4] `STATUS.md` cleanup:** The lower "Live now" paragraph in `STATUS.md` still references `v26` (top `v27` milestone header is updated).

### Earlier Open Items Still in `PATCH-LIST.md`
- **[P5] Deep Code `"String length"` card:** Auto-detects a `VECTOR` chip (pre-existing quirk from `v22`).
- **[P6] II.1 toy stars:** Brute-forcing the forecast slider burns attempts and drops stars to 1; should count only committed checks or reset per mission.
- **[P7] Ch II Field Test scoring:** Repeats `ft()` on every attempt so tab stars can appear after a 0-point try.
- **[P8] Ch I Field Tests:** Designed in `SUIT-PLAN` (`I.1`–`I.4`) but not yet built (Ch I still has 3 tabs).
- **[P9] Ch II toys drag-and-dial upgrade:** Currently sliders/taps/dropdowns instead of direct drag (orbit pins, ramp flags, launcher, Field Test dials).
- **[P10] `III.6` OVERDRIVE mission (`Mystery Lamp`):** Bot-designed `BONUS` mission (gap 0.50 mm, hidden 610 nm lamp) awaiting your confirm/replace.
- **[P11] Old docs cleanup:** `"Repulsors"` wording still in legacy docs (`CHAPTER-PLANS.md`, `SCRIPT-PIPELINE.md`, `SOURCE-OUTLINE.md`, `HANDOVER.md`); `INTRO-AND-SAVE.md` example save codes predate the `t` timestamp field.
- **[P12] Minor art re-rolls (whenever image budget allows):** Ch II (`p9`, `p14`, `p17`, `p18`, `p27`, `p28`), Ch III (`p5`, `p8`, `p12`, `p13`, `p32`, `p40`, `p41`, `p48`), Ch IV (`p7`, `p16`, `p25`–`p27`, `p29`, `p36`, `p42`, `a1`, `a2`), Ch VI (`p21`–`p23`, `p42`), Ch VIII (`p20`, `p53`).
- **[P13] Offline intro/teaser media caching:** Intentionally uncached for iPad Safari range requests; offline falls back to silent/coded intro unless we add a range-aware SW handler.

### Real-iPad Playtest Checklist
- `v26`: Teaser sound on first tap (Safari), full-screen native player, scrub bar, landscape/portrait controls.
- `v27`: Kill One Law flip animation & overlays, Kill One System split-image wipe, ALL-UP TEST difficulty & 6 heavier-math items, IX.5 first-swing toys in portrait, Avram card title plate for non-default picks.
- Earlier: Ch II/IV/V checkride difficulty balance, `v22` PICK YOUR TOOLS tabs + Ellipse drag + Lite→Deep preview return, `COPY SAVE CODE` / `SHARE…`.

---

## 4. Direct Questions for Gerry (Reply by Number for Your Quick Rebuild)

1. **Chapter IX polish (`[P1]` & `[P2]`):** Want me to wire **Kill One Law Failure Log cards into the Lab Archive** (`FIELD NOTE` records) and add **Avram's closer card as the final tile in the Source Code vault**?
2. **Teaser on 4:3 iPad (`[P3]`):** Keep clean black letterboxing, or add a **subtle blurred ambient backdrop** behind the 16:9 video?
3. **ALL-UP TEST heavier-math items (`C9R1`, `C9E1`, `C9E2`, `C9E6`, `C9J2`, `C9J5`) & Ch VI–VIII flagged items:** Keep all 12 as-is (with their `⚠️ HEAVIER MATH` flags), or swap any of them to the gentler middle-school fallbacks?
4. **IX.2 quantum framing (`v9.5` atom, `v9.6` 137, `v9.7` Wu parity):** Keep as built, or simplify any of those three?
5. **Quick bug/doc bundle (`[P4]`–`[P7]`, `[P11]`):** Want me to bundle the quick cleanups (`STATUS.md` live section, Deep Code `"String length"` `VECTOR` chip, `II.1` star-burn fix, Ch II `ft()` star fix, and `"Repulsors"`/`INTRO-AND-SAVE.md` doc cleanup) into this next rebuild?
6. **Bigger content items (`[P8]` Ch I Field Tests, `[P9]` Ch II direct-drag toys, `[P10]` `III.6` Mystery Lamp confirm, `[P12]` art re-rolls):** Which (if any) do you want in this rebuild vs. saved for a later pass?
7. **Backup store pruning:** Keep all `v19`–`v27` backups in persistent storage, or prune older ones and keep only the latest 3?


---

## v28 update (Sat Dec 12, 2026, evening ET): what shipped from your rebuild list (2/ to 4/ + demo)

- **SHOW ANSWERS + PLUG THEM IN (2/):** in Professor or Demo Mode, every Toy and Field Test (I-IX) gets a SHOW ANSWERS button in the top ribbon. It follows the tab and mission you are on, opens a pop-up with the winning values, and PLUG THEM IN fills them in and closes the pop-up. A few skill toys (Motor Rhythm, Shake the Magnet M1) only explain the timing; some others show the answer without a plug (listed in PATCH-LIST v28).
- **Heavy-math cautions (3/):** gone from every checkride screen. The flags stay in the content files (heavy:1 + a short note) for the PDF.
- **Workshop buttons (3/):** ALL TOYS & FIELD TESTS and ALL CHECKRIDES sit under Suit Status, above Source Code.
- **Lab Archive cards (3/):** each chapter page (I-VIII) now has half-size LAB ARCHIVES cards under the main files; tap one to open that record, and Back returns to the chapter. (Chapter IX has no archive records yet.)
- **Demo Mode (t85u-t87u):** a DEMO MODE button on the Workshop header opens the password box and takes the parent passcode you chose (or your own password). Magic link: index.html?demo=<passcode> unlocks right away, skips the intro and removes the passcode from the address bar. To turn the button off later, set window.PW_DEMO_BTN = false at the top of assets/js/admin.js. To change the passcode, swap the demo hash in admin.js. Demo Mode is always read-only (no CONSOLE or WRITES).

## Added to your task list

- [ ] **Prepare a master PDF with all Checkride questions, Toys and Field Tests** (Chapters I-IX, with answers; heavier-math items flagged from the source metadata). Requested t84u.
- [ ] iPad pass on v28: try PLUG THEM IN on 3-4 toys, the magic link on a parent's phone, and the Lab Archive cards in portrait.
