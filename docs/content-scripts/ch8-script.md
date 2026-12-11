# CHAPTER VIII FULL CONTENT SCRIPT: "The Atomic Nucleus and Elementary Particles" (system 14 Core) · BOOK AND GAME FINALE

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter VIII, via `/workspace/book-notes/ch8-gamow-notes.md` (paraphrase only; Gamow's firsthand stories, Fock's "137–1840" verse and the parody paper are summarised in our words, never quoted). Plan: `SUIT-PLAN.md` section 2, Chapter VIII (7 sub-lessons; VIII.3 and VIII.4 are STRETCH), its Chapter VIII Archive list, section 3 (cross-chapter payoffs), section 4 (Vera's arc and the endgame) and section 5 (flags, teen-safety; Hiroshima default: one calm sentence in an Archive record, nothing in the main path). Structure, rules and conventions are identical to `ch3-script.md` to `ch7-script.md`. **Every number and the three flagged dates (Yukawa 1935, the first pile on 2 December 1942, Gamow–Rutherford 1928/29) were checked; section 8 lists every correction.**
Written 2026-12-11. No images were made, the app was not touched, nothing was pushed.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value | Note |
|---|---|---|
| System | 14 **Core**, mounted on the **spine/back plate** (a vertical cyan core column), never the chest. VIII.1 Radiation Counter, VIII.2 Tunnel Gate, VIII.3 Ghost Detector (STRETCH), VIII.4 Particle Gun (STRETCH), VIII.5 Rod Controller, VIII.6 Star Core, VIII.7 Full-Suit Diagnostics (FINAL UNLOCK) | hub: one chapter slot, 7 pips; `zone:'spine'` |
| STRETCH | VIII.3 and VIII.4 written in full and built by default. If cut: `REQ[8]=[1,2,5,6,7]`; their Archive records unlock with `subs[2]` (VIII.3) and `subs[5]` (VIII.4); the Avram Effect log entry 3 moves from VIII.4 to VIII.6 (p40); the `smasherTeaser` payoff becomes one patch line in v8.13. | |
| Patch numbering | v8.0 to v8.25, plus the final build line `v9.0 — SUIT COMPLETE` | |
| Geo (Gamow hologram) | **Decided (owner, 2026-12-11): he appears, including the finale.** Speaker `g`, name tag `GEO (HOLO)`; look and rules as Chapter VII section 0 (first appearance and the kayak entrance are in VII.3). `PW_GAMOW_CAMEO` stays only as a developer toggle. Firsthand scenes: tunnelling (VIII.2), Cambridge 1928–29 (VIII.4), Washington 1939 (VIII.5), the proton-trap title (VIII.6), and a **short finale cameo in p52** (new, below). | closed |
| **Vera's smile** | **Exactly one: the single FULL smile of the whole book, on the last panel (p53).** VIII.1–VIII.6 and the rest of VIII.7: tells only. Her "last big laugh" at the 137 prank (plan) is **heard, not seen**: a laugh from behind her tablet, face hidden (`prank137` record). Running total: **8 smiles in 39 files** (7 earlier smiles, the last a half-smile, + 1 full). | |
| Vera's arc (plan, VIII) | The serious voice: Becquerel's drawer, Curie's notebooks, the Washington blackboard, the half-life of things. Fewer jokes, better ones. **Avram's last "I get it" moment: he explains the mirror test to her (VIII.7, p49).** **She says "I don't know" for the first time (137, p50).** | |
| **The Ledger** | Enters at **Avram 14, Vera 1**. Avram +1 in VIII.2 (tries to walk through the hangar wall "statistically": 15). **Vera +1 in VIII.7** (bets the mirror world must be an exact copy; Avram's cobalt explanation proves her wrong: 2). **Final Ledger scene (p52): AVRAM 15, VERA 2.** She closes the tablet. | |
| Avram Effect log | Enters at 2. Entry 3 in VIII.4 (p27, the cyclotron's timing light dies when he leans on the console). Read out and closed in p52. | |
| The duck | **Once: the final panel's single duck hologram beside Democritus (p53)**, the plan's bookend from Marcellus's ship. Gamow's survival-curve example also lists a duck's lifespan; VIII.1 leaves the duck out so the one appearance is the finale (flag). | |
| Payoffs (CASE CLOSED and others) | **Chapter VII hand-off "We open it"** → VIII.1 p1. **Democritus (I.1 → VII.1)** → p51 CASE CLOSED: matter in pieces, energy too. **Time dilation (VI.2)** → p47 CASE CLOSED by mesons from the sky. **E = mc² chain (VI.3 → VII.2)** → VIII.4 (the nitrogen fork's energy check), VIII.5 (fission), VIII.6 (the Sun). **Rutherford (VII.3)** → three rays (VIII.1), Admiralty (VIII.4). **Cavendish chain** → Chadwick (VIII.3), Cockcroft and Walton (VIII.4). **Chapter V `smasherTeaser`** → paid off in VIII.4 with the corrected date. **Tunnelling (VIII.2)** reused in VIII.4 and VIII.6. **Faraday gravity cold case** → final review: still OPEN, honestly (BONUS: still unsolved today). **OPEN CASE** records (closed universe, Andromeda) stay open; VIII adds two (the mirror partner, integer masses) and the 137 question. The `caseBoard` record lists every stamp in the book. | |
| Hiroshima | One calm sentence in the `admiralty` Archive record. Nothing in the main path. The main path mentions the bomb once, briefly and seriously (VIII.5 p35). | plan default |
| Endgame | VIII.7: the zoo, the mirror, 137, Democritus, the final Ledger scene, then the suit complete (red and silver, plain chest, the Core glowing along the spine), Vera's full smile, `NEXT: you.` | |

### 0.1 File map
```
chapters/ch8/index.html                 picker (7 cards, STRETCH chips on 3 and 4, system badge Core)
chapters/ch8/f1..f7/ index.html fN.css fN.js story.js toys.js field.js
chapters/finale/index.html              the "SUIT COMPLETE" screen (VIII.7 win → here)
assets/art/ch8/p1..p53.jpg  a1..a6.jpg  576 px crops
tools/sheets/ch8-L1..L12, ch8-H1..H5      (no new model sheet: Gamow uses ch7-H0)      tools/PROMPTS_CH8.md = section 7
```
### 0.2 Storage: `ch["8"].subs["1".."7"]`, `ch["8"].toy[k]`, `ch["8"].ft[k]` (0–3, Math.max). `store.js` `REQ` gets `8:[1,2,3,4,5,6,7]` (STRETCH cut: `8:[1,2,5,6,7]`). New flag `game.complete=true` when chapters I–VIII are all done.
### 0.3 Page shell: as Chapter VII (STRETCH chips on f3, f4; `#chapter-done` on f7, which links to `chapters/finale/`).
### 0.4 Art rules: as Chapter VII. Lab sheets pass both canonical Avram images + swatch + Vera sheet + Avram lab sheet (+ `tools/sheets/ch7-H0/geo-model.jpg` on any lab sheet with the Geo hologram). Historical sheets pass `docs/style/ref-hist-pythagoras.jpg` (+ the Geo model where young Gamow appears). **The Core is a vertical cyan column along the suit's spine/back plate; the chest stays plain red and silver in every prompt, including the final panel.** Nothing graphic about bombs: no mushroom clouds, no ruins, no injured people. Curie: respectful, no sickness shown.

---
## VIII.1 "Rays From Nowhere" (f1) · CORE · Part: RADIATION COUNTER Mk I · patches v8.0 to v8.3
Header small line: `HOLO-FILE VIII.1 · RADIOACTIVITY`. Story `<h2>`: **The drawer that glowed**. Picker hook: *Two rainy days in Paris, a plate left in a drawer, and the discovery that some atoms are quietly falling apart. Then a chemist follows the trail through a ton of waste, and finds something two million times stronger.*
Sources: notes "Discovery of Radioactivity", "Radioactive Elements", "Radioactive Families", "The Survival Law". Smile: no (tells: she goes quiet at p4; no eyebrows). Ledger unchanged (Avram 14, Vera 1). **Payoff of Chapter VII's hand-off (p1).**

### VIII.1 STORY (`chapters/ch8/f1/story.js`)
```js
/* Holo-file VIII.1 "Rays From Nowhere": STORY. Facts: ch8 notes, Becquerel 1896, Marie Curie (polonium, radium), Rutherford's three rays, Rutherford and Soddy, decay chains, the survival law (paraphrased; Curie's death in one calm line, no age). Art: assets/art/ch8/p1..p8.jpg */
window.CH8_F1_STORY=[
 {img:'../../../assets/art/ch8/p1.jpg',alt:'The hangar at dawn: a large cyan hologram of an atom with a tiny bright nucleus at its centre; Vera reaches in with two fingers and zooms the nucleus up until it fills the table, a dense cluster of glowing beads; Avram leans in close',lines:[
  ['n','LAB STATUS: NUCLEUS, OPENING.'],
  ['a','You said we’d open it.'],
  ['v','We are. Rutherford found it. Everything left in the book happens in here: a speck a hundred thousand times smaller than the atom, with almost all the mass.'],
  ['a','What’s inside?'],
  ['v','First, the thing that showed people there was an inside at all. It began with bad weather.']]},
 {img:'../../../assets/art/ch8/p2.jpg',alt:'Paris, February 1896: Henri Becquerel, a dignified bearded man in a dark coat, places a photographic plate wrapped in black paper with a small crystal on top into the drawer of his wooden desk; rain streams down the tall window behind him; a grey sky over rooftops',lines:[
  ['n','PARIS, FEBRUARY 1896.'],
  ['v','Henri Becquerel heard about Röntgen’s rays and wondered if glowing crystals give off something similar. His idea: sunlight charges the crystal up. So he set crystals on wrapped plates in the sun, and got dark spots.'],
  ['v','On 26 and 27 February it was cloudy. He put everything in a drawer. The sun didn’t come back properly until 1 March.'],
  ['a','So he waited.'],
  ['v','He developed the plate anyway. The spot was darker than ever. In the dark. No sunlight needed.']]},
 {img:'../../../assets/art/ch8/p3.jpg',alt:'A cyan hologram of a uranium crystal being heated over a flame, frozen in ice, ground to powder and dissolved in acid, and in every version the same steady glow of rays coming out; Avram checks each one with a small handheld counter',lines:[
  ['v','Heat it, freeze it, grind it, dissolve it in acid. Nothing changed the rays.'],
  ['a','So it’s not chemistry.'],
  ['v','Right. Chemistry is the outside of the atom. This comes from deep inside. He called it radioactivity.']]},
 {img:'../../../assets/art/ch8/p4.jpg',alt:'Paris around 1900: Marie Curie, slim, with her hair pinned up, in a dark plain dress, stirs a large iron cauldron of dark residue with a long rod in a draughty shed; sacks of ore residue are stacked against the wall; a faint glow from a small glass vial on a shelf',lines:[
  ['n','MARIE CURIE.'],
  ['v','A Polish-born chemist in Paris. She noticed uranium ore was about five times more active than its uranium could explain. So something stronger was hiding in it.'],
  ['v','She got a ton of “worthless” leftovers from a uranium mine in Bohemia and followed the rays through it, step by step. She found polonium, named for Poland, and radium: about two million times as active as uranium.'],
  ['a','That’s…'],
  ['v','Her notebooks are still radioactive. Film laid on the pages shows her fingerprints. The radiation made her ill in the end. Nobody knew yet.'],
  ['n','(Avram doesn’t make a joke.)']]},
 {img:'../../../assets/art/ch8/p5.jpg',alt:'A cyan hologram of three kinds of rays leaving a small source: thick short ones stopped by a sheet of paper, thin ones passing the paper but stopped by a few millimetres of aluminium, and wavy ones passing both and fading only in a thick block of lead; Avram holds up a sheet of paper as a shield',lines:[
  ['v','Rutherford, then 28, sorted the rays into three. Alpha: stopped by a sheet of paper. Beta: through paper, stopped by a few millimetres of aluminium. Gamma: through centimetres of lead.'],
  ['a','Alpha, beta, gamma. He ran out of imagination.'],
  ['v','He used the first three letters. Alphas turned out to be helium nuclei, betas fast electrons, gammas very short light. Gamow admits the neat textbook picture of a magnet splitting all three was probably never done that way at first.']]},
 {img:'../../../assets/art/ch8/p6.jpg',alt:'A cyan hologram of a large periodic-table-like grid (no text, just tiles); a glowing marker hops two tiles left with a small helium-shaped puff, then one tile right with a tiny electron spark, again and again, from a heavy tile at the far right down to a calm grey tile; Vera traces the path; Avram counts on his fingers',lines:[
  ['v','With Soddy, Rutherford saw what was really happening: one element turning into another. The alchemists’ dream, happening by itself.'],
  ['v','Give off an alpha: two places left in Mendeleev’s table, four units lighter. Give off a beta: one place right, same weight.'],
  ['a','So uranium walks down the table.'],
  ['v','Eight alphas and six betas later, it stops at lead. Stable. Done.']]},
 {img:'../../../assets/art/ch8/p7.jpg',alt:'A cyan hologram with two graphs: on the left a survival curve for people and dogs that stays flat and then drops at old age; on the right a smooth curve that halves, halves again and halves again; a crowd of tiny glowing atoms below, a fixed fraction blinking out each tick; Vera watches the atoms',lines:[
  ['v','People and dogs have a life expectancy. Old ones are more likely to die soon. Atoms don’t work like that.'],
  ['v','An atom has no age. A uranium atom from the beginning of the Earth is exactly as likely to decay tomorrow as a fresh one. So a fixed share goes each day.'],
  ['a','So you can’t say when one goes.'],
  ['v','Only how long until half have gone: the half-life. Uranium, four and a half billion years. Radium, about sixteen hundred. One of radium’s descendants, about a ten-thousandth of a second.'],
  ['v','The half-life of things. Nothing personal.']]},
 {img:'../../../assets/art/ch8/p8.jpg',alt:'The suit from behind: along the spine of the back plate a slim vertical channel is open and empty, with one small clicking counter module glowing cyan at its base; Avram looks over his shoulder at it; Vera holds a small sealed sample case at arm’s length',lines:[
  ['n','RADIATION COUNTER Mk I: READY TO INSTALL. CORE: 1 OF 7.'],
  ['v','The last system lives on your spine. A counter first: you don’t build a core without knowing what it gives off.'],
  ['a','The chest stays empty?'],
  ['v','The chest stays plain. Always has. Toy: two hundred atoms and a clock.']]}
];
```
Image prompts (sheets L1, L2, H1; section 7):
- **p1** (lab): hangar at dawn; a large cyan hologram atom with a tiny bright nucleus; Vera zooming the nucleus with two fingers until it fills the table as a dense cluster of glowing beads; Avram leaning in close.
- **p2** (historical): Paris, February 1896; Henri Becquerel, dignified, bearded, dark coat, placing a black-paper-wrapped plate with a small crystal on top into his wooden desk drawer; rain on the tall window; grey sky over rooftops.
- **p3** (lab): cyan hologram of a uranium crystal heated over a flame, frozen in ice, ground to powder, dissolved in acid, each with the same steady glow of rays; Avram checking each with a small handheld counter.
- **p4** (historical): Paris c. 1900; Marie Curie, slim, hair pinned up, plain dark dress, stirring a large iron cauldron of dark residue with a long rod in a draughty shed; sacks of ore residue; a faint glow from a small glass vial on a shelf. Respectful, no sickness shown.
- **p5** (lab): cyan hologram of three rays from a small source: thick short ones stopped by paper, thin ones through paper but stopped by aluminium, wavy ones through both and fading in thick lead; Avram holding up a sheet of paper as a shield.
- **p6** (lab): cyan hologram grid of blank tiles; a glowing marker hopping two tiles left (helium-shaped puff) and one right (electron spark) repeatedly from a heavy tile to a calm grey tile; Vera tracing the path; Avram counting on his fingers.
- **p7** (lab): cyan hologram with two curves (a flat-then-dropping survival curve; a smooth halving curve) and a crowd of tiny glowing atoms below, a fixed fraction blinking out; Vera watching the atoms.
- **p8** (lab): the suit from behind; a slim vertical channel along the spine of the back plate, open and empty, one small counter module glowing cyan at its base; Avram looking over his shoulder; Vera holding a small sealed sample case at arm's length.

### VIII.1 TOY: "Half-Life Dice" (`toys.js`, root `#dice-root`)
Toy `<h2>`: **Toy: Half-Life Dice**. Lead: *Two hundred atoms on a tray. Every tick, each one flips a weighted coin. You can't say which will go, but you can say how fast the crowd shrinks. Find the half-life from noisy counts, predict when a sample is safe, then walk uranium down to lead.*
**Physics.** Each atom decays per tick with probability p (hidden; toy rounds use p = 0.05, 0.08, 0.12 → half-life `T½ = ln2 / −ln(1−p)` = **13.5, 8.3, 5.4 ticks**). Counts are binomially noisy (seeded). Survival `N = N₀·(1−p)^t`.
- **M1 "Find the Half-Life".** Run up to 3 trays of 200 (or one of 1,000 for a smoother curve, costs 2 trays). Type T½ (ticks): pass within ±10%.
- **M2 "Safe Date".** A sample of 10,000 atoms with the M1 half-life must fall under 500: predict the tick (`T½ × log₂(20) ≈ 4.32 T½`; for 8.3 ticks → **36 ticks**); pass within ±2 ticks; then the sim runs and shows the actual crossing.
- **M3 "Walk the Chain".** On a blank table grid, step from uranium-238 (Z 92) to lead-206 (Z 82) with α (−2 places, −4 mass) and β (+1 place) buttons. Pass at Pb-206 using **8 α and 6 β** (any valid order; the grid refuses impossible stops only if mass ≠ 206 at the end).
**Win** (sets `subs[1]`): M1–M3. Stars: 1 + (M1 with one tray) + (M2 exact within ±1).
**On-screen text.** Readout `TICK {t} · LEFT {n} · DECAYED THIS TICK {d}`. M1 pass `Half-life ≈ {h} ticks. Not one atom's age: the crowd's.`. M2 pass `Safe at tick {t}. You predicted {p}.`. M3 pass `Uranium-238 → lead-206: 8 alphas, 6 betas. The alchemists would weep.`. Win `RADIATION COUNTER Mk I ONLINE. CORE 1/7.`
**Vera lines.** M1 off by 30%: "Small crowds are noisy. Bigger tray, or more trays." · M3 ends at the wrong mass: "Alphas change the weight. Count them." · Win: "You can't predict an atom. You can predict a billion of them. That's the whole trick."
**Difficulty.** Easier: one fixed p, ±15%. Harder: two isotopes mixed on one tray (find both half-lives).
**SVG (900x420).** Left: a tray of 200 dots, decaying dots fade to grey; centre: a live count curve with a half-line marker; right (M3): a blank tile grid with the marker and α/β buttons.
**Hook.** `window.PW_DICE={mission:()=>m, tray(n)->{counts}, half(h)->{pass}, safe(t)->{pass}, alpha(), beta(), at:()=>{Z,A}, seed(n)}`.
**Drummer's tie-in.** *A crowd clapping after a gig: you can't say which person stops next, but you can hear the applause halve every few seconds.*

### VIII.1 FIELD TEST: "Hot Sample Handler" (BUDGET BUILD) · optional
**Scenario.** *A mixed sample gives off alphas, betas and gammas. Build the thinnest, lightest shield that stops what can be stopped, then decide how long the sample must be stored before its gamma count drops under the lab limit.*
**One level up.** The toy did half-life alone and the story did penetration alone. Here both combine under a weight budget, with a real decision.
**Physics (toy).** Layers: paper (stops α), aluminium 3 mm (stops β), lead per 1 cm (gamma count ×0.5 per cm; BONUS toy number). Start count 3,200/min of gamma, limit 100/min. Gamma source half-life 6 days (BONUS toy). Options: 5 cm lead (3,200 → 100) now, or 2 cm lead (→ 800) and store for 3 half-lives = **18 days** (→ 100). Weight budget: ≤ 3 cm of lead.
**Inputs.** Drag layers into a stack (paper, aluminium, lead 1 cm ×n); a storage-days dial; `SEAL`.
**Stars.** ★ paper + aluminium included (α and β stopped) · ★ within the weight budget · ★ storage days minimal for the chosen lead (3 cm → 2 half-lives = **12 days**; 2 cm → 18; 1 cm → 24).
**Text.** `Shield: {stack}. Gamma {g}/min now, {g2}/min after {d} days. {verdict}`. Final `Sample sealed. Distance, shielding, time: the three ways to be careful.`
**Vera.** Start: "Paper for alphas. Metal for betas. Lead and patience for gammas." · Over budget: "You can't carry that. Let time do some of the work." · 3 stars: "Handled properly. Curie didn't get a manual. You did."

### VIII.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.1 · Rays From Nowhere</h2>
<div class="patch">
 <div class="pn"><h3>v8.0 — BECQUEREL: RADIOACTIVITY (1896)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Uranium crystals darken plates in a dark drawer. Nothing chemical or physical changes it: it comes from inside the atom. Discovered thanks to bad weather.</li></ul></div>
 <div class="pn"><h3>v8.1 — THE CURIES: POLONIUM AND RADIUM</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Ore is ~5× too active → hidden elements. Polonium (for Poland), radium (~2 million × uranium). From a ton of "worthless" residue.</li>
  <li><span class="tag note">NOTE</span>Her notebooks still show radioactive fingerprints.</li></ul></div>
 <div class="pn"><h3>v8.2 — RUTHERFORD: THREE KINDS OF RAYS</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Alpha (paper stops it), beta (millimetres of aluminium), gamma (centimetres of lead).</li></ul></div>
 <div class="pn"><h3>v8.3 — RUTHERFORD AND SODDY: TRANSMUTATION; THE SURVIVAL LAW</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Alpha: two places left, four lighter. Beta: one place right. U-238 → Pb-206 by 8 α and 6 β. Four families.</li>
  <li><span class="tag new">NEW FEATURE</span>An atom never ages: a fixed share decays each day. Half-lives from 4.5 billion years (uranium) to ~10⁻⁴ s.</li>
  <li><span class="tag note">CALLBACK</span>"We open it" (VII.7): opened.</li>
  <li><span class="tag note">LEDGER</span>Avram 14. Vera 1. Avram Effect log: 2.</li>
  <li><span class="tag new">INSTALLED</span>RADIATION COUNTER Mk I: spine, base. CORE 1/7.</li>
  <li><span class="tag note">NEXT</span>VIII.2: how does anything get OUT of a nucleus? The author answers in person.</li></ul></div>
</div>
```
Part card: `RADIATION COUNTER Mk I` · online `Radiation Counter Mk I installed at the base of the spine. CORE 1/7.` · offline `Find a half-life, predict a safe date and walk uranium to lead to bring this part online.`

### VIII.1 LAB ARCHIVE records (unlock `subs[1]`)
```js
 becquerelRain:{type:'DELETED SCENE',title:'Becquerel’s week of rain',sub:'Chapter VIII · the discovery the weather made',panels:[
  {img:'../assets/art/ch8/a1.jpg',alt:'A rainy Paris boulevard in late February 1896: people in coats and hats crowd under café awnings and umbrellas, puddles reflecting gas lamps; in a lit upper window a bearded man looks out at the sky with a frown',lines:[
   ['n','DELETED SCENE. THE FULL WEEK.'],
   ['v','The plan: put a crystal on a wrapped plate, set it in the sun, develop. It worked, and he did it again. Sunlight, he thought, was the trigger.'],
   ['v','26 February: cloudy. 27 February: cloudy. Paris hid under café awnings, as Gamow tells it. The plate and crystal went into the drawer.'],
   ['v','1 March: the sun only came out in patches. He developed the drawer plate anyway, expecting almost nothing.'],
   ['a','And it was the darkest one yet.'],
   ['v','Because the rays had been coming out the whole time. The weather did the control experiment for him.'],
   ['n','CUT FOR LENGTH. LEGEND STAMP: CONFIRMED.']]}]},
 curieNotebooks:{type:'HOLO-RECORD',title:'Curie’s notebooks',sub:'Chapter VIII · fingerprints that still glow',panels:[
  {img:'../assets/art/ch8/p4.jpg',alt:'Marie Curie stirring the cauldron of ore residue in the shed',lines:[
   ['n','HOLO-RECORD.'],
   ['v','Film laid on Marie Curie’s laboratory notebooks still darkens where her fingers touched the pages.'],
   ['v','Nobody then knew how dangerous the work was. Her long exposure to radiation caused the illness she died of.'],
   ['a','She did it anyway.'],
   ['v','She did it first. Everyone after her was safer because of what she found.'],
   ['n','FILED.']]}]},
```
`R` rows: `[8,'DELETED SCENE','Becquerel’s week of rain','The discovery the weather made.','becquerelRain',1],` `[8,'HOLO-RECORD','Curie’s notebooks','Fingerprints that still glow.','curieNotebooks',1],`
Image prompt **a1** (historical, sheet H1): rainy Paris boulevard, late February 1896; people in coats and hats under café awnings and umbrellas, puddles reflecting gas lamps; a bearded man in a lit upper window frowning at the sky.

### VIII.1 BUILD PROMPT
1. `chapters/ch8/index.html` (picker, 7 cards, STRETCH chips on 3 and 4, badge Core; from `chapters/ch7/index.html`; title `File VIII — The Atomic Nucleus and Elementary Particles`). `chapters/ch8/f1/`: `index.html` (title `Holo-file VIII.1 — Rays From Nowhere`, back link `◀ File VIII`), `f1.css`, `f1.js` (`CH8_F1_STORY`, `subs[1]` of chapter 8), `story.js` (chapter VII's renderer incl. speaker `g`), `toys.js` (hook `PW_DICE`), `field.js` (hook `PW_FT81={layer(add|remove,kind),days(d),seal()->{alpha,beta,gamma,weightOk},stars:()=>s}`).
2. Art `assets/art/ch8/p1..p8.jpg`, archive `a1` (+ reuse `p4`).
3. Store: `sub(8,1)`, `best(8,'toy',1,s)`, `best(8,'ft',1,s)`; `store.js` `REQ` gains `8:[1,2,3,4,5,6,7]`.
4. iPad test: 1,000-dot tray renders at 60 fps (canvas, not SVG, if needed); α/β buttons debounced; seeded randomness for tests; stars; reload; offline.

---
## VIII.2 "Through the Wall" (f2) · CORE · Part: TUNNEL GATE · patches v8.4 to v8.5
Header small line: `HOLO-FILE VIII.2 · ALPHA DECAY AND TUNNELLING`. Story `<h2>`: **The wall nobody climbs**. Picker hook: *An alpha particle is trapped behind a wall it can't climb, and yet it gets out. The answer came from a young Russian on summer leave in Göttingen. He's the author of this book, and he explains it himself.*
Sources: notes "Alpha decay / quantum tunnelling" (Gamow's own account; Gurney and Condon independently). Smile: no (tell: she lets Avram have the point without a comment). **Ledger: Avram +1 → AVRAM 15, VERA 1 (p14).** Gamow cameo: p10–p13 (`g`).

### VIII.2 STORY (`chapters/ch8/f2/story.js`)
```js
/* Holo-file VIII.2 "Through the Wall": STORY. Facts: ch8 notes, alpha decay, Gamow 1928 (Gurney and Condon independently), barrier vs alpha energy, the 10^-38 odds (paraphrased). Speaker g = Geo hologram (cameo switch). Art: assets/art/ch8/p9..p15.jpg */
window.CH8_F2_STORY=[
 {img:'../../../assets/art/ch8/p9.jpg',alt:'A cyan hologram of a nucleus sitting in a deep round crater, a ring wall rising around it; a small glowing alpha particle rattles inside the crater, clearly below the rim; Avram looks at it with his arms folded',lines:[
  ['v','Here’s the problem. Inside the nucleus, the alpha is held in by a wall of force. Rutherford fired alphas AT uranium and they bounced off: the wall is higher than that.'],
  ['v','The alphas coming OUT of uranium have only about half that energy.'],
  ['a','So they can’t get over it.'],
  ['v','They can’t. And they do. For years, nobody knew how.']]},
 {img:'../../../assets/art/ch8/p10.jpg',alt:'The Geo hologram (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, cyan-sepia with faint glitch lines) appears beside the crater hologram, pointing at it with a pencil, looking pleased; Vera steps aside to give him room',lines:[
  ['g','Ah, this one is mine. Summer 1928, Göttingen. I was a young Russian student on leave, and I had just read the new wave mechanics.'],
  ['g','In the old physics, a ball below the rim stays in the crater. Full stop.'],
  ['g','But the particle is also a wave. And a wave does not stop dead at a wall. A little of it leaks into the wall, and out the other side.']]},
 {img:'../../../assets/art/ch8/p11.jpg',alt:'A cyan hologram of a wave inside the crater whose ripples shrink as they pass through the crater wall and continue faintly outside it; Avram traces the faint outside ripple with a finger; the Geo hologram nods',lines:[
  ['a','So there’s a tiny chance it’s just… outside.'],
  ['g','Exactly. Tiny. For uranium, each time the alpha hits the wall, the chance is about one in ten to the thirty-eight.'],
  ['g','But it hits the wall about ten to the twenty-one times a second. Multiply. On average it takes about ten to the seventeen seconds: billions of years. Which is uranium’s half-life.'],
  ['v','Gurney and Condon in America worked it out at the same time, separately.'],
  ['g','Yes, yes. Good ideas are in the air. I was there first by a few weeks. Perhaps.']]},
 {img:'../../../assets/art/ch8/p12.jpg',alt:'A cyan hologram of two craters side by side: one with a thick wall and a slow, dim glow escaping; one with a thin wall and a bright rapid stream escaping; a small clock beside each, one huge and slow, one spinning fast',lines:[
  ['g','Now the beautiful part. A little more energy makes the wall thinner where the particle meets it, and the odds shoot up.'],
  ['g','One of radium’s descendants has odds of about one in ten to the seventeen. Its half-life: a ten-thousandth of a second. Uranium: billions of years. Same idea, huge range.'],
  ['v','A small change in energy, a gigantic change in waiting time. That’s why half-lives run from flashes to the age of the Earth.']]},
 {img:'../../../assets/art/ch8/p13.jpg',alt:'The Geo hologram mimes throwing a ball at the hangar wall with an exaggerated expression; a cyan ball bounces back; Avram watches, hands in pockets, considering the wall',lines:[
  ['g','Does it work for a ball you throw at a wall? In principle, yes.'],
  ['g','But the chance is one in ten to the power of ten to the twenty-seven. That is not a number of zeros you can write in the lifetime of the universe.'],
  ['g','So don’t try.']]},
 {img:'../../../assets/art/ch8/p14.jpg',alt:'Avram walks firmly into the hangar wall shoulder-first and bounces gently off, then turns around with a satisfied face and holds up one finger; Vera writes on her tablet without looking up; the Geo hologram laughs',lines:[
  ['n','(Avram walks into the hangar wall. Firmly.)'],
  ['a','Experiment. One try. Didn’t tunnel. Which matches the theory, which means I just confirmed it.'],
  ['v','That is technically correct.'],
  ['n','LEDGER: AVRAM, FIFTEEN.'],
  ['g','A real experimentalist! Painful, but real.']]},
 {img:'../../../assets/art/ch8/p15.jpg',alt:'The suit from behind: a thin silver ring module clicks into place on the spine channel above the counter, a faint cyan wave pattern rippling through it; Avram rubs his shoulder; Vera points at the module',lines:[
  ['n','TUNNEL GATE: READY TO INSTALL. CORE: 2 OF 7.'],
  ['v','It runs the sums on anything trying to get out of a nucleus. Toy: you set the wall, it sets the clock.'],
  ['a','Any shoulder protection?'],
  ['v','Different department.']]}
];
```
Image prompts (sheets L3, L4; Geo model ch7-H0 on both):
- **p9** (lab): cyan hologram nucleus in a deep round crater with a ring wall; a small glowing alpha rattling inside below the rim; Avram, arms folded.
- **p10** (lab): the Geo hologram (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, cyan-sepia with faint glitch lines, per the ch7-H0 Geo model) beside the crater, pointing with a pencil, pleased; Vera stepping aside.
- **p11** (lab): cyan wave inside the crater, ripples shrinking through the wall, continuing faintly outside; Avram tracing the faint outside ripple; Geo hologram nodding.
- **p12** (lab): two crater holograms side by side, thick wall with a dim slow glow vs thin wall with a bright fast stream; a huge slow clock and a fast spinning small clock (no numerals).
- **p13** (lab): Geo hologram miming a throw at the hangar wall, exaggerated expression; a cyan ball bouncing back; Avram, hands in pockets, considering the wall.
- **p14** (lab): Avram bouncing gently off the hangar wall shoulder-first, then turning with a satisfied face, one finger up; Vera writing on her tablet without looking up; Geo hologram laughing. Comic, nobody hurt.
- **p15** (lab): suit from behind; a thin silver ring module clicking into the spine channel above the counter, a faint cyan wave pattern inside; Avram rubbing his shoulder; Vera pointing.

### VIII.2 TOY: "Barrier Gambler" (`toys.js`, root `#tunnel-root`)
Toy `<h2>`: **Toy: Barrier Gambler**. Lead: *Set the alpha's energy against the wall. The odds per hit and the hits per second give you the waiting time. Tiny changes in energy swing the clock from a blink to the age of the Earth.*
**Physics (toy, log scale).** `log10(odds) = −38 + 21·(E − 4.2)/(7.7 − 4.2)` (BONUS toy fit: E in MeV, odds 10⁻³⁸ at 4.2 MeV (uranium-like), 10⁻¹⁷ at 7.7 MeV (the fast emitter); the real law is a smooth curve of the same kind, called Geiger–Nuttall). Hits/s 10²¹. Mean wait `= 1/(odds × 10²¹)` s.
- **M1 "Uranium's Clock".** E fixed at 4.2: compute the wait (10¹⁷ s); convert to years (÷ 3.2×10⁷ → **≈ 3 billion years**; pass between 10⁹ and 10¹⁰).
- **M2 "A Ten-Thousandth".** Find the energy giving a wait of 10⁻⁴ s: **7.7 MeV** (±0.1).
- **M3 "One Day Exactly".** Find E for a wait of one day (8.6×10⁴ s, log ≈ 4.94): odds × 10²¹ = 1/86,400 → log odds = −21 − 4.94 = −25.9 → **E ≈ 6.2 MeV** (±0.15).
**Win** (sets `subs[2]`): M1–M3. Stars: 1 + (M2 first try ±0.05) + (M3 without the hint).
**On-screen text.** `ENERGY {E} MeV · ODDS PER HIT 10^{o} · HITS 10^21/s · WAIT {w}`. M1 pass `About 3 billion years. One wall, a lot of knocking.`. M2 pass `7.7 MeV: gone in a ten-thousandth of a second.`. M3 pass `One day. Two MeV more than uranium: twelve powers of ten faster.`. Win `TUNNEL GATE ONLINE. CORE 2/7.`
**Vera lines.** Hint M3: "You need odds times 10²¹ to equal one per day. Work backwards in powers of ten." · Win: "Rutherford couldn't explain this. A student on summer leave could. Sometimes being new helps."
**Difficulty.** Easier: wait shown live. Harder: hits/s varies with nucleus size (toy: 10²⁰–10²²).
**SVG.** Crater with an adjustable wall (thinner at higher E), a log-scale clock bar from 10⁻⁶ s to 10¹⁸ s with labels "blink", "day", "Earth".
**Hook.** `window.PW_TUNNEL={mission:()=>m, energy(E), wait:()=>seconds, years(y)->{pass}}`.
**Drummer's tie-in.** *A tiny change in tempo is barely noticeable. Here a tiny change in energy is the difference between a blink and a billion years.*

### VIII.2 FIELD TEST: "Match the Clock" (AUDIT) · optional
**Scenario.** *A junior lab tech logged five alpha emitters: energy and half-life. One entry was copied wrong. Using the tunnelling rule (more energy, enormously shorter wait), find the bad row and correct its half-life to the right power of ten.*
**One level up.** The toy goes from energy to time. The audit checks a whole table for consistency and demands a correction, not just a spot.
**Physics (toy rule from the toy: +1 MeV ≈ 6 fewer powers of ten).** Rows (toy data): A 4.2 MeV, 10¹⁷ s · B 5.2 MeV, 10¹¹ s · C 6.2 MeV, 10⁵ s · **D 7.2 MeV, 10⁹ s (wrong; should be ≈ 10⁻¹ s)** · E 7.7 MeV, 10⁻⁴ s.
**Inputs.** Tap a row → `FLAG`; a power-of-ten stepper for the correction; `FILE`.
**Stars.** ★ D flagged · ★ correction within 10⁻² to 10⁰ s · ★ no other row flagged.
**Text.** `Row {r} flagged. Corrected to 10^{x} s. {verdict}`. Final `Audit closed: one typo, twenty powers of ten.`
**Vera.** Start: "Energy goes up, clock goes down. Fast." · Wrong flag: "That one fits the trend. Plot them." · 3 stars: "Gamow would have hired you. Then made you do his calculations."

### VIII.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.2 · Through the Wall</h2>
<div class="patch">
 <div class="pn"><h3>v8.4 — GAMOW (AND GURNEY & CONDON): TUNNELLING (1928)</h3><ul>
  <li><span class="tag fix">BUG FIX</span>"Alphas can't get out but do." Fixed: as waves, they leak through the wall. Odds per hit ~10⁻³⁸ for uranium, ~10²¹ hits per second → billions of years.</li></ul></div>
 <div class="pn"><h3>v8.5 — ENERGY SETS THE CLOCK</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A little more energy, a vastly shorter half-life: from ~10⁻⁴ s to billions of years.</li>
  <li><span class="tag note">NOTE</span>A thrown ball could tunnel too. Odds: 1 in 10^(10²⁷). Don't try.</li>
  <li><span class="tag note">LEDGER</span>Avram tried anyway. Result confirmed theory. AVRAM 15, VERA 1.</li>
  <li><span class="tag new">INSTALLED</span>TUNNEL GATE: spine. CORE 2/7.</li>
  <li><span class="tag note">NEXT</span>VIII.3: the beta decay that seemed to lose energy, and the ghost particle that took it.</li></ul></div>
</div>
```
Part card: `TUNNEL GATE` · online `Tunnel Gate installed on the spine. CORE 2/7.` · offline `Time uranium, find a ten-thousandth of a second and set a one-day clock to bring this part online.`

### VIII.2 LAB ARCHIVE: none new (Gamow's tunnelling story is in the main path; the existing `pauliEffect`/Gamow records from VII stand).

### VIII.2 BUILD PROMPT
1. `chapters/ch8/f2/` (title `Holo-file VIII.2 — Through the Wall`): `f2.js` (`CH8_F2_STORY`, `subs[2]`), `toys.js` (`PW_TUNNEL`), `field.js` (`PW_FT82={flag(row),correct(pow),file()->{rowOk,powOk,extra},stars:()=>s}`). Cameo switch as Chapter VII.
2. Art `p9..p15`.
3. Store: `sub(8,2)`, `best(8,'toy',2,s)`, `best(8,'ft',2,s)`.
4. iPad test: energy slider in 0.05 MeV steps on touch; log clock labels legible at portrait width; reload; offline.

---
## VIII.3 "The Ghost Particle" (f3) · STRETCH · CORE · Part: GHOST DETECTOR · patches v8.6 to v8.9
Header small line: `HOLO-FILE VIII.3 · NEUTRON AND NEUTRINO · STRETCH`. Story `<h2>`: **Energy goes missing**. Picker hook: *A physicist in a prison camp teaches a captured officer nuclear physics. After the war, the two of them find that beta decay seems to destroy energy. Pauli's fix: a ghost particle nobody would catch for a quarter of a century.*
Sources: notes "The Neutron", "Beta Decay and Neutrinos" (Chadwick and Ellis, the calorimeter, Pauli, Fermi's joke and title anecdote, Reines and Cowan). **Stretch audit v2 (2026-12-11):** complete (nine panels, three records, toy, FT, notes, prompts). Fixed: **M2 asked the player to pick "destroyed" or "invisible carrier" (multiple choice)**, now a numeric ledger; M1 was pure subtraction, so an optional **Expert M4 "Close the Triangle"** (momentum vectors) is added; FT stars made independent. Smile: no (tell: she reads the prison-camp story without commentary, then adds one dry line). Ledger unchanged (15/1).

### VIII.3 STORY (`chapters/ch8/f3/story.js`)
```js
/* Holo-file VIII.3 "The Ghost Particle": STORY. Facts: ch8 notes, Chadwick (neutron 1932; interned 1914 with Ellis), Ellis's calorimeter, Pauli (1930, in letters), Fermi's name "neutrino", Reines and Cowan (detected 1956) (paraphrased). Art: assets/art/ch8/p16..p22.jpg */
window.CH8_F3_STORY=[
 {img:'../../../assets/art/ch8/p16.jpg',alt:'A cyan hologram of a nucleus made of two kinds of beads, red protons and grey neutral ones; a grey bead is knocked out of a small metal target by incoming alphas and flies off straight through a thick block; Avram watches the grey bead pass through',lines:[
  ['v','The nucleus needed more than protons: helium weighs four but has charge two. In 1932 James Chadwick at the Cavendish found the missing piece: a neutral particle as heavy as a proton. The neutron.'],
  ['a','Neutral, so nothing pushes it away.'],
  ['v','Which makes it the perfect bullet for nuclei. Remember that. It comes back in two files.']]},
 {img:'../../../assets/art/ch8/p17.jpg',alt:'Germany 1914–18: a civilian internment camp of wooden huts and a racecourse fence; inside a draughty hut, young James Chadwick, thin, neat, in a worn jacket, draws on a slate for a tall officer in a Highland uniform jacket, C. D. Ellis, who listens closely; other prisoners play cards in the background',lines:[
  ['n','BERLIN, 1914.'],
  ['v','Before that, young Chadwick was in Berlin working with Geiger, the counter inventor, on beta rays. War broke out and he was locked up as an enemy alien for four years.'],
  ['v','A year in, a new prisoner arrived: Charles Ellis, a captured British officer. Chadwick, bored stiff, taught him nuclear physics.'],
  ['a','In a prison camp.'],
  ['v','After the war Ellis came to Cambridge as Chadwick’s student. Best use of a war I’ve heard of.']]},
 {img:'../../../assets/art/ch8/p18.jpg',alt:'A cyan hologram of a lead block around a small beta source with a thermometer, and beside it a bar chart of electron energies spread smoothly from zero up to a sharp maximum; a gap labelled only by an empty dashed bracket between the average and the top; Vera points at the gap',lines:[
  ['v','The puzzle. Every nucleus of a kind gives off the same energy in alpha decay. Beta electrons come out with ANY energy, from nearly zero up to a maximum.'],
  ['v','Ellis buried a source in lead and measured the heat. The energy per decay matched the AVERAGE electron, not the maximum.'],
  ['a','So some energy just… disappears.'],
  ['v','Even Bohr was ready to give up conservation of energy. Pauli refused.']]},
 {img:'../../../assets/art/ch8/p19.jpg',alt:'Zurich, 1930: Wolfgang Pauli, round-faced, dark hair, writing a letter at a cluttered desk with an amused, stubborn expression; a tiny faint glowing dot drifts off the page and out through the window; papers everywhere',lines:[
  ['n','ZURICH, 1930.'],
  ['v','Pauli’s fix, put in a letter, not a paper: another particle comes out with the electron. Neutral, nearly massless, carrying off the missing energy.'],
  ['v','Gamow called them the thieves of the nucleus: they rob it and vanish without a trace.'],
  ['a','So energy is safe. It just leaves.']]},
 {img:'../../../assets/art/ch8/p20.jpg',alt:'Rome, early 1930s: Enrico Fermi, compact, balding, cheerful, at a seminar blackboard gesturing with his hands to show something big and something small; students laughing at their benches',lines:[
  ['n','ROME.'],
  ['v','Pauli had called his particle a neutron. Then Chadwick’s much heavier neutron arrived. At a seminar in Rome someone asked if they were the same.'],
  ['v','Fermi said no: Chadwick’s was big, Pauli’s was small. In Italian, the little neutral one: neutrino. It stuck. Then he built the whole theory of beta decay around it.']]},
 {img:'../../../assets/art/ch8/p21.jpg',alt:'A cyan hologram of a huge tank of water beside a reactor wall, rows of detector tubes around it; a single neutrino streams in, a flash and a second flash a moment later; Avram counts the two flashes on his fingers',lines:[
  ['v','Catching one took until 1956. Neutrinos go through matter like mosquitoes through chicken wire. A beam would cross many light-years of water before half were stopped.'],
  ['v','Reines and Cowan put big tanks next to a reactor, which pours out trillions of them. Very rarely one hits a proton: out comes a neutron and a positron. Two flashes, one quickly after the other.'],
  ['a','So you look for the pair, not one flash.'],
  ['v','Coincidence. One flash is noise. Two in the right order is a ghost.']]},
 {img:'../../../assets/art/ch8/p22.jpg',alt:'The suit from behind: a slim dark module with two small detector lights stacks onto the spine channel; Avram pretends to swat an invisible mosquito; Vera ignores him',lines:[
  ['n','GHOST DETECTOR: READY TO INSTALL. CORE: 3 OF 7.'],
  ['v','Energy never disappears. It hides in something you didn’t count. Toy: find what the ghost took.'],
  ['a','Can it detect mosquitoes?'],
  ['v','It will ignore them, like neutrinos ignore you.']]}
];
```
Image prompts (sheets L5, H2):
- **p16** (lab): cyan nucleus hologram of red proton beads and grey neutral beads; a grey bead knocked from a small metal target by incoming alphas, passing straight through a thick block; Avram watching.
- **p17** (historical): civilian internment camp in Germany, 1914–18, wooden huts and a racecourse fence; in a draughty hut young James Chadwick (thin, neat, worn jacket) drawing on a slate for a tall officer in a Highland-style uniform jacket (C. D. Ellis); prisoners playing cards behind.
- **p18** (lab): cyan hologram of a lead block around a small source with a thermometer; a smooth bar chart of electron energies rising and falling to a sharp maximum; an empty dashed bracket between average and top; Vera pointing at the gap.
- **p19** (historical): Zurich, 1930; Wolfgang Pauli, round-faced, dark hair, amused and stubborn, writing a letter at a cluttered desk; a tiny faint glowing dot drifting off the page and out of the window.
- **p20** (historical): Rome, early 1930s; Enrico Fermi, compact, balding, cheerful, at a blackboard gesturing big vs small with his hands; students laughing at benches.
- **p21** (lab): cyan hologram of a huge water tank beside a reactor wall, ringed by detector tubes; a single neutrino streak, one flash then a second; Avram counting two flashes on his fingers.
- **p22** (lab): suit from behind; a slim dark module with two small lights stacking onto the spine channel; Avram swatting an invisible mosquito; Vera ignoring him.

### VIII.3 TOY: "Missing Energy" (`toys.js`, root `#ghost-root`)
Toy `<h2>`: **Toy: Missing Energy**. Lead: *Every beta decay releases the same total energy, but the electron takes a different share each time. Find what the invisible partner took, measure the heat like Ellis, then catch a neutrino by its two-flash signature.*
**Physics.** Decay energy Q fixed (toy: 1.00 MeV). Electron energy Eₑ varies (seeded, spectrum shaped like the real one, average **0.33 Q**). Neutrino takes `Q − Eₑ`. Calorimeter heat = average Eₑ per decay (neutrinos escape).
- **M1 "What the Ghost Took".** Five decays shown with Eₑ (0.12, 0.40, 0.75, 0.28, 0.95): enter each neutrino share (0.88, 0.60, 0.25, 0.72, 0.05). Pass all ±0.01.
- **M2 "Ellis's Heat".** 10¹⁰ decays heat the lead; predict the energy deposited if energy were NOT carried off (10¹⁰ MeV) vs the measured (3.3×10⁹ MeV). The player fills a two-box ledger for the energy that never reached the lead: `carried off by something unseen` and `destroyed`, in MeV per decay (average electron 0.33, so **0.67 missing**). Pass: the missing share is **0.67 (±0.02)** and the whole of it sits in the first box, with 0.00 in the second (the toy shows a red `ENERGY DOES NOT BALANCE` bar until the two boxes add to what is missing, so the model is chosen by the numbers, not a button).
- **M3 "Two Flashes".** A tank logs 40 flashes over a minute (toy). Mark pairs where a second flash follows within 10 µs. Pass with the **3 real pairs** found and no false pair.
- **M4 EXPERT "Close the Triangle" (optional; BONUS, NOT IN THE BOOK; toy units).** A nucleus at rest decays. The cloud-chamber board shows two visible tracks as momentum arrows. The player sets a third arrow (direction dial and magnitude slider) so the three sum to zero; a `CLOSED` light shows when the sum is under 0.05.
  | Event | Electron | Nucleus | Missing arrow |
  |---|---|---|---|
  | 1 | 3.0 at 0° | 2.0 at 90° | **3.61 at 213.7°** |
  | 2 | 2.0 at 0° | 2.0 at 180° | **0** (already closed: the trap) |
  | 3 | 1.5 at 30° | 3.0 at 150° | **2.60 at 300°** |
  Pass: direction ±8°, magnitude ±0.2; in event 2 the magnitude must be zero. Expert stars (`ch[8].ex[3]`): ✦ events 1 and 3; ✦✦ all three. Vera: "Close the triangle. If it's already closed, leave it alone." Win line `Pauli's missing piece found by arithmetic, not faith.` Store: optional `ch[8].ex[3]=true` (never gates `subs`, `chapterDone` or archive unlocks).
**Win** (sets `subs[3]`): M1–M3. Stars: 1 + (M1 no errors) + (M3 first try).
**On-screen text.** `Q = 1.00 MeV · ELECTRON {e} · GHOST {q−e}`. M2 pass `Two-thirds of the energy left the building. Unseen, not destroyed.`. M3 pass `Three neutrinos caught out of trillions passing.` Win `GHOST DETECTOR ONLINE. CORE 3/7.`
**Vera lines.** M2 picks "destroyed": "Bohr considered that. Pauli refused. Try being Pauli." · M3 false pair: "Too slow. A real pair is fast." · Win: "Conservation survived. It usually does. Bet on it."
**Difficulty.** Easier: the neutrino bar is drawn for you in M1. Harder: M3 has background pairs to subtract.
**SVG.** A bar split into an electron part (cyan) and a ghost part (dashed outline); a calorimeter block with a thermometer; a flash timeline strip.
**Hook.** `window.PW_GHOST={mission:()=>m, share(i,x)->{pass}, ledger(carried,destroyed)->{pass}, missing(f)->{pass}, pair(i,j)->{pass}, vector(event,deg,mag)->{closed}}`.
**Drummer's tie-in.** *A ghost note: the beat you feel in the groove even though nobody played it loud. Pauli heard the missing beat.*

### VIII.3 FIELD TEST: "Detector Design" (BUDGET BUILD) · optional
**Scenario.** *You have a budget for a neutrino detector by a reactor. Bigger tanks catch more, deeper underground cuts cosmic-ray noise, more detector tubes catch more pairs. Get at least 3 clean catches per hour within budget.*
**One level up.** The toy found pairs in given data. Here you design the apparatus and trade size, depth and coverage for a signal-to-noise target.
**Physics (toy).** Signal/hour = 0.5 × tank tonnes × coverage(0.3–0.9). Noise pairs/hour = 4 × tank tonnes ÷ depth factor (1 surface, 4 at 10 m, 10 at 20 m). Costs: tonne 8, coverage 0.3 free, coverage +0.1 costs 6, depth 10 m costs 10, 20 m costs 25. Clean = signal ≥ 3/h and noise ≤ signal. Budget **120 units**.
**Checked solution (toy numbers):** the cheapest clean build is **7 t, coverage 0.9, depth 20 m = 56 + 36 + 25 = 117 units** (signal 3.15/h, noise 2.8/h). Alternatives exist; any clean build within 120 passes.
**Inputs.** Tank tonnes slider (1–12), coverage stepper, depth picker (surface, 10 m, 20 m), `RUN 1 HOUR`.
**Stars.** ★ a clean build (signal ≥ 3/h and noise ≤ signal) · ★ clean within 5 runs · ★ clean AND within budget. (Checked: depth 20 m is forced, because noise ≤ signal needs coverage ≥ 0.8 there and no other depth can; the only clean builds inside 120 are 7 t at 0.9 coverage = 117 and 8 t at 0.8 = 119.)
**Text.** `Signal {s}/h · noise {b}/h · cost {c}/120. {verdict}`. Final `Detector running. The ghosts get counted.`
**Vera.** Start: "Big, deep, well-watched. Pick two, pay for the third." · Noise > signal: "You built a cosmic-ray detector. Go deeper." · 3 stars: "Reines and Cowan took years. You took a minute. Don't tell them."

### VIII.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.3 · The Ghost Particle</h2>
<div class="patch">
 <div class="pn"><h3>v8.6 — CHADWICK: THE NEUTRON (1932)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A neutral particle with the proton's mass. Nuclei are protons + neutrons. The perfect bullet: nothing repels it.</li></ul></div>
 <div class="pn"><h3>v8.7 — THE MISSING ENERGY</h3><ul>
  <li><span class="tag fix">BUG FOUND</span>Beta electrons come out with any energy; Ellis's heat measurement shows only the average arrives. Energy apparently lost.</li></ul></div>
 <div class="pn"><h3>v8.8 — PAULI'S GHOST; FERMI'S NAME</h3><ul>
  <li><span class="tag fix">BUG FIX</span>An unseen neutral particle carries it off (Pauli, 1930, in a letter). Fermi: "neutrino", the little neutral one, and the theory of beta decay.</li></ul></div>
 <div class="pn"><h3>v8.9 — CAUGHT (1956)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Reines and Cowan, reactor + water tank + two-flash coincidence. Cross section ~10⁻⁴³ cm².</li>
  <li><span class="tag new">INSTALLED</span>GHOST DETECTOR: spine. CORE 3/7.</li>
  <li><span class="tag note">NEXT</span>VIII.4: break the nucleus on purpose. Gamow is in the room.</li></ul></div>
</div>
```
Part card: `GHOST DETECTOR` · online `Ghost Detector installed on the spine. CORE 3/7.` · offline `Find the ghost's share, read Ellis's heat and catch three neutrinos to bring this part online.`

### VIII.3 LAB ARCHIVE records (unlock `subs[3]`; STRETCH cut → `subs[2]`)
```js
 prisoner:{type:'DELETED SCENE',title:'The prison-camp lectures',sub:'Chapter VIII · Chadwick and Ellis, 1914–18',panels:[
  {img:'../assets/art/ch8/a2.jpg',alt:'Inside a wooden internment-camp hut at night, lamplight, Chadwick sketching a nucleus on a slate for Ellis, who takes notes on scrap paper; a makeshift shelf of bottles and wire for experiments',lines:[
   ['n','DELETED SCENE.'],
   ['v','Chadwick spent the whole First World War interned in Germany. Not the worst prison: some German scientists even helped the prisoners get a little equipment.'],
   ['v','So he lectured. One keen student was Ellis, a young officer who had planned a military career.'],
   ['a','And then he changed his mind.'],
   ['v','He became a physicist instead. The book’s beta puzzle exists partly because two bored men in a hut talked about nuclei.'],
   ['n','CUT FOR LENGTH. FILED.']]}]},
 thievesBaghdad:{type:'FIELD NOTE',title:'Nuclear thieves',sub:'Chapter VIII · Gamow names the neutrinos',panels:[
  {img:'../assets/art/ch8/p19.jpg',alt:'Pauli writing his letter as a tiny glowing dot drifts out of the window',lines:[
   ['n','FIELD NOTE.'],
   ['v','Gamow, who liked a good story, called neutrinos the nucleus’s thieves of Baghdad, after the old tales: they slip in, take the treasure and leave no footprints.'],
   ['v','Pauli also never put his idea into a paper. He only wrote it in letters and said it at meetings.'],
   ['a','The ghost particle was a rumour.'],
   ['v','For three years. Then Fermi made it a theory, and Reines and Cowan made it a fact.'],
   ['n','FILED.']]}]},
 excellency:{type:'FIELD NOTE',title:'His Excellency’s driver',sub:'Chapter VIII · Fermi at the gate',panels:[
  {img:'../assets/art/ch8/a3.jpg',alt:'Rome in the 1930s: a very small, plain, unbranded two-seat car stopped at a grand gate; two guards in dress uniforms with plumed hats lean down to a cheerful balding driver who points politely toward the building; no logos or badges on the car',lines:[
   ['n','FIELD NOTE. TOLD BY FERMI HIMSELF.'],
   ['v','Fermi was made a member of the Royal Academy of Italy, which came with the title “Excellency”. He was asked to attend a meeting where the country’s dictator was speaking.'],
   ['v','He drove up in his very small car. The guards at the gate took one look and stopped him: excellencies arrive in big cars.'],
   ['a','So what did he say?'],
   ['v','That he was the driver of His Excellency Fermi. They let him through to wait for his master.'],
   ['n','FILED. (A few years later he left Italy for good. See VIII.5.)']]}]},
```
`R` rows: `[8,'DELETED SCENE','The prison-camp lectures','Chadwick and Ellis, 1914–18.','prisoner',3],` `[8,'FIELD NOTE','Nuclear thieves','Gamow names the neutrinos.','thievesBaghdad',3],` `[8,'FIELD NOTE','His Excellency’s driver','Fermi at the gate.','excellency',3],`
Image prompts: **a2** (historical, H2): wooden internment hut at night, lamplight, Chadwick sketching a nucleus on a slate for Ellis taking notes on scrap paper; a makeshift shelf of bottles and wire. **a3** (historical, H3): 1930s Rome, a very small plain unbranded two-seat car stopped at a grand gate, two guards in plumed dress uniforms leaning to a cheerful balding driver pointing politely at the building; **no logos, no badges, no recognisable car model**.

### VIII.3 BUILD PROMPT
1. `chapters/ch8/f3/` (title `Holo-file VIII.3 — The Ghost Particle`, STRETCH chip): `f3.js` (`CH8_F3_STORY`, `subs[3]`), `toys.js` (`PW_GHOST`), `field.js` (`PW_FT83={tonnes(t),coverage(c),depth(d),run()->{signal,noise,cost},stars:()=>s}`; budget 120).
2. Art `p16..p22`, archive `a2`, `a3` (+ reuse `p19`).
3. Store: `sub(8,3)`, `best(8,'toy',3,s)`, `best(8,'ft',3,s)`. STRETCH cut: picker hides f3, records move to `subs[2]`.
4. iPad test: flash-pair taps on a 40-event strip at portrait width (≥ 44 px targets via zoomable strip); reload; offline.

---
## VIII.4 "Smashing It on Purpose" (f4) · STRETCH · CORE · Part: PARTICLE GUN · patches v8.10 to v8.12
Header small line: `HOLO-FILE VIII.4 · ARTIFICIAL TRANSMUTATION AND ACCELERATORS · STRETCH`. Story `<h2>`: **The alchemists' dream, by machine**. Picker hook: *Rutherford turns nitrogen into oxygen with nature's bullets. A young visitor tells him a million volts would do the rest. Two of his students build the first atom smasher, and an American curls the beam into a spiral.*
Sources: notes "Artificial Transmutation", "Atom Smashers" (Rutherford 1919, Blackett 1925, Gamow's Cambridge calculation, Cockcroft and Walton, Van de Graaff, Lawrence). Smile: no (tell: she logs the Avram Effect entry without looking up, the way she logged the first two). **Avram Effect log: 3 (p27).** Gamow cameo: p24–p25. **Payoff: Chapter V `smasherTeaser`.**
**Stretch audit v2 (2026-12-11):** complete (seven panels, Gamow cameo, toy, FT, notes, record, prompts); cyclotron numbers re-checked (15.2 MHz, 7.6 MHz, 0.32 m = 4.9 MeV, 50 laps). Fixed: the **Field Test reason chips were multiple choice**, now numeric estimates; M1 and M2 were simple dial-matching, so an optional **Expert M4 "Mystery Beam"** (identify a particle from its beat and its kick) is added. **Image-sheet fix:** section 7 listed 5 panels on L6; a 2x2 sheet holds 4, so p29 moved to L7 (17 calls unchanged).

### VIII.4 STORY (`chapters/ch8/f4/story.js`)
```js
/* Holo-file VIII.4 "Smashing It on Purpose": STORY. Facts: ch8 notes, Rutherford 1919 (N-14 + alpha -> O-17 + p), Blackett's 1925 photo, Gamow at Cambridge 1928/29, Cockcroft and Walton 1932 (Li-7 + p -> 2 He-4), Lawrence's cyclotron (paraphrased). Speaker g = Geo hologram. Art: assets/art/ch8/p23..p29.jpg */
window.CH8_F4_STORY=[
 {img:'../../../assets/art/ch8/p23.jpg',alt:'A cyan hologram of a cloud-chamber photograph: many straight thick tracks, and one that splits into a fork, one long thin branch and one short thick branch; Vera circles the fork with a finger; Avram squints at it',lines:[
  ['v','1919. Rutherford fired alphas into nitrogen gas and out came protons. Nitrogen was turning into oxygen. On purpose, for the first time.'],
  ['v','In 1925 Blackett photographed it: tens of thousands of tracks, and a handful of forks. The long thin branch is the proton; the short thick one is the new oxygen nucleus.'],
  ['a','So he did alchemy.'],
  ['v','He did it by hand, with the bullets nature gave him. To do more, you needed your own gun.']]},
 {img:'../../../assets/art/ch8/p24.jpg',alt:'Cambridge, around 1929: the young George Gamow (tall, untidy fair hair, round glasses) in Rutherford’s cluttered office explaining a curve on a sheet of paper; Ernest Rutherford, big, moustached, in a waistcoat, frowns at it and puffs a pipe',lines:[
  ['n','CAMBRIDGE, 1928–29.'],
  ['g','Now I come in again. I was at Cambridge with Rutherford, and I ran the tunnelling sums the other way: not getting OUT, getting IN.'],
  ['g','A proton has half an alpha’s charge, so a smaller wall to push against. I worked out that protons pushed by about a million volts should get into light nuclei often enough to see.'],
  ['g','Rutherford looked at my numbers and said, more or less: then build it.']]},
 {img:'../../../assets/art/ch8/p25.jpg',alt:'Cambridge, 1932: a tall stack of glass columns and metal domes with sparks crackling in a darkened lab; John Cockcroft and Ernest Walton, two young men in jackets, crouch in a small dark box at the base, peering at a screen; Rutherford leans in behind them',lines:[
  ['n','CAMBRIDGE, 1932.'],
  ['v','Cockcroft and Walton built a tower that pushed protons to hundreds of thousands of volts. They aimed them at lithium.'],
  ['v','On the screen: pairs of flashes flying apart. Lithium plus a proton had become two helium nuclei.'],
  ['g','Rutherford came to look, and would not stop looking. Ha.'],
  ['n','CASE CLOSED: CHAPTER V, “THE SMASHER” (1932, A FEW HUNDRED THOUSAND VOLTS).']]},
 {img:'../../../assets/art/ch8/p26.jpg',alt:'A cyan hologram of a balance: on one pan a lithium nucleus and a proton, on the other two helium nuclei that sit slightly lighter; the difference glows as a burst of speed lines on the helium side; Avram reads the balance',lines:[
  ['v','And the scale. The two heliums weigh a little LESS than lithium plus proton.'],
  ['a','So the missing mass became the speed.'],
  ['v','About seventeen million volts’ worth, from a proton pushed with well under one. E equals m c squared, checked in a lab.'],
  ['v','Rutherford’s nitrogen fork balances the same way, in reverse: it costs about one point two, and the masses say one point two.']]},
 {img:'../../../assets/art/ch8/p27.jpg',alt:'A cyan hologram of a cyclotron: two flat D-shaped halves in a magnetic field, a glowing particle spiralling outwards; a small timing light on the console flickers and dies as Avram leans one elbow on the console; Vera writes on her tablet without looking up',lines:[
  ['v','Lawrence in Berkeley had the clever version. Two D-shaped halves in a magnet. Flip the voltage between them in time, and the particle gets a kick every half turn.'],
  ['v','The trick: in a magnet, a slow particle and a fast one take the same time per lap. Faster ones just make bigger circles. So one steady rhythm works all the way out.'],
  ['n','(Avram leans on the console. The timing light goes out.)'],
  ['v','AVRAM EFFECT LOG, ENTRY THREE: cyclotron. Elbow.'],
  ['a','That’s not physics.'],
  ['v','It’s statistics now. Three is a pattern.']]},
 {img:'../../../assets/art/ch8/p28.jpg',alt:'A cyan hologram of a progression of ever larger rings, from a cyclotron the size of a hand to a ring around a building; Avram whistles; Vera scrolls',lines:[
  ['v','Then bigger: belt-charged spheres of a few million volts, larger cyclotrons, rings named for billions of volts. Each one a bigger gun for a smaller target.'],
  ['a','Same idea though. Push, wait, push.'],
  ['v','Rhythm. You’d know.']]},
 {img:'../../../assets/art/ch8/p29.jpg',alt:'The suit from behind: a compact module with a tiny spiral of light inside it locks onto the spine channel; Avram, keeping his elbows well away from everything, gives a thumbs up; Vera holds the console steady',lines:[
  ['n','PARTICLE GUN: READY TO INSTALL. CORE: 4 OF 7.'],
  ['v','A small accelerator, tuned to your spine. Toy: keep the rhythm.'],
  ['a','Elbows off the console. Got it.']]}
];
```
Image prompts (sheets L6, H3; Geo model on H3 for p24):
- **p23** (lab): cyan cloud-chamber photo hologram with many straight thick tracks and one forked track (long thin branch, short thick branch); Vera circling the fork; Avram squinting.
- **p24** (historical): Cambridge c. 1929; young Geo (George Gamow) (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, per ch7-H0, NOT a hologram here) in Rutherford's cluttered office explaining a curve on paper; Ernest Rutherford, big, moustached, waistcoat, frowning, pipe.
- **p25** (historical): Cambridge 1932; a tall stack of glass columns and metal domes with sparks in a dark lab; Cockcroft and Walton, two young men in jackets, crouched in a small dark box at the base peering at a screen; Rutherford leaning behind.
- **p26** (lab): cyan balance hologram; lithium nucleus + proton on one pan, two helium nuclei on the other sitting slightly lighter with a burst of speed lines; Avram reading the balance.
- **p27** (lab): cyan cyclotron hologram (two flat D-shaped halves, a glowing spiral); a small console timing light dying as Avram leans an elbow on the console; Vera writing on her tablet without looking up.
- **p28** (lab): cyan holograms of ever larger rings, from hand-sized to building-sized; Avram whistling; Vera scrolling.
- **p29** (lab): suit from behind; a compact module with a tiny spiral of light locking onto the spine channel; Avram, elbows held well away, thumbs up; Vera steadying the console.

### VIII.4 TOY: "Cyclotron Rhythm" (`toys.js`, root `#cyclo-root`)
Toy `<h2>`: **Toy: Cyclotron Rhythm**. Lead: *Flip the voltage across the gap at exactly the right beat, and the particle spirals outwards gaining a kick every half lap. Off the beat, it slows down. Tune for protons, then alphas, then size the machine for a target energy.*
**Physics.** Lap frequency `f = qB/(2πm)` (independent of speed). Proton at B = 1 T: **15.2 MHz**. Kick per gap crossing qV; two crossings per lap. Final energy at radius r: `E = (qBr)²/(2m)`.
- **M1 "Proton Beat".** B = 1.00 T. Tune the oscillator dial to 15.2 MHz (±0.2). Off-beat: the spiral stalls and drifts (visible).
- **M2 "Alpha Beat".** Swap to an alpha (2× charge, ~4× mass): **7.6 MHz** (±0.15). Avram's hint line: "Double charge, four times mass. Half the beat."
- **M3 "Size It".** Protons, 1 T, need 5.0 MeV for lithium with margin: choose the dee radius (**0.32 m**, ±0.01) and the number of laps at 50 kV per gap crossing (100 keV per lap → **50 laps**).
- **M4 EXPERT "Mystery Beam" (optional; BONUS, NOT IN THE BOOK).** B = 1.00 T, 50 kV per gap crossing. An unknown beam is loaded. The player tunes the beat until it stops stalling, reads the kick per crossing from the energy meter, then types the particle's **charge q** (in proton charges) and **mass m** (in proton masses, whole numbers) using `f = 15.2 MHz × q/m` and `kick = q × 50 keV`.
  | Beam | Tuned beat | Kick per crossing | Answer |
  |---|---|---|---|
  | 1 | 7.6 MHz | 50 keV | **q 1, m 2** (a heavy hydrogen nucleus; the same beat as an alpha, but half the kick) |
  | 2 | 5.07 MHz | 50 keV | **q 1, m 3** |
  | 3 | 10.13 MHz | 100 keV | **q 2, m 3** (a light helium) |
  Pass: q and m right (beat ±0.1 MHz). Beam 1 is the trap: alpha and heavy hydrogen share a beat, and only the kick tells the charge apart. Expert stars (`ch[8].ex[4]`): ✦ two beams; ✦✦ all three. Vera: "Same beat, different kick. The kick tells you the charge." Win line `Three unknowns named by a rhythm and a kick.` Store: optional `ch[8].ex[4]=true` (never gates `subs`, `chapterDone` or archive unlocks).
**Win** (sets `subs[4]`): M1–M3. Stars: 1 + (M1 and M2 tuned without stalls) + (M3 both values first try).
**On-screen text.** `B {B} T · BEAT {f} MHz · LAP {n} · ENERGY {E} MeV`. M1 pass `In step. Every lap the same time, bigger every lap.`. M2 pass `Alphas: half the beat.`. M3 pass `0.32 m, 50 laps, 5 MeV. Lithium doesn't stand a chance.`. Win `PARTICLE GUN ONLINE. CORE 4/7.`
**Vera lines.** Stalled: "You're pushing when it's coming towards you. Listen to the beat." · Win: "A drummer built an accelerator. Rutherford would've asked how many volts. Tell him a million is enough."
**Difficulty.** Easier: a metronome click marks the true beat. Harder: at high energy (BONUS: relativity) the lap slows slightly; the beat must drift down a little near the edge.
**SVG.** Two D shapes from above, a spiralling dot, a gap flash on each kick, the beat dial, and a tempo strip that turns green when in step.
**Hook.** `window.PW_CYCLO={mission:()=>m, beat(MHz), particle('p'|'alpha'), radius(m), laps(n), energy:()=>MeV, kick:()=>keV, identify(q,m)->{pass}}`.
**Drummer's tie-in.** *This IS a drum part: hit the gap on the beat and the groove builds. Rush or drag and it falls apart.*

### VIII.4 FIELD TEST: "Target Practice" (CASE FILE) · optional
**Scenario.** *Three jobs arrive at the accelerator: split lithium, change nitrogen into oxygen, and make an element unstable with the least energy spent. For each, choose the bullet (proton, alpha, neutron) and the minimum energy, and justify with the wall each bullet faces.*
**One level up.** The toy delivers an energy. The case file asks which particle and why, from the barrier idea in VIII.2 and the neutron's neutrality in VIII.3.
**Physics (toy walls in MeV, BONUS rounded).** Wall ∝ target charge × bullet charge. Lithium (Z 3): proton wall ~1 (tunnelling lets ~0.3 work; toy threshold 0.3); alpha wall ~2. Nitrogen (Z 7): alpha wall ~4, the reaction also costs ~1.2 → toy threshold 5 for an alpha (Rutherford's 7.7 MeV alphas worked). Any target: neutron wall 0 → a slow neutron is cheapest.
**Inputs (v2, no multiple choice).** Per job: bullet picker, energy stepper, and a number instead of a label: **barrier estimate** in MeV (±0.5 of the toy wall: lithium with a proton about 1, lithium with an alpha about 2, nitrogen with an alpha about 4, any neutron 0), and for the nitrogen job also **reaction cost** in MeV (about 1.2, ±0.5). The reason is the number the player can defend.
**Stars.** ★ lithium: proton at ≥ 0.3 MeV with a barrier estimate in range · ★ nitrogen: alpha at ≥ 5 MeV with barrier and reaction-cost estimates in range · ★ cheapest: slow neutron with barrier 0.
**Text.** `Job {j}: {bullet} at {E} MeV. {verdict}`. Final `Three jobs, three bullets. Fermi's favourite is next.`
**Vera.** Start: "Charge makes walls. Pick a small one, or none." · Proton for nitrogen → oxygen: "That makes something else. You need to add a helium." · 3 stars: "Neutrons. Remember you picked them. So did Fermi."

### VIII.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.4 · Smashing It on Purpose</h2>
<div class="patch">
 <div class="pn"><h3>v8.10 — RUTHERFORD: NITROGEN → OXYGEN (1919)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>First transmutation on purpose. Blackett's 1925 photo shows the fork. Energy books balance with E = mc².</li></ul></div>
 <div class="pn"><h3>v8.11 — GAMOW'S NUMBERS; COCKCROFT AND WALTON (1932)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Tunnelling in reverse: protons pushed by about a million volts or less get in. Lithium + proton → two heliums, ~17 MeV out.</li>
  <li><span class="tag note">CASE CLOSED</span>Chapter V's smasher teaser: 1932, a few hundred thousand volts.</li></ul></div>
 <div class="pn"><h3>v8.12 — LAWRENCE: THE CYCLOTRON</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Lap time doesn't depend on speed: one rhythm, a spiral of kicks. 15.2 MHz for protons at 1 tesla.</li>
  <li><span class="tag note">AVRAM EFFECT LOG</span>Entry 3: cyclotron, elbow.</li>
  <li><span class="tag new">INSTALLED</span>PARTICLE GUN: spine. CORE 4/7.</li>
  <li><span class="tag note">NEXT</span>VIII.5: a neutron, a uranium nucleus, a blackboard in Washington.</li></ul></div>
</div>
```
Part card: `PARTICLE GUN` · online `Particle Gun installed on the spine. CORE 4/7.` · offline `Tune the beat for protons and alphas and size the machine to bring this part online.`

### VIII.4 LAB ARCHIVE records (unlock `subs[4]`; STRETCH cut → `subs[5]`)
```js
 admiralty:{type:'DELETED SCENE',title:'Rutherford and the Admiralty',sub:'Chapter VIII · the man who opened the nucleus',panels:[
  {img:'../assets/art/ch8/p24.jpg',alt:'Rutherford frowning at Gamow’s curve in his cluttered office',lines:[
   ['n','DELETED SCENE. SERIOUS FILE.'],
   ['v','During the First World War the navy asked Rutherford to turn his lab over to hunting submarines. He told them that if he could break the atom, that would matter more than the war.'],
   ['v','Near the end of his life he argued with the physicist Leo Szilard about whether nuclear energy could ever be released in practice. Rutherford doubted it. He died in 1937.'],
   ['v','Fission was found about two years later, and six years after that an atomic bomb destroyed the city of Hiroshima.'],
   ['a','He didn’t see that coming.'],
   ['v','No. Gamow imagines him in heaven, grumbling that people used his discoveries to kill each other. Knowledge doesn’t choose how it’s used. People do.'],
   ['n','FILED.']]}]},
```
`R` row: `[8,'DELETED SCENE','Rutherford and the Admiralty','The man who opened the nucleus.','admiralty',4],` (**the one calm Hiroshima sentence in the whole game; teen-safety per plan section 5**).

### VIII.4 BUILD PROMPT
1. `chapters/ch8/f4/` (title `Holo-file VIII.4 — Smashing It on Purpose`, STRETCH chip): `f4.js` (`CH8_F4_STORY`, `subs[4]`), `toys.js` (`PW_CYCLO`), `field.js` (`PW_FT84={job(j),bullet(b),energy(E),barrier(MeV),cost(MeV),file()->{ok},stars:()=>s}`). Cameo switch as VIII.2.
2. Art `p23..p29` (archive reuses `p24`).
3. Store: `sub(8,4)`, `best(8,'toy',4,s)`, `best(8,'ft',4,s)`. STRETCH cut: picker hides f4, `admiralty` moves to `subs[5]`, Avram Effect entry 3 moves to VIII.6 p40 (alt line in section 8).
4. iPad test: spiral animation smooth; beat dial fine-step (0.05 MHz) with tap +/−; optional metronome audio only after a tap (Safari autoplay rule); reload; offline.

---
## VIII.5 "The Chain" (f5) · CORE · Part: ROD CONTROLLER · patches v8.13 to v8.16
Header small line: `HOLO-FILE VIII.5 · FISSION AND THE CHAIN REACTION`. Story `<h2>`: **One neutron, then two, then more**. Picker hook: *Fermi slows neutrons down with a block of wax. In Berlin a chemist finds barium where uranium should be; in exile, a physicist works out why. A conference in Washington goes quiet, and a reporter gets thrown out. Then a pile of graphite under a stadium goes critical.*
Sources: notes "Fermi's neutrons", "Fission", "Washington, January 1939" (Gamow firsthand), "Chain reaction", "The first pile". Smile: no (tell: she stops scrolling at p35 and leaves the line alone). Ledger unchanged. Gamow cameo: p33–p34. **The bomb: one short, serious line in p35; Hiroshima itself only in the `admiralty` record (VIII.4).**

### VIII.5 STORY (`chapters/ch8/f5/story.js`)
```js
/* Holo-file VIII.5 "The Chain": STORY. Facts: ch8 notes, Fermi (Rome, 1934, slow neutrons), Hahn and Strassmann (barium, Dec 1938), Meitner and Frisch (fission), Washington Jan 1939 (Gamow firsthand), 2.5 neutrons per fission, U-235 0.7%, Chicago 2 Dec 1942 (paraphrased; one serious line on the bomb). Speaker g = Geo hologram. Art: assets/art/ch8/p30..p37.jpg */
window.CH8_F5_STORY=[
 {img:'../../../assets/art/ch8/p30.jpg',alt:'Rome, 1934: in a sunny lab corridor, Enrico Fermi and young colleagues hurry along carrying small radioactive samples at arm’s length; one bench has a block of white wax with a small source inside, and a counter beside it',lines:[
  ['n','ROME, 1934.'],
  ['v','Fermi took Chadwick’s neutrons and fired them at everything in the periodic table, element by element. Lots of things became radioactive.'],
  ['v','Then a surprise: put a block of wax in the way and the effect got much STRONGER.'],
  ['a','Slower is better?']]},
 {img:'../../../assets/art/ch8/p31.jpg',alt:'A cyan hologram of a fast neutron bouncing off many light hydrogen nuclei like a billiard ball off equal balls, slowing with each hit; beside it a slow neutron lingering near a large nucleus and being swallowed; Avram racks invisible billiard balls',lines:[
  ['v','Wax is full of hydrogen: balls the same mass as a neutron. Each bump knocks a lot of its speed off, like billiards.'],
  ['v','A slow neutron hangs around a nucleus longer and is much more likely to be swallowed.'],
  ['a','So you want to slow them down. With something light.'],
  ['v','Hold that. It’s the field test.']]},
 {img:'../../../assets/art/ch8/p32.jpg',alt:'Two scenes side by side. Left: Berlin, December 1938, Otto Hahn, a solid man with a moustache, and Fritz Strassmann at a lab bench with flasks, looking puzzled at a result. Right: a snowy Swedish woodland path, Lise Meitner, small and dark-haired in a winter coat, walking and talking with her nephew Otto Frisch, who wears skis; Frisch sketches a drop splitting in two in a notebook',lines:[
  ['n','BERLIN AND SWEDEN, WINTER 1938.'],
  ['v','In Berlin, Otto Hahn and Fritz Strassmann bombarded uranium with neutrons and found barium. Half the size. Impossible.'],
  ['v','Lise Meitner had worked with Hahn for thirty years. She had just been forced to flee Germany under the Nazis. She and her nephew Otto Frisch worked it out on a winter walk in Sweden.'],
  ['v','The uranium nucleus is like a wobbly drop. The neutron makes it wobble until it pinches in two. Fission. And a lot of energy: E equals m c squared again.'],
  ['a','Two Ottos.'],
  ['v','Gamow noticed that too.']]},
 {img:'../../../assets/art/ch8/p33.jpg',alt:'Washington, January 1939: a crowded wood-panelled conference room; Niels Bohr, tall, gentle, at the front; Fermi at the blackboard writing quickly; a young George Gamow (tall, untidy fair hair, round glasses) at the side watching; a sleepy reporter in the back row suddenly sitting up with a notepad',lines:[
  ['n','WASHINGTON, JANUARY 1939.'],
  ['g','I was running this meeting, a small conference on theoretical physics. Bohr arrived with the news from Meitner. The room turned into an argument at once: could you get energy out on a big scale?'],
  ['g','Fermi went to the blackboard. In the back, a newspaper reporter who had been sleeping woke up and started writing.'],
  ['g','Merle Tuve threw him out. “Too technical.” That was the first atomic secret.']]},
 {img:'../../../assets/art/ch8/p34.jpg',alt:'Morning: the young Gamow in pyjamas and a dressing gown holding an old candlestick telephone to his ear with a startled expression; a newspaper on the table; through the window, Washington rooftops',lines:[
  ['g','It did not work very well. Bits leaked and got printed.'],
  ['g','Next morning, the telephone: Oppenheimer, calling long-distance from California. “What is going on?”'],
  ['v','Everyone understood the same thing at once. Each fission gives off more neutrons.']]},
 {img:'../../../assets/art/ch8/p35.jpg',alt:'A cyan hologram of a chain: one neutron splits one nucleus, which releases two or three neutrons, which split two or three more, branching into a glowing tree; a second version beside it where most branches are caught by grey rods and the tree stays the same width; Vera stands still, not scrolling; Avram watches the branching tree grow',lines:[
  ['v','About two and a half neutrons per fission. If more than one of them, on average, causes another fission, the numbers multiply every step. In a fraction of a second.'],
  ['v','Let it run away and you get a bomb. That was built, and it was used. It’s serious, and it stays serious.'],
  ['a','And if exactly one goes on each time?'],
  ['v','Then it holds steady. A reactor. Same physics, controlled. Rods that soak up spare neutrons.']]},
 {img:'../../../assets/art/ch8/p36.jpg',alt:'Chicago, 2 December 1942: under the concrete stands of a university stadium, in a converted squash court, a huge dark pile of graphite blocks; Enrico Fermi in a suit, calm, holding a slide rule; workers on a balcony; one man on a ladder with an axe beside a rope, a safety rod hanging; frost on the windows',lines:[
  ['n','CHICAGO, 2 DECEMBER 1942.'],
  ['v','Natural uranium is only about 0.7 percent of the kind that splits easily. So Fermi built a pile: uranium lumps in tons of very pure graphite to slow the neutrons, under the stands of a university football stadium.'],
  ['v','He pulled the control rods out bit by bit, doing sums on a slide rule. Mid-afternoon, the count stopped levelling off. It held itself going. The first chain reaction anyone ever controlled.'],
  ['a','Someone had an axe?'],
  ['v','To cut a rope and drop a safety rod if needed. Low-tech backup. Good engineering.']]},
 {img:'../../../assets/art/ch8/p37.jpg',alt:'The suit from behind: a row of slim silver control rods slides into a sleeve on the spine channel, a steady, even cyan glow between them; Avram watches a level bar hold perfectly flat; Vera nods once',lines:[
  ['n','ROD CONTROLLER: READY TO INSTALL. CORE: 5 OF 7.'],
  ['v','Your spine now carries a reactor’s brain: the bit that keeps it at exactly one.'],
  ['a','Exactly one. Not more.'],
  ['v','Not more. Toy: hold the line.']]}
];
```
Image prompts (sheets L7, H3, H4; Geo model on H4 for p33, p34):
- **p30** (historical): Rome 1934; sunny lab corridor, Enrico Fermi and young colleagues hurrying with small samples at arm's length; a bench with a block of white wax around a small source and a counter.
- **p31** (lab): cyan hologram of a fast neutron bouncing off equal-mass hydrogen nuclei like billiard balls, slowing; a slow neutron lingering by a large nucleus and being swallowed; Avram racking invisible billiard balls.
- **p32** (historical): split scene; left: Berlin December 1938, Otto Hahn (solid, moustache) and Fritz Strassmann at a bench with flasks, puzzled; right: snowy Swedish woodland path, Lise Meitner (small, dark-haired, winter coat) walking with nephew Otto Frisch on skis, sketching a drop splitting in a notebook.
- **p33** (historical): Washington, January 1939; crowded wood-panelled room; Niels Bohr (tall, gentle) at the front; Fermi writing fast at a blackboard; young Geo (very tall, lanky, pen behind his ear) at the side; a sleepy reporter in the back sitting up with a notepad.
- **p34** (historical): morning; young Geo (very tall, lanky, untidy fair hair, pen on the bedside table) in pyjamas and dressing gown with an old candlestick telephone, startled; a newspaper on the table; Washington rooftops outside.
- **p35** (lab): cyan hologram chain reaction as a branching glowing tree; beside it a version where grey rods catch most branches and the tree stays the same width; Vera standing still; Avram watching. **No explosion imagery.**
- **p36** (historical): Chicago, 2 December 1942; under concrete stadium stands, a converted squash court; a huge dark pile of graphite blocks; Fermi in a suit with a slide rule, calm; people on a balcony; a man on a ladder with an axe beside a rope holding a safety rod; frost on windows. No team names, no logos.
- **p37** (lab): suit from behind; slim silver control rods sliding into a sleeve on the spine channel, steady cyan glow; Avram watching a level bar hold flat; Vera nodding once.

### VIII.5 TOY: "Hold the Line" (`toys.js`, root `#chain-root`)
Toy `<h2>`: **Toy: Hold the Line**. Lead: *Each generation, every neutron either causes a fission (2.5 new neutrons) or gets lost. Set the rods so the multiplication factor k stays at exactly one: below it the chain dies, above it the count runs away.*
**Physics.** `k = 2.5 × f`, f = share of neutrons that cause a fission (rods lower f). Population `Nₙ = N₀·kⁿ`.
- **M1 "Critical".** Find f for k = 1: **0.40** (±0.005).
- **M2 "Slightly Over".** k = 1.01 for 100 generations from 100 neutrons: predict N (**≈ 270**, accept 250–290). Then k = 0.99: (**≈ 37**, accept 33–40). "Small changes, big results."
- **M3 "Hold It".** Live run: random disturbances nudge f (seeded); keep k within 0.98–1.02 for 60 s by moving rods. Fail on k > 1.05 for 2 s ("SCRAM": rods drop, the run restarts; no explosion graphics).
**Win** (sets `subs[5]`): M1–M3. Stars: 1 + (M2 both first try) + (M3 never outside 0.99–1.01 for more than 3 s).
**On-screen text.** `RODS {r}% · f {f} · k {k} · NEUTRONS {N}`. M1 pass `k = 1.000. Critical: steady, not dangerous. Just right.`. M2 pass `One percent over, a hundred steps: nearly three times as many.`. M3 pass `Held for a minute. In 1942 they held it for minutes, then dropped the rods back in.`. SCRAM `SCRAM: rods in. Count dropping. Try again.` Win `ROD CONTROLLER ONLINE. CORE 5/7.`
**Vera lines.** M2 linear guess (≈ 200): "It's multiplied, not added. Powers." · SCRAM: "That's what the axe was for." · Win: "Critical means balanced. People use it to mean panic. Physicists don't."
**Difficulty.** Easier: a "suggested rods" ghost marker. Harder: a delayed response (BONUS: real reactors are controllable because some neutrons come out late).
**SVG.** A rod bank with a slider, a neutron-count graph on a log scale with a band at k = 1, a branching-tree mini-view.
**Hook.** `window.PW_CHAIN={mission:()=>m, rods(pct), share:()=>f, k:()=>k, predict(N)->{pass}, tick(dt)}`.
**Drummer's tie-in.** *Keeping a groove steady with a band leaning ahead: you pull them back a little every bar. Too much and it drags, too little and it runs away.*

### VIII.5 FIELD TEST: "Moderator Match" (FORECAST) · optional
**Scenario.** *A neutron leaves a fission at about 2 MeV and needs to get to the slow speed where it's easily swallowed (about 0.025 eV, a slowdown by 80 million). Forecast how many bumps it takes in hydrogen, deuterium, carbon and lead, then pick the moderator for a pile of natural uranium, which can't afford to lose neutrons.*
**One level up.** The story said "slow them with something light". The forecast quantifies it and adds the catch: ordinary hydrogen also swallows neutrons, which is why Fermi's pile used graphite.
**Physics (standard averages).** Bumps to slow 2 MeV → 0.025 eV: hydrogen ≈ **18**, deuterium ≈ **25**, carbon ≈ **115**, lead ≈ **2,000** (rule: the heavier the target, the less each bump takes). Absorption (toy ranks): hydrogen high, deuterium very low, carbon low, lead low.
**Inputs.** Four forecast boxes (bands accepted: H 10–30, D 15–40, C 80–150, Pb ≥ 1,000); a moderator pick for natural uranium with a reason chip.
**Stars.** ★ ordering right (H < D < C ≪ Pb) · ★ all four within bands · ★ natural-uranium pick: carbon (graphite) or heavy water, with the "doesn't swallow neutrons" chip; hydrogen gets "slows best, but swallows too many".
**Text.** `Forecast {x} bumps; real ≈ {y}. {verdict}`. Final `Graphite: slower to slow, but it doesn't eat the neutrons. That's what Chicago chose.`
**Vera.** Start: "Bounce a ping-pong ball off a bowling ball. Then off another ping-pong ball." · Lead picked: "It barely notices the neutron. You'd be there all day." · 3 stars: "You just designed 1942. Correctly."

### VIII.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.5 · The Chain</h2>
<div class="patch">
 <div class="pn"><h3>v8.13 — FERMI: NEUTRONS AND THE WAX BLOCK (1934)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Neutrons fired at every element. Slowed neutrons (hydrogen-rich wax) are swallowed far more easily.</li></ul></div>
 <div class="pn"><h3>v8.14 — HAHN & STRASSMANN; MEITNER & FRISCH: FISSION (1938–39)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Barium out of uranium. The nucleus splits like a wobbly drop. E = mc² supplies the energy.</li></ul></div>
 <div class="pn"><h3>v8.15 — WASHINGTON, JANUARY 1939</h3><ul>
  <li><span class="tag note">NOTE</span>The news hits a conference; a reporter is sent out; the first secret leaks anyway.</li>
  <li><span class="tag dep">WARNING</span>~2.5 neutrons per fission: a chain can run away. It became a bomb, and it was used. Serious, permanently.</li></ul></div>
 <div class="pn"><h3>v8.16 — CHICAGO: THE FIRST PILE (2 DECEMBER 1942)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Graphite + natural uranium (0.7% of the easily split kind) + control rods. k = 1, held. A controlled chain reaction.</li>
  <li><span class="tag new">INSTALLED</span>ROD CONTROLLER: spine. CORE 5/7.</li>
  <li><span class="tag note">NEXT</span>VIII.6: the reactor that's been running for billions of years. Look up.</li></ul></div>
</div>
```
Part card: `ROD CONTROLLER` · online `Rod Controller installed on the spine. CORE 5/7.` · offline `Find critical, predict a slight imbalance and hold the line for a minute to bring this part online.`

### VIII.5 LAB ARCHIVE records (unlock `subs[5]`)
```js
 washington1939:{type:'HOLO-RECORD',title:'Washington, January 1939',sub:'Chapter VIII · told by Gamow, who ran the meeting',panels:[
  {img:'../assets/art/ch8/p33.jpg',alt:'Fermi at the blackboard, Bohr at the front, the reporter sitting up in the back',lines:[
   ['n','HOLO-RECORD. FIRSTHAND.'],
   ['v','Gamow organised a yearly small conference in Washington. In January 1939 Bohr came with the fission news, and the meeting forgot its own programme.'],
   ['v','Merle Tuve sent the reporter out for being in a meeting “too technical” for him. Gamow saw it as the start of secrecy around atomic physics.'],
   ['v','But enough reached the papers. Labs around the country tried it within days, and Oppenheimer’s call came the next morning.'],
   ['n','FILED.']]}]},
 twoOttos:{type:'FIELD NOTE',title:'Note the two Ottos',sub:'Chapter VIII · Hahn, Meitner and Frisch',panels:[
  {img:'../assets/art/ch8/p32.jpg',alt:'Hahn and Strassmann at their bench; Meitner and Frisch on the snowy path',lines:[
   ['n','FIELD NOTE.'],
   ['v','Otto Hahn found the barium; Otto Frisch, with his aunt Lise Meitner, explained it. Gamow points out the two Ottos with a wink.'],
   ['v','Meitner, who had shared Hahn’s work for decades, had been forced out of Germany months earlier because she was of Jewish descent. She did the decisive thinking in exile.'],
   ['v','Forty years before, Hahn had been one of the people finding new radioactive substances, the same trail Curie started. Long careers make strange circles.'],
   ['n','FILED.']]}]},
```
`R` rows: `[8,'HOLO-RECORD','Washington, January 1939','Told by Gamow, who ran the meeting.','washington1939',5],` `[8,'FIELD NOTE','Note the two Ottos','Hahn, Meitner and Frisch.','twoOttos',5],`

### VIII.5 BUILD PROMPT
1. `chapters/ch8/f5/` (title `Holo-file VIII.5 — The Chain`): `f5.js` (`CH8_F5_STORY`, `subs[5]`), `toys.js` (`PW_CHAIN`), `field.js` (`PW_FT85={forecast(mat,n),pick(mat,chip),check()->{order,bands,pick},stars:()=>s}`). Cameo switch.
2. Art `p30..p37` (archive reuses `p32`, `p33`).
3. Store: `sub(8,5)`, `best(8,'toy',5,s)`, `best(8,'ft',5,s)`.
4. iPad test: M3 rods slider responsive under a running sim (requestAnimationFrame; pause on `visibilitychange`); SCRAM screen calm (no red flashing, no explosion); reload; offline.

---
## VIII.6 "The Sun's Recipe" (f6) · CORE · Part: STAR CORE · patches v8.17 to v8.21
Header small line: `HOLO-FILE VIII.6 · THERMONUCLEAR REACTIONS`. Story `<h2>`: **What keeps the Sun burning**. Picker hook: *The Sun can't be a fire and it can't just be shrinking: neither lasts long enough. Two young scientists guess the answer on a walk and are not allowed to give their paper the title they wanted. The Sun turns out to be a nuclear furnace, and people have been trying to build a small one ever since.*
Sources: notes "Thermonuclear reactions" (contraction, Eddington's temperature, Atkinson and Houtermans 1929, Bethe and Weizsäcker, Critchfield, deuterium and tritium, magnetic confinement, Stellarator and the Perhapsatron); "Nuclear structure" extras for the archive (Wheeler's doughnut, magic numbers). Smile: no (tell: the joke title gets one raised eyebrow, nothing more). **The spine glows (p44).** Gamow cameo: p40.

### VIII.6 STORY (`chapters/ch8/f6/story.js`)
```js
/* Holo-file VIII.6 "The Sun's Recipe": STORY. Facts: ch8 notes, Helmholtz-Kelvin contraction (too short), Eddington (core of millions of degrees), Atkinson and Houtermans 1929 (tunnelling in the Sun), Bethe and Weizsacker (carbon cycle), Critchfield (proton-proton chain), Sun loses about 4x10^11 tonnes a day, controlled fusion (paraphrased; Gamow's 1961 hopes marked; modern status BONUS). Speaker g = Geo hologram. Art: assets/art/ch8/p38..p44.jpg */
window.CH8_F6_STORY=[
 {img:'../../../assets/art/ch8/p38.jpg',alt:'A cyan hologram of the Sun hanging over the hangar table; beside it a hologram of a heap of coal burning out quickly and a slowly shrinking ball, both running out long before a long timeline of rock layers and fossils ends; Avram looks from the Sun to the timeline',lines:[
  ['v','The Sun has been shining for billions of years. The rocks say so. If it were coal, it would burn out in a few thousand.'],
  ['v','In the 1800s Helmholtz and Kelvin tried another idea: the Sun slowly shrinking under its own weight, heating up as it squeezes. Better, but still only tens of millions of years. Not nearly long enough.'],
  ['a','So there’s a better fuel.'],
  ['v','You’ve been installing it all chapter.']]},
 {img:'../../../assets/art/ch8/p39.jpg',alt:'A cyan cutaway of the Sun showing a glowing core with countless tiny protons rushing about and colliding; a small wall appears between two protons and one tunnels through it; Vera points at the tunnelling pair',lines:[
  ['v','Eddington worked out that the Sun’s centre is at millions of degrees: about fifteen million, by today’s figure. Protons there are fast, but still far too slow to get over each other’s walls.'],
  ['a','Tunnelling.'],
  ['v','Tunnelling. Plus the fact that they keep colliding, for billions of years. A tiny chance per hit, repeated forever, is a sure thing.']]},
 {img:'../../../assets/art/ch8/p40.jpg',alt:'Göttingen hills in 1929: two young men walking on a country path, Robert Atkinson, a tall Englishman with a pipe, and Fritz Houtermans, lively, dark-haired, gesturing at the setting sun; the Geo hologram stands in the corner of the scene, pointing at them proudly',lines:[
  ['g','1929. Atkinson and Houtermans, my friends, used my new tunnelling idea on the Sun. It worked: nuclear reactions in the hot centre, fed by heat. Thermonuclear.'],
  ['g','They gave their paper a playful title about cooking helium in a pot. The editor of the journal had no sense of humour and changed it.'],
  ['v','Editors. Consistently the villains of this book.']]},
 {img:'../../../assets/art/ch8/p41.jpg',alt:'A cyan hologram of two recipes side by side: on the left a ring of carbon, nitrogen and oxygen nuclei passing protons around and releasing a helium nucleus each loop; on the right a simple ladder where hydrogen builds to deuterium, then helium-3, then helium-4; four protons go in on both sides and one helium comes out',lines:[
  ['v','About ten years later, two recipes. Bethe and Weizsäcker: a cycle where carbon catches protons one by one and hands back a helium. Carbon is the trap, and it comes out unchanged.'],
  ['v','Critchfield, a student of Gamow’s: protons joining each other directly, a step at a time.'],
  ['v','Both end the same way: four protons in, one helium out. The helium weighs a little less. The difference is sunshine.'],
  ['a','E equals m c squared. Again.'],
  ['v','The Sun loses about four hundred billion tonnes a day, as light. It has plenty more.']]},
 {img:'../../../assets/art/ch8/p42.jpg',alt:'A cyan hologram of a person standing next to a hologram Sun, each with a tiny heat meter; surprisingly the person’s meter reads higher per gram; Avram stares at his own hand',lines:[
  ['v','Here’s the strange part. Gram for gram, the Sun is a slow burner. Averaged over its whole mass, a gram of Sun gives off less heat than a gram of you.'],
  ['a','I’m hotter than the Sun?'],
  ['v','Per gram. The Sun just has a ridiculous number of grams.'],
  ['n','(Vera raises one eyebrow. That’s all.)']]},
 {img:'../../../assets/art/ch8/p43.jpg',alt:'A cyan hologram of a ring-shaped vacuum chamber with a twisted glowing plasma held away from the walls by magnetic coils; a second hologram where a plasma column pinches thin and wriggles out of line; Avram tries to steady it with his hands',lines:[
  ['v','On Earth, the easiest fuel is heavy hydrogen: deuterium, about one water molecule in three thousand, and tritium, made in reactors. They need hundreds of millions of degrees, and no wall can touch that.'],
  ['v','So you hold the hot gas with magnets. Princeton built a twisted ring. Los Alamos named one of theirs the Perhapsatron.'],
  ['a','Perhaps-a-tron.'],
  ['v','Gamow, writing in 1961, thought success might come soon. BONUS, NOT IN THE BOOK: in 2022 a laser experiment got more energy out than its lasers put in. A working power plant doesn’t exist yet.']]},
 {img:'../../../assets/art/ch8/p44.jpg',alt:'The suit from behind in a darkened hangar: the whole spine channel lights up from bottom to top in a steady vertical cyan glow as a final small bright module seats at the top; the chest, seen at an angle, stays plain red and silver; Avram turns his head to see the glow; Vera stands back with the tablet lowered',lines:[
  ['n','STAR CORE: INSTALLED. CORE: 6 OF 7. SPINE: ONLINE.'],
  ['v','A star, on your back. Small, contained, held by magnets.'],
  ['a','It’s glowing.'],
  ['v','Down the spine, where the plan said. One file left. Toy: hold the plasma.']]}
];
```
Image prompts (sheets L8, L9, H5; Geo model on H5 for p40):
- **p38** (lab): cyan Sun hologram over the hangar table; a coal heap burning out quickly and a slowly shrinking ball, both fading long before a long timeline of rock layers and fossils ends; Avram looking between them.
- **p39** (lab): cyan cutaway Sun with a glowing core of countless rushing protons; a small wall between two protons, one tunnelling through; Vera pointing.
- **p40** (historical, with Geo hologram inset): hills near Göttingen 1929; Robert Atkinson (tall Englishman, pipe) and Fritz Houtermans (lively, dark-haired) walking a country path, gesturing at the setting sun; the cyan Geo hologram in a corner pointing proudly.
- **p41** (lab): two cyan recipe holograms: a ring of carbon, nitrogen and oxygen nuclei passing protons and releasing a helium each loop; a ladder of hydrogen → deuterium → helium-3 → helium-4; four protons in, one helium out on both.
- **p42** (lab): cyan hologram of a person beside a hologram Sun, each with a tiny heat meter (no numbers), the person's meter higher; Avram staring at his own hand; Vera with one eyebrow raised, otherwise a neutral expression.
- **p43** (lab): cyan ring-shaped vacuum chamber with a twisted glowing plasma held off the walls by coils; a second plasma column pinching thin and wriggling; Avram trying to steady it with his hands.
- **p44** (lab): suit from behind in a dark hangar; the whole spine channel lighting from bottom to top in a steady vertical cyan glow as a final small module seats at the top; chest at an angle, plain red and silver, no glow, no emblem; Avram turning his head; Vera standing back, tablet lowered.

### VIII.6 TOY: "Magnetic Bottle" (`toys.js`, root `#bottle-root`)
Toy `<h2>`: **Toy: Magnetic Bottle**. Lead: *A gas at a hundred million degrees melts any wall. Charged particles in a magnetic field circle instead of flying straight. Find the circle size, then the field that keeps the plasma off the walls, then hold it while it wriggles.*
**Physics.** Circle radius `r = mv/(qB)`. Deuterium at 10⁸ K: v ≈ 1.1×10⁶ m/s (BONUS: typical thermal speed).
- **M1 "Circle Size".** Deuteron (m = 3.34×10⁻²⁷ kg, q = 1.6×10⁻¹⁹ C), B = 1 T: compute r (**≈ 2.3 cm**, ±0.2).
- **M2 "Tight Enough".** The chamber needs r < 1 cm: find the minimum B (**≈ 2.3 T**, ±0.1). Then the electron at the same temperature: pick "smaller circle" (≈ 0.4 mm; electrons are light).
- **M3 "Hold It".** Live: the plasma drifts and kinks (seeded); adjust coil strength and a twist slider to keep it centred for 30 s. Touching the wall resets (plasma cools, no drama).
**Win** (sets `subs[6]`): M1–M3. Stars: 1 + (M1 and M2 first try) + (M3 never within 20% of the wall).
**On-screen text.** `B {B} T · RADIUS {r} cm · WALL GAP {g}%`. M1 pass `2.3 cm circles. A magnetic leash.`. M2 pass `2.3 tesla: under a centimetre. The wall stays cold.`. M3 pass `Held for 30 seconds. The real ones aim for much longer.`. Win `STAR CORE ONLINE. CORE 6/7.`
**Vera lines.** M2 picks "bigger" for electrons: "Lighter means a tighter circle. Look at the m." · M3 reset: "It wriggles. Every plasma does. That's why it's hard." · Win: "The Sun uses gravity for a bottle. You get magnets."
**Difficulty.** Easier: a guide ring shows safe zone. Harder: the twist must be adjusted as current rises (pinch).
**SVG.** A torus cross-section, gyrating dots, coil strength and twist sliders, a wall-gap bar.
**Hook.** `window.PW_BOTTLE={mission:()=>m, field(T), radius(cm)->{pass}, pick('smaller'|'bigger'), twist(x), tick(dt)}`.
**Drummer's tie-in.** *Holding a press roll: keep the sticks bouncing in a tight space without letting them hit the rim.*

### VIII.6 FIELD TEST: "Pick a Star" (FORECAST) · optional
**Scenario.** *Three stars with core temperatures of 12, 15 and 25 million degrees. Both recipes run in each. Forecast which one supplies most of each star's power, and the temperature where they swap.*
**One level up.** The story said "two recipes". The forecast shows why stars like the Sun use one and heavier stars the other: the carbon cycle is far more sensitive to temperature.
**Physics (toy scaling, standard exponents rounded).** Proton chain rate ∝ T⁴; carbon cycle ∝ T¹⁷. At 15 million degrees (Sun-like), toy ratio carbon : proton = 0.1. Ratio at T = 0.1 × (T/15)¹³. Crossover: (T/15)¹³ = 10 → **T ≈ 18 million degrees** (BONUS: real crossover ≈ 17 million). 12 MK: ratio ≈ 0.006 (proton chain). 25 MK: ratio ≈ 76 (carbon cycle).
**Inputs.** Three recipe toggles (one per star), a crossover temperature dial (accept 16–20 MK).
**Stars.** ★ 12 and 15 MK: proton chain · ★ 25 MK: carbon cycle · ★ crossover within 16–20 MK.
**Text.** `Star {T} MK: carbon/proton ≈ {r}. {verdict}`. Final `The Sun runs mostly on the proton chain; bigger, hotter stars on carbon.`
**Vera.** Start: "Seventeen versus four. Small rises in temperature matter a lot more to one of them." · 3 stars: "Bethe got a Nobel Prize for working this out."

### VIII.6 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.6 · The Sun's Recipe</h2>
<div class="patch">
 <div class="pn"><h3>v8.17 — THE SUN'S FUEL PROBLEM</h3><ul>
  <li><span class="tag fix">BUG FOUND</span>Fire: thousands of years. Contraction: tens of millions. The rocks need billions.</li></ul></div>
 <div class="pn"><h3>v8.18 — ATKINSON & HOUTERMANS: THERMONUCLEAR (1929)</h3><ul>
  <li><span class="tag fix">BUG FIX</span>Heat + tunnelling + forever = nuclear reactions in the Sun's core. Their joke title was cut by the editor.</li></ul></div>
 <div class="pn"><h3>v8.19 — BETHE & WEIZSÄCKER; CRITCHFIELD: TWO RECIPES</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>The carbon cycle and the proton chain: 4 protons → 1 helium. The Sun loses ~4×10¹¹ tonnes a day as light.</li>
  <li><span class="tag note">NOTE</span>Gram for gram, you out-glow the Sun.</li></ul></div>
 <div class="pn"><h3>v8.20 — FUSION ON EARTH</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Deuterium (1 molecule in ~3,000) and tritium; magnetic bottles; the Stellarator; the Perhapsatron.</li>
  <li><span class="tag note">BONUS, NOT IN THE BOOK</span>2022: first lab fusion to give out more than the lasers put in. No power plant yet.</li></ul></div>
 <div class="pn"><h3>v8.21 — SPINE ONLINE</h3><ul>
  <li><span class="tag new">INSTALLED</span>STAR CORE: top of the spine. CORE 6/7. The whole spine glows. Chest: plain, as designed.</li>
  <li><span class="tag note">NEXT</span>VIII.7: full-suit diagnostics. Everything, at once. The last file.</li></ul></div>
</div>
```
Part card: `STAR CORE` · online `Star Core installed at the top of the spine. CORE 6/7. Spine online.` · offline `Size the circles, find the field and hold the plasma to bring this part online.`

### VIII.6 LAB ARCHIVE records (unlock `subs[6]`)
```js
 protonTrap:{type:'FIELD NOTE',title:'The proton trap',sub:'Chapter VIII · a title the editor cut',panels:[
  {img:'../assets/art/ch8/p40.jpg',alt:'Atkinson and Houtermans walking on the hill path',lines:[
   ['n','FIELD NOTE.'],
   ['v','Atkinson and Houtermans pictured a nucleus in the Sun that catches protons one by one until it has enough to spit out a helium: a proton trap. They didn’t know which nucleus.'],
   ['v','About ten years later Bethe and Weizsäcker found it: carbon. The playful title they wanted was replaced by a serious one.'],
   ['a','What was the title?'],
   ['v','Something about cooking helium in a pot. Gamow tells it; we don’t print it word for word. The physics survived the editor.'],
   ['n','FILED.']]}]},
 perhapsatron:{type:'FIELD NOTE',title:'The Perhapsatron',sub:'Chapter VIII · naming things honestly',panels:[
  {img:'../assets/art/ch8/p43.jpg',alt:'The ring-shaped plasma chamber hologram',lines:[
   ['n','FIELD NOTE.'],
   ['v','Most machines get grand names. Los Alamos called one of its early fusion devices the Perhapsatron: perhaps it will work.'],
   ['v','Gamow liked that. So do we. BONUS, NOT IN THE BOOK: it is still “perhaps”, sixty-odd years later, but closer.'],
   ['n','FILED.']]}]},
 doughnut:{type:'BONUS',title:'Wheeler’s doughnut',sub:'Chapter VIII · a fun idea nobody built',panels:[
  {img:'../assets/art/ch8/a4.jpg',alt:'A cyan hologram of a gigantic battleship hanging from a cable as thin as a spider’s thread, made of linked glowing rings; Avram looks up at it open-mouthed; Vera checks a reading on her tablet',lines:[
   ['n','BONUS IDEA FROM THE BOOK (NEVER PUBLISHED).'],
   ['v','John Wheeler wondered about enormous nuclei shaped like rings, held together by electrons running round them like wire on a coil. Link them into a chain thin as a cobweb.'],
   ['v','Strong enough to hold a battleship. One problem: a metre of it would weigh about a thousand tonnes.'],
   ['a','So you’d need a battleship to hold the cable.'],
   ['v','Gamow included it as fun. Not every idea has to work to be worth thinking.'],
   ['n','FILED.']]}]},
 magicNumbers:{type:'MYTH BUSTED',title:'Magic numbers and a birthday',sub:'Chapter VIII · the nuclear shell model',panels:[
  {img:'../assets/art/ch8/p1.jpg',alt:'The nucleus hologram zoomed to fill the table',lines:[
   ['n','MYTH BUSTED.'],
   ['v','Nuclei with 2, 8, 20, 28, 50, 82 or 126 protons or neutrons are extra stable, like full electron shells. Maria Mayer in Chicago and Hans Jensen in Heidelberg explained it independently and shared a Nobel Prize.'],
   ['v','The book’s footnote says that when they met, they found they shared a birthday.'],
   ['a','Do they?'],
   ['v','BONUS check: no. Hers was 28 June 1906, his 25 June 1907. Three days and a year apart. Nice story, not true.'],
   ['n','MYTH BUSTED. FILED.']]}]},
```
`R` rows: `[8,'FIELD NOTE','The proton trap','A title the editor cut.','protonTrap',6],` `[8,'FIELD NOTE','The Perhapsatron','Naming things honestly.','perhapsatron',6],` `[8,'BONUS','Wheeler’s doughnut','A fun idea nobody built.','doughnut',6],` `[8,'MYTH BUSTED','Magic numbers and a birthday','The nuclear shell model.','magicNumbers',6],`
Image prompt **a4** (lab, sheet L9): cyan hologram of a gigantic battleship hanging from a cable thin as a spider's thread made of linked glowing rings; Avram open-mouthed; Vera checking her tablet.

### VIII.6 BUILD PROMPT
1. `chapters/ch8/f6/` (title `Holo-file VIII.6 — The Sun's Recipe`): `f6.js` (`CH8_F6_STORY`, `subs[6]`), `toys.js` (`PW_BOTTLE`), `field.js` (`PW_FT86={recipe(star,'pp'|'cno'),cross(MK),check()->{stars:[..],cross},stars:()=>s}`). Cameo switch.
2. Art `p38..p44`, archive `a4` (+ reuse `p40`, `p43`, `p1`).
3. Store: `sub(8,6)`, `best(8,'toy',6,s)`, `best(8,'ft',6,s)`. Hub: on `subs[6]` the hub suit's spine glows (CSS class `spine-on`); chest stays plain.
4. iPad test: two sliders at once (multi-touch) in M3; spine glow on hub visible on return; reload; offline.

---
## VIII.7 "Full-Suit Diagnostics" (f7) · FINAL · CORE · Part: FULL-SUIT DIAGNOSTICS · patches v8.22 to v8.25 (+ v9.0)
Header small line: `HOLO-FILE VIII.7 · MESONS, MIRRORS AND OPEN QUESTIONS · FINAL`. Story `<h2>`: **Everything, at once**. Picker hook: *Particles fall out of the sky and prove Einstein right. The mirror turns out to be lopsided. A number, 137, refuses to explain itself, and one famous joke about it backfires. Then the last diagnostic runs, the Ledger is read out, and the suit is finished.*
Sources: notes "Mesons and hyperons" (Yukawa, the name saga, Rossi 1940, Table 1), "Parity" (Lee and Yang, the cobalt test), "Matter and energy are discrete" (137, Eddington, the 1931 parody, the closing numerology). Smile: **the single FULL smile of the book, p53 only** (tells before it: she says "I don't know" at p50 and doesn't look away). **Ledger: Vera +1 → AVRAM 15, VERA 2 (p49). Final Ledger scene p52. The duck: once, p53.** `#chapter-done` on this page; win → `chapters/finale/`.

### VIII.7 STORY (`chapters/ch8/f7/story.js`)
```js
/* Holo-file VIII.7 "Full-Suit Diagnostics": STORY. Facts: ch8 notes, Yukawa (1935, a particle ~200x the electron), the muon mistaken for it, the pion (1947), Rossi 1940 (mesons decay in flight; time dilation), Lee and Yang 1956, the cobalt-60 test (Wu, BONUS name), 137 (Eddington; the 1931 parody), Gamow's closing numerology (paraphrased). FINALE: Vera's single full smile in the last panel. Art: assets/art/ch8/p45..p53.jpg */
window.CH8_F7_STORY=[
 {img:'../../../assets/art/ch8/p45.jpg',alt:'The completed suit stands in the centre of the hangar on a diagnostic frame, the spine glowing; holographic check panels float around it, mostly green; one panel glows amber; Vera and Avram stand at the console, Avram with his elbows carefully tucked in',lines:[
  ['n','FULL-SUIT DIAGNOSTICS: RUNNING. 13 OF 14 SYSTEMS GREEN.'],
  ['v','Every part, every chapter, one test. Mechanics, heat, fields, light, relativity, quantum, core.'],
  ['a','What’s amber?'],
  ['v','The question of what holds the nucleus together. Last thing the book explains. Then the things it can’t.']]},
 {img:'../../../assets/art/ch8/p46.jpg',alt:'Japan, 1935: Hideki Yukawa, a young, thoughtful man in a dark suit, at a small desk by a paper sliding screen, drawing two nucleons tossing a small ball back and forth between them; a cup of tea beside his notebook',lines:[
  ['n','KYOTO AND OSAKA, 1935.'],
  ['v','Protons push each other apart. Something stronger holds the nucleus. In 1935 Hideki Yukawa proposed that nucleons throw a particle back and forth, and that the force’s short reach means the particle has mass: a couple of hundred times the electron’s.'],
  ['v','Two years later, cosmic rays delivered a particle of about that mass. Everyone celebrated. Wrong one: it barely touched nuclei. Yukawa’s real particle, the pion, turned up in 1947.'],
  ['a','So the first one was a stand-in.'],
  ['v','The muon. Nobody had ordered it. It’s still a bit of a mystery why it exists.']]},
 {img:'../../../assets/art/ch8/p47.jpg',alt:'A cyan hologram split view: a mountain lake high on a peak with a detector under a shallow layer of water, and a city far below with an identical detector; streams of tiny particles fall from the sky toward both, many more surviving to the city than a simple clock would allow; Avram compares the two counters; a stamp-shaped glow appears over the scene',lines:[
  ['n','COLORADO, 1940.'],
  ['v','Muons are made high up, where cosmic rays hit the air. At rest one lives about two millionths of a second. Even at nearly light speed, that’s well under a kilometre.'],
  ['v','Rossi and colleagues counted them on a mountain and in Denver, sixteen hundred metres lower. Fewer reached Denver, so they do decay on the way. But far MORE reached it than their resting clock allows.'],
  ['a','Their clocks run slow. Chapter Six.'],
  ['v','Time dilation, measured by particles falling out of the sky.'],
  ['n','CASE CLOSED: CHAPTER VI, “MOVING CLOCKS RUN SLOW.” PROOF FROM THE SKY.']]},
 {img:'../../../assets/art/ch8/p48.jpg',alt:'A cyan hologram of a small spinning top next to a mirror; the top shoots sparks out of its upper pole; in the mirror the reflected top spins the other way, still sparking from its upper pole; Vera stands beside the mirror with her arms folded, confident; Avram studies the reflection',lines:[
  ['v','Last bet of the book. Physics always assumed the mirror world works exactly like ours. A left-handed version of every experiment works just as well.'],
  ['a','Hearts are on the left. Life’s proteins are all one hand.'],
  ['v','Biology is lopsided. Physics isn’t. Avram, put me down for “the mirror is a perfect copy”… no. Actually, no.'],
  ['v','Put me down for: it isn’t. In 1956 Lee and Yang asked whether anyone had actually checked. Nobody had.'],
  ['a','I’ll take “perfect copy”. Everyone did.']]},
 {img:'../../../assets/art/ch8/p49.jpg',alt:'A cyan hologram of cobalt atoms frozen nearly to absolute zero inside a strong magnet, all their spins lined up, electrons streaming out mostly from one end; Avram stands in front of it explaining with both hands, as if teaching; Vera listens with her arms crossed, writing a mark on her tablet',lines:[
  ['a','No, wait. I get it. Freeze cobalt nearly to absolute zero, line up all the spins with a magnet. If the mirror’s fair, the electrons come out of both ends equally.'],
  ['a','They don’t. Mostly one end. And the mirror image of that comes out of the OTHER end, which never happens. So the mirror version is a different experiment.'],
  ['v','Correct. Chien-Shiung Wu and colleagues did it, 1956 to 57. BONUS, NOT IN THE BOOK: Gamow doesn’t name her. We do.'],
  ['a','So I lost my bet. By explaining why I lost my bet.'],
  ['n','LEDGER: VERA, TWO.'],
  ['v','You explained it perfectly. I’ll take the point anyway.']]},
 {img:'../../../assets/art/ch8/p50.jpg',alt:'A cyan hologram of the number 137 rendered only as a glowing abstract shape of three tally groups (no digits), turning slowly over the table; Vera looks straight at it, tablet lowered, completely still; Avram watches her rather than the hologram',lines:[
  ['v','Last mystery. Take the electron’s charge, Planck’s constant, the speed of light. Combine them one way and all the units cancel: a pure number. About one over a hundred and thirty-seven.'],
  ['v','Two pi falls out of a pendulum. Nothing makes 137. Eddington built theories to get it. Others played with it. The book ends with Gamow noticing that particle masses, measured in 137 electrons, come out almost whole numbers, and not knowing why.'],
  ['a','So why 137?'],
  ['v','I don’t know.'],
  ['n','(She doesn’t look away. First time in eight chapters.)'],
  ['a','You’ve never said that.'],
  ['v','Nobody knows. It’s the right answer. It’s also the start of the next book.']]},
 {img:'../../../assets/art/ch8/p51.jpg',alt:'A cyan hologram of Democritus, the bearded old Greek philosopher in a simple robe, stands beside the table where a hologram of a loaf of bread breaks into crumbs, then grains, then atoms, then a nucleus, then protons and neutrons, then quanta of light; Avram stands facing the Democritus hologram; a stamp-shaped glow appears',lines:[
  ['n','CASE FILE, CHAPTER I: “IS MATTER MADE OF PIECES?”'],
  ['v','You met him in the first file. He guessed that if you keep cutting, you hit something you can’t cut. He was right about matter.'],
  ['a','And energy too. Quanta. Charge comes in one fixed lump. Light comes in lumps.'],
  ['v','Pieces all the way down, as far as anyone has cut.'],
  ['n','CASE CLOSED: DEMOCRITUS. THE WORLD COMES IN PIECES.']]},
 {img:'../../../assets/art/ch8/p52.jpg',alt:'Quiet late evening in the hangar, the diagnostic panels all green; Vera stands at the console holding her tablet, reading from it; a soft ledger hologram shows two columns of tally marks (no text), one long and one short; Avram leans on a stool; at the edge of the table a small translucent Geo hologram (very tall, lanky, pen behind his ear) lounges and gives a lazy wave; then she closes the tablet with both hands',lines:[
  ['n','FULL-SUIT DIAGNOSTICS: 14 OF 14 SYSTEMS GREEN.'],
  ['v','Final Ledger. Avram: fifteen. Vera: two.'],
  ['a','Fifteen to two.'],
  ['v','Avram Effect log: three entries. Test rig, warning light, cyclotron. Pattern confirmed, mechanism unknown. Filed under open cases, permanently.'],
  ['v','Open cases kept honestly open: Faraday’s gravity, the shape of the universe, whether Andromeda is antimatter, the mirror’s missing partner, 137.'],
  ['a','That’s a lot of open.'],
  ['g','Keep a few open. A universe with every box ticked would be a very dull place.'],
  ['v','Professor. You’re not on the diagnostics.'],
  ['g','I’m in the footnotes. The footnotes are where the good stuff lives.'],
  ['v','That’s the job. Closing.'],
  ['n','(She closes the tablet. The Geo hologram flickers, tips an imaginary hat, and glitches out.)']]},
 {img:'../../../assets/art/ch8/p53.jpg',alt:'The finished suit stands at full height in the hangar at night, red and silver, the chest plain and smooth, the spine core glowing a steady cyan visible as a halo behind it; beside it a calm hologram of Democritus and one small hologram duck sitting on the table edge; Avram stands in front of the suit, grinning; Vera stands next to him and, for the first and only time, gives a full, warm, open smile',lines:[
  ['n','SUIT COMPLETE. 14 OF 14 SYSTEMS. ALL CHAPTERS.'],
  ['a','We built it.'],
  ['v','You built it. I kept score.'],
  ['n','(Vera smiles. Properly. The whole way.)'],
  ['v','Galileo dropped things. Newton asked why. Faraday drew the lines. Maxwell wrote them down. Einstein bent them. Bohr and Gamow opened the box. Every part on that suit is somebody’s good question.'],
  ['a','So what’s next?'],
  ['n','NEXT: you.']]}
];
```
**Smile placement:** p53 only. Earlier VIII.7 panels: neutral expressions in every prompt (the word "smile" appears in no other Chapter VIII image prompt). **Duck:** p53 only (hologram, on the table edge, the Marcellus-ship bookend).
Image prompts (sheets L10, L11, L12, H5; **p53 is the cover image of the whole game** and gets its own sheet, L12, alone, with both canonical Avram images, the Vera sheet and the swatch):
- **p45** (lab): the completed suit on a diagnostic frame centre-hangar, spine glowing; floating check panels mostly green, one amber (no text); Vera and Avram at the console, Avram's elbows tucked in.
- **p46** (historical): Japan 1935; Hideki Yukawa, young, thoughtful, dark suit, at a small desk by a paper sliding screen, drawing two nucleons tossing a small ball between them; tea cup by his notebook.
- **p47** (lab): cyan split hologram: a mountain lake high on a peak with a detector under shallow water; a city far below with an identical detector; streams of tiny particles falling toward both, more surviving to the city than expected; Avram comparing two counters; a stamp-shaped glow (no text).
- **p48** (lab): cyan spinning top beside a mirror, sparks from its upper pole; the reflection spinning the other way, still sparking from its upper pole; Vera, arms folded, confident; Avram studying the reflection.
- **p49** (lab): cyan hologram of cobalt atoms in a strong magnet, spins aligned, electrons streaming mostly from one end; Avram explaining with both hands like a teacher; Vera, arms crossed, making a mark on her tablet, neutral expression.
- **p50** (lab): an abstract glowing shape of three tally groups (no digits, no text) turning over the table; Vera looking straight at it, tablet lowered, completely still, calm neutral expression; Avram watching her.
- **p51** (lab): cyan Democritus hologram (bearded old Greek philosopher, simple robe) beside the table, where a hologram loaf breaks into crumbs, grains, atoms, a nucleus, protons and neutrons, and light quanta; Avram facing Democritus; stamp-shaped glow.
- **p52** (lab, Geo model ref added in the Geo pass): quiet late evening, all panels green; Vera at the console reading from her tablet, then closing it with both hands; a soft hologram with two columns of tally marks, one long, one short (no text); Avram leaning on a stool; at the table’s edge a small translucent cyan-sepia Geo hologram (very tall, lanky, rumpled, untidy fair hair, crooked mischievous grin, cartoonist’s pen behind one ear, faint glitch lines) leaning back and giving a lazy two-finger wave. Vera neutral (her one full smile is p53 only).
- **p53** (lab, COVER): the finished suit at full height, night hangar, red and silver, **chest plain and smooth, no badge, no circle, no glow on the chest**, the spine core glowing steady cyan as a halo behind it; a calm Democritus hologram and **one small hologram duck** on the table edge; Avram grinning in front of the suit; **Vera, for the first and only time, a full, warm, open smile**. Teen-appropriate: two lab partners proud of a finished project.

### VIII.7 TOY: "Mirror Test" (`toys.js`, root `#mirror-root`)
Toy `<h2>`: **Toy: Mirror Test**. Lead: *Three checks the finished suit runs on itself: the meson clock from the sky, the mirror, and one last look at the particle table. The final diagnostic only turns green if all three pass.*
**Physics.**
- **M1 "Proof From the Sky".** Muons at 0.994 c (BONUS toy speed), rest lifetime 2.2 µs, falling 1,624 m. Without time dilation: travel time 5.45 µs → survival e^(−5.45/2.2) ≈ **8%**. With it (γ ≈ 9.1): ≈ **76%**. Enter both (±3 points). The detectors' "measured" bar sits near the dilated value.
- **M2 "Mirror Count".** Aligned cobalt: 1,000 electrons counted, 640 against the spin direction, 360 along it (toy). Compute the lopsidedness (640−360)/1000 = **0.28** (±0.02). Then predict the mirror world's counts if parity held: equal, **500/500**. Pick: "the mirror world is a different experiment".
- **M3 "Integer Check".** Gamow's last puzzle: for μ, π, p, n, Λ, Σ, Ξ, divide the mass (in electron masses: 206.7, 273.2, 1836.1, 1838.6, 2182, 2330, 2585) by 137 and round. Answers 1.51, 1.99, 13.40, 13.42, 15.93, 17.01, 18.87 (±0.02). The toy then shows the honest verdict: "Close to whole and half numbers. Why? Nobody knows. OPEN CASE."
**Win** (sets `subs[7]`, and `game.complete` if I–VIII done): M1–M3. Stars: 1 + (M1 both first try) + (M2 first try).
**On-screen text.** `DIAGNOSTIC {k}/3`. M1 pass `8% without relativity, 76% with. The detectors agree with Einstein.`. M2 pass `28% lopsided. The mirror is not a perfect copy.`. M3 pass `Nearly whole. Unexplained. Filed as open.`. Win `FULL-SUIT DIAGNOSTICS: 14/14. SUIT COMPLETE.`
**Vera lines.** M1 forgets dilation: "That's a resting clock. These aren't resting." · M3 complete: "Gamow ended the book on this. A pattern nobody can explain. Good place to stop." · Win: "Done. Go look at it."
**Difficulty.** Easier: γ supplied. Harder: compute γ from 0.994 c.
**SVG.** Three diagnostic tiles that turn green; M1 a mountain-and-city diagram with survival bars; M2 a spinning-top diagram with two count bars and a mirror line; M3 a seven-row table.
**Hook.** `window.PW_MIRROR={mission:()=>m, survive(noDil,dil)->{pass}, lopsided(x)->{pass}, mirror(a,b), ratio(name,x)->{pass}}`.
**Drummer's tie-in.** *Play a groove, then play it mirrored, left hand leading. It sounds different. Your hands aren't symmetric, and nor, it turns out, is the universe.*

### VIII.7 FIELD TEST: "Zoo Ranger" (TRIAGE) · optional
**Scenario.** *By 1961 the particle zoo is crowded. Sort twelve cards (electron, neutrino, muon, pions, kaon, proton, neutron, lambda, sigma, xi, photon, and one fake) into enclosures by what they are (light, middle, heavy), mark which are stable, and catch the fake by its impossible numbers.*
**One level up.** The toy checked three facts. Triage asks for judgement across the whole table: mass, lifetime, charge, and a forgery to catch.
**Physics.** From Gamow's Table 1 (mass in electron masses; lifetime): light group: electron 1 (stable), neutrino 0 (stable), muon 207 (2.2 µs); middle: pions ~270 (charged 2.6×10⁻⁸ s; neutral ~10⁻¹⁶ s), kaon ~966 (~10⁻⁸ s); heavy: proton 1,836 (stable), neutron 1,839 (~10³ s, free), lambda 2,182, sigma 2,330, xi 2,585 (~10⁻¹⁰ s); photon 0. **Fake: "a neutral particle of 500 electron masses that is stable and was seen to decay"** (stable and decays at once).
**Inputs.** Drag cards into Light / Middle / Heavy / Light-itself (photon); a STABLE toggle per card; a FAKE stamp.
**Stars.** ★ groups correct · ★ stable set exactly {electron, neutrino, proton, photon} (free neutron: not stable) · ★ fake caught with no genuine card stamped.
**Text.** `{card}: {group}, {stable}. {verdict}`. Final `Zoo sorted. A pattern without a theory, in 1961. (BONUS, NOT IN THE BOOK: quarks came a few years later.)`
**Vera.** Start: "Heavy, middle, light. Then who lives forever." · Neutron marked stable: "Inside a nucleus, mostly. Alone, it lasts about a quarter of an hour." · 3 stars: "Ranger. Badge withheld: plain chest policy."

### VIII.7 PATCH NOTES
```html
<h2 class="hd">Patch notes · VIII.7 · Full-Suit Diagnostics</h2>
<div class="patch">
 <div class="pn"><h3>v8.22 — YUKAWA: MESONS (1935)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A short-range force carried by a particle of ~200 electron masses. The muon was found first (not his); the pion, 1947.</li>
  <li><span class="tag note">CASE CLOSED</span>Chapter VI time dilation: Rossi 1940, mountain vs Denver. Proof from the sky.</li></ul></div>
 <div class="pn"><h3>v8.23 — LEE & YANG; THE COBALT TEST: PARITY FALLS (1956–57)</h3><ul>
  <li><span class="tag fix">BUG FOUND</span>The mirror world is not a perfect copy. Beta electrons prefer one end. (BONUS name: Chien-Shiung Wu.)</li>
  <li><span class="tag note">LEDGER</span>Vera bet "not a perfect copy". Avram explained why she won. VERA 2.</li></ul></div>
 <div class="pn"><h3>v8.24 — 137</h3><ul>
  <li><span class="tag dep">UNRESOLVED</span>A pure number from charge, Planck's constant and light speed. Why 137? Unknown. Particle masses in units of 137 electrons: nearly whole. Unknown.</li>
  <li><span class="tag note">FIRST</span>Vera: "I don't know."</li></ul></div>
 <div class="pn"><h3>v8.25 — DEMOCRITUS: CASE CLOSED</h3><ul>
  <li><span class="tag note">CASE CLOSED</span>Matter and energy come in pieces.</li>
  <li><span class="tag note">FINAL LEDGER</span>AVRAM 15. VERA 2. Avram Effect log: 3 (open, permanently).</li></ul></div>
 <div class="pn"><h3>v9.0 — SUIT COMPLETE</h3><ul>
  <li><span class="tag new">INSTALLED</span>FULL-SUIT DIAGNOSTICS. CORE 7/7. 14 systems, 8 chapters. Red and silver. Plain chest. Spine glowing.</li>
  <li><span class="tag note">NEXT</span>You.</li></ul></div>
</div>
```
Part card: `FULL-SUIT DIAGNOSTICS` · online `Full-Suit Diagnostics passed. 14/14 systems. SUIT COMPLETE.` · offline `Run the sky clock, the mirror count and the integer check to finish the suit.`

### VIII.7 LAB ARCHIVE records (unlock `subs[7]`)
```js
 mesonNames:{type:'FIELD NOTE',title:'Naming the meson',sub:'Chapter VIII · a particle with too many names',panels:[
  {img:'../assets/art/ch8/p46.jpg',alt:'Yukawa drawing two nucleons tossing a ball',lines:[
   ['n','FIELD NOTE.'],
   ['v','The new middle-weight particle was called a heavy electron, a light proton, then a mesotron.'],
   ['v','Heisenberg’s father, a professor of Greek, objected that the “tr” didn’t belong. A French physicist worried that “meson” would be confused with the French word for house.'],
   ['a','Did they win?'],
   ['v','Half each. “Meson” stayed. The French got used to it.'],
   ['n','FILED.']]}]},
 prank137:{type:'RIVALRY FILE',title:'The 137 prank',sub:'Chapter VIII · Eddington vs three young physicists, 1931',panels:[
  {img:'../assets/art/ch8/a5.jpg',alt:'Cambridge observatory study, 1931: Arthur Eddington, thin, neat, serious, reading a printed journal with growing irritation; on the desk a slide rule and a tall stack of his own calculations; a window shows a telescope dome at dusk',lines:[
   ['n','RIVALRY FILE.'],
   ['v','Eddington built a grand theory that gave 136. When measurements said 137, he found a reason to add one.'],
   ['v','In January 1931 three young physicists, Beck, Bethe and Riezler, published a “theory” of the coldest possible temperature in the same style. Plug in 137, they claimed, and out comes minus 273 degrees: absolute zero.'],
   ['a','Does it work?'],
   ['v','Two times 137, minus one: 273. Pure coincidence, because the degree is a human unit. That was the joke. The journal had to print a note saying it was a parody, and Eddington was not amused.'],
   ['n','(From behind Vera’s tablet, a laugh. A real one. You don’t see it.)'],
   ['n','FILED.']]}]},
 otherHalf:{type:'OPEN CASE',title:'The looking-glass half',sub:'Chapter VIII · where is the mirror partner?',panels:[
  {img:'../assets/art/ch8/p48.jpg',alt:'The spinning top beside the mirror',lines:[
   ['n','OPEN CASE.'],
   ['v','Gamow, after the mirror fell, asked where the “through-the-looking-glass” half of the particles had gone. His book has no answer.'],
   ['v','BONUS, NOT IN THE BOOK: today’s version is the matter question. Every antiparticle Dirac predicted exists, yet the universe is almost all matter. Why the lopsidedness? Still not settled.'],
   ['n','CASE OPEN.']]}]},
 integerMass:{type:'OPEN CASE',title:'Nearly whole numbers',sub:'Chapter VIII · how Gamow ends the book',panels:[
  {img:'../assets/art/ch8/p50.jpg',alt:'The abstract three-tally shape turning over the table',lines:[
   ['n','OPEN CASE.'],
   ['v','Gamow’s last page: measure particle masses in units of 137 electrons and they come out near whole or half numbers. The chance of that being luck, he says, is tiny.'],
   ['v','He wonders whether prime numbers or the shape of space are behind it, and leaves it there.'],
   ['a','He ended his book on a question.'],
   ['v','Good books do.'],
   ['n','CASE OPEN.']]}]},
 caseBoard:{type:'CASE FILE',title:'The case board',sub:'Chapter VIII · every stamp in the book',panels:[
  {img:'../assets/art/ch8/a6.jpg',alt:'A large cyan hologram board floating in the dark hangar, rows of glowing cards connected by thin lines, most marked with a solid stamp shape, a few with an open ring shape; Avram and Vera stand looking up at it from below',lines:[
   ['n','CASE BOARD.'],
   ['v','CLOSED: Hipparchus’s wobble (Chapter III). Fizeau’s forty-four percent (Chapter VI). Galileo’s cabin, now with light (Chapters II and VI, partly). Mercury’s extra turn (Chapter VI). The watermelon atom (Chapter VII). Moving clocks (Chapter VIII). Democritus (Chapter VIII).'],
   ['v','OPEN: Faraday’s gravity. The shape of the universe. Andromeda, matter or antimatter. The looking-glass half. Nearly whole numbers. 137.'],
   ['a','More open than closed in the hard ones.'],
   ['v','Physics is a case board that never comes down.'],
   ['n','FILED.']]}]},
 gravityColdFinal:{type:'COLD CASE',title:'Faraday’s gravity: final review',sub:'Chapter VIII · still open, honestly',panels:[
  {img:'../assets/art/ch8/a6.jpg',alt:'The case board hologram with one card glowing amber',lines:[
   ['n','COLD CASE. FINAL REVIEW.'],
   ['v','Faraday spent years trying to link gravity to electricity and found nothing. Einstein spent his last decades on a theory joining them. Gamow’s book closes with it unsolved.'],
   ['v','BONUS, NOT IN THE BOOK: it’s still unsolved. Gravity has not been joined to the quantum world. Gravitational waves were detected in 2015; Einstein would like that.'],
   ['a','We’re leaving it open?'],
   ['v','Honestly open is better than falsely closed.'],
   ['n','CASE OPEN. HANDED ON.']]}]},
```
`R` rows: `[8,'FIELD NOTE','Naming the meson','A particle with too many names.','mesonNames',7],` `[8,'RIVALRY FILE','The 137 prank','Eddington vs three young physicists.','prank137',7],` `[8,'OPEN CASE','The looking-glass half','Where is the mirror partner?','otherHalf',7],` `[8,'OPEN CASE','Nearly whole numbers','How Gamow ends the book.','integerMass',7],` `[8,'CASE FILE','The case board','Every stamp in the book.','caseBoard',7],` `[8,'COLD CASE','Faraday’s gravity: final review','Still open, honestly.','gravityColdFinal',7],`
Image prompts: **a5** (historical, H5): Cambridge observatory study 1931; Arthur Eddington, thin, neat, serious, reading a printed journal with growing irritation (no legible text); slide rule, a tall stack of calculations; a telescope dome at dusk through the window. **a6** (lab, L11): a large cyan case board floating in the dark hangar, rows of glowing cards linked by thin lines, most with a solid stamp shape, a few with an open ring shape (no text); Avram and Vera looking up from below.

### VIII.7 BUILD PROMPT
1. `chapters/ch8/f7/` (title `Holo-file VIII.7 — Full-Suit Diagnostics`, FINAL chip): `f7.js` (`CH8_F7_STORY`, `subs[7]`; on chapter done, set `game.complete=true` if all of I–VIII are done and show the `#chapter-done` link to `chapters/finale/`), `toys.js` (`PW_MIRROR`), `field.js` (`PW_FT87={place(card,group),stable(card,bool),fake(card),check()->{groups,stable,fake},stars:()=>s}`).
2. `chapters/finale/index.html`: full-screen p53, the text `SUIT COMPLETE` and `NEXT: you.` as HTML (not in the image), a "Replay any file" link to the hub. **Its first frame is p53 already painted** (no blank screen; image preloaded in `<head>`).
3. Art `p45..p53`, archive `a5`, `a6` (+ reuse `p46`, `p48`, `p50`).
4. Store: `sub(8,7)`, `best(8,'toy',7,s)`, `best(8,'ft',7,s)`, `game.complete`.
5. iPad test: finale screen in portrait and landscape; p53 crop keeps Vera's face and the spine glow in both; reload after completion keeps the finale link; offline.

---
## 6. CHAPTER VIII BUILD PROMPT (after all seven sub-files)
1. **`chapters.js` row** (Chapter VIII goes from `'soon'` to `'open'`):
```js
{n:8,roman:'VIII',part:'Core',people:'Becquerel · Curie · Rutherford · Gamow · Fermi · Yukawa',status:'open',icon:'core',zone:'spine',subs:7}
```
2. **`store.js`**: `REQ` adds `8:[1,2,3,4,5,6,7]` (STRETCH cut: `8:[1,2,5,6,7]`). New `game.complete` (true when every chapter's `REQ` is met). Save-string version unchanged except for the new key; old saves load with `game.complete=false`.
3. **Picker** (`chapters/ch8/index.html`): `SUBS=[{k:1,t:'Rays From Nowhere'},{k:2,t:'Through the Wall'},{k:3,t:'The Ghost Particle',stretch:1},{k:4,t:'Smashing It on Purpose',stretch:1},{k:5,t:'The Chain'},{k:6,t:'The Sun’s Recipe'},{k:7,t:'Full-Suit Diagnostics',final:1}]`.
4. **Hub**: system 14 Core on the **spine** zone (back view toggle on the hub suit; a vertical cyan column). Pips fill per sub-file; `spine-on` glow after VIII.6; the hub shows `SUIT COMPLETE` and a link to `chapters/finale/` once `game.complete`. **The hub suit's chest stays plain in every state.**
5. **Archive**: 18 new Chapter VIII records (keys: `becquerelRain curieNotebooks prisoner thievesBaghdad excellency admiralty washington1939 twoOttos protonTrap perhapsatron doughnut magicNumbers mesonNames prank137 otherHalf integerMass caseBoard gravityColdFinal`; all checked unique against Chapters I–VII). New type colours: none (all types exist). Archive count line updates by +18.
6. **`sw.js`**: bump cache version; add `chapters/ch8/**`, `chapters/finale/index.html`, `assets/art/ch8/p1..p53.jpg`, `a1..a6.jpg`.
7. **Headless tests** (as Chapter VII's harness): each `PW_*` toy hook reaches its win with the documented answers (`PW_DICE`, `PW_TUNNEL`, `PW_GHOST`, `PW_CYCLO`, `PW_CHAIN`, `PW_BOTTLE`, `PW_MIRROR`); each `PW_FT8k` reaches 3 stars with the documented solution (FT83: 7 t / 0.9 / 20 m = 117 ≤ 120); `sub(8,k)` sets the pip; `game.complete` flips only when I–VIII are all done; cameo off swaps every `g` line to `v`.
8. **Commits** (one per milestone, as before): `ch8: picker + f1`, `ch8: f2`, `ch8: f3 (stretch)`, `ch8: f4 (stretch)`, `ch8: f5`, `ch8: f6 (spine glow)`, `ch8: f7 + finale`, `ch8: archive + sw`. **Not pushed by this script.**

### 6.1 iPad tests (Safari, portrait and landscape)
- **T1** Picker: 7 cards, STRETCH chips on 3 and 4, FINAL chip on 7, Core badge.
- **T2** Every story panel's first frame is painted (no blank); `g` lines show the Geo chip (including the new p52 line).
- **T3** VIII.1 tray of 1,000 dots smooth; α/β buttons debounced.
- **T4** VIII.2 energy slider 0.05 MeV steps by touch; log clock legible.
- **T5** VIII.3 two-flash strip zoomable; 44 px targets.
- **T6** VIII.4 beat dial; metronome audio only after a tap.
- **T7** VIII.5 SCRAM screen calm; rods slider responsive during the sim.
- **T8** VIII.6 two sliders at once; hub spine glows afterwards; chest plain.
- **T9** VIII.7 three diagnostics turn green; win → finale.
- **T10** Finale: p53 painted on the first frame; `SUIT COMPLETE` / `NEXT: you.` are HTML text; both orientations keep Vera's face and the spine glow in crop.
- **T11** Archive: 18 new records unlock at the right sub-files; `admiralty` reads calmly; `prank137` shows the hidden-laugh line.
- **T12** Airplane mode after one visit: every Chapter VIII page, all art and the finale load offline; reload keeps all progress.

---
## 7. IMAGE SHEETS (`tools/PROMPTS_CH8.md`)
| Sheet | Kind | Images | Refs passed |
|---|---|---|---|
| L1 | lab | p1, p3, p5 | both canonical Avram images, swatch, Vera sheet, Avram lab sheet |
| L2 | lab | p6, p7, p8 | same |
| L3 | lab | p9, p10, p11, p12 | same + `ch7-H0` Geo model |
| L4 | lab | p13, p14, p15 | same + `ch7-H0` Geo model |
| L5 | lab | p16, p18, p21, p22 | lab refs |
| L6 | lab | p23, p26, p27, p28 | lab refs |
| L7 | lab | p29, p31, p35, p37 | lab refs |
| L8 | lab | p38, p39, p41 | lab refs |
| L9 | lab | p42, p43, p44, a4 | lab refs |
| L10 | lab | p45, p47, p48, p49 | lab refs |
| L11 | lab | p50, p51, p52, a6 | lab refs + `ch7-H0` Geo model (p52) |
| L12 | lab (COVER) | p53 alone | lab refs; **full smile, one duck, plain chest, spine glow** checked by eye before keeping |
| H1 | historical | p2, p4, a1 | `ref-hist-pythagoras.jpg` only |
| H2 | historical | p17, p19, p20, a2 | historical ref |
| H3 | historical | p24, p25, p30, a3 | historical ref + `ch7-H0` (young Gamow, p24) |
| H4 | historical | p32, p33, p34, p36 | historical ref + `ch7-H0` (p33, p34) |
| H5 | historical | p40, p46, a5 | historical ref + `ch7-H0` (hologram inset, p40) |
No new model sheet in this chapter: the Geo model sheet `ch7-H0` (prompt in `GEO.md`) is reused. No `-nog` variants (Geo is not optional). **Geo pass:** sheet L11 (p50, p51, p52, a6) now also passes `ch7-H0` Geo model, because p52 gains a Geo hologram. Call count unchanged (17).
**Counts: 59 images (53 story + 6 archive: a1–a6) · 41 lab, 18 historical · 17 generation calls (L1–L12, H1–H5).** Archive records reuse p1, p4, p19, p24, p32, p33, p40, p43, p46, p48, p50 (no extra cost).

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY
**Fact corrections against the notes (all used in their corrected form):**
1. **Yukawa: 1935** (OCR said 1932). Used in p46, v8.22.
2. **First pile: 2 December 1942**, under the stands of the University of Chicago stadium (OCR said 1941). Used in p36, v8.16. The stadium's name is not printed.
3. **Gamow with Rutherford at Cambridge: 1928–29** (OCR said 1939). Used in p24 ("1928–29").
4. **Cockcroft and Walton: 1932** (notes say 1931). Their voltage: a few hundred thousand volts, matching Chapter V's `smasherTeaser`; Gamow's estimate "about a million volts" is kept as his estimate.
5. **Reines and Cowan: detected in 1956** (notes say 1955; the experiment ran 1953–56, the result was announced in 1956).
6. **Marie Curie's age at death not printed** (notes say 67; born November 1867, died July 1934, so 66). `curieNotebooks` gives the cause in one calm line, no age.
7. **Mayer–Jensen shared birthday: false** (28 June 1906 vs 25 June 1907). Turned into a MYTH BUSTED record (`magicNumbers`), BONUS check.
8. **Magic numbers:** 2, 8, 20, 28, 50, 82, 126. The notes' "14(?)" dropped.
9. **Helmholtz–Kelvin contraction:** tens of millions of years (notes: "a few hundred million"). Printed as "only tens of millions of years. Not nearly long enough."
10. **Solar heat per gram:** the notes give ~100 erg/g/s for the proton chain; the Sun's whole-mass average is about 2 erg/g/s (a human body is about 10,000). The notes' "boil water" joke was dropped; the main path uses the correct and stranger fact that gram for gram a person outputs more heat than the Sun (p42).
11. **Sun's core:** "about fifteen million degrees, by today's figure" (Eddington estimated ~20 million).
12. **Sun's mass loss:** about 4×10¹¹ tonnes a day (3.8×10²⁶ W ÷ c²), as in the notes. ✓
13. **Neutrino halving distance:** "many light-years of water" (notes: "hundreds"; the figure depends on the cross section and on which protons count; with 10⁻⁴³ cm² on free protons it is ~100 light-years). Kept vague on purpose.
14. **Rutherford and the Admiralty:** Gamow says 1914; the usual telling puts the missed anti-submarine meeting later in the war (1917–19). Printed as "during the First World War". The "Szilard bet" from the notes is kept as "argued with Leo Szilard" because the wager's terms are not in the notes; nothing invented.
15. **Chicago pile run time:** not printed (sources differ); the toy says "held it for minutes".
16. **Checked ✓:** U-238 → Pb-206 by 8 α + 6 β; half-lives (uranium 4.5 Gyr, radium ~1,600 yr, RaC′ ~1.6×10⁻⁴ s); radium ~2 million × uranium; tunnelling 10⁻³⁸ × 10²¹/s → ~10¹⁷ s ≈ 3 Gyr; RaC′ odds 10⁻¹⁷; ball 1 in 10^(10²⁷); N-14 + α → O-17 + p energy cost ~1.2 MeV both ways; Blackett 1925; Li-7 + p → 2 He-4 ~17 MeV; cyclotron 15.2 MHz for protons at 1 T; 2.5 neutrons per fission; U-235 0.7%; deuterium ~1 molecule in 3,000; muon 2.2 µs; pion 1947; Rossi 1940, 1,624 m between stations; 1/137; the parody (Beck, Bethe, Riezler, January 1931): 2×137 − 1 = 273; Eddington's 136 = (256 − 16)/2 + 16; masses in units of 137 mₑ (μ 1.51, π 1.99, p 13.40, n 13.42, Λ 15.93, Σ 17.01, Ξ 18.87); Mayer and Jensen independently, Nobel shared.
17. **Toy-only numbers** (marked BONUS in each toy): the Geiger–Nuttall fit in VIII.2, shield halving per cm and the 6-day source in FT81, detector costs in FT83, walls in FT84, 0.994 c and the 640/360 cobalt counts in VIII.7, the 10% carbon share at 15 MK in FT86. The real crossover (~17 MK) is close to the toy's 18.

**BONUS, NOT IN THE BOOK (labelled in place):** Chien-Shiung Wu named (p49, v8.23); 2022 laser fusion result and no power plant yet (p43, v8.20, `perhapsatron`); the matter–antimatter question (`otherHalf`); gravity still not joined to quantum physics and gravitational waves 2015 (`gravityColdFinal`); the Mayer–Jensen birthday check; quarks "a few years later" (FT87); the relativistic cyclotron drift (VIII.4 harder mode); delayed neutrons (VIII.5 harder mode).

**Paraphrase and brands:** Fock's poem, the parody paper and the Atkinson–Houtermans title are summarised, never quoted. Fermi's car is "a very small car", never named (a3 prompt forbids logos and recognisable models). No airline, film titles or other brands. "Thieves of Baghdad" is Gamow's own phrase, used without any film reference. Banned franchise words: none (checked by grep).

**Teen-safety:** the bomb appears once in the main path (p35, two short serious sentences, no imagery); Hiroshima appears once in the whole game (`admiralty`, one calm sentence); Curie's illness in one calm line, no age, no sickness shown; Meitner's exile in one calm line; SCRAM and plasma resets have no explosion or alarm graphics. Vera: dry, warm at the end, never romantic.

**Continuity (whole book):**
- **Vera's smiles:** 7 smiles in Chapters I–VII (the last a half-smile) + **1 full smile (p53)** = **8 smiles in 39 sub-files**. The 137-prank laugh is heard, not seen (`prank137`), so it is not counted as a smile.
- **The Ledger:** enters VIII at Avram 14, Vera 1 → VIII.2 Avram 15 → VIII.7 Vera 2. **Final: AVRAM 15, VERA 2** (read out in p52, printed in v8.25).
- **Avram Effect log:** 1 (VII.5 test rig), 2 (VII.7 warning light), **3 (VIII.4 cyclotron)**. Closed as "open, permanently" in p52.
- **The duck:** once in Chapter VIII (p53, the finale bookend). Gamow's survival-curve passage also mentions a duck; VIII.1 leaves it out so the single appearance lands in the finale.
- **Geo:** VIII.2, VIII.4, VIII.5, VIII.6 (his own firsthand material) and a short cameo in the finale p52 (owner, 2026-12-11). Not optional.
- **Hand-offs paid:** VII "We open it" → p1. Chapter V `smasherTeaser` → p25. Chapter VI time dilation → p47. Democritus (I) → p51. Faraday gravity cold case → `gravityColdFinal` (still OPEN). OPEN CASE type kept, with `otherHalf` and `integerMass` added; `closedUniverse` and Andromeda remain open on the `caseBoard`.
- **The Core sits on the spine.** Every suit prompt in this chapter repeats: chest plain red and silver, no badge, no circle, no chest glow.
- **STRETCH cut fallback:** if VIII.3/VIII.4 are cut, entry 3 of the Avram Effect log moves to VIII.6 p40 with this replacement line after Gamow's: `['n','(Avram leans on the star map. It flickers. AVRAM EFFECT LOG: THREE.)']`, and `smasherTeaser`'s payoff becomes the v8.13 line "Cockcroft and Walton, 1932: lithium split with a few hundred thousand volts (Chapter V teaser: closed)".

---
## 9. OPEN QUESTIONS (defaults used if no answer)
1. **Vera's single full smile:** p53 as the very last image of the game (default), or on the finale screen only? Default: p53, which is also the finale screen.
2. **Last line:** "NEXT: you." (default) or a quieter "Suit complete."? Default: "NEXT: you."
3. ~~Gamow cameo in the finale~~ **Resolved (owner, 2026-12-11):** Geo appears in p52, briefly.
4. **Chien-Shiung Wu:** named as BONUS (default) or left out to stay strictly with the book?
5. **Ledger score:** final 15–2 (default). Should Vera's second point come earlier or stay as the very last Ledger entry?
6. **STRETCH:** build VIII.3 and VIII.4 (default) or cut to `REQ[8]=[1,2,5,6,7]`?
7. **Finale page:** a separate `chapters/finale/` screen (default) or just the VIII.7 win panel?

END OF CHAPTER VIII SCRIPT.
