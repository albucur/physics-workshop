# CHAPTER VII FULL CONTENT SCRIPT: "The Law of Quantum" (systems 12 Imaging Suite, 13 Quantum Chips)

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter VII, via `/workspace/book-notes/ch7-gamow-notes.md` (paraphrase only; Gamow's Rutherford verse, Fock's poem for Bohr, the Westerns' titles and every anecdote are summarised in our words, never quoted). **Footnotes 29 (the poem), 30 (uncertainty) and 31 (cloud chamber) were never read; nothing here is drawn from them.** Plan: `SUIT-PLAN.md` section 2, Chapter VII (7 sub-lessons; VII.2 and VII.7 are STRETCH), its Chapter VII Archive list, and section 4 (Vera, the Avram effect, Gamow cameo). Structure, rules and conventions are identical to `ch3-script.md` to `ch6-script.md`. **Every number was recomputed; where the notes disagree with the physics, section 8 says so.**
Written 2026-12-11. No images were made, the app was not touched, nothing was pushed.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value | Note |
|---|---|---|
| Systems | 12 **Imaging Suite**: VII.1 Beam Sensor, VII.2 X-ray Imager (STRETCH), VII.3 Scatter Radar. 13 **Quantum Chips**: VII.4 Photocell Skin, VII.5 Level-Logic Chip, VII.6 Probability Engine, VII.7 Track Camera (STRETCH, finale) | hub: one chapter slot, 7 pips, two system badges |
| STRETCH | VII.2 and VII.7 written in full and built by default. If cut: `REQ[7]=[1,3,4,5,6]`; their Archive records unlock with the next/previous CORE file (VII.2 → `subs[3]`, VII.7 → `subs[6]`); VII.6 takes the finale (part card wrap line `IMAGING SUITE + QUANTUM CHIPS ONLINE`, the half-smile moves to p48, hand-off line moves to VII.6). | |
| Patch numbering | v7.0 to v7.20 | as SUIT-PLAN |
| Field Test | optional stars 0–3 | |
| **Geo (the Gamow hologram)** | **DECIDED (owner, 2026-12-11): he appears, in every firsthand scene and in the finale.** On screen and in speaker labels he is **Geo** (George Gamow’s real nickname among friends); the narrator and the Archive still say “George Gamow” for the real person, and Vera calls him “Professor” when she is being dry. Look: a lanky, rumpled giant (about 1.9 m), untidy fair hair, a crooked mischievous grin, a cartoonist’s pen behind one ear; a translucent cyan-sepia hologram whose projection **glitches when he tells a joke**; playful, not an academic in tweed. **First appearance: VII.3, opening with the kayak-escape entrance (panels k1–k5, BONUS, NOT IN THE BOOK; see `stretch`-style section below and `GEO.md`).** Firsthand scenes: the Crocodile tea party (VII.3), Bohr’s Westerns (VII.5), Solvay 1930 (VII.6), Dirac’s remarks (VII.7). Story speaker code `g` (name tag `GEO (HOLO)`, sepia-cyan). **No fallback is built or promised.** `window.PW_GAMOW_CAMEO` stays in `story.js` only as a developer toggle (default `true`). Model sheet: `tools/sheets/ch7-H0/geo-model.jpg` (prompt in `GEO.md`). | closed |
| Vera's smile | **1 of 7 files: VII.7 (finale, p55), a half-smile.** Running total: II.4, III.2, III.6, IV.5, V.5, VI.5, VII.7 = **7 smiles in 32 files** (about one in five). Her single **full** smile stays reserved for the last panel of Chapter VIII. Elsewhere, tells only (eyebrow, looks away, pushes the tablet over). | |
| Vera's arc (SUIT-PLAN, VII) | Sceptic of quantum weirdness; the uncertainty gag (VII.6: she steps out, Avram writes her position after the door shuts). **"The Avram effect"** (equipment breaks near him, after the Pauli effect): she names it in VII.5 and starts a joke log. Bohr's slowness lets her be kind to Avram's (VII.5). | |
| The Ledger | Enters at **Avram 13, Vera 1**. Avram +1 in VII.6 ("I'll just use gentle light AND sharp light": 14). Ends at **Avram 14, Vera 1**. The **Avram Effect log** is separate (fiction gag, not Ledger): opens at 1 in VII.5, 2 in VII.7. | |
| Refrain | "The first prototype only exploded a little." once (VII.5, p38), with the book's one shown explosion: a small comic puff from a test rig while the Pauli effect is told. No injuries. | |
| The duck | **Once**: VII.7, p52, floating on the surface of the hologram "Dirac sea" while bubbles rise beneath it. | |
| Payoffs | **Chapter VI hand-off** (the other 1905 paper) → VII.1 opener ("first, the thing light knocks out") and VII.4 (photoelectric explained). **E = mc² (VI.3)** → mass defect (VII.2) and pair creation/annihilation (VII.7). **Faraday's electrolysis charge (Ch V)** → the electron's charge matches (VII.1). **Newton's wave-vs-bullet fight (Ch III)** → "it was both" (VII.6). **Brownian motion / statistics (Ch IV)** → quantum statistics record (VII.7). **Einstein's box (VI)** → Solvay 1930 (VII.6). **Democritus (Ch I)** → atom has insides (VII.1). | |
| Hand-off | VII.7 ends on the nucleus: "Rutherford found it. Next chapter, we open it." → Chapter VIII (Becquerel's drawer). | |

### 0.1 File map
```
chapters/ch7/index.html                 picker (7 cards, STRETCH chips on 2 and 7, two system badges)
chapters/ch7/f1..f7/ index.html fN.css fN.js story.js toys.js field.js
assets/art/ch7/p1..p55.jpg  a1..a7.jpg  576 px crops
tools/sheets/ch7-H0 (Geo model sheet, reference only), ch7-L1..L10, ch7-H1..H6      tools/PROMPTS_CH7.md = section 7
```
### 0.2 Storage: `ch["7"].subs["1".."7"]`, `ch["7"].toy[k]`, `ch["7"].ft[k]` (0–3, Math.max). `store.js` `REQ` gets `7:[1,2,3,4,5,6,7]` (STRETCH cut: `7:[1,3,4,5,6]`).
### 0.3 Page shell: as Chapter VI (STRETCH chips on f2, f7; `#chapter-done` on f7, or f6 if VII.7 is cut). Story renderer gains speaker `g` (see Gamow cameo).
### 0.4 Art rules: as Chapter VI. Lab sheets pass both canonical Avram images + swatch + Vera sheet + Avram lab sheet, **plus `tools/sheets/ch7-H0/geo-model.jpg` on any lab sheet with the Geo hologram** (L3, L6, L8, L9). Historical sheets pass `docs/style/ref-hist-pythagoras.jpg` (+ the Geo model for H3, which shows young Gamow with Bohr; + `tools/sheets/ch6-H0/einstein-model.jpg` for H6, panel a5). The Geo hologram is always translucent cyan-sepia, clearly a projection, standing beside the hologram table. No text in images, no legible equations or numbers. Suit parts: Beam Sensor in the right gauntlet, X-ray Imager in the visor, Scatter Radar on the left shoulder, Photocell Skin as panels on the forearms and shoulders, Level-Logic Chip and Probability Engine in the back pack, Track Camera on the side of the helmet; never the chest (plain red and silver).

---
## VII.1 "The Particle in the Tube" (f1) · CORE · Part: BEAM SENSOR Mk I · patches v7.0 to v7.2
Header small line: `HOLO-FILE VII.1 · THE ELECTRON`. Story `<h2>`: **The uncuttable thing has pieces**. Picker hook: *A glowing tube, a beam that casts shadows, and a Cambridge professor who bends it two ways at once. Out falls the first piece of an atom: 1,840 times lighter than the lightest atom there is.*
Sources: notes "Divisibility of Matter", "A Chip off the Old Atom". Smile: no (tell: she pushes the tablet over to him at p7). Ledger unchanged (Avram 13, Vera 1).

### VII.1 STORY (`chapters/ch7/f1/story.js`)
```js
/* Holo-file VII.1 "The Particle in the Tube": STORY. Facts: ch7 notes, divisibility of matter, gas discharge, Crookes, Perrin, Lenard, J. J. Thomson, Wilson's cloud method, watermelon model (paraphrased). Art: assets/art/ch7/p1..p8.jpg */
window.CH7_F1_STORY=[
 {img:'../../../assets/art/ch7/p1.jpg',alt:'The hangar: Avram holds a small flashlight against a polished metal plate on the hologram table, eager; Vera stands with a tablet, one eyebrow raised; a faint cyan hologram of the 1905 paper floats between them',lines:[
  ['n','LAB STATUS: PHOTOELECTRIC PAPER, QUEUED.'],
  ['a','Einstein’s other 1905 paper. Light hits metal, stuff flies off. Let’s do it.'],
  ['v','“Stuff.” Light knocks something out of the metal. Before we explain how, you should know what it knocks out.'],
  ['a','Which is?'],
  ['v','The first piece anybody ever chipped off an atom. Back up thirty years.']]},
 {img:'../../../assets/art/ch7/p2.jpg',alt:'A cyan hologram of an ancient Greek philosopher cutting a loaf of bread in half again and again on a marble table until the pieces are too small to see; beside it a modern atom hologram with a cloudy interior; Avram looking between them',lines:[
  ['v','Chapter I: Democritus said if you keep cutting, you hit pieces you can’t cut. He called them atoms: “uncuttable”. Dalton gave them chemistry.'],
  ['a','And they turned out to be cuttable.'],
  ['v','They have insides. Gamow even wonders whether today’s “elementary” particles have insides too. Nobody can promise matter has a bottom.']]},
 {img:'../../../assets/art/ch7/p3.jpg',alt:'Three small cyan holograms side by side: a tiny spark jumping from a fingertip to a brass doorknob, a teenager shuffling across a carpet in rubber-soled shoes, and a thunderstorm with lightning over hills; Avram rubs his socks on the hangar mat',lines:[
  ['v','Gas is normally an insulator. Push the voltage high enough and it gives up: a doorknob spark, a carpet zap, a thunderstorm. Same thing, different sizes.'],
  ['a','So electricity can go through air.'],
  ['v','Through air, badly. Through almost no air, beautifully. That’s where the story starts.']]},
 {img:'../../../assets/art/ch7/p4.jpg',alt:'A Victorian London laboratory: Sir William Crookes, bearded, in a frock coat, watches a long glass tube glowing soft green as a vacuum pump hisses beside it; a small metal cross inside the tube casts a sharp shadow on the glowing end',lines:[
  ['n','LONDON. SIR WILLIAM CROOKES.'],
  ['v','Crookes pumped the air out of glass tubes, down to a thousandth of normal pressure, and put high voltage across them. They glowed quietly, like the neon signs of later.'],
  ['v','At high enough voltage a beam leaves the negative end. It makes the glass glow, and a metal shape in its path casts a sharp shadow.'],
  ['a','Shadows. So it travels in straight lines.'],
  ['v','Like a stream of something. Gamow adds that Crookes also believed in ghosts. That’s in the archive.']]},
 {img:'../../../assets/art/ch7/p5.jpg',alt:'A cyan hologram of a glowing tube: a bar magnet held near it bends the beam downward; a small metal plate in the beam with a tiny minus-sign-shaped glow (no text); a thin foil window with the beam passing through it; Vera points at each part',lines:[
  ['v','A magnet bends the beam the way a swarm of negative particles would bend. In France, Perrin caught the beam on a metal plate: it charged up negative.'],
  ['v','In Germany, Lenard showed it goes straight through thin metal foil with no holes. So he decided it must be a wave.'],
  ['a','Particles or wave. Again.'],
  ['v','Gamow is fair to Lenard: wrong, but not silly. Fast neutrons go through concrete, and they’re definitely particles. Something had to settle it.']]},
 {img:'../../../assets/art/ch7/p6.jpg',alt:'Cambridge, the Cavendish Laboratory around 1897: J. J. Thomson, about 40, with a moustache and round spectacles, leans over a long glass tube fitted with two metal plates and a pair of magnet coils; a faint green spot on the end of the tube',lines:[
  ['n','CAMBRIDGE. THE CAVENDISH. J. J. THOMSON.'],
  ['v','Thomson, Manchester-born and about forty, ran the Cavendish. He bent the beam twice: once with electric plates, once with a magnet. Each bend depends on speed in a different way.'],
  ['v','Put both together and the speed drops out. You get charge divided by mass. And it was the same for every gas and every voltage.'],
  ['a','Same particle, whatever you start with.'],
  ['v','So every atom has these in it. He called them electrons.']]},
 {img:'../../../assets/art/ch7/p7.jpg',alt:'A cyan hologram of a glass cylinder full of fog with a piston below; tiny droplets settle onto a metal disc wired to a small leaf electroscope; beside it, a hydrogen atom and a single tiny electron dot on a balance scale, the scale tipped hard toward the atom; Vera slides her tablet across to Avram',lines:[
  ['v','Charge on its own came from a cloud trick by Wilson: damp air, cooled suddenly, makes droplets around charged specks. Count the drops, weigh the water, measure the charge.'],
  ['v','The charge per drop matched Faraday’s electrolysis charge from Chapter V. And the mass: 1,840 times lighter than a hydrogen atom.'],
  ['a','So an atom is mostly not electrons.'],
  ['v','By mass, almost entirely not. You do the arithmetic. (She pushes the tablet over.)']]},
 {img:'../../../assets/art/ch7/p8.jpg',alt:'Close-up of the suit’s right gauntlet with a slim silver sensor strip along the back of the hand glowing cyan, a tiny beam-path hologram above it; behind, a large hologram of a round pink watermelon-like sphere studded with dark seeds; a small amber warning bar flashes beside the watermelon',lines:[
  ['n','BEAM SENSOR Mk I: READY TO INSTALL.'],
  ['v','Thomson’s atom: a big blob of positive jelly with electrons stuck in it like watermelon seeds. When the seeds shake, it glows.'],
  ['a','That sounds wrong.'],
  ['v','It’s filed as a bug. Patch pending. Meanwhile: a gauntlet sensor that reads charged beams. Toy: bend one onto a target.']]}
];
```
Image prompts (sheets L1, L2, H1; section 7):
- **p1** (lab): hangar; Avram holding a small flashlight against a polished metal plate on the hologram table, eager; Vera with a tablet, one eyebrow raised; a faint cyan hologram sheet of paper between them (no text).
- **p2** (lab): cyan hologram of an ancient Greek philosopher cutting bread in half again and again on a marble table until the pieces vanish; beside it a modern atom hologram with a cloudy interior; Avram looking between them.
- **p3** (lab): three small cyan holograms: a spark from a fingertip to a brass doorknob, a teenager shuffling on a carpet in rubber-soled shoes, a thunderstorm over hills; Avram rubbing his socks on the hangar mat.
- **p4** (historical): Victorian London lab; Sir William Crookes, bearded, frock coat, watching a long glass tube glow soft green beside a vacuum pump; a small metal cross inside casting a sharp shadow on the glowing end.
- **p5** (lab): cyan hologram glowing tube; a bar magnet bending the beam; a small metal plate in the beam glowing; a thin foil window with the beam passing through; Vera pointing at each part.
- **p6** (historical): Cavendish Laboratory c. 1897; J. J. Thomson, about 40, moustache, round spectacles, leaning over a long glass tube with two metal plates and magnet coils; a faint green spot at the tube's end.
- **p7** (lab): cyan hologram of a fog-filled glass cylinder with a piston, droplets settling onto a disc wired to a leaf electroscope; beside it a balance scale tipped hard toward a hydrogen atom against one tiny electron dot; Vera sliding her tablet across to Avram.
- **p8** (lab): close-up of the suit's right gauntlet with a slim silver sensor strip on the back of the hand glowing cyan and a tiny beam-path hologram above; behind, a large hologram of a pink watermelon-like sphere studded with dark seeds; a small amber warning bar beside it (no text).

### VII.1 TOY: "Balance the Beam" (`toys.js`, root `#beam-root`)
Toy `<h2>`: **Toy: Balance the Beam**. Lead: *An electron beam, two plates and a magnet. Bend the beam onto a target with the plates alone, then with the magnet alone, then switch both on and make it fly dead straight. Do all three and the tube tells you what an electron is.*
**Physics.** Beam speed v = 2.0×10⁷ m/s (fixed, hidden until M3), plates/magnet region L = 5 cm, e/m = 1.76×10¹¹ C/kg (Gamow's cgs value converts to the same). Electric only: `y_E = (e/m)·E·L²/(2v²)` → y = 1 cm at **E ≈ 18,200 V/m** (182 V across a 1 cm gap). Magnet only: `y_B ≈ (e/m)·B·L²/(2v)` → y = 1 cm at **B ≈ 0.91 mT**. Both on, straight beam when `E = vB` (speed finder): with E = 18,200 V/m, **B = 0.91 mT**. Then `e/m = 2·y_E·v²/(E·L²)`.
- **M1 "Plates Only".** Target spot 1.0 cm up. Plate-voltage slider 0–400 V (1 V; fine ring). Pass when the spot is within ±0.05 cm (176–188 V).
- **M2 "Magnet Only".** Same target. Coil slider 0–2.0 mT (0.01). Pass within ±0.05 cm (0.86–0.96 mT).
- **M3 "Dead Straight".** Plates fixed at 182 V; tune the coil so the beam doesn't bend at all (±0.02 cm). The tube then reveals v = E/B. Player types **e/m** from the M1 numbers (shown): pass within 10% of 1.76×10¹¹ C/kg (mantissa field + exponent picker).
- **Constraint.** Tube power budget: total "glow time" 90 s per mission; pushing plates above 350 V or coil above 1.8 mT for more than 3 s cracks the glass (soft fail: `TUBE CRACKED`, 5 s reseal animation, mission restarts).
**Win** (sets `subs[1]`): M1–M3. Stars: 1 + (no cracked tube) + (e/m within 3%).
**On-screen text.** Readout `PLATES {V} V · COIL {B} mT · SPOT {y} cm · GLOW {t} s left`. M1 pass `Electric bend: on target.`. M2 pass `Magnetic bend: on target. It bends less as it speeds up, but differently.`. M3 pass `Straight beam: speed = E ÷ B = {v} m/s.` / e/m pass `Charge ÷ mass = {q} C/kg. Every gas, every voltage: the same. That's the electron.`. Win `BEAM SENSOR Mk I ONLINE. You just weighed something nobody can see.`
**Vera lines.** M1 overshoot: "The beam bends with the square of your patience. Smaller steps." · Crack: "Thomson paid for glass too." · M3 first: "Plates push up, magnet pushes down. Make them argue to a draw." · Win: "One-eighteen-hundred-and-fortieth of a hydrogen atom. Measured with a tube and two knobs."
**Difficulty.** Easier: ±0.1 cm, e/m within 15%. Harder: beam speed hidden in M1–M2 too; e/m within 5%.
**SVG (900x420).** Side view of a long glass tube (soft green glow), cathode at left, two plates and a ring coil mid-tube, a fluorescent screen at right with a target ring and the beam spot; a glow-time bar; crack overlay.
**Hook.** `window.PW_BEAM={mission:()=>m, plates(V), coil(mT), spot:()=>y, em(q)->{pass}, cracked:()=>bool}`.
**Drummer's tie-in.** *A sidestick hit and a rimshot bend the sound in different ways; hear both and you know more about the drum than either alone. Two bends, one hidden number.*

### VII.1 FIELD TEST: "Particle Customs" (CASE FILE) · optional
**Scenario.** *Three sealed beams arrive at customs with no labels. All three travel at the same speed through the same magnetic field. From which way each curls and how tightly, file each into the right lane: LIGHT NEGATIVE, HEAVY POSITIVE. One crate looks suspicious.*
**One level up.** The toy measured one known beam. Here the player reasons backwards from curl direction (sign) and curl radius (mass, same charge, same speed: `r = mv/(qB)`) across three unknowns, and spots a mixed shipment.
**Physics.** With this magnet, negatives curl clockwise, positives counter-clockwise. Radii relative to the electron's (r_e = 1):
| Beam | Curl | Radius | File |
|---|---|---|---|
| A | clockwise | 1 | LIGHT NEGATIVE (electrons) |
| B | counter | ≈ 1,840 | HEAVY POSITIVE (hydrogen ions; Gamow's 1,840) |
| C | counter | two tracks ≈ 35 × 1,840 and 37 × 1,840 | HEAVY POSITIVE, **MIXED SHIPMENT** (two kinds of chlorine: preview of VII.2) |
**Inputs.** Drag each beam card into a lane (LIGHT NEG / LIGHT POS / HEAVY NEG / HEAVY POS); a `MIXED?` flag per card; for flagged C, two mass boxes ("× hydrogen"): 35 and 37 (±1). `FILE`.
**Stars.** ★ A and B filed right · ★ C filed HEAVY POS and flagged MIXED · ★ C's two masses right.
**Text.** `Beam {k}: {curl}, radius {r}. Filed {lane}. {verdict}`. Final `Customs cleared. One crate held two different kinds of the same element. Thomson found the same thing. Next file.`
**Vera.** Start: "Direction gives the sign. Radius gives the mass. Same charge, same speed, so nothing else." · C unflagged: "Two tracks from one crate. Customs would ask questions." · 3 stars: "Filed. You'd make a decent customs officer. That's a compliment from me."

### VII.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.1 · The Particle in the Tube</h2>
<div class="patch">
 <div class="pn"><h3>v7.0 — CROOKES: CATHODE RAYS</h3><ul>
  <li><span class="tag note">LORE</span>Democritus's "uncuttable" atom has insides. (Chapter I callback.)</li>
  <li><span class="tag new">NEW FEATURE</span>Low-pressure tubes glow; a beam leaves the negative end, casts sharp shadows, bends in a magnet. Perrin: it carries negative charge. Lenard: it passes through thin foil (wave? no).</li></ul></div>
 <div class="pn"><h3>v7.1 — THOMSON: THE ELECTRON</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Electric bend + magnetic bend → charge-to-mass ratio, the same for every gas and voltage. One universal ingredient.</li>
  <li><span class="tag new">NEW FEATURE</span>Wilson's cloud method: charge per droplet = Faraday's electrolysis charge (Chapter V). Mass: 1,840 times lighter than hydrogen.</li></ul></div>
 <div class="pn"><h3>v7.2 — THE WATERMELON ATOM</h3><ul>
  <li><span class="tag dep">BUG</span>Positive jelly with electron seeds. Can't match the spectral lines. <b>Patch pending (VII.3).</b></li>
  <li><span class="tag note">LEDGER</span>Avram 13. Vera 1.</li>
  <li><span class="tag new">INSTALLED</span>BEAM SENSOR Mk I: gauntlet charged-beam sensor. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.2: rays nobody expected, through black paper.</li></ul></div>
</div>
```
Part card: `BEAM SENSOR Mk I` · online `Beam Sensor Mk I installed. Reads a charged beam's bend, speed and charge-to-mass.` · offline `Bend the beam with plates, then a magnet, then hold it straight to bring this part online.`

### VII.1 LAB ARCHIVE records (unlock `subs[1]`)
```js
 crookesGhosts:{type:'DELETED SCENE',title:'Crookes and the ghosts',sub:'Chapter VII · the tube-maker’s other hobby',panels:[
  {img:'../assets/art/ch7/a1.jpg',alt:'A dim Victorian parlour: Sir William Crookes, bearded, sits at a round table with a notebook and a shaded lamp, sceptical guests around him, a curtained alcove behind; on a side table one of his glowing glass tubes',lines:[
   ['n','DELETED SCENE. CROOKES, AFTER HOURS.'],
   ['v','Crookes did first-class work on glowing tubes. Gamow notes that his reputation was partly clouded by something else: he believed in spirits, and spent evenings investigating them.'],
   ['a','A ghost hunter with a vacuum pump.'],
   ['v','Careful in the lab, less careful outside it. Being brilliant at one thing doesn’t make you right about everything.'],
   ['n','CUT FOR LENGTH. KEPT FOR THE LESSON.']]}]},
```
`R` row: `[7,'DELETED SCENE','Crookes and the ghosts','The tube-maker’s other hobby.','crookesGhosts',1],`
Image prompt **a1** (historical, sheet H5): dim Victorian parlour; Sir William Crookes, bearded, at a round table with a notebook and a shaded lamp, sceptical guests, a curtained alcove behind; one of his glowing glass tubes on a side table. Not spooky: no ghosts shown.

### VII.1 BUILD PROMPT
1. `chapters/ch7/index.html` (picker, 7 cards, STRETCH chips on 2 and 7, badges Imaging Suite · Quantum Chips; from `chapters/ch6/index.html`; title `File VII — The Law of Quantum`). `chapters/ch7/f1/`: `index.html` (title `Holo-file VII.1 — The Particle in the Tube`, back link `◀ File VII`), `f1.css`, `f1.js` (`CH7_F1_STORY`, `subs[1]` of chapter 7), `story.js` (adds speaker `g` and the `PW_GAMOW_CAMEO` switch for the whole chapter), `toys.js` (hook `PW_BEAM`), `field.js` (hook `PW_FT71={lane(k,lane),mixed(k,bool),masses(a,b),file()->{right},stars:()=>s}`).
2. Art `assets/art/ch7/p1..p8.jpg`, archive `a1`.
3. Store: `sub(7,1)`, `best(7,'toy',1,s)`, `best(7,'ft',1,s)`; `store.js` `REQ` gains `7:[1,2,3,4,5,6,7]`.
4. iPad test: sliders have fine rings and ± steppers; the glow-time bar pauses when the app is backgrounded; the crack overlay is not a flash (< 3 Hz); exponent picker is a native select; stars; reload; offline.

---
## VII.2 "Rays That Shouldn't Exist" (f2) · STRETCH · Part: X-RAY IMAGER Mk I · patches v7.3 to v7.6
Header small line: `HOLO-FILE VII.2 · STRETCH · X-RAYS AND ISOTOPES`. Story `<h2>`: **Through black paper, and through you**. Picker hook: *A screen glows across a dark room though the tube is wrapped in black paper. Twelve years later a crystal turns into a ruler for the invisible, and chlorine turns out to be two things pretending to be one.*
Sources: notes "Mysterious X-rays", "Isotopes". Smile: no. Ledger unchanged.
**Stretch audit v2 (2026-12-11):** complete; Bragg angles and chlorine averages re-checked. Fixed: the **Field Test used a verdict toggle and an odd-one pick (multiple choice)**; now numeric (see FT). Added optional **Expert M4 "Unknown Crystal"** (hidden spacing, the toy's harder mode becomes a mission).

### VII.2 STORY (`chapters/ch7/f2/story.js`)
```js
/* Holo-file VII.2 "Rays That Shouldn't Exist" (STRETCH): STORY. Facts: ch7 notes, Roentgen 1895, braking radiation, Laue, the Braggs, Prout, canal rays, isotopes, Aston, mass defect (paraphrased; the notes' carbon-12 numbers are NOT used). Art: assets/art/ch7/p9..p15.jpg */
window.CH7_F2_STORY=[
 {img:'../../../assets/art/ch7/p9.jpg',alt:'A darkened laboratory in Würzburg, November 1895: Wilhelm Röntgen, bearded, in a dark suit, stares across the room at a small screen glowing pale green on a bench while a glass tube on his own bench is completely wrapped in black paper',lines:[
  ['n','10 NOVEMBER 1895. WÜRZBURG.'],
  ['v','Wilhelm Röntgen is running a cathode-ray tube, wrapped in black paper. Across the dark room, a fluorescent screen starts to glow.'],
  ['a','Through the paper?'],
  ['v','Through paper, yes. A metal sheet stops it. Gamow’s point: lots of discoveries are accidents, but only for people who notice and follow up.']]},
 {img:'../../../assets/art/ch7/p10.jpg',alt:'Röntgen and his wife Bertha in the lab, both looking with wonder at a photographic plate held up to the window light showing the shadowy bones of a hand and a dark ring on one finger',lines:[
  ['v','His first X-ray photograph was of his wife’s hand. The bones, and her wedding ring.'],
  ['a','That’s kind of amazing and kind of creepy.'],
  ['v','Gamow tells it kindly, so we will too. Now every hospital has one. Be nice to the X-ray machine.']]},
 {img:'../../../assets/art/ch7/p11.jpg',alt:'A cyan hologram of electrons streaking down a tube and slamming into a heavy metal target like bullets hitting armour plate, a burst of jagged short waves spraying out from the impact point; Avram mimes a car braking',lines:[
  ['v','Where do they come from? The far end of the tube, where the beam hits. A heavy metal target makes more.'],
  ['v','Fast electrons slam into metal and dump their energy as very short light waves. Like bullets hitting armour: a crash of mixed frequencies.'],
  ['a','So it’s braking light.'],
  ['v','That’s literally the German name: braking radiation. Gamow points out it sounds odd in English. He’s not wrong.']]},
 {img:'../../../assets/art/ch7/p12.jpg',alt:'Munich around 1912: young Max von Laue, about 33, with a neat moustache, and two assistants study a photographic plate showing a symmetric pattern of dark spots around a centre; a small crystal mounted in front of an X-ray tube on the bench',lines:[
  ['n','MUNICH. TWELVE YEARS LATER.'],
  ['v','X-rays don’t bend in magnets, so they’re probably light-like waves. Then they should diffract. Röntgen tried and failed: no grating is fine enough.'],
  ['v','Max von Laue, 33, had the idea: use a crystal. Its layers of atoms are about a hundred-millionth of a centimetre apart. Two assistants, Friedrich and Knipping, fired X-rays through one.'],
  ['a','And got a pattern.'],
  ['v','A pattern of spots. X-rays are waves, and crystals are rulers for them.']]},
 {img:'../../../assets/art/ch7/p13.jpg',alt:'A cyan hologram of stacked layers of atoms in a crystal; two X-ray waves reflect from neighbouring layers, in one view crest meeting crest and glowing bright, in the other crest meeting trough and fading out; Vera tilts the hologram crystal with one finger',lines:[
  ['v','Each layer reflects a little. Waves from deeper layers travel further. At some angles the extra distance is a whole number of wavelengths, and they add up: bright. In between, they cancel.'],
  ['v','The Braggs, a father and son, turned this into X-ray spectroscopy: measure the angles, get the wavelength, or the other way round, get the spacing of the atoms.'],
  ['a','Young’s two slits from Chapter III, but with atoms.'],
  ['v','Same idea. Smaller slits.']]},
 {img:'../../../assets/art/ch7/p14.jpg',alt:'A cyan hologram of a screen showing glowing parabola curves: two close curves for one element with abundance bars beside them, and a fan of eight faint curves for another; a ghostly old-fashioned chemist with sideburns stands nearby nodding; Avram counts the curves',lines:[
  ['v','Back to the early 1800s. Prout noticed atomic weights are nearly whole numbers of hydrogen. Maybe everything is built from hydrogen?'],
  ['v','Everyone ignored him, because chlorine weighs about 35 and a half. Then Thomson sent positive beams through fields and got parabolas on a screen. Chlorine made two: 35 and 37, mixed three to one.'],
  ['a','So the average is 35 and a half.'],
  ['v','Isotopes: same chemistry, same place in the table, different weights. Aston found eight kinds of cadmium. Prout was almost right.']]},
 {img:'../../../assets/art/ch7/p15.jpg',alt:'The suit’s helmet with a faint cyan X-ray overlay across the visor showing the shadowy bones of Avram’s gloved hand held up in front of it; a small hologram scale beside it with a pile of particles slightly heavier than a single combined nucleus; Vera watches from the console',lines:[
  ['n','X-RAY IMAGER Mk I: READY TO INSTALL.'],
  ['v','One loose end. The isotopes are close to whole numbers, but not exactly. A nucleus weighs a little less than its parts.'],
  ['a','Where did the mass go?'],
  ['v','Chapter VI: E equals m c squared. It left as energy when the pieces stuck together. Visor imager: see through things. Toy: find the bright angles.']]}
];
```
Image prompts (sheets L2, L3, H1, H2; section 7):
- **p9** (historical): darkened Würzburg lab, November 1895; Wilhelm Röntgen, bearded, dark suit, staring at a small screen glowing pale green across the room; the glass tube on his bench completely wrapped in black paper.
- **p10** (historical): Röntgen and his wife Bertha looking with wonder at a photographic plate held to the window, showing the shadowy bones of a hand and a dark ring. Gentle, not creepy.
- **p11** (lab): cyan hologram of electrons streaking down a tube into a heavy metal target like bullets on armour, a burst of jagged short waves from the impact; Avram miming a car braking.
- **p12** (historical): Munich c. 1912; young Max von Laue, ~33, neat moustache, with two assistants studying a plate with a symmetric pattern of dark spots; a small crystal in front of an X-ray tube.
- **p13** (lab): cyan hologram of crystal atom layers; two X-ray waves reflecting from neighbouring layers, in-phase (bright) and out-of-phase (fading); Vera tilting the crystal with one finger.
- **p14** (lab): cyan hologram screen of glowing parabolas: two close curves with abundance bars, and a fan of eight faint curves; a ghostly early-1800s chemist with sideburns nodding; Avram counting curves.
- **p15** (lab): the suit's helmet with a faint cyan X-ray overlay on the visor showing the bones of Avram's gloved hand held in front; a small hologram scale with a pile of particles slightly heavier than one combined nucleus; Vera at the console.

### VII.2 TOY: "Crystal Shot" (`toys.js`, root `#crystal-root`)
Toy `<h2>`: **Toy: Crystal Shot**. Lead: *An X-ray beam, a crystal on a turntable, a detector. You get six shots to find three bright angles. Then change the beam and watch the angles move. Then read a parabola screen.*
**Physics.** Bragg condition `2d·sinθ = nλ` (BONUS, NOT IN THE BOOK as a formula; the book describes it in words). Toy crystal spacing **d = 0.282 nm** (rock salt, BONUS). Beam 1 **λ = 0.154 nm** → bright at **15.8°, 33.1°, 55.0°** (n = 1, 2, 3). Beam 2 (faster electrons, shorter waves) **λ = 0.100 nm** → **10.2°, 20.8°, 32.1°**. Each shot at angle θ returns brightness and a "path dial" showing the extra path in wavelengths, `2d·sinθ/λ` (e.g. 1.73 at 25°), so players can reason instead of sweeping.
- **M1 "Three Bright Angles".** Beam 1, 6 shots, find all three within ±1° (a hit marks the peak).
- **M2 "Shorter Waves".** Beam 2: predict the first bright angle (type it; ±1°) before shooting; then find all three with 6 shots.
- **M3 "Read the Screen".** A parabola screen shows two elements: count the isotopes of each (chlorine 2, cadmium 8) and drag mass tags 35 and 37 onto chlorine's two curves (heavier = less bent).
- **M4 EXPERT "Unknown Crystal" (optional; BONUS, NOT IN THE BOOK).** Beam 1 (λ = 0.154 nm), spacing hidden. Two crystals, 5 shots each: find the first bright angle (±0.5°), type the spacing `d = λ/(2 sinθ)` (±5%), then **predict** the second bright angle (±1°) before shooting. Crystal X: d = **0.314 nm**, bright at **14.2°, 29.4°, 47.4°**. Crystal Y: d = **0.352 nm**, bright at **12.6°, 25.9°, 41.0°**. The path dial still shows wavelengths of extra path, so a careful player can read d instead of sweeping. Expert stars (`ch[7].ex[2]`): ✦ both spacings; ✦✦ both second-angle predictions right first time. Vera: "Read the dial. Whole numbers are bright. Then do the sum." Win line `Two crystals measured with light. Shorter rulers need shorter waves.` Store: optional `ch[7].ex[2]=true` (never gates `subs`, `chapterDone` or archive unlocks).
**Win** (sets `subs[2]`): M1–M3. Stars: 1 + (M1 in ≤ 4 shots) + (M2 prediction right first time).
**On-screen text.** Readout `ANGLE {a}° · BRIGHTNESS {b} · EXTRA PATH {p} waves`. Hit `Bright: the layers agree ({n} waves extra).`. Miss `Dim: {p} waves. Halfway between agreements.`. M3 pass `Chlorine: two weights, one element. Cadmium: eight.`. Win `X-RAY IMAGER Mk I ONLINE. A crystal is a ruler; the X-rays are what it measures.`
**Vera lines.** Shot 3 with no hit: "Read the dial. Whole numbers are bright." · M2 predicts a bigger angle: "Shorter waves need less extra path. Smaller angle." · Win: "Six shots. Laue had to wait twelve years for his first."
**Difficulty.** Easier: 8 shots, ±1.5°. Harder: 5 shots, ±0.5°, crystal spacing hidden (find d from the angles; type it ±5%).
**SVG (900x420).** Top-down: X-ray tube at left, crystal on a turntable (angle arc), detector arm at 2θ, a brightness meter and the path dial; M3 swaps to a screen with parabolas (heavier isotopes bend less).
**Hook.** `window.PW_CRYSTAL={mission:()=>m, shoot(deg)->{bright,path}, predict(deg)->{pass}, isotopes(el,n), tag(curve,mass), spacing(crystal,nm)->{pass}}`.
**Drummer's tie-in.** *Two drummers a little out of step sound mushy; shift one by exactly one beat and they lock together again. Bright angles are where the layers lock.*

### VII.2 FIELD TEST: "Customs Lab" (AUDIT) · optional
**Scenario.** *A supplier ships "pure natural chlorine". Your spectrograph shows its two parabolas with abundance bars. Audit it: compute the average atomic weight, compare to natural chlorine (35.45), and if it's off, estimate how much extra heavy chlorine was slipped in. Then three samples: find the odd one.*
**One level up.** Toy: identify curves. Here the player turns abundance bars into a weighted average, then runs it backwards to a contamination fraction.
**Physics.** Masses 34.97 and 36.97 (modern values, BONUS; Gamow prints 34.98 and 36.98). Natural abundances 75.8% / 24.2% → **35.45**. Average = 34.97 + 2.00·f (f = heavy fraction). Contamination by pure chlorine-37, fraction x of atoms: `f = 0.242(1−x) + x`.
| Sample | Bars (light / heavy) | Average | Verdict | x added |
|---|---|---|---|---|
| Shipment | 66% / 34% | **35.65** | DOCTORED | **≈ 13%** |
| Next level S1 | 75.8 / 24.2 | 35.45 | natural | — |
| Next level S2 | 75.7 / 24.3 | 35.46 | natural (within error) | — |
| Next level S3 | 58.5 / 41.5 | **35.80** | ODD ONE | **≈ 23%** |
**Inputs (v2, no multiple choice).** For the shipment and each of the three samples the player types the average (2 decimals) and sets an x (%) contamination slider (0–40%). The toy stamps each sample itself: average within 0.03 of 35.45 → NATURAL, otherwise DOCTORED. The odd one is whichever sample the player's own numbers stamp DOCTORED; a wrong average gives a wrong stamp.
**Stars.** ★ shipment average ±0.02 and stamped DOCTORED · ★ shipment x within ±3 points · ★ all three samples averaged ±0.02 and the odd one's x within ±3.
**Text.** `Average {m}. Natural 35.45. {verdict}`. Final `Audit filed: averages hide mixtures, and mixtures hide in averages.`
**Vera.** Start: "Weighted average. The bars are the weights." · x way off: "Natural chlorine already has 24% heavy. Only the extra counts." · 3 stars: "Prout would have liked you. Everyone ignored him for a century."

### VII.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.2 · Rays That Shouldn't Exist</h2>
<div class="patch">
 <div class="pn"><h3>v7.3 — RÖNTGEN: X-RAYS (1895)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Invisible rays from where cathode rays hit metal: through paper and flesh, stopped by metal. First photo: a hand with a wedding ring.</li>
  <li><span class="tag note">HOW</span>Fast electrons braking in a heavy target ("braking radiation").</li></ul></div>
 <div class="pn"><h3>v7.4 — LAUE AND THE BRAGGS: CRYSTALS AS RULERS</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Atom layers (~10⁻⁸ cm apart) diffract X-rays. X-rays are waves; crystals can be measured with them. X-ray spectroscopy (the Braggs).</li></ul></div>
 <div class="pn"><h3>v7.5 — PROUT: ALMOST RIGHT</h3><ul>
  <li><span class="tag fix">FIX</span>Atomic weights near whole numbers of hydrogen. Ignored for decades because of chlorine (35.46) and cadmium (112.41).</li></ul></div>
 <div class="pn"><h3>v7.6 — ISOTOPES</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Thomson's positive-ray parabolas: chlorine is 35 and 37, about 3 to 1. Aston: eight kinds of cadmium. Same place in the table, different weights.</li>
  <li><span class="tag note">CALLBACK</span>Mass defect: a nucleus weighs less than its parts. E = mc² (VI.3) at work.</li>
  <li><span class="tag new">INSTALLED</span>X-RAY IMAGER Mk I: visor overlay. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.3: a New Zealander fires bullets at gold.</li></ul></div>
</div>
```
Part card: `X-RAY IMAGER Mk I` · online `X-ray Imager Mk I installed. Visor overlay sees through soft things, stops at metal.` · offline `Find the bright angles twice and read the parabola screen to bring this part online.`

### VII.2 LAB ARCHIVE records (unlock `subs[2]`; STRETCH cut → `subs[3]`)
```js
 firstXray:{type:'HOLO-RECORD',title:'The first X-ray picture',sub:'Chapter VII · a hand with a ring',panels:[
  {img:'../assets/art/ch7/p10.jpg',alt:'Röntgen and his wife looking at the X-ray plate of a hand with a ring',lines:[
   ['n','HOLO-RECORD. WÜRZBURG, 1895.'],
   ['v','Röntgen worked alone for weeks before telling anyone, checking everything. Then he photographed his wife’s hand: bones and her wedding ring.'],
   ['a','A love letter, in bones.'],
   ['v','That’s… actually a nice way to put it. Within months, doctors everywhere were using the rays.'],
   ['v','BONUS, NOT IN THE BOOK: he was the first person ever given the Nobel Prize in Physics, in 1901, and he never patented the discovery.'],
   ['n','FILED.']]}]},
```
`R` row: `[7,'HOLO-RECORD','The first X-ray picture','A hand with a ring.','firstXray',2],`
(BONUS items in this record: "worked alone for weeks", "first Nobel in Physics", "never patented", "within months". If the owner prefers only book material, cut the first sentence of line 2 and the BONUS line.)

### VII.2 BUILD PROMPT
1. `chapters/ch7/f2/`: `index.html` (title `Holo-file VII.2 — Rays That Shouldn't Exist`, STRETCH chip), `f2.css`, `f2.js` (`CH7_F2_STORY`, `subs[2]`), `story.js`, `toys.js` (hook `PW_CRYSTAL`), `field.js` (hook `PW_FT72={average(k,m),added(k,x),stamp(k)->'natural'|'doctored',file()->{right},stars:()=>s}` (k = 0 shipment, 1–3 samples)).
2. Art `p9..p15` (archive reuses `p10`).
3. Store: `sub(7,2)`, `best(7,'toy',2,s)`, `best(7,'ft',2,s)`.
4. iPad test: turntable drag with a fine ring and ± steppers (0.1°); shot count can't be double-spent by fast taps; M3 tags drag with touch; stars; reload; offline.

---
## VII.3 "Shooting Gallery" (f3) · CORE · Part: SCATTER RADAR Mk I · patches v7.7
Header small line: `HOLO-FILE VII.3 · THE NUCLEUS`. Story `<h2>`: **Most went through. A few came back.**. Picker hook: *A farm boy from New Zealand with a voice like thunder fires tiny bullets at gold foil and counts flashes in the dark. A few bounce straight back, and the watermelon atom dies. Plus: the author himself, a borrowed motorcycle, and a very loud lord.*
Sources: notes "Rutherford's Atomic Model". Smile: no (tell: no eyebrows when she says the "took them seriously" line: she means it). Ledger unchanged. **Geo’s debut: the kayak entrance k1–k5 (BONUS, NOT IN THE BOOK), then p17, p18.**

### VII.3 STORY (`chapters/ch7/f3/story.js`)
```js
/* Holo-file VII.3 "Shooting Gallery": STORY. Facts: ch7 notes, Rutherford biography, the Crocodile, Gamow's tea-party story (his verse summarised, not quoted), alpha scattering, Geiger and Marsden, Fowler, the nuclear atom. Speaker g = Geo hologram (see section 0). Art: assets/art/ch7/p16..p23.jpg and k1..k5.jpg (Geo’s entrance, BONUS, NOT IN THE BOOK). */
window.CH7_F3_STORY=[
 {img:'../../../assets/art/ch7/p16.jpg',alt:'Manchester around 1909: Ernest Rutherford, a big broad-shouldered man in his late thirties with a thick moustache and a booming laugh, stands in a laboratory full of brass apparatus and glass, gesturing at a small lead box; young assistants look on',lines:[
  ['n','MANCHESTER. ERNEST RUTHERFORD.'],
  ['v','Born 1871 near Nelson, New Zealand. At 24, to Cambridge under Thomson. Then Montreal, where he started on radioactivity. Then Manchester. In 1919 he got Thomson’s job at the Cavendish.'],
  ['a','So he replaced his own teacher.'],
  ['v','And then knocked down his teacher’s atom. Politely. With bullets.']]},
 /* ===== GEO'S ENTRANCE: THE KAYAK (BONUS, NOT IN THE BOOK). Facts: Gamow's own memoir and biographies (summer 1932, from near Alupka in Crimea toward Turkey, collapsible kayak, his wife Rho, the storm on the second day, blown back to a tiny beach, hospital for a couple of days, Solvay 1933). Checked against the memoir text; brandy and other grown-up details omitted. Anything uncertain is left vague. ===== */
 {img:'../../../assets/art/ch7/k1.jpg',alt:'The hangar: a translucent cyan-sepia hologram flickers in beside the hologram table, a very tall, lanky, rumpled man with untidy fair hair, a crooked mischievous grin and a cartoonist’s pen behind one ear, holding a folding paddle with holographic water dripping off his sleeves; Avram points at him, startled; Vera at the console raises one eyebrow',lines:[
  ['n','BONUS, NOT IN THE BOOK. HOLO-PLAYBACK: INCOMING.'],
  ['a','Who’s THAT? And why is he wet?'],
  ['g','Geo. Everyone called me Geo. George Gamow, the author, here to tell you the parts I saw with my own eyes. First, my best entrance. The time I tried to leave a country in a folding boat.'],
  ['v','Professor. It’s a lab, not a talk show.'],
  ['g','Summer, 1932. The Soviet Union. I wanted out. The Soviet Union did not have a door marked EXIT.']]},
 {img:'../../../assets/art/ch7/k2.jpg',alt:'A cyan hologram replay above the table: a small collapsible kayak with two paddlers on a calm blue sea at dawn, a rocky coast behind them with one tiny white observatory dome on a hill; the tall rumpled hologram points at it; Avram leans in with arms folded; Vera looks unimpressed',lines:[
  ['g','The plan: one collapsible kayak, my wife Rho, and the Black Sea. Start at the Crimean coast, go straight south, hit Turkey. About a hundred and seventy miles, by my own measuring. On a map. With a finger.'],
  ['a','With a FINGER.'],
  ['g','We told everyone we were visiting an observatory down the coast. When nobody could see us, we turned south. We paddled in half-hour shifts, one resting while the other worked. Two people paddling at once is not twice as fast. I checked.'],
  ['v','You faked a field trip to defect.'],
  ['g','Backup plan: a motorcycle licence from Denmark. I was going to say I was Danish.'],
  ['a','Did it work?'],
  ['g','I never got to find out.']]},
 {img:'../../../assets/art/ch7/k3.jpg',alt:'A cyan hologram replay of a calm night sea under a full moon: a school of porpoises swims around the little kayak, a basket of strawberries between the paddlers, both of whom have fallen asleep leaning back; Avram laughs silently; Vera pinches the bridge of her nose',lines:[
  ['g','The first day was perfect. Smooth as a mirror. A school of porpoises swam alongside, probably decided we were a strange new kind of porpoise.'],
  ['g','Night came. Full moon. We ate our strawberries. Then we both fell asleep, in a boat, in the middle of the Black Sea.'],
  ['a','Who was steering?'],
  ['g','The Black Sea.'],
  ['v','Of course you did.']]},
 {img:'../../../assets/art/ch7/k4.jpg',alt:'A cyan hologram replay of a rough sea: foam streams off the crests, the kayak tilts up a steep wave, the tall paddler digs in hard while the smaller figure crouches low; a glowing wind-arrow pushes the boat backwards; the hologram man mimes being pushed back, his grin turned to a comic grimace; Avram winces',lines:[
  ['n','BONUS, NOT IN THE BOOK. LESS THAN 36 HOURS OUT: THE WEATHER TURNED.'],
  ['g','By the second day the wind blew foam off the tops of the waves. Rho could no longer hold the paddle, so it was all me.'],
  ['g','The wind pressed so hard on my chest that the boat started moving backwards.'],
  ['a','Backwards. In a boat.'],
  ['v','The sea voted no.']]},
 {img:'../../../assets/art/ch7/k5.jpg',alt:'A cyan hologram replay of a tiny sandy beach at sunrise: the folded kayak pulled up on the sand, two exhausted figures lying beside it, three local fishermen in simple work clothes staring in bewilderment beside nets hung on poles in the shallows; the tall hologram man shrugs with a huge mischievous grin; Avram applauds slowly; Vera is deadpan',lines:[
  ['g','The wind dropped in the night and we crawled onto a tiny beach at dawn. Fishermen found us. We told them the night breeze had blown us off course. Then a couple of days in a hospital.'],
  ['g','Then I returned the boat to the sports club with a report: excellent under open-sea conditions, except in a rough sea.'],
  ['v','Science. The universal alibi.'],
  ['a','Was that true?'],
  ['g','The sea WAS rough. I stand by the data.'],
  ['g','A year and a few more failed schemes later, an invitation to a physics conference in Brussels got us out for real.'],
  ['a','So physics got you out of a country.'],
  ['g','Physics gets you out of most things. Now. Rutherford. A man louder than the sea.'],
  ['v','Professor. Rutherford. Now.']]},
 {img:'../../../assets/art/ch7/p17.jpg',alt:'The hangar: beside the hologram table a translucent cyan-sepia hologram of Geo (George Gamow), a very tall, lanky, rumpled giant with untidy fair hair, a crooked mischievous grin and a cartoonist’s pen behind one ear, gestures toward a floating hologram of a large carved crocodile on a brick wall; Avram stares at the hologram man; Vera leans on the console, interested',lines:[
  ['n','FIELD NOTE FROM GAMOW. HOLO-PLAYBACK.'],
  ['v','From here on, when he was actually there, he tells it himself. He’s funny, and he tells you when he’s guessing. That’s why he stays.'],
  ['g','Rutherford’s nickname was the Crocodile. A young Russian, Kapitza, gave it to him. In Russia a crocodile means power, not being eaten. Nobody said it to his face, but he knew, and he was proud.'],
  ['g','When a new building went up for Kapitza’s big magnets, a large crocodile appeared carved on its wall. Unofficially.']]},
 {img:'../../../assets/art/ch7/p18.jpg',alt:'A Cambridge street around 1930: a lanky young man with glasses runs after a motorcycle that has stalled at an angle in the road, stopping a horse-drawn cart and a bicycle; the rider, a gentle-faced man in a suit, looks surprised; on the pavement a big moustached lord in a tweed suit shouts with both arms raised',lines:[
  ['g','A true story; I wrote a little verse about it. At a tea for Bohr, I showed Rutherford my motorcycle. Bohr climbed on and rode off, wildly.'],
  ['g','About fifty yards on he stalled it, swerved, and stopped all the traffic. I ran after him.'],
  ['g','Rutherford thundered at me: give Bohr that motorcycle again, and I’d answer for it. He roared, but he was fond of us.'],
  ['a','Your author got yelled at by the Crocodile.'],
  ['v','And kept the story for forty years. That’s how you know it was a good one.']]},
 {img:'../../../assets/art/ch7/p19.jpg',alt:'A cyan hologram of a lead box with a tiny glowing radioactive source firing a narrow stream of small bright dots at a thin shimmering sheet of gold foil; a ring-shaped screen surrounds the foil; Avram crouches to look along the beam',lines:[
  ['v','Rutherford didn’t like the watermelon. He wanted to look inside an atom the only way you can: shoot at it.'],
  ['v','His bullets: alpha particles, fast helium nuclei, thrown out by radioactive elements. His target: gold foil, beaten so thin it’s a few thousand atoms thick.'],
  ['a','And then?'],
  ['v','And then you watch where they go. By hand.']]},
 {img:'../../../assets/art/ch7/p20.jpg',alt:'A pitch-dark laboratory room: two young men, Hans Geiger and Ernest Marsden, sit hunched at a microscope pointed at a tiny screen, one peering in, the other writing tallies by the glow of a shaded lamp; faint green pinpricks of light on the screen',lines:[
  ['n','THE DARK ROOM. GEIGER AND MARSDEN.'],
  ['v','Each alpha hitting a special screen makes a tiny flash. His students, Geiger and Marsden, sat in the dark, eyes adjusted, and counted flashes through a microscope. For hours.'],
  ['v','Some physicists even used drops to widen their pupils and see better.'],
  ['a','That’s the most boring job in history.'],
  ['v','It found the nucleus. Boring jobs do that sometimes.']]},
 {img:'../../../assets/art/ch7/p21.jpg',alt:'A cyan hologram replay: most of the bright dots sail straight through the gold foil, a few veer off at angles, and one bounces almost straight back toward the source; Vera stands very still, watching that one dot; Avram’s mouth is open',lines:[
  ['v','Most went straight through, or nearly. A few swerved. And a very few bounced straight back.'],
  ['a','Off foil? That’s like a bullet bouncing off tissue paper.'],
  ['v','In a watermelon atom, the charge is spread thin. Nothing in there could turn an alpha around.'],
  ['v','Most go through. A few come back. He took the ones that came back seriously.']]},
 {img:'../../../assets/art/ch7/p22.jpg',alt:'A cyan hologram of the new atom: a tiny bright nucleus at the centre of a huge empty sphere with a few electrons circling far out like planets; an alpha path curves sharply near the nucleus; beside it the watermelon hologram fades out with a small DEPRECATED-style grey stamp shape (no text)',lines:[
  ['v','So: almost all the mass and all the positive charge sit in a tiny core at the centre. The nucleus. Electrons swarm far out, held by electric pull, like planets by gravity.'],
  ['v','The formula for how many bounce at each angle fit perfectly. Gossip says Rutherford wasn’t fond of mathematics: a young mathematician, Fowler, worked it out. He later married Rutherford’s daughter.'],
  ['a','And the electron count?'],
  ['v','Equals the nucleus’s charge: the element’s number in Mendeleev’s table. One bug left: a circling electron should radiate and spiral in. Bohr’s problem. Two files from now.']]},
 {img:'../../../assets/art/ch7/p23.jpg',alt:'The suit’s left shoulder with a compact silver radar dome glowing cyan, sending out a fan of tiny dots and catching a few bouncing back; a hologram outline of a hidden object appears in the fog; Avram turns his shoulder toward it',lines:[
  ['n','SCATTER RADAR Mk I: READY TO INSTALL.'],
  ['v','Shoulder radar that fires probes into fog and maps what’s inside from how they bounce. Rutherford’s method, pocket-sized.'],
  ['a','Battleship, with physics.'],
  ['v','Exactly that. Toy: you get sixty shots.']]}
];
```
Image prompts (sheets L3, L4, H2, H3; section 7):
- **p16** (historical): Manchester c. 1909; Ernest Rutherford, big, broad-shouldered, late thirties, thick moustache, booming laugh, in a lab of brass apparatus and glass, gesturing at a small lead box; young assistants.
- **k1** (lab, Geo model ref; BONUS, NOT IN THE BOOK): hangar; beside the hologram table a translucent cyan-sepia hologram of Geo (George Gamow) (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, cyan-sepia with faint glitch lines), flickering in as if just arrived, holding a collapsible paddle, tiny holographic water dripping from his sleeves; Avram pointing, startled; Vera at the console, one eyebrow raised.
- **k2** (lab, Geo model ref): a cyan hologram replay above the table: a small collapsible kayak with two paddlers on a calm blue sea at dawn, a rocky coast behind with one tiny white observatory dome on a hill; Geo hologram beside it pointing; Avram leaning in, arms folded; Vera unimpressed. No flags, no text.
- **k3** (lab, Geo model ref): cyan hologram replay of a calm night sea under a full moon, a school of porpoises around the little kayak, a basket of strawberries between two paddlers who have both fallen asleep leaning back; Avram laughing silently; Vera pinching the bridge of her nose.
- **k4** (lab, Geo model ref): cyan hologram replay of a rough sea, foam streaming off wave crests, the kayak tilting up a steep wave, the tall paddler digging in while the smaller figure crouches low; a glowing wind-arrow pushing the boat backwards; Geo hologram miming being pushed back, grin turned comic-grim; Avram wincing.
- **k5** (lab, Geo model ref): cyan hologram replay of a tiny sandy beach at sunrise: the folded kayak pulled up on the sand, two exhausted figures lying beside it, three local fishermen in simple work clothes (no uniforms) staring in bewilderment beside nets hung on poles in the shallows; Geo hologram shrugging with a huge mischievous grin; Avram applauding slowly; Vera deadpan.
- **p17** (lab, Geo model ref): hangar; beside the hologram table a translucent cyan-sepia hologram of Geo (George Gamow) (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, cyan-sepia with faint glitch lines) gesturing at a floating hologram of a large carved crocodile on a brick wall; Avram staring at him; Vera leaning on the console, interested.
- **p18** (historical, Geo model ref, young Geo (Gamow) ~26): Cambridge street c. 1930; a lanky young man with untidy fair hair and a cartoonist’s pen behind one ear running after a stalled motorcycle angled in the road, a cart and a bicycle stopped; the rider, a gentle-faced man in a suit (Niels Bohr), surprised; on the pavement a big moustached lord in tweed (Rutherford) shouting, arms raised. Comic, nobody hurt.
- **p19** (lab): cyan hologram of a lead box with a tiny glowing source firing bright dots at a thin shimmering gold foil inside a ring-shaped screen; Avram crouching to look along the beam.
- **p20** (historical): pitch-dark lab; young Hans Geiger and Ernest Marsden hunched at a microscope aimed at a tiny screen, one peering, one writing tallies by a shaded lamp; faint green pinpricks.
- **p21** (lab): cyan hologram replay: most dots straight through the foil, a few veering, one bouncing almost straight back; Vera very still watching that dot (no eyebrows raised); Avram mouth open.
- **p22** (lab): cyan hologram of a tiny bright nucleus in a huge empty sphere, a few far-out electrons like planets, one alpha path curving sharply near the nucleus; beside it the watermelon hologram fading under a grey stamp shape (no text).
- **p23** (lab): the suit's left shoulder with a compact silver radar dome glowing cyan sending a fan of dots, a few bouncing back; a hologram outline emerging in fog; Avram turning his shoulder toward it.

### VII.3 TOY: "Gold Foil Gallery" (`toys.js`, root `#foil-root`)
Toy `<h2>`: **Toy: Gold Foil Gallery**. Lead: *Somewhere in the fog is a nucleus. Fire alphas from the left at any height. Each shot flashes where it lands on the ring screen. Sixty shots: find where it is and how big it is.*
**Physics (toy, in grid cells).** Fog square 20×20 cells; nucleus centre hidden at (cx, cy), hard radius R (1.0–3.0 cells, random per round). A shot at height h has miss distance b = |h − cy|. If b < R: bounces back (lands near the source, θ ≈ 180° − small scatter). Else deflection `θ = 2·arctan(k/b)` with k = 1.5 cells (Rutherford's rule shape: far misses barely bend). Flash plotted on the ring screen at θ.
- **M1 "Find the Core".** Mark the centre; pass within ±0.5 cell.
- **M2 "Size It".** Mark the radius; pass within ±10% (the edge between "bounced back" and "swerved hard").
- **M3 "Tougher Foil".** A new round with a smaller core (R 1.0–1.5), 30 shots; centre ±0.5 and radius ±15%.
- **Budget.** 60 shots for M1+M2 together; 30 for M3. Out of shots: soft fail, `FOIL USED UP`, new random round.
**Win** (sets `subs[3]`): M1–M3. Stars: 1 + (M1+M2 in ≤ 40 shots) + (M3 in ≤ 20).
**On-screen text.** Readout `SHOTS {n}/60 · LAST: {theta}°`. Bounce `BOUNCED BACK. Something small and heavy is right there.`. M1 pass `Core found at ({x},{y}).`. M2 pass `Radius {r}: the atom is mostly empty.`. Win `SCATTER RADAR Mk I ONLINE. You found something you never saw.`
**Vera lines.** 10 shots all straight: "Most go through. That's not nothing; that's a clue." · First bounce: "There. Now be smart about the next ones." · Out of shots: "Geiger and Marsden got more alphas. They didn't get more patience."
**Difficulty.** Easier: 80 shots, ±1 cell. Harder: 45 shots, two candidate fogs (one empty).
**SVG (900x420).** Grey fog square with grid ticks; a launcher rail on the left (drag to set height, tap to fire); the ring screen around the fog with flash dots colour-coded by angle; a tally strip of angles below.
**Hook.** `window.PW_FOIL={mission:()=>m, fire(h)->{theta,back}, markCentre(x,y)->{pass}, markRadius(r)->{pass}, shotsLeft:()=>n}`.
**Drummer's tie-in.** *Throw a tennis ball through a drum kit in the dark: mostly it sails through; when it bounces straight back, you've found the bass drum.*

### VII.3 FIELD TEST: "Probe the Vault" (CASE FILE) · optional
**Scenario.** *A sealed armour module arrives. Its maker won't say what's inside: solid all through, one dense core, or two. You have 30 probes and can fire from three sides. Decide which, and if there's a core, how big.*
**One level up.** The toy said "there is a nucleus, find it". Here the player first has to decide whether there is one, or two, from patterns in the scatter, with a fixed budget split across directions.
**Physics.** Same toy rule. Module A: uniform (every probe deflects < 3°, no bounces). Module B: one core, R = 2.0 cells, off-centre. Module C: two cores, R = 1.2 cells each, 6 cells apart (bounces at two separate heights from one side, merging from the perpendicular side).
**Inputs.** Pick module (one per run), choose side (left/top/right), fire; then file `UNIFORM / ONE CORE / TWO CORES` and, for cores, radius.
**Stars.** ★ module type right · ★ radius within ±15% · ★ done in ≤ 20 probes.
**Text.** `Probes used {n}/30. Filed {type}. {verdict}`. Final `Case filed: Rutherford's method works on boxes too.`
**Vera.** Start: "No bounces after ten probes is also an answer." · C filed ONE CORE: "Bounces at two heights. Look from the side." · 3 stars: "You'd have saved Geiger a lot of evenings."

### VII.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.3 · Shooting Gallery</h2>
<div class="patch">
 <div class="pn"><h3>v7.7 — RUTHERFORD: THE NUCLEUS</h3><ul>
  <li><span class="tag note">LORE</span>Born 1871 near Nelson, New Zealand. Cambridge at 24, Montreal, Manchester; Cavendish director from 1919. Nickname: the Crocodile (field note from Gamow).</li>
  <li><span class="tag new">NEW FEATURE</span>Alphas at gold foil: most pass, a few bounce back. All the positive charge and nearly all the mass in a tiny nucleus. Electrons far out. (Experiments: Geiger and Marsden. Formula: Fowler.)</li>
  <li><span class="tag dep">DEPRECATED</span>Thomson's watermelon atom. (Bug from v7.2: closed.)</li>
  <li><span class="tag new">NEW FEATURE</span>Electron count = nucleus charge = the element's place in Mendeleev's table.</li>
  <li><span class="tag dep">KNOWN ISSUE</span>A circling electron should radiate and spiral in. Patch: Bohr, VII.5.</li>
  <li><span class="tag note">CAMEO</span>The author, George Gamow (Geo to his friends), joins as a hologram for his firsthand stories. His entrance: a folding boat, a sea and no weather report (BONUS, NOT IN THE BOOK).</li>
  <li><span class="tag new">INSTALLED</span>SCATTER RADAR Mk I: shoulder probe radar. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.4: why a furnace doesn't fry you with X-rays.</li></ul></div>
</div>
```
Part card: `SCATTER RADAR Mk I` · online `Scatter Radar Mk I installed. Fires probes into fog and maps what's inside. IMAGING SUITE ONLINE.` · offline `Find the core, size it, and do it again on tougher foil to bring this part online.`
(Imaging Suite = VII.1–VII.3; it's online here. If VII.2 is cut, the line stays.)

### VII.3 LAB ARCHIVE records (unlock `subs[3]`)
```js
 crocodile:{type:'FIELD NOTE FROM GAMOW',title:'The Crocodile',sub:'Chapter VII · told by the author',panels:[
  {img:'../assets/art/ch7/p17.jpg',alt:'The Geo hologram beside the crocodile carving hologram',lines:[
   ['n','FIELD NOTE FROM GAMOW.'],
   ['g','The name came from Kapitza. Russians think of the crocodile as a symbol of power. Rutherford knew, and liked it, though nobody ever used it to his face.'],
   ['g','The carving on the new wall was not on any official plan.'],
   ['a','So someone snuck a crocodile onto a university.'],
   ['v','A big one.']]},
  {img:'../assets/art/ch7/p18.jpg',alt:'The stalled motorcycle, the running young Gamow and the shouting Rutherford',lines:[
   ['g','The tea for Bohr, the motorcycle, the traffic, the roar. I wrote it up as a comic poem in the style of an old nonsense verse. You may have the prose version.'],
   ['v','Gamow’s honest about it: Rutherford roared at everyone, and everyone loved him anyway.'],
   ['n','FILED. LEGEND STAMP: CONFIRMED (THE AUTHOR WAS THERE).']]}]},
 countingFlashes:{type:'HOLO-RECORD',title:'Counting flashes in the dark',sub:'Chapter VII · the most boring job that changed everything',panels:[
  {img:'../assets/art/ch7/p20.jpg',alt:'Geiger and Marsden at the microscope in the dark room',lines:[
   ['n','HOLO-RECORD. MANCHESTER.'],
   ['v','No electronics. Each alpha made a tiny flash on a screen, and a human eye counted it, through a microscope, in the dark.'],
   ['v','Observers sat in darkness first so their eyes adjusted. Some used drops to widen their pupils.'],
   ['a','Hours of staring at nothing for one flash.'],
   ['v','Thousands of flashes. The few at big angles were the whole discovery.'],
   ['n','FILED.']]}]},
```
`R` rows: `[7,'FIELD NOTE FROM GAMOW','The Crocodile','Rutherford’s nickname, a carving and a motorcycle.','crocodile',3],` `[7,'HOLO-RECORD','Counting flashes in the dark','By eye, through a microscope.','countingFlashes',3],`
 BONUS record, NOT IN THE BOOK (key `kayak`; grep-checked: no collision in Chapters I–VII):
```js
 kayak:{type:'HOLO-RECORD',title:'Geo’s escape attempt',sub:'Chapter VII · BONUS, NOT IN THE BOOK · the Black Sea, 1932',panels:[
  {img:'../assets/art/ch7/k4.jpg',alt:'The kayak tilting up a steep wave in the storm',lines:[
   ['n','HOLO-RECORD. BONUS, NOT IN THE BOOK. SOURCES: GAMOW’S OWN MEMOIR AND BIOGRAPHIES.'],
   ['v','Summer 1932. Gamow and his wife, Lyubov Vokhmintseva (“Rho”, also a physicist), tried to paddle a collapsible kayak from Crimea toward Turkey, on the far side of the Black Sea. About a hundred and seventy miles by his own estimate.'],
   ['v','They carried no forecast. Weather forecasts were not for sharing, and asking could draw attention. On the second day the weather turned hostile and they were blown back to a small beach.'],
   ['a','What did they eat?'],
   ['v','Strawberries, at least. He mentions them himself.']]},
  {img:'../assets/art/ch7/k5.jpg',alt:'The tiny beach, the fishermen and the folded kayak',lines:[
   ['v','After a couple of days in hospital he returned the boat with a report: excellent under open-sea conditions, except in a rough sea. A year later he and Rho got out for good, travelling to a physics conference in Brussels.'],
   ['a','So the escape that worked was the boring one.'],
   ['v','Paperwork usually wins. Some details, such as exactly how many miles they covered, are his own estimates, so we keep them loose.'],
   ['n','FILED. LEGEND STAMP: CONFIRMED (TOLD BY THE AUTHOR).']]}]},
```
`R` row: `[7,'HOLO-RECORD','Geo’s escape attempt','A folding boat, a sea and no weather report. BONUS.','kayak',3],`

(The `FIELD NOTE FROM GAMOW` type is new; plan section 3 proposes it. Chip style: sepia-cyan. Chip text for `g` lines in records is `GEO (HOLO)`.)

### VII.3 BUILD PROMPT
1. `chapters/ch7/f3/`: `index.html` (title `Holo-file VII.3 — Shooting Gallery`), `f3.css`, `f3.js` (`CH7_F3_STORY`, `subs[3]`), `story.js`, `toys.js` (hook `PW_FOIL`), `field.js` (hook `PW_FT73={module(k),side(s),fire(h)->{theta,back},file(type,r)->{right},stars:()=>s}`).
2. Art `p16..p23` and `k1..k5` (Geo’s entrance; archive reuses `p17`, `p18`, `p20`, `k4`, `k5`).
3. Store: `sub(7,3)`, `best(7,'toy',3,s)`, `best(7,'ft',3,s)`.
4. iPad test: launcher rail drag + separate FIRE button (no accidental fire on drag end); flash dots ≥ 8 px; random rounds seeded and replayable for tests (`PW_FOIL.seed(n)`); speaker `g` styling and the `PW_GAMOW_CAMEO=false` fallback both render; stars; reload; offline.

---
## VII.4 "The Packet Law" (f4) · CORE · Part: PHOTOCELL SKIN Mk I · patches v7.8 to v7.11
Header small line: `HOLO-FILE VII.4 · LIGHT QUANTA`. Story `<h2>`: **Light comes in packets**. Picker hook: *By the rules of 1900, opening an oven door should blast you with X-rays. It doesn't. Planck fixes it in the last week of the century with an idea he doesn't quite believe, and Einstein's other 1905 paper makes it real.*
Sources: notes "Ultraviolet Catastrophe", "The Reality of Light Quanta". Smile: no (tell: she looks away when Avram does the oven bit, so he can't see her react). Ledger unchanged. **Payoff of the Chapter VI hand-off (p28).**

### VII.4 STORY (`chapters/ch7/f4/story.js`)
```js
/* Holo-file VII.4 "The Packet Law": STORY. Facts: ch7 notes, Jeans' cube, equipartition, ultraviolet catastrophe, Planck 1900, the creditors analogy, photoelectric laws, Einstein 1905, Compton (paraphrased; the monastery story is in the Archive). Art: assets/art/ch7/p24..p31.jpg */
window.CH7_F4_STORY=[
 {img:'../../../assets/art/ch7/p24.jpg',alt:'A cyan hologram of a closed cube lined with perfect mirrors, light bouncing inside in standing-wave patterns of different sizes, a few tiny black specks of coal dust floating among the waves; Vera holds the cube up on her palm; Avram peers in',lines:[
  ['v','Chapter IV said heat shares itself out equally among everything that can move. Sir James Jeans tried the same with light.'],
  ['v','Picture a box lined with perfect mirrors. Let light in, shut it, and it bounces forever. Add a pinch of coal dust so the different waves can trade energy.'],
  ['a','Then share the energy equally among all the waves.'],
  ['v','That’s the plan. Count the waves.']]},
 {img:'../../../assets/art/ch7/p25.jpg',alt:'A comic cyan hologram: Avram opens a small kitchen oven door and a blinding storm of short jagged waves blasts out at him; he shields his face with a baking tray; a cartoon thermometer in the corner looks alarmed',lines:[
  ['v','Long waves, there are only a few kinds that fit. Short waves: half, a third, a millionth of the box. No limit. Infinitely many kinds.'],
  ['v','Share equally among infinitely many, and the short ones take everything. Every hot oven should blast you with ultraviolet, X-rays, gamma rays.'],
  ['a','So opening the oven… (He shields himself with a tray.)'],
  ['v','Is lethal, by 1900’s physics. It’s called the ultraviolet catastrophe. Everybody’s oven disagreed.']]},
 {img:'../../../assets/art/ch7/p26.jpg',alt:'Berlin, December 1900: Max Planck, in his forties, balding with a dark moustache and rimless glasses, stands at a lectern before a small audience of gentlemen in dark suits at a scientific society meeting, a chalkboard behind him with a single short curve',lines:[
  ['n','BERLIN. THE LAST WEEK OF 1900.'],
  ['v','Max Planck tells the German Physical Society: suppose light energy can only be traded in packets, and each packet’s size is proportional to its frequency. Energy equals h times frequency.'],
  ['a','Why would that help?'],
  ['v','Because a short wave’s packet is huge. Small amounts of heat can’t pay for even one. So the short waves get nothing. His formula fit the measurements perfectly.']]},
 {img:'../../../assets/art/ch7/p27.jpg',alt:'A cyan hologram of a small courtroom: a judge with a pot of six hundred coins on the bench and five creditors lined up, each holding an invoice of a different size, the biggest held by a tavern keeper, the smallest by a tailor; Avram as the judge with a gavel, puzzled',lines:[
  ['v','Gamow’s picture. A man dies leaving 600 dollars. Five people claim debts: the tavern keeper 600, the butcher and the druggist 300 each, the grocer 200, the tailor 100.'],
  ['v','Rule: each claim is paid in full, or not at all. No partial payments.'],
  ['a','So you can’t give everyone 120.'],
  ['v','Right. You can pay the tailor and the grocer, or the tavern keeper alone. The big claims mostly get nothing. Replace dollars with heat and claims with packets: that’s Planck.']]},
 {img:'../../../assets/art/ch7/p28.jpg',alt:'The hangar: Avram shines a very bright red floodlight at a polished metal plate and nothing happens; then a small dim violet pen-light at the same plate makes tiny glowing dots fly off; a faint hologram of the 1905 paper floats nearby; Vera points at the violet light',lines:[
  ['n','THE OTHER 1905 PAPER.'],
  ['v','Back to your flashlight. Light knocks electrons out of metal. But: brighter light makes more electrons, not faster ones. And below a certain colour, nothing comes out at all, however bright.'],
  ['a','So the red floodlight does nothing, and the little violet light works.'],
  ['v','Einstein: light really travels as packets. One packet gives all its energy to one electron. Red packets are too small to pay the exit fee. Brighter just means more packets.'],
  ['a','Chapter VI said this was next. That was a good cliffhanger.'],
  ['v','I don’t do cliffhangers. I do patch notes.']]},
 {img:'../../../assets/art/ch7/p29.jpg',alt:'Chicago around 1923: Arthur Compton, an athletic, handsome man in his thirties with dark hair, stands in a lab beside an X-ray spectrometer; a tennis racket leans against a cabinet and a lap steel guitar lies on a chair',lines:[
  ['n','ARTHUR COMPTON.'],
  ['v','More proof came from an American Gamow describes as a guitar player, a tennis champion and a cosmic-ray hunter.'],
  ['v','He fired X-rays at electrons. The X-rays came out with longer wavelength, exactly as if a packet had hit an electron like one billiard ball hitting another.'],
  ['a','A packet you can bounce off something.'],
  ['v','Packets with momentum. Light behaving like bullets after all. Newton is quietly pleased.']]},
 {img:'../../../assets/art/ch7/p30.jpg',alt:'A cyan hologram billiard table: a white ball strikes a black ball tied by a string to a nail in the table; in one replay the string snaps and the black ball flies off; in another a much faster white ball hits and the string barely matters; Avram lines up a cue',lines:[
  ['v','Gamow’s table: a black ball tied to a nail with a string, the electron held by its atom. Hit it gently and the string matters a lot.'],
  ['v','Hit it with something much faster than the string is strong, and it behaves like a free ball.'],
  ['a','Head-on, the X-ray loses most. Glancing, it barely loses any.'],
  ['v','Measured, angle by angle. It matched.']]},
 {img:'../../../assets/art/ch7/p31.jpg',alt:'The suit’s forearms and shoulders with thin dark photocell panels that shimmer violet where light hits them, tiny cyan sparks flowing to a small meter; Avram holds his arm up under a lamp; Vera reads the meter',lines:[
  ['n','PHOTOCELL SKIN Mk I: READY TO INSTALL.'],
  ['v','Panels on your arms and shoulders that turn the right colours of light into current. The wrong colours, however bright, do nothing.'],
  ['a','So I charge in sunlight but not under a red bulb.'],
  ['v','Correct. Toy: find the colour that opens the gate.']]}
];
```
Image prompts (sheets L4, L5, L6, H2, H4; section 7):
- **p24** (lab): cyan hologram of a closed mirror-lined cube with standing waves of different sizes and a few black coal-dust specks; Vera holding the cube on her palm; Avram peering in.
- **p25** (lab, comic): cyan hologram of Avram opening a small oven door, a blinding storm of jagged short waves blasting out; he shields his face with a baking tray; a cartoon thermometer looking alarmed. Nobody hurt.
- **p26** (historical): Berlin, December 1900; Max Planck, forties, balding, dark moustache, rimless glasses, at a lectern before a small audience in dark suits; a chalkboard with one short curve.
- **p27** (lab): cyan hologram courtroom: a judge's bench with a pot of coins, five creditors holding invoices of different sizes (largest a tavern keeper, smallest a tailor); Avram as the puzzled judge with a gavel.
- **p28** (lab): hangar; Avram shining a very bright red floodlight at a polished metal plate (nothing happens); a small dim violet pen-light at the same plate makes tiny glowing dots fly off; a faint hologram paper (no text); Vera pointing at the violet light.
- **p29** (historical): Chicago c. 1923; Arthur Compton, athletic, handsome, thirties, dark hair, beside an X-ray spectrometer; a tennis racket against a cabinet; a lap steel guitar on a chair.
- **p30** (lab): cyan hologram billiard table: a white ball hitting a black ball tied by a string to a nail; one replay the string snaps, another a much faster white ball; Avram lining up a cue.
- **p31** (lab): the suit's forearms and shoulders with thin dark photocell panels shimmering violet where light hits, cyan sparks flowing to a small meter; Avram holding his arm under a lamp; Vera reading the meter.

### VII.4 TOY: "Photoelectric Gate" (`toys.js`, root `#gate-root`)
Toy `<h2>`: **Toy: Photoelectric Gate**. Lead: *A sodium plate powers a gate sensor. You choose the light's colour and brightness. Brightness is capped. Make enough current to open the gate, then make electrons of exactly the right energy, then find the colour where it all stops.*
**Physics.** Photon energy `E = 1240/λ` (eV, λ in nm; BONUS form). Electron energy `K = E − W`, sodium **W = 2.36 eV** (BONUS value; the book gives no number). Threshold **λ₀ = 525 nm** (green: 530 nm, 2.34 eV, is just below threshold and gives nothing). Colours: red 700 nm (1.77 eV) → 0; green 530 (2.34) → 0; blue 450 (2.76) → K = 0.40 eV; violet 400 (3.10) → 0.74 eV; UV 300 (4.13) → 1.77 eV. Current (toy): `I = (brightness% / 100) × 1.6 nA` if E > W, else 0 (1 electron per 1,000 photons at 10¹³ photons/s, BONUS toy numbers). Stopping voltage = K (in volts).
- **M1 "Open the Gate".** Need ≥ 1.0 nA. Start on red; at 100% the meter stays at zero and the gate stays shut (the lesson). Pass with any colour above threshold at ≥ 63% brightness.
- **M2 "Exact Kick".** Make electrons of 0.74 ± 0.05 eV (the stopping-voltage dial reads it). Pass with violet 400 nm (wavelength slider 250–700 nm, 5 nm steps; 390–410 passes).
- **M3 "Find the Edge".** Slide wavelength until emission just stops; type λ₀: pass 515–535 nm.
**Win** (sets `subs[4]`): M1–M3. Stars: 1 + (M1 without ever going above 80% brightness) + (M3 typed right first time).
**On-screen text.** Readout `λ {l} nm · PACKET {e} eV · EXIT FEE 2.36 eV · CURRENT {i} nA · KICK {k} eV`. Red at 100% `Brightest red there is. Zero electrons. Every packet is too small.`. M1 pass `Gate open. More light = more electrons, not faster ones.`. M2 pass `Kick {k} eV. Colour sets the kick.`. M3 pass `Edge at {l} nm. Below this colour, nothing, ever.`. Win `PHOTOCELL SKIN Mk I ONLINE. Einstein's other 1905 paper, installed on your arms.`
**Vera lines.** Red at 100% for 3 s: "Brighter won't help. Bigger packets will." · M2 tries brightness: "Brightness changes how many, not how hard." · Win: "Classical physics said brightness. The meter said colour. The meter wins."
**Difficulty.** Easier: colour buttons only (5 colours), ±0.1 eV. Harder: metal hidden (sodium/potassium/zinc); find W first.
**SVG (900x420).** Vacuum tube: light source with colour and brightness knobs on the left, sodium plate, a collector, a current meter and a stopping-voltage dial; electrons as dots whose speed scales with K; a gate on the right that slides open at 1 nA.
**Hook.** `window.PW_GATE={mission:()=>m, colour(nm), bright(pct), read:()=>{I,K,E}, edge(nm)->{pass}}`.
**Drummer's tie-in.** *A gate on a drum mic only opens above a certain hit strength. Lots of soft taps never open it; one hard hit does. Light packets work the same way: it's the size of each hit, not how many.*

### VII.4 FIELD TEST: "Light-Lock Door" (BUDGET BUILD) · optional
**Scenario.** *Design a door that opens only for a violet key-light (400 nm). It must ignore the bright red alarm lamp (700 nm) and the blue status lights (450 nm) all over the corridor. Pick the sensor metal from what's in stock. Then a supplier sends a mystery metal with two test readings: work out its exit fee and its threshold colour.*
**One level up.** Toy: one metal, explore. Here the player designs to a spec (a window between two colours) and then reverses the law from data, the way Millikan-style tests check Einstein (method described, name BONUS not printed).
**Physics.** Stock (BONUS values): potassium W = 2.29 eV, **Alloy X W = 2.95 eV** (fictional suit alloy), zinc W = 4.3 eV. Violet 3.10 eV, blue 2.76, red 1.77. Need 2.76 < W < 3.10 → **Alloy X** (potassium also fires on blue; zinc never fires on violet). Mystery metal: violet 400 nm (3.10 eV) → stopping 0.65 V; UV 300 nm (4.13 eV) → 1.68 V. **W = 2.45 eV** (both readings agree; slope 1 V per eV confirms h), threshold **λ₀ = 1240/2.45 ≈ 506 nm**.
**Inputs.** Metal picker + `TEST CORRIDOR` (simulates the three lights); then W (eV, 0.01) and λ₀ (nm) inputs.
**Stars.** ★ Alloy X chosen · ★ W within ±0.05 eV · ★ λ₀ within ±10 nm.
**Text.** `{metal}: violet {v} · blue {b} · red {r}. {verdict}` with `Spec met.` / `Opens for blue: anyone with a desk lamp gets in.` / `Never opens.`. Final `Door certified. Mystery metal: exit fee {w} eV, edge {l} nm.`
**Vera.** Start: "You need a fee bigger than blue's packet and smaller than violet's." · Potassium: "The corridor lights would open your door. Try again." · 3 stars: "Certified. I'm adding a violet key to your lanyard."

### VII.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.4 · The Packet Law</h2>
<div class="patch">
 <div class="pn"><h3>v7.8 — JEANS: THE ULTRAVIOLET CATASTROPHE</h3><ul>
  <li><span class="tag dep">CRASH</span>Equal sharing (Chapter IV) + infinitely many short waves = every oven blasts you with X-rays. The maths says doom; the oven disagrees.</li></ul></div>
 <div class="pn"><h3>v7.9 — PLANCK: ENERGY PACKETS (1900)</h3><ul>
  <li><span class="tag fix">FIX</span>Radiation energy comes in packets: E = h × frequency. Short waves need packets too big to pay for. Formula fits perfectly.</li>
  <li><span class="tag note">ANALOGY</span>Creditors who must be paid in full or not at all (Gamow).</li></ul></div>
 <div class="pn"><h3>v7.10 — EINSTEIN: THE PHOTOELECTRIC EFFECT (1905)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Light travels as packets. Brightness → number of electrons. Colour → their energy. Below a threshold colour: nothing. Electron energy = packet − exit fee.</li>
  <li><span class="tag note">CALLBACK</span>Chapter VI's "other 1905 paper": delivered.</li></ul></div>
 <div class="pn"><h3>v7.11 — COMPTON: PACKETS HAVE MOMENTUM</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>X-ray packets bounce off electrons like billiard balls; bigger angle, bigger loss.</li>
  <li><span class="tag note">LEDGER</span>Avram 13. Vera 1.</li>
  <li><span class="tag new">INSTALLED</span>PHOTOCELL SKIN Mk I: arm and shoulder panels. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.5: Bohr fixes the atom that should collapse.</li></ul></div>
</div>
```
Part card: `PHOTOCELL SKIN Mk I` · online `Photocell Skin Mk I installed. The right colours become current; the wrong ones, however bright, don't.` · offline `Open the gate, set an exact kick and find the edge colour to bring this part online.`

### VII.4 LAB ARCHIVE records (unlock `subs[4]`)
```js
 comptonBombs:{type:'FIELD NOTE FROM GAMOW',title:'Compton and the four black bombs',sub:'Chapter VII · a cosmic-ray trip, as Gamow tells it',panels:[
  {img:'../assets/art/ch7/a2.jpg',alt:'A sunny courtyard at a monastery gate in southern Mexico around 1930: uniformed soldiers lift two dark metal spheres with small glass windows out of open wooden cases, alongside lead bricks; Arthur Compton and two helpers in travelling clothes stand by, explaining with open hands; curious porters watch',lines:[
   ['n','FIELD NOTE FROM GAMOW. AS HE TOLD IT.'],
   ['v','Compton was measuring cosmic rays near the equator, in southern Mexico. He needed a quiet place with electric power: a monastery with its own power plant, and an abbot who liked science.'],
   ['v','He arrived with about a dozen cases. Two held instruments that were black metal spheres with little windows.'],
   ['v','It was a time of conflict between church and government. Soldiers at the gate opened the cases and found “four black bombs” and a lot of lead.'],
   ['a','Oh no.'],
   ['v','He was held at the police station for hours, until the American embassy explained. His measurements came out as expected.']]},
  {img:'../assets/art/ch7/p29.jpg',alt:'Compton in his lab with the racket and the guitar',lines:[
   ['v','Gamow tells this as a good story, not a court record. He wasn’t there. Details like the exact number of “bombs” may have grown in the telling.'],
   ['n','LEGEND STAMP: UNSURE (A GOOD STORY, SECOND-HAND).']]}]},
```
`R` row: `[7,'FIELD NOTE FROM GAMOW','Compton and the four black bombs','A cosmic-ray trip goes wrong at the gate.','comptonBombs',4],`
Image prompt **a2** (historical, sheet H5): sunny courtyard at a monastery gate in southern Mexico c. 1930; uniformed soldiers lifting two dark metal spheres with small glass windows out of open wooden cases, with lead bricks; Arthur Compton and two helpers in travelling clothes explaining with open hands; curious porters. Light comic tone, no weapons drawn.
(The record is filed as FIELD NOTE FROM GAMOW per the plan's archive list, but no `g` lines: Gamow wasn't there, so Vera retells it.)

### VII.4 BUILD PROMPT
1. `chapters/ch7/f4/`: `index.html` (title `Holo-file VII.4 — The Packet Law`), `f4.css`, `f4.js` (`CH7_F4_STORY`, `subs[4]`), `story.js`, `toys.js` (hook `PW_GATE`), `field.js` (hook `PW_FT74={metal(m),test()->{v,b,r},work(eV),edge(nm),file()->{right},stars:()=>s}`).
2. Art `p24..p31`, archive `a2` (+ reuse `p29`).
3. Store: `sub(7,4)`, `best(7,'toy',4,s)`, `best(7,'ft',4,s)`.
4. iPad test: the light colour on screen follows the wavelength (UV shown as a hatched violet; IR/none as dim); electron dots animate time-based; the gate animation never flashes; stars; reload; offline.

---
## VII.5 "Bohr's Atom and the Shell Game" (f5) · CORE · Part: LEVEL-LOGIC CHIP Mk I · patches v7.12 to v7.14
Header small line: `HOLO-FILE VII.5 · BOHR'S ATOM`. Story `<h2>`: **Electrons take the stairs**. Picker hook: *Rutherford's atom should collapse in a hundred-millionth of a second. A slow-talking Dane fixes it with a staircase. Plus: cowboy films, toy guns, a man who breaks equipment by walking past, and the day the Avram effect got its name.*
Sources: notes "Bohr's Atom" (incl. firsthand stories), "Bohr's atomic model and the periodic system". Smile: no (tell: two eyebrows, alarmed, at the puff of smoke in p38; then none when she's kind in p39). Ledger unchanged. **Avram Effect log opens (1). Refrain + the book's one shown explosion (p38).** Gamow cameo (p33).

### VII.5 STORY (`chapters/ch7/f5/story.js`)
```js
/* Holo-file VII.5 "Bohr's Atom and the Shell Game": STORY. Facts: ch7 notes, Bohr 1911-1913, Gamow's firsthand Copenhagen stories (film titles never named), Rydberg-Ritz, Balmer, Pauli effect, exclusion principle, shells and valence (paraphrased; Fock's poem summarised in the Archive only). Speaker g = Geo hologram. Art: assets/art/ch7/p32..p40.jpg */
window.CH7_F5_STORY=[
 {img:'../../../assets/art/ch7/p32.jpg',alt:'Manchester, 1911: a young Niels Bohr, about 25, tall, with a long gentle face and heavy brows, shakes hands with a delighted Ernest Rutherford in the laboratory corridor; other researchers pass with apparatus',lines:[
  ['n','MANCHESTER, 1911. A YOUNG DANE ARRIVES.'],
  ['v','Niels Bohr, 25, from Copenhagen, joins Rutherford’s lab. Rutherford later said Bohr was the most intelligent fellow he’d ever met. They became friends for life.'],
  ['a','High praise from the Crocodile.'],
  ['v','Rutherford had a nucleus with a bug in it. Bohr was the patch.']]},
 {img:'../../../assets/art/ch7/p33.jpg',alt:'The hangar: the translucent cyan-sepia Geo hologram stands by the hologram table, which projects a small dusty frontier-town street where two cowboy figures face off at noon; Avram watches the cowboys, Vera watches Gamow',lines:[
  ['n','FIELD NOTE FROM GAMOW. COPENHAGEN, LATE 1920s.'],
  ['g','I was one of the “Bohr boys” at his institute. In the evenings, physics or ping-pong. When Bohr got tired, he wanted the cinema, and only cowboy films.'],
  ['g','He lost the plot constantly and asked who was whose brother-in-law, out loud. But he had a theory: the villain always draws first, yet the hero wins. Why? The villain must decide; the hero only reacts, and reacting is faster.'],
  ['a','That’s… actually a reflex thing. Drummers know that.'],
  ['g','So I bought two toy pistols the next morning and we tested it. Bohr played the hero. He shot everybody.']]},
 {img:'../../../assets/art/ch7/p34.jpg',alt:'A library room at a physics institute around 1930: a beaming middle-aged Niels Bohr and a lanky young man with glasses (young George Gamow) face each other between bookshelves pointing toy cowboy cap pistols, laughing; other young physicists crouch behind a table in mock alarm',lines:[
  ['v','Experimental result: theory confirmed.'],
  ['a','Bohr is my favourite physicist.'],
  ['v','He was also famously slow. At talks he’d understand nothing, everyone would explain, and hours later he’d understand it properly, often better than the speaker.'],
  ['a','Slow and right.'],
  ['v','Better than fast and wrong. Remember that.']]},
 {img:'../../../assets/art/ch7/p35.jpg',alt:'A cyan hologram: on the left a small electron spiralling inward toward a nucleus with a trail of escaping light, a tiny clock showing almost no time; on the right a glowing staircase of circular orbits around a nucleus with an electron resting on the bottom step; Vera taps the staircase',lines:[
  ['v','The bug: a circling electron is a tiny antenna. It should radiate away its energy and spiral into the nucleus in about a hundred-millionth of a second. Every atom in the universe, gone.'],
  ['v','Bohr, 1913: the electron’s energy also comes in packets. Only certain orbits, certain levels, are allowed. The lowest one is the floor. It can’t go lower.'],
  ['a','Stairs, not a ramp.'],
  ['v','And light comes out only when it jumps down a step: one packet, exactly the height of the step.']]},
 {img:'../../../assets/art/ch7/p36.jpg',alt:'A cyan hologram of three energy levels with arrows: one long arrow from top to bottom, and two shorter arrows top-to-middle and middle-to-bottom, each emitting a coloured light packet; beside it four glowing hydrogen lines, one red, one blue and two violet; Avram adds the two short arrows with his fingers',lines:[
  ['v','Which explains an old rule from the spectroscopists: the line from step 3 to step 1 has the frequency of the line from 3 to 2 plus the one from 2 to 1. Of course it does: one big jump equals two small ones.'],
  ['v','And in 1885 a Swiss schoolteacher, Balmer, had found a formula for hydrogen’s lines without knowing why. Bohr’s stairs give exactly his formula.'],
  ['a','A schoolteacher beat everyone to it.'],
  ['v','He found the pattern. Bohr found the reason. Both count.']]},
 {img:'../../../assets/art/ch7/p37.jpg',alt:'Copenhagen around 1930: Wolfgang Pauli, a round-faced, heavy-set, jovial young man with thick dark hair, walks past a laboratory bench where a glass apparatus has cracked and a gauge needle spins wildly; a startled experimenter holds his head',lines:[
  ['n','WOLFGANG PAULI.'],
  ['v','A first-class theorist, round and jolly. Also famous for the Pauli effect: lab equipment broke whenever he came near.'],
  ['v','The best case: apparatus in a Göttingen lab blew up for no reason. Later they found it happened exactly while Pauli’s train stood five minutes in Göttingen station.'],
  ['a','That can’t be real.'],
  ['v','It’s a physicists’ legend. Gamow tells it with a straight face. So will I.']]},
 {img:'../../../assets/art/ch7/p38.jpg',alt:'The hangar: a small test rig on Avram’s workbench gives a comic little puff of grey smoke and a pop, a single bolt spinning in the air; Avram, unhurt, holds safety goggles and grins sheepishly; Vera, both eyebrows raised, types on her tablet; nothing is on fire',lines:[
  ['n','LAB STATUS: TEST RIG 7. LOUD.'],
  ['a','The first prototype only exploded a little.'],
  ['v','You touched it with one finger.'],
  ['a','Lightly.'],
  ['v','Logged. I’m calling it the Avram effect. AVRAM EFFECT LOG: ONE. Not a Ledger entry. A separate, much longer document.']]},
 {img:'../../../assets/art/ch7/p39.jpg',alt:'A cyan hologram of atoms as nested shells with seats: sodium with one lonely electron in its outer shell handing it across to chlorine, which has one empty seat; the two then stick together as a salt crystal; Avram frowns in concentration; Vera stands beside him, patient',lines:[
  ['v','Pauli’s real contribution: no more than two electrons per orbit. Ever. So electrons can’t all crowd onto the bottom step; they fill shells, in order. First shell, 2. Next, 8.'],
  ['a','Wait. Wait. Say it again slower.'],
  ['v','Bohr needed it slower too. Sodium has 11 electrons: 2, then 8, then one left over, alone. Chlorine has 17: 2, 8, 7, one seat empty. Sodium hands over its spare. Now both shells are full, and they stick.'],
  ['a','That’s salt.'],
  ['v','That’s chemistry. Oxygen is two short, so it grabs two hydrogens. The noble gases are full and want nothing.']]},
 {img:'../../../assets/art/ch7/p40.jpg',alt:'The suit’s back pack with a small slotted panel open, a slim silver chip glowing cyan with tiny step-shaped circuit traces, being slid into place by Avram’s gloved hand; Vera holds the panel cover',lines:[
  ['n','LEVEL-LOGIC CHIP Mk I: READY TO INSTALL.'],
  ['v','A chip that thinks in steps: allowed levels only, jumps only, no in-between. Known issue: Bohr’s stairs can’t say how BRIGHT each line is. That needs the next file.'],
  ['a','And the Avram effect?'],
  ['v','Is a known issue with you. Toy: climb the stairs. Gently.']]}
];
```
Image prompts (sheets L6, L7, H3; section 7):
- **p32** (historical): Manchester 1911; young Niels Bohr, ~25, tall, long gentle face, heavy brows, shaking hands with a delighted Rutherford in a lab corridor; researchers passing with apparatus.
- **p33** (lab, Geo model ref): hangar; translucent cyan-sepia Geo hologram by the hologram table projecting a small dusty frontier-town street with two cowboy figures facing off at noon; Avram watching the cowboys; Vera watching Geo.
- **p34** (historical, Geo model ref, young Gamow ~25): an institute library c. 1930; a beaming middle-aged Niels Bohr and lanky young Geo (Gamow) with a cartoonist’s pen behind his ear pointing toy cap pistols at each other between bookshelves, laughing; young physicists crouching behind a table in mock alarm. Clearly toys.
- **p35** (lab): cyan hologram: left, an electron spiralling into a nucleus with escaping light and a tiny clock; right, a glowing staircase of circular orbits with an electron on the bottom step; Vera tapping the staircase.
- **p36** (lab): cyan hologram of three levels with one long and two short downward arrows each emitting a coloured packet; four glowing hydrogen lines (one red, one blue, two violet); Avram adding the two short arrows with his fingers.
- **p37** (historical): Copenhagen c. 1930; Wolfgang Pauli, round-faced, heavy-set, jovial, thick dark hair, walking past a bench where glassware has cracked and a gauge needle spins; a startled experimenter holding his head. Comic.
- **p38** (lab, comic): a small test rig on Avram's workbench giving a little puff of grey smoke and a pop, one bolt spinning in the air; Avram unhurt holding safety goggles, sheepish grin; Vera, both eyebrows raised, typing; nothing on fire.
- **p39** (lab): cyan hologram of atoms as nested shells with seats: sodium's single outer electron handed across to chlorine's one empty seat, then the pair sticking as a salt crystal; Avram frowning in concentration; Vera beside him, patient.
- **p40** (lab): the suit's back pack with a small slotted panel open, Avram's gloved hand sliding in a slim silver chip glowing cyan with step-shaped traces; Vera holding the panel cover.

### VII.5 TOY: "Electron Stairs" (`toys.js`, root `#stairs-root`)
Toy `<h2>`: **Toy: Electron Stairs**. Lead: *An atom with three steps. Fire photons at it; it only takes packets that fit a step exactly, and you only see what comes back out. Make a spectrum to order with the fewest photons, then read a mystery atom's stairs from its light.*
**Physics.** Hydrogen (BONUS values): levels −13.6, −3.40, −1.51 eV. Lines: **3→2 1.89 eV (656 nm, red)**, **2→1 10.2 eV (122 nm, UV)**, **3→1 12.09 eV (103 nm, UV)**; 12.09 = 10.2 + 1.89 (Rydberg-Ritz). A photon is absorbed only if it matches a step from the current level (±0.02 eV). After absorption, the player taps the way down (direct or via the middle step).
- **M1 "Order: Three Lines".** Produce all three hydrogen lines. Photon budget 4; best possible 2 (fire 12.09 twice: once drop direct, once in two steps). Pass when all three appear.
- **M2 "Mystery Stairs".** An unknown 3-level atom shows lines at **1.5, 2.5 and 4.0 eV**. Set the two upper levels (sliders, above ground). Two answers fit the lines (middle at 1.5 or 2.5); a 3-photon test budget lets you check which step the ground state absorbs. Truth: **middle 2.5, top 4.0** (1.5 eV photons pass straight through from the ground).
- **M3 "Balmer's Red".** Type the wavelength of hydrogen's 3→2 line from its 1.89 eV: **656 nm** (±5).
**Win** (sets `subs[5]`): M1–M3. Stars: 1 + (M1 in 2 photons) + (M2 with ≤ 2 test photons).
**On-screen text.** Readout `PHOTON {e} eV · {result}` with `ABSORBED → step {n}` / `PASSED THROUGH: no step that size`. Line `EMITTED {e} eV ({l} nm)`. M1 pass `Three lines, {k} photons. One big jump = two small ones.`. M2 pass `Stairs at 0, 2.5, 4.0. You read an atom from its light.`. Win `LEVEL-LOGIC CHIP Mk I ONLINE.`
**Vera lines.** Off-size photon: "The atom only takes exact change." · M2 sets middle 1.5: "Fits the lines. Doesn't fit the test. Fire one." · Win: "Spectroscopists did that for every element. Without a slider."
**Difficulty.** Easier: absorption tolerance ±0.1 eV, M2 test budget 5. Harder: 4-level mystery atom (6 lines).
**SVG (900x420).** Left: a vertical staircase of levels with the electron as a glowing dot; centre: photon launcher with an energy dial; right: a spectrum strip with visible-band colours and UV/IR zones hatched, emitted lines drop in.
**Hook.** `window.PW_STAIRS={mission:()=>m, fire(eV)->{absorbed,level}, down('direct'|'step')->{lines}, levels(a,b)->{fits}, balmer(nm)->{pass}}`.
**Drummer's tie-in.** *A drum only rings at its own pitches; hit it with any stick and it answers in the same few notes. The notes tell you its size. Atoms are the same.*

### VII.5 FIELD TEST: "Chemistry Printer" (BUDGET BUILD) · optional
**Scenario.** *The suit's printer builds compounds by moving outer electrons between atoms. A molecule is valid only when every shell involved ends full or empty. Print the four orders from a limited stock, then use leftovers for a bonus compound.*
**One level up.** The story showed salt. Here the player applies the shell rule to new atoms (charges of 2, sharing in water) and plans stock across several builds.
**Physics (Gamow's shell picture, simplified).** Outer electrons: H 1 (shell of 2), Li 1, Na 1, Mg 2, O 6, F 7, Cl 7. Orders: **NaCl, LiF, H₂O, MgO**. Stock: Na×2, Cl×3, Li×1, F×1, H×3, O×2, Mg×2. Leftovers after the four: Na, Cl×2, H, O, Mg → bonus **MgCl₂** (or HCl, NaCl).
**Inputs.** Drag atoms onto the print bed; drag electrons from one atom's outer shell to another's empty seat (H₂O shown as shared pairs: drag "share" links); `PRINT` validates.
**Stars.** ★ all four orders printed · ★ no invalid print attempts · ★ a valid bonus compound from leftovers.
**Text.** `Print {k}: {formula} — {verdict}` with `valid: shells closed` / `invalid: {atom} has {n} in its outer shell`. Final `All orders shipped. Chemistry is just electrons looking for full shells.`
**Vera.** Start: "Full or empty. Nothing in between." · MgO with one electron moved: "Magnesium has two to give. Oxygen wants two." · 3 stars: "Printed. Mendeleev would want to see your table."

### VII.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.5 · Bohr's Atom and the Shell Game</h2>
<div class="patch">
 <div class="pn"><h3>v7.12 — BOHR: ATOMS HAVE LEVELS (1913)</h3><ul>
  <li><span class="tag fix">FIX</span>Rutherford's atom should collapse in ~10⁻⁸ s. Patched: only certain energy levels allowed; a lowest one exists.</li>
  <li><span class="tag new">NEW FEATURE</span>Light = a jump between levels: one packet, the exact difference.</li></ul></div>
 <div class="pn"><h3>v7.13 — RYDBERG-RITZ AND BALMER, EXPLAINED</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Big jump = sum of small jumps. Balmer's 1885 hydrogen formula drops out of Bohr's levels.</li>
  <li><span class="tag dep">KNOWN ISSUE</span>Can't predict how bright each line is.</li></ul></div>
 <div class="pn"><h3>v7.14 — PAULI: EXCLUSION PRINCIPLE</h3><ul>
  <li><span class="tag new">PERMANENT FEATURE</span>At most two electrons per orbit (opposite spins). Shells fill: 2, 8, ... Chemistry follows: Na gives, Cl takes, salt.</li>
  <li><span class="tag dep">SIDE EFFECT</span>The Pauli effect: equipment breaks near Pauli. (Göttingen, the train, five minutes.)</li>
  <li><span class="tag note">LEDGER</span>Avram 13. Vera 1. <b>Avram Effect log: 1</b> (separate document).</li>
  <li><span class="tag new">INSTALLED</span>LEVEL-LOGIC CHIP Mk I: back-pack chip. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.6: electrons are waves, and nobody gets to know everything.</li></ul></div>
</div>
```
Part card: `LEVEL-LOGIC CHIP Mk I` · online `Level-Logic Chip Mk I installed. Steps only, jumps only.` · offline `Order a spectrum, read a mystery atom's stairs and find Balmer's red to bring this part online.`

### VII.5 LAB ARCHIVE records (unlock `subs[5]`)
```js
 bohrWesterns:{type:'FIELD NOTE FROM GAMOW',title:'Bohr’s Westerns',sub:'Chapter VII · told by the author',panels:[
  {img:'../assets/art/ch7/p33.jpg',alt:'The Geo hologram with the hologram cowboy showdown',lines:[
   ['n','FIELD NOTE FROM GAMOW. COPENHAGEN.'],
   ['g','Bohr liked only cowboy films, and could never follow who was related to whom. He would ask, loudly. The rest of us suffered.'],
   ['g','His theory of the gunfight: the one who decides is slower than the one who reacts. So the villain draws first and still loses.']]},
  {img:'../assets/art/ch7/p34.jpg',alt:'Bohr and young Gamow with toy pistols in the library',lines:[
   ['g','We tested it with toy pistols. Bohr was the hero. Nobody survived.'],
   ['a','Peer-reviewed.'],
   ['v','Sample size small. Result clear.'],
   ['n','FILED. LEGEND STAMP: CONFIRMED (THE AUTHOR WAS THERE).']]}]},
 crossword:{type:'FIELD NOTE FROM GAMOW',title:'The crossword at 1 a.m., and the bank wall',sub:'Chapter VII · Bohr off duty',panels:[
  {img:'../assets/art/ch7/a3.jpg',alt:'Copenhagen late at night: a tall man in an overcoat, Niels Bohr, climbs carefully up the stone-block front of a bank about two floors high; below on the pavement his wife and two younger men look up; two policemen on their night beat glance over, unconcerned',lines:[
   ['n','FIELD NOTE FROM GAMOW. TWO NIGHTS.'],
   ['g','At his country house, Bohr worked all day with his assistant Rosenfeld, then did a crossword. At one in the morning he knocked on Rosenfeld’s door: a seven-letter town ending in “ich”, and he would not tell him the clue.'],
   ['g','I exaggerate a little. But the truth is in that direction.'],
   ['g','Another night, walking home in Copenhagen, Bohr climbed the front of a bank, two floors up, and climbed down. Two policemen saw him. One said: oh, that’s only Professor Bohr. And they walked on.'],
   ['v','He tells you which bits he stretched. That’s why I trust the rest.'],
   ['n','FILED. LEGEND STAMP: CONFIRMED, MOSTLY (AUTHOR’S OWN WARNING).']]}]},
 pauliEffect:{type:'FIELD NOTE FROM GAMOW',title:'The Pauli effect',sub:'Chapter VII · a theorist too dangerous for labs',panels:[
  {img:'../assets/art/ch7/a4.jpg',alt:'Split scene around 1930: on the left a Göttingen laboratory where a glass apparatus bursts with a small comic puff and startled researchers jump back; on the right, through a window, a steam train stands at a small station platform, a round-faced passenger reading a paper inside',lines:[
   ['n','FIELD NOTE FROM GAMOW.'],
   ['v','Theorists are famously clumsy with equipment. Pauli was the champion: things broke when he walked in.'],
   ['v','The record: an apparatus in Professor Franck’s lab at Göttingen exploded for no reason. It was later worked out that Pauli’s train from Zurich to Copenhagen was standing in Göttingen station at that exact moment. Five minutes.'],
   ['a','He wasn’t even in the building.'],
   ['v','That’s what makes it the champion case. It’s a legend, told for laughs.'],
   ['n','FILED. LEGEND STAMP: UNSURE. SEE ALSO: AVRAM EFFECT LOG.']]}]},
 poemBohr:{type:'HOLO-RECORD',title:'The poem for Bohr',sub:'Chapter VII · a toast in verse',panels:[
  {img:'../assets/art/ch7/p32.jpg',alt:'Young Bohr and Rutherford shaking hands',lines:[
   ['n','HOLO-RECORD. A TOAST.'],
   ['v','A Russian theorist, Vladimir Fock, wrote a mock-grand drinking-song toast to Bohr, which Gamow translated freely. We summarise; we don’t reproduce it.'],
   ['v','It praises Bohr like an ancient hero: his theory is wonderfully obscure, the old laws of mechanics and continuous motion bow before it, and even the electrons, mid-leap between orbits, salute him.'],
   ['a','So physicists write fan poems.'],
   ['v','About each other. Constantly.'],
   ['n','FILED. FULL TEXT: IN THE BOOK.']]}]},
```
`R` rows: `[7,'FIELD NOTE FROM GAMOW','Bohr’s Westerns','The hero reacts, the villain decides.','bohrWesterns',5],` `[7,'FIELD NOTE FROM GAMOW','The crossword at 1 a.m., and the bank wall','Bohr off duty.','crossword',5],` `[7,'FIELD NOTE FROM GAMOW','The Pauli effect','Too dangerous for labs.','pauliEffect',5],` `[7,'HOLO-RECORD','The poem for Bohr','A toast in verse.','poemBohr',5],`
Image prompts: **a3** (historical, sheet H6): Copenhagen late at night; Niels Bohr, tall, overcoat, carefully climbing the stone-block front of a bank about two floors up; below, his wife and two younger men looking up; two policemen on night beat glancing over, unconcerned. Gentle, comic. **a4** (historical, sheet H6): split scene c. 1930: left, a Göttingen lab where glassware bursts with a small comic puff and researchers jump back; right, through a window, a steam train at a small station, a round-faced passenger reading a paper. No injuries.

### VII.5 BUILD PROMPT
1. `chapters/ch7/f5/`: `index.html` (title `Holo-file VII.5 — Bohr's Atom and the Shell Game`), `f5.css`, `f5.js` (`CH7_F5_STORY`, `subs[5]`), `story.js`, `toys.js` (hook `PW_STAIRS`), `field.js` (hook `PW_FT75={place(atom),move(from,to),share(a,b),print()->{valid,formula},stars:()=>s}`).
2. Art `p32..p40`, archive `a3`, `a4` (+ reuse `p32`, `p33`, `p34`).
3. Store: `sub(7,5)`, `best(7,'toy',5,s)`, `best(7,'ft',5,s)`.
4. iPad test: energy dial accepts typed values; spectrum strip readable at 834 px; electron drags in the printer snap to seats (44 px); the p38 puff animation (if animated) is one short puff, no flashing; stars; reload; offline.

---
## VII.6 "Waves, Odds and the Ghost Orbit" (f6) · CORE · Part: PROBABILITY ENGINE Mk I · patches v7.15 to v7.17
Header small line: `HOLO-FILE VII.6 · MATTER WAVES AND UNCERTAINTY`. Story `<h2>`: **You can't know both**. Picker hook: *A prince who studied medieval history says electrons are waves. Two young men find the same new physics by two different roads. And at a conference in Brussels, Einstein builds a box to break it, and Bohr doesn't sleep.*
Sources: notes "The Waves of Matter", "Uncertainty Relations" (incl. Solvay 1930, firsthand). Smile: no (tell: she pushes the tablet over at p47 instead of answering). **Ledger +1 → Avram 14.** Gamow cameo (p47). Vera's uncertainty gag (p46).

### VII.6 STORY (`chapters/ch7/f6/story.js`)
```js
/* Holo-file VII.6 "Waves, Odds and the Ghost Orbit": STORY. Facts: ch7 notes, de Broglie 1924, Davisson-Germer and G. P. Thomson 1927, Schroedinger and Heisenberg 1926, the Heisenberg microscope, the wave function, Solvay 1930 (firsthand; paraphrased). Speaker g = Geo hologram. Art: assets/art/ch7/p41..p48.jpg */
window.CH7_F6_STORY=[
 {img:'../../../assets/art/ch7/p41.jpg',alt:'Paris, 1924: Prince Louis de Broglie, 32, slim, elegant, with a long thoughtful face and neatly combed dark hair, stands in a wood-panelled library holding a thesis manuscript; old history books on medieval France line the shelves behind him',lines:[
  ['n','PARIS, 1924. A PRINCE WITH A THESIS.'],
  ['v','Louis de Broglie: French aristocrat, studied medieval history, switched to physics. At 32 his doctoral thesis says every particle comes with a wave.'],
  ['a','How do you say his name?'],
  ['v','Gamow says it sounds like “broccoli”. Close enough. Never say that to a French physicist.']]},
 {img:'../../../assets/art/ch7/p42.jpg',alt:'A cyan hologram of three Bohr orbits with waves running around them: one wave fits once, two waves fit the second, three the third, all joining smoothly; a fourth ring with a mismatched wave that fails to meet its own tail glows red and fades; Avram traces a wave with his finger',lines:[
  ['v','Here’s why it mattered. Wrap the electron’s wave around an orbit. If a whole number of waves fits, the wave meets its own tail: allowed.'],
  ['v','If it doesn’t fit, it tangles with itself and cancels: forbidden. Bohr’s mysterious stairs, explained by waves fitting, like notes on a guitar string.'],
  ['a','Newton versus Huygens. Bullets or waves.'],
  ['v','Chapter III’s fight. The answer turns out to be: both. For light, and for matter.']]},
 {img:'../../../assets/art/ch7/p43.jpg',alt:'An American laboratory around 1927: two men in shirtsleeves and ties, Clinton Davisson and Lester Germer, adjust a glass vacuum apparatus with a small electron gun aimed at a nickel crystal; a detector arm on a curved track; a chart of a sharp peak pinned to the wall',lines:[
  ['n','1927. ELECTRONS DIFFRACT.'],
  ['v','Test: an electron beam at a few thousand volts should have a wavelength about the spacing of atoms in a crystal. Use the X-ray trick.'],
  ['v','In America, Davisson and Germer did it. In Britain, George Thomson, J. J.’s son, did it too. Electrons made diffraction patterns, like X-rays. Faster electrons, shorter waves.'],
  ['a','The father proved it’s a particle. The son proved it’s a wave.'],
  ['v','Family arguments are a physics tradition.']]},
 {img:'../../../assets/art/ch7/p44.jpg',alt:'Split portrait around 1926: on the left Erwin Schrödinger, with round glasses and swept-back hair, writing a long wave equation in a notebook at a mountain chalet window; on the right a very young Werner Heisenberg, fair-haired and boyish, filling a large grid of numbers like a crossword on a sheet of paper',lines:[
  ['v','1926. Schrödinger writes one equation for the electron’s wave in any force field. It gives Bohr’s levels and, finally, how bright each line is.'],
  ['v','At the same time Heisenberg, about 24, does it with grids of numbers called matrices, where A times B is not B times A. Like Douglas Malcolm and Malcolm Douglas: different people.'],
  ['a','Two different maths.'],
  ['v','Same answers. They turned out to be the same theory in two outfits.']]},
 {img:'../../../assets/art/ch7/p45.jpg',alt:'A cyan hologram of an ideal microscope aimed at a single electron: with a long red wave the electron appears as a big blurry smudge; with a short violet wave the electron is sharp but gets knocked flying off-screen; Avram holds one hand up for each, confident',lines:[
  ['v','Heisenberg’s question: what can you actually measure? To see an electron, you have to hit it with light.'],
  ['v','Long waves blur it: you don’t know where it is. Short waves pin it down, but each packet kicks it hard: now you don’t know how fast it’s going.'],
  ['a','So I’ll use gentle light AND sharp light. Both at once. Problem solved.'],
  ['v','LEDGER: AVRAM, FOURTEEN. Gentle and sharp are the same knob. Turn one way, you lose the other. Position times speed-blur can’t go below a limit.'],
  ['a','Even with a perfect microscope?'],
  ['v','Especially with a perfect one. That’s the point.']]},
 {img:'../../../assets/art/ch7/p46.jpg',alt:'The hangar door just sliding shut, a blur of Vera’s jacket vanishing through the gap; Avram at his bench writing on a notepad with great concentration, a little too late; a small cyan readout above the door shows a fading arrow',lines:[
  ['v','Demonstration. Where am I, and how fast am I leaving?'],
  ['n','(THE DOOR CLOSES.)'],
  ['a','Position: the door. Speed: … she’s gone.'],
  ['n','UNCERTAINTY: DEMONSTRATED. VERA: UNAVAILABLE FOR COMMENT.']]},
 {img:'../../../assets/art/ch7/p47.jpg',alt:'The hangar: the translucent cyan-sepia Geo hologram beside the hologram table, which projects a box hanging from a spring scale with a pointer against a vertical ruler, a small clock on the side and a shutter; two tiny hologram figures stand on either side, one with wild hair, one tall and gentle; Vera, back, pushes her tablet across to Avram',lines:[
  ['n','FIELD NOTE FROM GAMOW. BRUSSELS, 1930.'],
  ['g','The sixth Solvay Congress. Einstein proposed a box full of light, with a clock that opens a shutter at an exact moment. Weigh the box before and after: you know the energy that left, through his own E equals m c squared, and the exact time. Both sharp.'],
  ['g','Bohr did not sleep that night. In the morning he answered with Einstein’s own relativity: weighing the box moves it up and down in gravity, and a clock moved in gravity changes its rate. The blur comes back, exactly the size Heisenberg said.'],
  ['a','He beat Einstein with Einstein.'],
  ['v','And Einstein agreed the maths held together. He just never accepted it. He lost the argument and kept the opinion.']]},
 {img:'../../../assets/art/ch7/p48.jpg',alt:'The suit’s back pack beside the level chip, a second small silver module glowing with a soft cloudy cyan pattern instead of sharp lines; a hologram above shows a fuzzy band in place of a thin orbit line; Avram looks at the fuzz; Vera has returned and leans in the doorway',lines:[
  ['n','PROBABILITY ENGINE Mk I: READY TO INSTALL.'],
  ['v','Electrons don’t have sharp paths. They have bands of probability, set by the wave. In a TV tube the band is thinner than the beam; inside an atom it’s as wide as the orbit. There is no orbit.'],
  ['a','Is it only us that can’t measure it, or is it really fuzzy?'],
  ['v','Really fuzzy. For a speck of dust, Gamow says, it’s about thirty micrometres a century. For an electron, it’s everything. Toy: try to beat it.']]}
];
```
Image prompts (sheets L7, L8, H4; section 7):
- **p41** (historical): Paris 1924; Prince Louis de Broglie, 32, slim, elegant, long thoughtful face, neatly combed dark hair, in a wood-panelled library holding a thesis manuscript; shelves of old history books.
- **p42** (lab): cyan hologram of three orbits with 1, 2, 3 waves fitting smoothly; a fourth ring with a mismatched wave glowing red and fading; Avram tracing a wave.
- **p43** (historical): American lab c. 1927; Clinton Davisson and Lester Germer, shirtsleeves and ties, adjusting a glass vacuum apparatus with a small electron gun aimed at a nickel crystal, a detector arm on a curved track; a chart with one sharp peak on the wall (no text).
- **p44** (historical): split portrait c. 1926; left, Erwin Schrödinger, round glasses, swept-back hair, writing in a notebook at a mountain chalet window; right, very young Werner Heisenberg, fair-haired, boyish, filling a large grid of numbers like a crossword (no legible digits).
- **p45** (lab): cyan hologram ideal microscope on a single electron: long red wave → big blurry smudge; short violet wave → sharp electron knocked flying; Avram holding one hand up for each, confident.
- **p46** (lab): the hangar door just sliding shut, a blur of Vera's jacket vanishing; Avram at his bench writing on a notepad, too late; a fading cyan arrow above the door.
- **p47** (lab, Geo model ref): translucent Geo hologram beside the table projecting a box hanging from a spring scale with a pointer against a vertical ruler, a small clock and a shutter; two tiny hologram figures either side (one wild-haired, one tall and gentle); Vera pushing her tablet across to Avram.
- **p48** (lab): the suit's back pack beside the level chip, a second small silver module glowing with a soft cloudy cyan pattern; above it a fuzzy band hologram instead of a thin orbit line; Avram looking at the fuzz; Vera back, leaning in the doorway.

### VII.6 TOY: "Heisenberg Microscope" (`toys.js`, root `#micro-root`)
Toy `<h2>`: **Toy: Heisenberg Microscope**. Lead: *One electron, one ideal microscope, one knob: the light's wavelength. Pin the electron down without kicking it too hard. Then try a tighter spec, and find the place on the map nobody can reach.*
**Physics (toy, Gamow's form).** Position blur `Δx ≈ λ`; speed blur `Δv ≈ h/(m·λ)`; for an electron `h/m = 7.3×10⁻⁴ m²/s`, so `Δx·Δv ≈ 7.3×10⁻⁴` whatever λ. Wavelength slider 0.05–5 nm (log).
- **M1 "Within Spec".** Need Δx ≤ 0.5 nm AND Δv ≤ 2.0×10⁶ m/s. Window: **λ = 0.37–0.50 nm**. Pass inside it.
- **M2 "Tighter Spec".** Need Δx ≤ 0.2 nm AND Δv ≤ 2.0×10⁶ m/s. No λ works (0.2 nm gives 3.6×10⁶). The map shows the explored region; pass by pressing `IMPOSSIBLE` after trying ≥ 3 wavelengths, and the forbidden zone shades in.
- **M3 "The Constant".** Measure Δx and Δv at three different λ; type their product: **7.3×10⁻⁴ m²/s** (±10%).
**Win** (sets `subs[6]`): M1–M3. Stars: 1 + (M2 called in ≤ 4 tries) + (M3 first time).
**On-screen text.** Readout `λ {l} nm · WHERE ±{dx} nm · SPEED ±{dv} m/s`. M1 pass `In spec. Barely: there's not much room.`. M2 pass `Forbidden zone confirmed. Not a bad microscope: a law.`. M3 pass `Where × speed ≈ {p}. Same every time.`. Win `PROBABILITY ENGINE Mk I ONLINE.`
**Vera lines.** M2 still sliding after 6 tries: "There's no secret setting. That's the discovery." · M1 at 0.1 nm: "Sharp. And your electron's in the next room." · Win: "You can't beat it. Neither could Einstein."
**Difficulty.** Easier: M1 window widened (Δv ≤ 3×10⁶). Harder: a proton mode (h/m 1,840× smaller), find its window for a 0.01 nm spec.
**SVG (900x420).** Left: a microscope cone over an electron, the light wave drawn at the chosen λ; the electron drawn as a blur of size Δx with a kick arrow sized by Δv. Right: a log–log map (Δx across, Δv up) with the spec box, the player's points and, after M2, a shaded hyperbolic forbidden zone.
**Hook.** `window.PW_MICRO={mission:()=>m, wave(nm)->{dx,dv}, impossible()->{pass}, product(p)->{pass}}`.
**Drummer's tie-in.** *A very short note has no clear pitch; a clear pitch needs a long note. You can't have a pitch that's both perfectly sharp and perfectly short. Same maths.*

### VII.6 FIELD TEST: "Narrow vs Wide Slit" (BUDGET BUILD) · optional
**Scenario.** *Shape a slow electron beam to hit the smallest possible spot on a screen one metre away. A narrower slit starts the beam smaller but spreads it more. Find the best slit, then tell the client which target sizes are impossible.*
**One level up.** Toy: one particle, a trade-off by hand. Here the player optimises a real-world design against the same law and turns the optimum into a hard engineering limit.
**Physics (toy, BONUS formula).** Spread angle ≈ λ/w. Spot `s(w) = w + 2Lλ/w`, L = 1 m, **λ = 0.5 nm** (a slow electron beam). Best slit **w* = √(2Lλ) ≈ 31.6 µm**, smallest spot **s_min = 2w* ≈ 63 µm**. Client targets: 100 µm (possible), 50 µm (**impossible**).
**Inputs.** Slit width slider 5–200 µm (log, fine ring) with a live spot; `LOCK DESIGN`; then two target cards with `POSSIBLE / IMPOSSIBLE`.
**Stars.** ★ w within ±10% of 31.6 µm · ★ spot ≤ 66 µm · ★ both target calls right.
**Text.** `Slit {w} µm → spot {s} µm.` / `Locked.` / `Target {t} µm: {call}. {verdict}`. Final `Design filed. The smallest spot is set by physics, not budget.`
**Vera.** Start: "Narrower isn't always smaller." · 50 µm called POSSIBLE: "Your best was {s}. No money buys the rest." · 3 stars: "Clients hate hearing 'impossible'. You said it with numbers. Good."

### VII.6 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.6 · Waves, Odds and the Ghost Orbit</h2>
<div class="patch">
 <div class="pn"><h3>v7.15 — DE BROGLIE: MATTER HAS WAVES (1924)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Every particle has a wave; wavelength = h ÷ momentum. Allowed orbits = whole numbers of waves.</li>
  <li><span class="tag note">CALLBACK</span>Newton vs Huygens (Chapter III): it was both.</li>
  <li><span class="tag new">CONFIRMED</span>1927: electrons diffract (Davisson and Germer; G. P. Thomson, J. J.'s son).</li></ul></div>
 <div class="pn"><h3>v7.16 — SCHRÖDINGER AND HEISENBERG: TWO ROUTES, ONE THEORY (1926)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A wave equation for any force (Schrödinger); matrices where AB ≠ BA (Heisenberg). Same results. Line brightness: fixed.</li></ul></div>
 <div class="pn"><h3>v7.17 — UNCERTAINTY</h3><ul>
  <li><span class="tag new">FEATURE, NOT A BUG</span>Position blur × speed blur ≥ h ÷ mass. Not bad instruments: no sharp path exists. Orbits → probability bands.</li>
  <li><span class="tag note">SOLVAY 1930</span>Einstein's box vs Bohr's sleepless night. Bohr 1, Einstein 0 (appeal pending, forever).</li>
  <li><span class="tag note">LEDGER</span><b>Avram 14</b> (gentle light and sharp light at once). Vera 1. Avram Effect log: 1.</li>
  <li><span class="tag new">INSTALLED</span>PROBABILITY ENGINE Mk I. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VII.7: holes in nothing.</li></ul></div>
</div>
```
Part card: `PROBABILITY ENGINE Mk I` · online `Probability Engine Mk I installed. Thinks in bands, not paths.` · offline `Get within spec, find the forbidden zone and measure the constant to bring this part online.`

### VII.6 LAB ARCHIVE records (unlock `subs[6]`)
```js
 solvay1930:{type:'RIVALRY FILE',title:'Einstein vs Bohr, Brussels 1930',sub:'Chapter VII · the box, the night, the answer',panels:[
  {img:'../assets/art/ch7/a5.jpg',alt:'Brussels, autumn 1930: Albert Einstein, about 51, with greying bushy hair, and Niels Bohr, tall, in long coats, walk side by side down a leafy street outside a conference hotel, deep in argument, Einstein gesturing with a pipe, Bohr bent forward listening; other delegates follow at a distance',lines:[
   ['n','RIVALRY FILE. ROUND SIX.'],
   ['v','Quick version. Einstein: a box of light, a clock-driven shutter, a scale. Know the time the light left and its energy, both exactly. Uncertainty broken.'],
   ['v','Bohr: to weigh the box it must move in gravity. A clock moved in gravity runs at a changed rate, Einstein’s own result. Exactly enough blur returns.'],
   ['a','Bohr wins.'],
   ['v','On points. Einstein agreed there was no contradiction and kept hoping for a deeper, sharper theory for the rest of his life.']]},
  {img:'../assets/art/ch7/p47.jpg',alt:'The Geo hologram with the box-on-a-spring hologram',lines:[
   ['g','I later built Bohr’s imaginary apparatus in wood and metal, for lectures. It is much more convincing when you can touch it.'],
   ['n','FILED. RESULT: BOHR 1, EINSTEIN 0. APPEAL: PENDING (INDEFINITELY).']]}]},
 matrixAB:{type:'HOLO-RECORD',title:'Matrix mechanics: AB is not BA',sub:'Chapter VII · order matters',panels:[
  {img:'../assets/art/ch7/p44.jpg',alt:'Schrödinger with his notebook and young Heisenberg with his grid of numbers',lines:[
   ['n','HOLO-RECORD. HEISENBERG’S GRIDS.'],
   ['v','Heisenberg replaced each quantity with a grid of numbers. Multiply two grids in one order and you get a different answer than the other order.'],
   ['v','Gamow’s example: Douglas Malcolm and Malcolm Douglas. Same two names, two different people.'],
   ['a','Socks then shoes isn’t shoes then socks.'],
   ['v','Better example. Position-then-momentum minus momentum-then-position isn’t zero: it’s Planck’s h, times that strange i from Chapter VI. That’s uncertainty, in one line.'],
   ['n','FILED.']]}]},
```
`R` rows: `[7,'RIVALRY FILE','Einstein vs Bohr, Brussels 1930','The box, the night, the answer.','solvay1930',6],` `[7,'HOLO-RECORD','Matrix mechanics: AB is not BA','Order matters.','matrixAB',6],`
Image prompt **a5** (historical, sheet H6, Einstein model ref `tools/sheets/ch6-H0/einstein-model.jpg` at ~51): Brussels, autumn 1930; Einstein, greying bushy hair, and Niels Bohr, tall, both in long coats, walking down a leafy street outside a conference hotel deep in argument, Einstein gesturing with a pipe, Bohr bent forward listening; delegates following at a distance.

### VII.6 BUILD PROMPT
1. `chapters/ch7/f6/`: `index.html` (title `Holo-file VII.6 — Waves, Odds and the Ghost Orbit`), `f6.css`, `f6.js` (`CH7_F6_STORY`, `subs[6]`), `story.js`, `toys.js` (hook `PW_MICRO`), `field.js` (hook `PW_FT76={slit(um)->{spot},lock(),call(t,'yes'|'no'),file()->{right},stars:()=>s}`).
2. Art `p41..p48`, archive `a5` (+ reuse `p44`, `p47`).
3. Store: `sub(7,6)`, `best(7,'toy',6,s)`, `best(7,'ft',6,s)`.
4. iPad test: log sliders have fine rings and typed input; the log–log map labels don't collide at 834 px; the forbidden zone shades smoothly; p46's door gag works with reduced motion (static frames); stars; reload; offline.

---
## VII.7 "Holes in Nothing" (f7) · STRETCH · FINALE · Part: TRACK CAMERA Mk I · patches v7.18 to v7.20
Header small line: `HOLO-FILE VII.7 · STRETCH · ANTIMATTER`. Story `<h2>`: **The bubble in the sea**. Picker hook: *A silent engineer writes the electron's equation and finds particles that move toward you when you push them. His fix: empty space is a full ocean, and a bubble in it is a new particle. Then someone photographs one.*
Sources: notes "Holes in Nothing", "Antimatter", "Quantum Statistics" (Archive only). **Smile: YES, a half-smile (p55; 7 in 32).** Ledger unchanged (ends Avram 14, Vera 1). Avram Effect log → 2 (p55). **The duck appears here (p52).** Gamow cameo (p50). `#chapter-done` on this page.
**Stretch audit v2 (2026-12-11):** complete (nine panels, three missions with a timer, FT, notes, four records). Fixed: the **Field Test "goes to" three-way choice was multiple choice**; replaced by a three-box numeric energy ledger.

### VII.7 STORY (`chapters/ch7/f7/story.js`)
```js
/* Holo-file VII.7 "Holes in Nothing" (STRETCH, finale): STORY. Facts: ch7 notes, Dirac's biography and remarks (firsthand), the relativistic electron equation, donkey electrons, the negative-energy sea, positrons (Anderson), pair creation and annihilation, antiprotons 1955, antineutrons 1956, the antimatter-galaxy question (paraphrased). Speaker g = Geo hologram. Art: assets/art/ch7/p49..p55.jpg */
window.CH7_F7_STORY=[
 {img:'../../../assets/art/ch7/p49.jpg',alt:'Cambridge around 1930: Paul Dirac, a thin, quiet young man with dark hair, in a plain dark suit, stands alone at a blackboard covered in neat symbols, chalk in hand, looking at it without expression; a tidy, almost empty room',lines:[
  ['n','CAMBRIDGE. PAUL DIRAC.'],
  ['v','Trained as an electrical engineer, couldn’t find a job, got a research place at Cambridge. Less than ten years later, a Nobel Prize.'],
  ['v','He preferred working alone, said little, and when he did speak it was usually exact and short.'],
  ['a','So, like you.'],
  ['v','I say more than he did.']]},
 {img:'../../../assets/art/ch7/p50.jpg',alt:'The hangar: the translucent cyan-sepia Geo hologram, laughing, beside a small hologram of a lecture hall where a thin speaker stands silent at a blackboard while a man in the audience holds up a hand; Avram grins; Vera has one eyebrow raised in approval',lines:[
  ['n','FIELD NOTE FROM GAMOW.'],
  ['g','At a conference, a colleague’s long calculation ended with a minus sign. Dirac said the manuscript had a plus. Copying mistake, said the speaker. Dirac: then an odd number of mistakes. One, three, five…'],
  ['g','At a lecture, a professor said: I don’t understand how you derived that formula. Dirac said: that is a statement, not a question. Next question, please.'],
  ['a','Savage.'],
  ['v','Accurate. There’s a difference.']]},
 {img:'../../../assets/art/ch7/p51.jpg',alt:'A comic cyan hologram: Avram pushes a small glowing ball labelled only by a donkey-ear shape away from him, and it rolls toward him instead; nearby a normal glowing ball flees from a donkey-eared ball that chases it in an endless loop; Avram looks betrayed',lines:[
  ['v','Dirac’s equation for the electron, with relativity built in, works beautifully. With one catch: it also allows electrons with negative energy, and negative mass.'],
  ['v','Gamow calls them donkey electrons. Push one and it moves toward you. Put one next to a normal electron: the normal one runs, the donkey chases, forever.'],
  ['a','That’s the worst particle I’ve ever met.'],
  ['v','Worse: a normal electron could drop into those states, giving off light forever. Every atom would fall apart.']]},
 {img:'../../../assets/art/ch7/p52.jpg',alt:'A cyan hologram of a deep calm ocean filling the hologram table, packed with faint glowing particles; a single silvery bubble rises through it; on the surface floats exactly one small yellow rubber duck, peering down at the bubble; a little cartoon deep-sea fish looks up at the bubble too; Vera points at the bubble, Avram at the duck',lines:[
  ['v','Dirac’s fix: all those negative states are already full. Empty space is an ocean packed with donkey electrons. Pauli’s rule means nothing can fall in. We just can’t notice the ocean, like a deep-sea fish can’t notice water.'],
  ['v','Knock one out and you leave a bubble. A missing negative charge looks positive. A missing negative mass looks positive. A bubble looks like a particle.'],
  ['a','The duck can see it.'],
  ['v','The duck is not a peer reviewer. Dirac hoped the bubble was the proton. But the maths said it must weigh exactly as much as an electron.']]},
 {img:'../../../assets/art/ch7/p53.jpg',alt:'Pasadena, early 1930s: Carl Anderson, a young American physicist with slicked hair, stands beside a cloud chamber set inside a large electromagnet, holding up a glass photographic plate to the light that shows thin curling tracks, some curving left and some right',lines:[
  ['n','PASADENA. CARL ANDERSON.'],
  ['v','Anderson put a cloud chamber inside a strong magnet and photographed cosmic rays. The tracks of electrons curl one way.'],
  ['v','Half of them curled the other way. Same mass as an electron. Positive charge.'],
  ['a','The bubble.'],
  ['v','The positron. Dirac’s hole in nothing, photographed.']]},
 {img:'../../../assets/art/ch7/p54.jpg',alt:'A cyan hologram: a single gamma-ray zigzag near a nucleus splits into a V of two tracks curling in opposite directions; elsewhere an electron and a positron meet and vanish in a flash of two gamma rays; far off, a hologram of a spiral galaxy with a question-mark-shaped swirl of dust (no text); Avram watches the galaxy',lines:[
  ['v','Light with enough energy can turn into an electron and a positron. When they meet again, they vanish back into light. Chapter VI: E equals m c squared, both ways.'],
  ['v','In 1955 the Berkeley accelerator made antiprotons: about one every six minutes of running. In 1956, antineutrons.'],
  ['a','So you could build anti-atoms. An anti-planet.'],
  ['v','Nothing forbids it. Our galaxy probably isn’t mixed, or we’d see the glow. But is some far galaxy, maybe Andromeda, made of antimatter? Open case.']]},
 {img:'../../../assets/art/ch7/p55.jpg',alt:'Evening in the hangar: the suit standing with a small silver camera module on the side of the helmet glowing cyan, the right gauntlet sensor, shoulder radar, arm photocell panels and back-pack chips all softly lit; the chest plain red and silver; a tiny warning light on the workbench blinks as Avram leans on it; Vera beside him with a half-smile, looking at the suit, not at him; through the open door a faint galaxy overhead',lines:[
  ['n','TRACK CAMERA Mk I: READY TO INSTALL. IMAGING SUITE + QUANTUM CHIPS: COMPLETE.'],
  ['v','A helmet camera that reads particle tracks: which way they curl, what they are, where they came from.'],
  ['n','(A WARNING LIGHT BLINKS ON THE BENCH. AVRAM EFFECT LOG: TWO.)'],
  ['a','That wasn’t me. Okay, that was me.'],
  ['v','You learned to see things nobody can see this chapter. Electrons, nuclei, packets, bubbles.'],
  ['a','And the nucleus? Rutherford found it, and we never looked inside.'],
  ['v','(A half-smile, at the suit, not at him.) Next chapter. We open it.']]}
];
```
Image prompts (sheets L9, L10, H5; section 7):
- **p49** (historical): Cambridge c. 1930; Paul Dirac, thin, quiet, dark hair, plain dark suit, alone at a blackboard of neat symbols (no legible text), chalk in hand, expressionless; a tidy, almost empty room.
- **p50** (lab, Geo model ref): translucent Geo hologram, laughing, beside a small hologram lecture hall: a thin speaker silent at a blackboard, an audience member with his hand up; Avram grinning; Vera one eyebrow raised in approval.
- **p51** (lab, comic): cyan hologram: Avram pushing a small glowing ball with donkey-ear shapes away and it rolls toward him; nearby a normal ball fleeing a donkey-eared ball chasing it in a loop; Avram looking betrayed.
- **p52** (lab, THE DUCK): cyan hologram of a deep calm ocean on the table, packed with faint glowing particles, a single silvery bubble rising; on the surface exactly one small yellow rubber duck peering down; a little cartoon deep-sea fish looking up; Vera pointing at the bubble, Avram at the duck.
- **p53** (historical): Pasadena early 1930s; Carl Anderson, young, slicked hair, beside a cloud chamber inside a large electromagnet, holding a glass plate to the light with thin tracks curling left and right.
- **p54** (lab): cyan hologram: a gamma zigzag near a nucleus splitting into a V of two oppositely curling tracks; elsewhere an electron and positron meeting and vanishing into two gamma rays; far off a spiral galaxy hologram with a swirl of dust; Avram watching the galaxy.
- **p55** (lab, FINALE): evening hangar; the suit with a small silver camera module on the helmet side glowing cyan, plus gauntlet sensor, shoulder radar, arm photocell panels and back-pack chips softly lit; the chest plain red and silver; a tiny warning light blinking on the workbench as Avram leans on it; Vera beside him with a rare half-smile, looking at the suit; a faint galaxy through the open door.

### VII.7 TOY: "Track Reader" (`toys.js`, root `#track-root`)
Toy `<h2>`: **Toy: Track Reader**. Lead: *Ten cloud-chamber photographs, three minutes. Each track curls in the magnet. Calibration photo first: here's an electron. Then label every track, and find the moments where light turned into a pair.*
**Physics.** Magnet field into the screen (shown on the calibration card). Particles enter from the bottom. **Negative curls right, positive curls left**; same curl tightness at the same energy for electron and positron (same mass); heavier particles (protons) barely curl. A pair event: one gamma (no track: dashed for the player in Easy) becomes a V of two tracks curling in opposite directions.
- **M1 "Label the Tracks".** Photos 1–5: tap each track and choose ELECTRON / POSITRON / PROTON. Pass at ≥ 90% right.
- **M2 "Find the Pairs".** Photos 6–10 contain 4 pair events among crossing and faint tracks. Tap each V vertex. Pass at 4/4 with ≤ 1 false tap.
- **M3 "Which Way In?".** One tricky photo: a track that enters from the TOP. Label it (it's a positron curling right, because it's going the other way). Pass on the right label.
- **Constraint.** 3:00 for all ten photos (pausable on iPad only via the app's pause, not by leaving the tab).
**Win** (sets `subs[7]`): M1–M3. Stars: 1 + (≥ 60 s left) + (M2 with no false taps).
**On-screen text.** Readout `PHOTO {k}/10 · {t} left · {n} labelled`. Right `Correct: curls {dir}, {kind}.`. Pair `Pair found: light → electron + positron.`. M3 pass `Direction matters: the same curl means the opposite charge if it's coming the other way.`. Win `TRACK CAMERA Mk I ONLINE.`
**Vera lines.** M3 wrong: "Which end did it start from? The drops are thicker where it slowed." · Time low: "Anderson had all night. You don't." · Win: "You just discovered antimatter. Again. Still counts."
**Difficulty.** Easier: 5:00, gamma paths drawn dashed. Harder: 2:00, a mixed photo with a proton track.
**SVG (900x420).** A dark photo frame with thin white curling tracks (generated procedurally from seeds), a field-direction badge, a calibration inset; tap targets along each track (invisible 44 px bands).
**Hook.** `window.PW_TRACK={mission:()=>m, photo(k), label(track,kind)->{ok}, vertex(x,y)->{ok}, timeLeft:()=>s, seed(n)}`.
**Drummer's tie-in.** *Reading a drum chart: same notes, opposite stickings, and you can tell which hand played them by which way the accents lean.*

### VII.7 FIELD TEST: "Energy Budget" (BUDGET BUILD) · optional
**Scenario.** *The lab wants to make electron-positron pairs from light. Pick a gamma source that can actually do it, and say where the leftover energy goes. Then the reverse: power a 10-watt lamp for one minute with annihilations. How many pairs?*
**One level up.** The story said "enough energy". Here the player computes the threshold, rejects a source that can't reach it, accounts for every MeV, and runs E = mc² backwards to a count.
**Physics.** Electron rest energy 0.511 MeV → pair threshold **1.022 MeV** (needs a nucleus nearby to balance momentum; noted, not computed). Sources (BONUS, NOT IN THE BOOK): A 0.662 MeV (**can't**), B 1.33 MeV (**yes, extra 0.31 MeV**, shared as the pair's motion), C 2.61 MeV (**yes, extra 1.59 MeV**). Lamp: 10 W × 60 s = 600 J; one annihilation = 1.022 MeV = 1.64×10⁻¹³ J → **≈ 3.7×10¹⁵ pairs**.
**Inputs (v2, no multiple choice).** Source picker with `TEST`; then an **energy ledger of three numeric boxes**: `rest-mass cost` (MeV), `motion of the pair` (MeV) and `unaccounted` (MeV). A gauge reads `source − (rest + motion + unaccounted)` and shows BALANCED only when it is zero. Correct: rest **1.022**, motion = source − 1.022 (B 0.31, C 1.59), unaccounted **0.00**. Source A can never balance (the gauge shows −0.36 MeV: the player reads that deficit and rejects it). Then pairs (mantissa + exponent).
**Stars.** ★ a valid source and A rejected after reading its deficit · ★ ledger balanced with motion ±0.02 MeV and unaccounted 0.00 · ★ pair count within 10%.
**Text.** `Source {k}: {e} MeV. {verdict}` / `Lamp: {n} pairs per minute.`. Final `Budget balanced: mass to light, light to mass, nothing lost.`
**Vera.** Start: "Two electrons' worth of energy, minimum. Not one." · Source A: "Two-thirds of what you need. Light doesn't do instalments." · 3 stars: "Every MeV accounted for. The auditors in VI.3 would approve."

### VII.7 PATCH NOTES
```html
<h2 class="hd">Patch notes · VII.7 · Holes in Nothing</h2>
<div class="patch">
 <div class="pn"><h3>v7.18 — DIRAC: THE RELATIVISTIC ELECTRON</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>An electron equation with relativity built in (electron spin comes out free).</li>
  <li><span class="tag dep">KNOWN ISSUE</span>Negative-energy "donkey" electrons. Patch: empty space is a full sea of them; a hole = a positive particle.</li></ul></div>
 <div class="pn"><h3>v7.19 — ANDERSON: THE POSITRON IS REAL</h3><ul>
  <li><span class="tag new">CONFIRMED</span>Cloud chamber in a magnet: tracks curling both ways, same mass. Light → pair; pair → light (E = mc², VI.3).</li>
  <li><span class="tag note">LATER PATCH</span>The infinite sea is no longer needed: positrons are simply holes in empty space.</li></ul></div>
 <div class="pn"><h3>v7.20 — ANTIPROTON (1955) AND ANTINEUTRON (1956)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Berkeley's accelerator: antiprotons, about one every six minutes of beam. Then antineutrons.</li>
  <li><span class="tag note">OPEN CASE</span>Is the universe all one kind? Is a far galaxy made of antimatter?</li>
  <li><span class="tag note">LEDGER</span>Avram 14. Vera 1. Avram Effect log: 2.</li>
  <li><span class="tag new">INSTALLED</span>TRACK CAMERA Mk I: helmet-side camera. Win the toy to bring it online.</li>
  <li><span class="tag note">SYSTEMS</span><b>IMAGING SUITE + QUANTUM CHIPS ONLINE.</b></li>
  <li><span class="tag note">NEXT</span>Chapter VIII: inside the nucleus. It starts with a drawer and a week of rain.</li></ul></div>
</div>
```
Part card: `TRACK CAMERA Mk I` · online `Track Camera Mk I installed. IMAGING SUITE + QUANTUM CHIPS ONLINE.` · offline `Label the tracks, find the pairs and read the backwards one to bring this part online.`

### VII.7 LAB ARCHIVE records (unlock `subs[7]`; STRETCH cut → `subs[6]`)
```js
 diracBits:{type:'FIELD NOTE FROM GAMOW',title:'Dirac: three bits',sub:'Chapter VII · minus signs, statements and knitting',panels:[
  {img:'../assets/art/ch7/a6.jpg',alt:'A comfortable 1930s sitting room in Göttingen: Paul Dirac sits very still on a sofa watching a smiling professor’s wife knitting with two long needles and a ball of wool; on a side table a sheet of paper covered in scribbles',lines:[
   ['n','FIELD NOTE FROM GAMOW.'],
   ['g','In Göttingen we played a game: write every number from 1 to 100 using only four 2s and any mathematics you like. One is two over two; three is two times two minus two over two.'],
   ['g','Dirac ended the game. He found a single formula, logs of square roots of square roots of two, that gives any number you want.'],
   ['g','He once sat watching a professor’s wife knit, went away, and worked out the geometry of how the needles must move. He was disappointed to learn that knitters had known both ways of doing it for centuries.'],
   ['a','He reinvented knitting.'],
   ['v','From first principles. Respect.'],
   ['n','FILED. LEGEND STAMP: CONFIRMED (TOLD BY THE AUTHOR).']]}]},
 donkey:{type:'HOLO-RECORD',title:'Donkey electrons',sub:'Chapter VII · Gamow’s name for negative mass',panels:[
  {img:'../assets/art/ch7/p51.jpg',alt:'The donkey-eared ball rolling toward Avram',lines:[
   ['n','HOLO-RECORD.'],
   ['v','Negative mass means negative motion energy. A normal electron and a donkey electron chasing each other: one gains energy, the other loses the same. Total: zero. Physics allows it, which is the scary part.']]},
  {img:'../assets/art/ch7/p52.jpg',alt:'The Dirac-sea hologram with the bubble and the duck',lines:[
   ['v','Dirac filled the sea so nothing could fall in. Gamow’s deep-sea fish sees bubbles from a sunken ship rising, and decides they have negative weight. The bubble is the positron.'],
   ['a','And the duck?'],
   ['v','Not in the book.'],
   ['n','FILED.']]}]},
 andromeda:{type:'OPEN CASE',title:'Is Andromeda made of antimatter?',sub:'Chapter VII · one kind, or two?',panels:[
  {img:'../assets/art/ch7/a7.jpg',alt:'A large cyan hologram of the Andromeda galaxy turning slowly above the hologram table, half tinted normal cyan and half a faint mirrored violet; Avram and Vera stand on either side looking up; a dim warning glow where the two halves meet',lines:[
   ['n','OPEN CASE.'],
   ['v','Anti-atoms would behave exactly like atoms. A rock made of antimatter would look like any rock, until it touched a normal one.'],
   ['v','Our galaxy is probably all one kind; if gas of both kinds met, we’d see the glow of annihilation. But a galaxy millions of light years away? Gamow says light alone can’t tell us.'],
   ['a','So there could be an anti-Avram out there.'],
   ['v','Don’t shake hands. And why the universe chose one kind, and how they’d be kept apart: Gamow leaves that to future generations.'],
   ['n','STATUS: OPEN.']]}]},
 quantumStats:{type:'HOLO-RECORD',title:'Quantum statistics',sub:'Chapter VII · two ways to fill the seats',panels:[
  {img:'../assets/art/ch7/p39.jpg',alt:'The shell-seats hologram from VII.5',lines:[
   ['n','HOLO-RECORD.'],
   ['v','In a box, even a gas’s energies come in steps. Then it matters how particles share the steps.'],
   ['v','Particles that obey Pauli’s rule, like electrons, fill steps two at a time: Fermi-Dirac statistics. Particles that don’t can pile into the same step: Bose-Einstein statistics.'],
   ['a','When does it matter?'],
   ['v','Electrons in metals, white dwarf stars, and gases near absolute zero. For ordinary air, both look like Chapter IV’s old rules.'],
   ['v','Gamow jokes that it all becomes crystal clear after about six years of study.'],
   ['n','FILED.']]}]},
```
`R` rows: `[7,'FIELD NOTE FROM GAMOW','Dirac: three bits','Minus signs, statements and knitting.','diracBits',7],` `[7,'HOLO-RECORD','Donkey electrons','Push one, it comes toward you.','donkey',7],` `[7,'OPEN CASE','Is Andromeda made of antimatter?','One kind, or two?','andromeda',7],` `[7,'HOLO-RECORD','Quantum statistics','Two ways to fill the seats.','quantumStats',7],`
Image prompts: **a6** (historical, sheet H6): a comfortable 1930s Göttingen sitting room; Paul Dirac very still on a sofa watching a smiling professor's wife knitting with two long needles; a side table with a sheet of paper covered in loose scribbles (no legible text or digits). **a7** (lab, sheet L10): large cyan hologram of the Andromeda galaxy turning above the table, half normal cyan, half faint mirrored violet; Avram and Vera either side looking up; a dim glow where the halves meet.

### VII.7 BUILD PROMPT
1. `chapters/ch7/f7/`: `index.html` (title `Holo-file VII.7 — Holes in Nothing`, STRETCH chip, `#chapter-done`), `f7.css`, `f7.js` (`CH7_F7_STORY`, `subs[7]`; on chapter complete show `IMAGING SUITE + QUANTUM CHIPS ONLINE` and the hub link), `story.js`, `toys.js` (hook `PW_TRACK`), `field.js` (hook `PW_FT77={source(k)->{ok,deficit},rest(MeV),motion(MeV),unaccounted(MeV),pairs(n),file()->{right},stars:()=>s}`).
2. Art `p49..p55`, archive `a6`, `a7` (+ reuse `p39`, `p51`, `p52`).
3. Store: `sub(7,7)`, `best(7,'toy',7,s)`, `best(7,'ft',7,s)`.
4. iPad test: the 3:00 timer uses `performance.now()` and pauses on `visibilitychange`; track tap bands don't overlap ambiguously (nearest-track wins); `#chapter-done` only when REQ[7] is met; stars; reload; offline.

---
## 6. CHAPTER-LEVEL BUILD PROMPT

### 6.0 Steps
1. **`assets/js/chapters.js`**, Chapter VII row:
```js
 {n:7,roman:'VII',part:'Imaging Suite · Quantum Chips',people:'Thomson · Rutherford · Planck · Bohr · Heisenberg · Dirac',status:'open',icon:'atom',zone:'helmet',subs:7},
```
   Add an `atom` icon if the hub lacks one (a dot with two crossed ellipses). Zone `helmet` (imager, camera); if the hub's zone list has no `helmet`, use the nearest head zone and log it. Status `open` only when this chapter ships; Chapter VIII stays locked.
2. **`store.js`**: `REQ` gains `7:[1,2,3,4,5,6,7]` (STRETCH cut: `7:[1,3,4,5,6]`). Re-run the Chapter I–VI completion checks.
3. **`chapters/ch7/index.html`** (copy Chapter VI's picker), title `File VII — The Law of Quantum`, two system badges (Imaging Suite · Quantum Chips), STRETCH chips on cards 2 and 7, SUBS:
```js
const SUBS=[
 {n:1,t:'The Particle in the Tube',who:'Crookes · Perrin · Lenard · J. J. Thomson',q:'A glowing tube, a beam that casts shadows, and a Cambridge professor who bends it two ways at once. Out falls the first piece of an atom.',href:'f1/index.html',img:'../../assets/art/ch7/p6.jpg',state:'play'},
 {n:2,t:'Rays That Shouldn’t Exist',who:'Röntgen · Laue · the Braggs · Aston',q:'A screen glows through black paper. A crystal becomes a ruler for the invisible, and chlorine turns out to be two things pretending to be one.',href:'f2/index.html',img:'../../assets/art/ch7/p10.jpg',state:'play',stretch:true},
 {n:3,t:'Shooting Gallery',who:'Rutherford · Geiger · Marsden',q:'Tiny bullets at gold foil, flashes counted in the dark, and a few that bounce straight back. Plus the author, a motorcycle and a very loud lord.',href:'f3/index.html',img:'../../assets/art/ch7/p21.jpg',state:'play'},
 {n:4,t:'The Packet Law',who:'Jeans · Planck · Einstein · Compton',q:'By 1900’s rules, opening an oven should blast you with X-rays. Planck’s packets fix it; Einstein’s other 1905 paper makes them real.',href:'f4/index.html',img:'../../assets/art/ch7/p28.jpg',state:'play'},
 {n:5,t:'Bohr’s Atom and the Shell Game',who:'Bohr · Balmer · Pauli',q:'The atom should collapse in a hundred-millionth of a second. A slow-talking Dane fixes it with stairs. Also: cowboy films and the Avram effect.',href:'f5/index.html',img:'../../assets/art/ch7/p35.jpg',state:'play'},
 {n:6,t:'Waves, Odds and the Ghost Orbit',who:'de Broglie · Schrödinger · Heisenberg · Bohr · Einstein',q:'Electrons are waves, nobody gets to know everything, and in Brussels Einstein builds a box to break it. Bohr doesn’t sleep.',href:'f6/index.html',img:'../../assets/art/ch7/p45.jpg',state:'play'},
 {n:7,t:'Holes in Nothing',who:'Dirac · Anderson',q:'Particles that move toward you when you push them, an ocean in empty space, and a bubble that turns out to be real.',href:'f7/index.html',img:'../../assets/art/ch7/p52.jpg',state:'play',stretch:true}];
```
4. **Hub**: the helmet zone lights when Chapter VII completes; two system names appear; the segment bar counts it.
5. **Archive**: add **16 records** to `records.js` (`crookesGhosts, firstXray, crocodile, kayak, countingFlashes, comptonBombs, bohrWesterns, crossword, pauliEffect, poemBohr, solvay1930, matrixAB, diracBits, donkey, andromeda, quantumStats`) and the 16 `R` rows given per file. New record type `FIELD NOTE FROM GAMOW` (sepia-cyan chip); `OPEN CASE` already added in Chapter VI. Archive panels support speaker `g`. Leave Chapter VI's records untouched; add a `SEE ALSO: CHAPTER VI ›` link on `solvay1930` only. **Key check:** none of the 16 keys exists in Chapters I–VI (grep-checked).
6. **`story.js` (shared)**: speaker `g` (name tag `GEO (HOLO)`, sepia-cyan; the entrance panels k1–k5 use it too) and `window.PW_GAMOW_CAMEO` (default `true`; developer toggle only, no fallback art is made or promised). Glitch effect: when a `g` line is shown, play a 300 ms CSS jitter on the hologram name tag (a `prefers-reduced-motion` guard turns it off).
7. **`sw.js`**: add `chapters/ch7/index.html`, 42 file assets (7 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch7/p1..p55.jpg`, `k1..k5.jpg`, `a1..a7.jpg`; bump `CACHE`.
8. **Headless tests**: hooks `PW_BEAM, PW_CRYSTAL, PW_FOIL, PW_GATE, PW_STAIRS, PW_MICRO, PW_TRACK, PW_FT71..77`. Asserts: `chapterDone(7)` after all seven; `PW_BEAM` at 182 V gives y = 1.00 ± 0.02 cm and at 0.91 mT likewise; `PW_GATE` red at 100% → I = 0; `PW_STAIRS.fire(12.09)` absorbed, `fire(5)` passed; `PW_MICRO` product within 1% of 7.3e-4 at any λ; `PW_FOIL.seed(1)` reproducible; `PW_GAMOW_CAMEO=false` renders no `g` tags.
9. **Save string**: round-trip test with `ch["7"]`.
10. **Commits**: one per file plus one for the shell (incl. `story.js` speaker `g`); push after each file's iPad test.

### 6.1 iPad Safari full-chapter test
T1 hub tile open (atom icon) → File VII with 7 cards, STRETCH chips on 2 and 7. T2 four tabs per file, hash restore. T3 no page scroll/zoom during drags (VII.3 launcher, VII.5 printer, VII.7 track taps). T4 portrait and landscape at 1024x768 and 834x1194. T5 sounds only after a tap and only if sound is on; every sound has a visual twin. T6 no flashing above 3 Hz (tube glow, gate, the p38 puff, VII.7 warning light drawn as a slow pulse). T7 finish all seven → Chapter VII COMPLETE box in f7 with `IMAGING SUITE + QUANTUM CHIPS ONLINE`, hub helmet lit. T8 Archive: 15 Chapter VII records open by file; `g` lines styled; LEGEND stamps show. T9 offline reload of every page. T10 save string round trip. T11 reset clears Chapter VII. T12 `PW_GAMOW_CAMEO=false` (via the debug toggle) renders all four cameo panels and five field notes as Vera retelling.

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH7.md` when used)

**Counts (Geo pass): 67 shipped images (55 story panels p1–p55 + 5 entrance panels k1–k5 + 7 archive panels a1–a7), 18 generation calls (11 lab sheets + 6 historical sheets + H0, a Geo model sheet used only as a reference). New: lab sheet K1 (k1–k4) and k5 in L10’s spare slot. Lab 43 images on 44 slots; historical 24 (18 story + a1–a6) on 24 slots. Story images reused in the Archive: p10, p17, p18, p20, p29, p32, p33, p34, p39, p44, p47, p51, p52, k4, k5 (15). Spare slots: L10-q4 (not shipped). No `-nog` variants are made or planned (Geo is not optional).**

**LAB HEADER** and **HISTORICAL HEADER**: exactly as Chapter II section 7, with the historical setting sentence "set in 1880–1935 England, Germany, France, Denmark, Belgium, the United States and southern Mexico", and the character sentence "GEO (George Gamow) always matches the Geo model reference at the stated age; EINSTEIN (a5) matches the Einstein model reference." Lab references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg` (+ `tools/sheets/ch7-H0/geo-model.jpg` for K1, L3, L6, L8, L9, L10). Historical references: `docs/style/ref-hist-pythagoras.jpg` (+ the Geo model for H3; + `tools/sheets/ch6-H0/einstein-model.jpg` for H6). Never pass the Avram references to an H sheet. The suit's chest stays plain in every lab prompt.

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **H0** (reference only; **Geo model sheet**, full prompt in `GEO.md`) | Geo at about 25: very tall, lanky, untidy fair hair, crooked mischievous grin, pen behind one ear, rumpled 1920s jacket, plain background | Geo at about 30: same look, loosened tie, a sketchbook under one arm | Geo at about 55 (the author): tall, broad, thinning fair hair, wry grin, pen behind ear, relaxed rumpled suit | the same 55-year-old Geo as a translucent cyan-sepia hologram, full figure, gesturing as if telling a joke, faint glitch lines at the edges |
| **L1** | p1 | p2 | p3 | p5 |
| **L2** | p7 | p8 | p11 | p13 |
| **H1** | p4 | p6 | p9 | p10 (gentle, not creepy) |
| **K1** (new, Geo’s entrance) | k1 (Geo hologram) | k2 | k3 | k4 |
| **L3** | p14 | p15 | p17 (Geo hologram) | p19 |
| **H2** | p12 | p16 | p20 | p26 |
| **L4** | p21 (Vera: no eyebrows raised, serious) | p22 | p23 | p24 |
| **H3** | p18 (young Gamow; comic, nobody hurt) | p32 | p34 (young Gamow; obviously toy pistols) | p37 (comic) |
| **L5** | p25 (comic, nobody hurt) | p27 | p28 | p30 |
| **H4** | p29 | p41 | p43 | p44 (split portrait) |
| **L6** | p31 | p33 (Geo hologram) | p35 | p36 |
| **L7** | p38 (comic puff, nobody hurt, nothing on fire) | p39 | p40 | p42 |
| **L8** | p45 | p46 | p47 (Geo hologram) | p48 |
| **H5** | p49 | p53 | a1 (no ghosts shown) | a2 (no weapons drawn) |
| **L9** | p50 (Geo hologram) | p51 | p52 (exactly one small yellow rubber duck) | p54 |
| **H6** | a3 | a4 (comic, no injuries) | a5 (Einstein model ~51) | a6 |
| **L10** | p55 (Vera's rare half-smile) | a7 | k5 (Geo hologram) | spare |

Each named panel uses that panel's per-panel prompt from its file section verbatim after "panel one (upper left):" etc. Every other Vera panel adds "Vera: neutral or dry expression, no smile". Geo hologram: "translucent cyan-sepia projection, clearly not a real person in the room, faint glitch lines at the edges, very tall and lanky, crooked mischievous grin, cartoonist’s pen behind one ear". Holograms and plates: no legible text, digits or equations. Teen-safety as noted in the table. Crops: `python3 tools/crop_sheet.py tools/sheets/ch7-L1/sheet.jpg assets/art/ch7 p1 p2 p3 p5 --w 576`, and so on in table order. **Likeness check:** H0 is now a deliberately stylised, playful take (not a portrait); compare height, build and fair hair against a public-domain photo of Gamow before use, but do not copy the academic look (no photo is passed as a reference).

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY CHECKS
- **Paraphrase only.** Gamow's Rutherford verse, Fock's poem (summarised in `poemBohr`, not reproduced), the crossword and bank-wall stories, the Compton story, Dirac's remarks and the Solvay exchange are all in our words. **Footnotes 29 (poem), 30 (uncertainty) and 31 (cloud chamber) were never read; nothing is drawn from them.** The Westerns' titles are not named (brand rule).
- **Notes numbers checked and corrected:**
  - **Carbon-12 mass defect (as printed, older mass scale):** not used anywhere (plan flag). The story says only "a little lighter than its parts".
  - **Chlorine average:** the notes' own numbers (34.98 × 0.754 + 36.98 × 0.246) give **35.47**, not the 35.457 printed. The FT uses modern masses 34.97/36.97 and 75.8%/24.2% → 35.45 (BONUS).
  - **e/m:** Gamow's 5.28×10¹⁷ esu/g = 1.76×10¹¹ C/kg ✓. Electron mass 1/1,840 of hydrogen (Gamow; modern 1/1,837 relative to hydrogen, 1/1,836 to the proton). Printed as 1,840 (the book's).
  - **Uncertainty:** h/m for an electron 7.3×10⁻⁴ m²/s ✓; Gamow's dust-speck "30 µm per century" ✓ (10⁻¹² cm/s × 3.15×10⁹ s).
  - **Hydrogen:** 13.6/3.40/1.51 eV, lines 656/122/103 nm, 12.09 = 10.2 + 1.89 ✓ (values BONUS; the book has the formula, not eV).
  - **Pair threshold** 1.022 MeV; lamp 600 J ÷ 1.64×10⁻¹³ J = 3.7×10¹⁵ ✓.
- **History flags (printed as the book has them, or softened):**
  - **Anderson's positron: "1931" in the notes; the discovery is usually dated 1932** (published 1932–33). The story gives no year ("early 1930s" in the prompt); the plan's flag stands.
  - **Dirac's equation: the notes say 1930; it was published in 1928.** **Resolved (owner, 2026-12-11): the year is dropped; p51 says "Dirac's equation for the electron".**
  - **Balmer:** the notes call him a German schoolteacher; he was Swiss (Basel). The story says Swiss.
  - **Heisenberg "24"**: his matrix paper was 1925 (aged 23–24). Story says "about 24".
  - **Compton's arrest**: second-hand; stamped UNSURE.
  - **Pauli effect**: a legend; stamped UNSURE.
  - **G. P. Thomson's electron diffraction** was 1927, with Davisson and Germer separately (the notes run them together as "with"); the story keeps them separate.
- **BONUS, NOT IN THE BOOK (labelled in the UI):** Bragg's formula and the rock-salt/copper numbers; modern chlorine masses and abundances; work functions (K 2.29, Na 2.36, Zn 4.3) and the fictional Alloy X; hc = 1240 eV·nm; the toy photon/current numbers; hydrogen's eV levels; the slit-spot formula; gamma source energies; Röntgen's first Nobel and no patent (`firstXray`); the drummer tie-ins.
- **Callbacks checked:** Democritus (Ch I), Young's slits and Newton vs Huygens (Ch III), equipartition and statistics (Ch IV), Faraday's electrolysis charge (Ch V), E = mc², the 1905 paper and the box (Ch VI). The Chapter VI hand-off line ("Light, arriving in packets… Next chapter") is paid off at p1 and p28.
- **Teen-safety:** p25 oven, p38 puff, p18 motorcycle and p34 toy pistols are comic and harmless; the "drops to widen pupils" stays vague (no drug named); the monastery story has no weapons drawn and is framed as a misunderstanding; Crookes' séances show no ghosts. Nothing romantic about Vera.
- **Brand check:** no brands; film titles not named; no franchise words (grep-checked: Iron Man, Stark, Marvel, Pepper, Jarvis, arc reactor, repulsor). Plain chest in every lab prompt; parts on gauntlet, visor, shoulders, forearms, back pack, helmet side.
- **Ledger:** enters at Avram 13 / Vera 1 → VII.6 Avram 14. Ends Chapter VII at **Avram 14, Vera 1** (printed in v7.2, v7.11, v7.14, v7.17, v7.20). **Avram Effect log** (separate gag): 1 (VII.5), 2 (VII.7).
- **Refrain:** "The first prototype only exploded a little." once (p38), with the book's single shown explosion (a comic puff).
- **Duck:** once, p52 (on the Dirac sea). The `donkey` record reuses p52 and jokes that the duck isn't in the book.
- **Vera's smile budget:** II.4, III.2, III.6, IV.5, V.5, VI.5, VII.7 (half-smile) → **7 smiles in 32 files** (about one in five). Her single full smile is still unused, reserved for the last panel of Chapter VIII. Tells used elsewhere: tablet pushed over (p7, p47), looks away (VII.4), no eyebrows (p21), two eyebrows (p38), one eyebrow (p1, p50).
- **Geo:** decided (owner, 2026-12-11): appears from VII.3 on and in the finale; entrance scene k1–k5 is BONUS, NOT IN THE BOOK (facts: summer 1932, Crimea toward Turkey, collapsible kayak, wife Rho, about 36 hours, storm, turned back, later conference exit; sources listed in `GEO.md`).

## 9. OPEN QUESTIONS (defaults used)
1. ~~Gamow cameo~~ **Resolved (owner, 2026-12-11):** yes, as Geo, including the finale; entrance is the kayak escape.
2. VII.2 and VII.7 are STRETCH. Build both (default)? If VII.7 is cut, the finale, the half-smile and the hand-off move to VII.6 (section 0).
3. The "Avram effect" log: keep it as a separate gag from the Ledger (default), or fold it into the Ledger?
4. 15 Archive records is the biggest chapter so far. Keep all (default), or drop `poemBohr` and `matrixAB` (13)?
5. ~~Dirac's date~~ **Resolved:** the year is dropped from p51 (owner's decision).
6. The Compton record is filed as FIELD NOTE FROM GAMOW per the plan's list, though Gamow wasn't there (Vera tells it, stamped UNSURE). Keep the type (default) or file it as HOLO-RECORD?
7. Hub icon/zone: new `atom` icon and `helmet` zone (default)?

---
END OF CHAPTER VII SCRIPT.
