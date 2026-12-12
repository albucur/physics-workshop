# V25 DECISION LOG (Chapter VIII "The Atomic Nucleus and Elementary Particles" + Suit Finale + Chapter VIII VERA ASKS)

Built overnight Sat 2026-12-12 (ET) while the owner slept (t33u/t36u: make reasonable assumptions and report them). Local only, not published.

## Script and content
- Stories, patch notes, part cards and all 18 archive records were extracted programmatically from docs/plans/ch8-script.md and shipped verbatim (tools/gen/ch8_extract.py). No prose revisions to ch8-script.md this run (time budget; the script was already audited twice).
- Script open questions taken at their defaults: Vera's one full smile on p53 (the finale image); last line "NEXT: you."; Chien-Shiung Wu named as BONUS; Ledger final 15–2; STRETCH VIII.3 and VIII.4 built; separate chapters/finale/ screen.
- Geo appears in VIII.2, VIII.4, VIII.5, VIII.6 and the p52 finale cameo exactly as scripted (speaker g, glitch from the ch7 renderer).
- Archive: replaced the two old Chapter VIII teaser rows (gold-foil, Fermi's chain) with the 18 scripted rows. Cross-links added: gravityColdFinal ↔ gravityCold (V.4) / gravityCold6 (VI.5), admiralty → kayak (VII), smasherTeaser → admiralty (if present), otherHalf → andromeda (VII), caseBoard → mercuryClosed / otherHalf / integerMass.
- Chapter VII finale button now opens File VIII (chapters/ch8/index.html).
- New SOURCE CODE topic "Nucleus", 16 cards (radioactivity, azrule, halflife, tunnelling8, neutrino, neutron, cyclotron, massdefect, strongforce, chain, ironpeak, fusion, gyroradius, antimatter8, parity, zoo); PW_SC_VERA 8.1–8.7. Calculus only in DEEP CODE (half-life dN/dt = −λN). BONUS tags: Geiger–Nuttall toy fit, 1 u ↔ 931 MeV, per-nucleon values, Wu, quarks. PICK YOUR TOOLS tabs pick up chapter VIII automatically (135 cards, I–VIII).
- Not built (scripted but cut for time): optional OVERDRIVE/Expert M4 missions on VIII.3 ("Close the Triangle") and VIII.4 ("Mystery Beam"); hub back-view spine glow (spine-on) and the hub SUIT COMPLETE banner (the picker and finale show SUIT COMPLETE instead); per-toy difficulty modes; VIII.4 metronome audio.

## Toys (real canvas sims on the CH8.quiz mission engine, copy of ch7lib.js): simplifications
- VIII.1 Dice: tray of 200 (or 1,000) seeded dots, live decay curve with half-line; M3 α/β tile walk (debounced 150 ms). Stars: 1 + one tray or less + no wrong answers.
- VIII.2 Barrier Gambler: energy slider 4–8 MeV in 0.05 steps with ±0.05 taps, crater wall thins with energy, log clock bar (blink/day/Earth). M1 answer typed in billions of years (1–10 accepted).
- VIII.3 Missing Energy: M1 bars with dashed ghost share; M2 two-box numeric ledger (no multiple choice); M3 40-flash strip, tap a flash then its partner (pairs adjacent). Strip targets are ~21 px wide on a 900 px canvas (smaller than 44 px at portrait): flagged for the owner's iPad test.
- VIII.4 Cyclotron: beat slider + fine taps; spiral grows in step, stalls off-beat; M3 typed radius and laps.
- VIII.5 Hold the Line: rods slider; M3 live 60 s hold, SCRAM after 2 s above k 1.05 (calm text, no flashing), pauses on visibilitychange.
- VIII.6 Magnetic Bottle: coil + twist sliders; M3 live 30 s hold; touching the wall cools and resets.
- VIII.7 Mirror Test: three diagnostic tiles that turn green; win links straight to the finale.
- Field Tests are numeric/select forms (Ch VI/VII precedent): FT81 stack as YES/NO + lead cm + storage days (rule days = (5 − lead) × 6); FT83 accepts any clean build ≤ 120 (7 t/0.9/20 m = 117); FT87 uses selects per card instead of drag-and-drop, and the fake card is "X⁰" (stable and seen to decay).
- store.js: REQ[8] = [1..7]; new gameComplete()/markComplete() (game.complete when I–VIII all done; old saves read false).

## Art
- 17 GenerateImage calls exactly as section 7 (L1–L11, L12 cover alone, H1–H5) → 59 shipped images (p1–p53, a1–a6). Lab sheets: both canonical Avram refs + swatch-v2 + Vera sheet + Avram lab sheet; Geo lab sheets (L3, L4, L11) passed the merged swatch+Geo reference (v24 precedent, 5-ref limit). Historical sheets: ref-hist-pythagoras only (+ Geo model on H3, H4, H5); never Avram refs.
- Three-image sheets got a spare 4th panel (alternates kept in tools/sheets/ch8-singles/, not shipped).
- No rerolls (time). Checked on contact sheets (tools/sheets/ch8-contact-lab.jpg, ch8-contact-hist.jpg) and p53 full size. Known issues for the owner: p20 (Fermi) has legible chalk words on the blackboard; p53 shows the suit from behind (spine glow reads well; chest is not visible, so plain by default); per-panel chest/face checks not done.
- p53 is shipped at 1280 px for the full-screen finale.

## VERA ASKS Chapter VIII (final checkride)
- Written without a separately approved plan (owner asleep). 30 items 8/8/8/6: 10 tools / 5 commit (sims halving C8M3, decaywalk C8R2, chain C8E1 and C8E3, ironpeak C8J1) / 15 argue → 15 numerical answers (10 tools + 5 commit follow-ups) but 20 of 30 items lead with a conceptual step (≈ 63–67% conceptual), per the approved rebalance.
- ⚠️ HEAVIER MATH (in the stem, heavy:1): C8E6 (powers of ten, Δm·c²), C8J4 (multi-step mass defect → %, → MeV). Borderline, not flagged: C8J1 (per-nucleon difference × 235), C8E3 (a simple ratio).
- Whole-suit synthesis item C8J2 (conservation laws across I–VIII); Jupiter ending line written as the book's last checkride.
- Units on whole-number answers use words (A, Z, betas, neutrons) because the engine treats an empty unit as unselected.
- Cast: Torque, Fen, Spaceport Ferrum. No brands. Gravity in decimals of g (engine).

## Versions and tests
- sw.js pw-v25 (Ch VIII pages, finale, 59 images, vera files); admin.js build v25; version strings in existing tests bumped.
- Professor Mode: BUILT now 1–8, ONSITE adds 8:7, Chapter VIII lesson titles added.
- New suites tools/test_ch8.py and tools/test_vera_ch8.py (cloned from Ch VII and adapted).

## Follow-up fixes (Sat 2026-12-12, ~6:20 AM ET)
- VIII.3 "Two Flashes" strip: the 40 flashes were 21.5 canvas px apart (about 17 CSS px in portrait). Now drawn 46 canvas px apart on a 1920x220 canvas inside a horizontally scrollable strip (swipe sideways), with ZOOM - / ZOOM + / FIT ALL buttons and taller bars (26x120). Nearest-flash hit test kept, so the whole gap around a flash is its target.
- tools/test_vera_ch8.py: card-chapter check ch<=7 changed to ch<=8.
- VERA ASKS sims polish after visual audit: the chain sim caption overlapped the bottom row of dots (now on its own dark band, text shortened) and the iron-peak sim caption was cut off at the right edge (now "Iron peak: fusion up left, fission up right.").
- VIII.3 strip target spacing measured on screen: 46 CSS px at 1366x1024, 1024x768 and 768x1024 (>= 44 px).
