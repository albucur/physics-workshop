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

## 2026-12-10 — I.2 fixes + Sub-file I.3 "Eureka! & the War Machines" built
### I.2 fixes (owner feedback: "the pulley drawing is thin")
- **Pulley toy redrawn chunky** (`f2/toys.js`, second IIFE, rewritten): thick 7-10 px ropes, big spoked wheels with hub/axle (`wheel()`), blocks with housings and fanned extra sheaves (`block()`), a real block-and-tackle (n horizontal strands between a moving block at the ship's bow and a fixed block on a wooden pier post; hauling end goes up over a big top wheel and down to the orange handle), a ship 1.2x bigger with three sails and cargo, sand slipway on the left, sea and pier on the right, foam when the bow enters the water and speed lines while sliding. Constants changed: `BOW0=310`, `SHIP_DIST=210` (ship bow x = 310 + pull/n); test hook `PW_PULLEY.setPull(n*210)` now reaches the end. Wheels spin with the pull.
- **p16 redone** (white-grey Archimedes) as one quadrant of the I.3 historical sheet B (references: p13 + the old p16 for composition). Overwrote `assets/art/ch1/p16.jpg`.
- **Patch notes renumbered** as one continuous sequence: I.1 v0.1 (legends + Pythagoras incl. the lyre rollback bullet), v0.2 Democritus, v0.3 suit Acoustic Sensors; I.2 v0.4 Aristotle, v0.5 Archimedes, v0.6 the ship trick, v0.7 suit Servo Arms; I.3 v0.8-v0.11. **Heads-up for the handover fold-in:** `SCRIPT-PIPELINE.md` section E and `HANDOVER.md` still describe the old I.1 numbering (v0.0/v0.1/v0.1.1/v0.2/v0.3); update them then.
- **`chapters/ch1/lever.js` deleted** (and removed from `sw.js` and `preview.js`). The "?f=2" teaser entry and lever hook in `preview.js` were removed.

### I.3 built
- `chapters/ch1/f3/` (index.html, f3.css, f3.js, story.js `CH1_I3_STORY`, toys.js): **11 painted panels** (p18-p28; a bit over the planned 8 because the sheets came out strong and each beat is one panel): p18 lab hook (suit sinks), p19 bath + crown + Hiero, p20 the run home (barrel lid and jar, teen-safe), p21 the three-vessel test, p22 lab iron ball in water (7 lb loses 1 lb), p23 lab wire-spiral screw, p24 siege claw lifting a ship, p25 Marcellus and the Romans panicking at a rope (a duck on deck, left in), p26 death in the sand (calm), p27 Cicero finds the tomb, p28 suit floats (ballast online).
- **Toy: crown-fraud tester** (`window.PW_CROWN`). Equal-mass (1 kg) gold, silver and crown dropped into a brim-full tank; spill = mass/density (gold 19.3, silver 10.5 -> 51.8 and 95.2 mL). The crown is a random alloy (30-60% silver); because total mass is equal the spill is exactly linear in silver mass fraction: `V = Vg + x(Vs - Vg)`. Player drops all three, then gives a verdict (PURE GOLD / FRAUD). A correct verdict sets `ch[1].subs[3]=true` and dispatches `pw-built` (part card "BALLAST / WATER-LANDING Mk I" -> ONLINE). **Extra round (optional):** START EXTRA ROUND gives a new crown (15-65% silver); drop it and slide a silver-% guess (within 5 points wins). Test hooks: `PW_CROWN.drop/verdict/extra/guess/instantExtra`.
- Suit unlock: ballast pods + displacement sensor ("water landing"); new icon `wave` added to `assets/js/icons.js`.
- Picker: I.3 is PLAY (image p24), I.4 stays "coming next". `preview.html?f=3` redirects to f3 (default preview now f=4). `sw.js` -> `pw-v4`, includes f3 files and art p1..p28.
- Tests: `tools/test_headless.py` now asserts 3 play / 1 soon, I.3 has 11 panels with loaded images, the crown toy flow (wrong verdict rejected, right verdict sets `subs[3]`, extra round), patch card ONLINE, preview redirect, and three `.sub.done` cards. Passes at 1024x768 and 768x1024.
- Art: 3 sheets in `tools/sheets/ch1-I3/` (lab sheet with both Avram canonicals + swatch + model sheets; historical sheet A with only a historical style crop; historical sheet B with p13/p16 as references).

### New lessons
- **Printed labels bug:** describing quadrants as "TOP-LEFT:/TOP-RIGHT:" in the prompt made the lab sheet print those words in the art. Fix used: crop 44 px off the top of each lab quadrant and trim width from the left to keep 4:3 (labels were top-left). Better: in prompts, describe quadrants as "panel one/two/three/four" and add "no labels, captions or text of any kind".
- **Hair consistency fix worked:** regenerating a single off panel inside a fresh sheet with a good white-haired panel as reference gave a consistent white-grey Archimedes.
- **Teen-safe nudity gag:** "holding a barrel lid and a clay jar in front of himself, bare shoulders and legs, wet cloth flying" came out clean and funny.
- **Real-science notes to keep:** an equal-mass alloy spill is exactly linear in mass fraction (see the toy); the iron-ball line is Gamow's 7 lb -> 6 lb.
- **Quirk:** a duck wandered into the Marcellus panel (p25); left in as a joke. Remove with a regeneration if the owner dislikes it.
- **Patch numbers:** I.4 should start at v0.12.
