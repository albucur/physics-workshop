# Pending handover notes (NOT yet folded into HANDOVER / SCRIPT-PIPELINE / STYLE-FINGERPRINT / the export zip)

The owner said: do not update the handover pack until told. Collect changes here; fold them in when the owner says so.

## 2026-12-10 — Sub-file I.2 "The Old Rulebook & the Lever" built
### What was built
- `chapters/ch1/f2/` (copy of f1 layout): 8 painted story panels (STORY tab), TOY tab with two toys, PATCH NOTES tab.
  - Story (`f2/story.js`, `window.CH1_I2_STORY`): hook = Avram vs. a heavy crate and a suit with weak arms; Aristotle (Stagira 384 BC, doctor's son, Academy at 17, tutor of Alexander, the walking Peripatetics, gave physics its name, not mathematical, motion ideas did harm, the "last word" setup for Galileo); Archimedes (Syracuse, astronomer's son, sphere-in-cylinder tomb, Sand Reckoner, geometry not algebra); the postulates and the "ain't it clear?" joke; lever law (distances inversely proportional to weights); the boast, Hiero's challenge, the seated ship pull with compound pulleys; work = force × distance (crowbar 3:1, the piano floors); ending: servo arms online and Vera's rare smile; teaser to I.3.
  - Toy 1: the **lever** (kept from the earlier bonus; drag the gold pivot to balance 6 kg vs 2 kg; the balance point is 1/4 of the beam from the left = inverse 3:1).
  - Toy 2: **pull the ship** (`f2/toys.js`, second IIFE): rigs 1 / 2 / 6 wheels; drag the orange handle down (or use ◀ ▶ buttons). Readouts: pull 1/n, rope pulled, ship moved = rope ÷ n. Launching the ship sets `pw.v1 -> ch[1].subs[2] = true` and dispatches `pw-built`; the patch-notes card "SERVO ARMS Mk I" turns ONLINE. Test hook: `window.PW_PULLEY={setN,setPull}`.
  - Drum/volleyball tie-in card under the toys.
  - Patch notes v0.3 Aristotle, v0.4 Archimedes, v0.4.1 the ship trick, v0.5 suit servo arms.
- Chapter I picker (`chapters/ch1/index.html`): I.1 and I.2 are PLAY; I.3 and I.4 stay "coming next". Cards show "DONE ✓ REPLAY" using `built` (I.1) or `subs[n]` (I.2).
- `preview.html?f=2` now redirects to `f2/index.html` (preview.js). I.3 and I.4 still use preview pages.
- `sw.js`: cache bumped to `pw-v3`; added f2 files and art p10..p17.
- Art: 2 sheets (lab sheet with both Avram canonicals + swatch + model sheets; historical-only sheet with ONLY the historical style crop). Crops to `assets/art/ch1/p10..p17.jpg` (576x428, q80). Sheets in `tools/sheets/ch1-I2/`. No regenerations were needed: all 8 quadrants were usable.
- Panel order: p10 lab hook, p11 Aristotle walking, p12 lab hologram (Aristotle + young Alexander), p13 Archimedes on the beach, p14 lab lever hologram, p15 ship + pulleys, p16 crowbar/pulley workshop, p17 servo arms online.
- Tests: `tools/test_headless.py` extended for I.2 (picker counts, 8 panels + images load, lever balance, pulley launch for rigs 1/2/6, patch card online). Passes at 1024x768 and 768x1024.

### New lessons / decisions to fold in
- **Progress model:** sub-file completion for I.2 is stored at `ch[1].subs[2]` so it does NOT mark the Acoustic Sensors part built (`ch[1].built` stays I.1's flag). Use the same `subs` map for I.3 (`subs[3]`) and I.4 (`subs[4]`). Decide later whether the hub's suit figure should show these modules (currently it does not).
- **Historical-only sheets:** using only the historical style crop as reference worked again: no Avram leakage in the I.2 historical sheet.
- **Suit design:** the suit in I.2 keeps a plain chest (no badge/logo); new forearm servo cuffs with cyan glow rings were added for I.2's "arms" theme.
- **Art quality notes:** panel p12 (lab hologram) has the philosopher hologram slightly ghostly; p10 shows Avram's face red with strain (fine, fits the joke). Archimedes in p13/p15 is white-haired, in p16 dark-haired: minor inconsistency between historical panels.
- **Version numbering in patch notes:** I.2 continues I.1's v0.x numbering (v0.3 to v0.5). Watch overlaps: I.1 already used v0.3 for "Suit: Acoustic Sensors".
- **Dead file:** `chapters/ch1/lever.js` is no longer referenced (the lever lives in `f2/toys.js`); safe to delete later.
- **Owner direction:** the owner is watching usage; work one sub-file at a time. Public-repo privacy concerns can be ignored for now (owner plans GitHub Pro).
