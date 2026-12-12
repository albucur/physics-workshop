# CHAPTER II FULL CONTENT SCRIPT: "The Dark Ages and the Renaissance" (system 2: Targeting & Trajectory)

Project: Build the Suit (Physics Workshop). Source: Gamow, *The Great Physicists from Galileo to Einstein*, Chapter II, via `/workspace/book-notes/ch2-gamow-notes.md` (paraphrase only; nothing here quotes the book at length). Plan: `/workspace/content-scripts/SUIT-PLAN.md` section 2, Chapter II.
Written 2026-12-11 (BTS milestone: Chapter II script). No images were made and the app was not touched. This file is the complete writing for the build: the build step only copies text and implements the specs.

---
## 0. CHAPTER-WIDE DECISIONS (easy to change: edit this table, not the files)

| Setting | Value used in this script | Where to change it later |
|---|---|---|
| System names | Coil Drive (V), Core (VIII, spine). Chapter II's system: **Targeting & Trajectory** (left arm, `zone:'armL'`) | `assets/js/chapters.js` |
| STRETCH lessons | None in Chapter II (all four files are CORE). The STRETCH tag will appear from Chapter III on. | SUIT-PLAN 5.4 Q2 |
| Patch numbering | `vN.x`: Chapter II is **v2.0 to v2.9** | patch-note `<h3>` lines only |
| Field Test | **Optional stars** (0 to 3). Never blocks the chapter, the part card or the Archive. | `field.js` of each file |
| Vera's rare smile | **II.4 only** (the chapter finale, panel p37). II.1 to II.3 use a "tell" instead (eyebrow, looks away, pushes the tablet over). The image prompt is the only place a smile is drawn; to move the smile, swap the words "rare small half-smile" between prompts p27 and p37 and edit the alt text. | prompts + alt text |
| Running gags started here | **The Ledger** (Vera's Wrong-Counter on her tablet; Avram ends Chapter II at 3, Vera at 0). **The duck** (Chapter II's duck: a mallard paddling by the hull in p23). | story text |
| Hand-off line | II.4 ends on Newton being born the year Galileo died. | f4 story |

### 0.1 File map (mirrors `chapters/ch1/fN`)
```
chapters/ch2/index.html            chapter picker (copy of chapters/ch1/index.html, SUBS edited, see 6.0)
chapters/ch2/f1/ index.html f1.css f1.js story.js toys.js field.js
chapters/ch2/f2/ index.html f2.css f2.js story.js toys.js field.js
chapters/ch2/f3/ index.html f3.css f3.js story.js toys.js field.js
chapters/ch2/f4/ index.html f4.css f4.js story.js toys.js field.js
assets/art/ch2/p1.jpg .. p37.jpg   story panels (576 px wide, cropped from 2x2 sheets)
assets/art/ch2/a1.jpg .. a9.jpg    Lab Archive panels
tools/sheets/ch2-L1..L6, ch2-H0..H6   source sheets
tools/PROMPTS_CH2.md               copy of section 7 of this file (the exact prompts that were used)
```

### 0.2 Progress storage (`pw.v1`, via `PW_STORE`) for Chapter II
```
ch["2"].subs  = {"1":true,"2":true,"3":true,"4":true}   // sub-file done (toy won)
ch["2"].toy   = {"1":0..3, "2":0..3, "3":0..3, "4":0..3} // best toy stars per file (Math.max)
ch["2"].ft    = {"1":0..3, "2":0..3, "3":0..3, "4":0..3} // best Field Test stars per file (Math.max), optional
```
- Chapter II never uses `built` (that was Chapter I's legacy flag for I.1).
- These are plain booleans and numbers, so the save-string merge rule in INTRO-AND-SAVE.md (true wins, larger number wins) covers them, **provided the merge recurses into nested objects** (`subs`, `toy`, `ft`). Test this (6.0 step T9).
- Two helpers to add to `assets/js/store.js` (do not change Chapter I behaviour):
```js
 // inside the returned object:
 sub(n,k,v){const c=this.chapter(n);this.set(n,{subs:Object.assign({},c.subs||{},{[k]:v!==false})})},
 best(n,bucket,k,stars){const c=this.chapter(n),o=Object.assign({},c[bucket]||{});o[k]=Math.max(o[k]||0,stars|0);this.set(n,{[bucket]:o});return o[k]},
 // replace chapterDone:
 chapterDone(n){const c=this.chapter(n),s=c.subs||{};
   if(n===1)return !!c.built&&!!s[2]&&!!s[3]&&!!s[4];
   const k=({2:4})[n]; if(!k)return !!c.built;          // add 3:6, 4:5 ... as chapters ship
   for(let i=1;i<=k;i++)if(!s[i])return false; return true}
```
- Every toy win: `PW_STORE.sub(2,k);PW_STORE.best(2,'toy',k,stars);window.dispatchEvent(new CustomEvent('pw-built'))`.
- Every Field Test finish: `PW_STORE.best(2,'ft',k,stars);window.dispatchEvent(new CustomEvent('pw-ft'))`.

### 0.3 Page shell for every Chapter II file
Same as `chapters/ch1/f4/index.html` with these changes:
- Back link: `<a class="back" href="../index.html">◀ File II</a>`; header small line `HOLO-FILE II.k · <SUBTITLE>`.
- **Four tabs:** `1 · STORY`, `2 · TOY`, `3 · FIELD TEST`, `4 · PATCH NOTES` (`data-s="story|toy|field|patch"`). In `fN.js`, the hash whitelist becomes `['story','toy','field','patch']`. The Field Test tab shows a small star counter `★★☆` from `ch[2].ft[k]`, and the label `OPTIONAL` under it.
- Story renderer: identical to Chapter I (`WHO={n:'',a:'AVRAM',v:'VERA'}`), reading `window.CH2_Fk_STORY`. One addition: a panel may have `stamp:'LEGEND'|'CONFIRMED'|'UNSURE'`; render it as an absolutely positioned rotated red/green/amber rubber-stamp `<span class="stamp">` over the art (the art itself never contains text).
- Each toy section ends with a **Drummer's tie-in** box (text given per file), same markup as Chapter I.
- Patch notes: same `.pn` blocks and tag classes (`new`, `fix`, `dep`, `note`), then the part card (`#part-card`, `#part-state`, `#part-msg`) and, on II.4 only, `#chapter-done`.
- Service worker: add every new file and image to `PRE` in `sw.js` and bump `CACHE` to `'pw-v7'` (or next).

### 0.4 Art rules used in section 7 (from HANDOVER.md and STYLE-FINGERPRINT.md, PROMPTS_V3 golden rules)
- Tool: `GenerateImage`, 4:3, one 2x2 sheet per call (1152x864), crop quadrants with `python3 tools/crop_sheet.py SHEET OUTDIR n1 n2 n3 n4 --w 576` (order upper left, upper right, lower left, lower right).
- **Lab sheets** pass exactly these references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png` (the two canonical Avram images), `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`.
- **Historical sheets** never pass the Avram images. They pass `docs/style/ref-hist-pythagoras.jpg` (style) and, from sheet H1 on, `tools/sheets/ch2-H0/galileo-model.jpg` (the Galileo model sheet made first, reference only, never shipped).
- Quadrant wording "panel one (upper left) ..." and the no-text sentence in every prompt. Stamps, dates and labels are added by the page, never drawn.
- The suit: original red and silver, plain chest, **no badge, no circle, no logo, no glowing chest light**.
- Vera: teen-appropriate young woman, dark ponytail, navy blazer, tablet; dry; **no smile** unless the prompt says "rare small half-smile" (only p37).

---
## II.1 "The Sky's Rulebook" (f1) · CORE · Part: ORBIT TRACKER Mk I · patches v2.0 to v2.2
Header small line: `HOLO-FILE II.1 · ORBITS`. Story `<h2>`: **A thousand quiet years, then the circle dies**. Chapter picker hook: *The lights go out for a thousand years. Then a man with a pin, a string and nine years of wrong guesses fixes the sky.*
Sources: notes "Opening: the Dark Ages", "Kepler's oratory and laws". Vera smile: no (tell only).

### II.1 STORY (`chapters/ch2/f1/story.js`)
```js
/* Holo-file II.1 "The Sky's Rulebook": STORY panels.
   lines: [speaker, text]; n = narrator/lab console, a = Avram, v = Vera.
   Facts: /workspace/book-notes/ch2-gamow-notes.md, Dark Ages + Kepler (paraphrased). Art: assets/art/ch2/p1..p9.jpg */
window.CH2_F1_STORY=[
 {img:'../../../assets/art/ch2/p1.jpg',alt:'The lab: the suit’s left forearm has an empty rail; Avram throws a crumpled paper ball at a bin across the room and misses badly; Vera watches over her tablet',lines:[
  ['n','LAB STATUS: SUIT HEARS, LIFTS, FLOATS, SEES. AIM: NONE.'],
  ['a','Watch this. Three-pointer.'],
  ['v','That was your ninth miss. The bin has not moved once.'],
  ['a','The bin is dodging.'],
  ['v','The bin is a bin. Your suit can see a target and has no idea where anything will be next. That’s Chapter II: Targeting & Trajectory.']]},
 {img:'../../../assets/art/ch2/p2.jpg',alt:'A medieval monastery scriptorium at night: one monk copies a manuscript by candlelight, shelves of books in shadow',lines:[
  ['n','AFTER ROME. ROUGHLY A THOUSAND YEARS OF SILENCE.'],
  ['v','The Romans were practical people: roads, aqueducts, business. Curious about the laws of nature? Not really. Then Rome fell apart, and physics simply stopped.'],
  ['a','A thousand years? Nobody shipped a single update?'],
  ['v','Learning moved into monasteries, so study turned into theology. Gamow says the big debates were things like how many angels fit on the point of a needle.'],
  ['a','That’s a real question they argued about?'],
  ['v','That’s Gamow’s joke about it. It’s in the Archive. Everything assumed Earth sat in the middle, because that seemed the right seat for it.']]},
 {img:'../../../assets/art/ch2/p3.jpg',alt:'Scholars in a bright hall in medieval Baghdad translate old Greek scrolls; a brass astrolabe and a page of numerals on the table',lines:[
  ['n','~AD 800. BAGHDAD. LATER, CÓRDOBA.'],
  ['v','Meanwhile, scholars in the Arab world rescued the Greek files. In Baghdad and later Córdoba they translated what survived and kept it alive.'],
  ['a','So they ran the backup server.'],
  ['v','They did. And they added to it. Algebra, the numerals you count with, and a pile of words that still start with the Arabic “al”: alcohol, alkali, almanac.'],
  ['a','I use algebra every day. Against my will, but still.']]},
 {img:'../../../assets/art/ch2/p4.jpg',alt:'A cyan hologram of the Earth-centred universe: planets on circles riding on more circles, tangled like spaghetti; Avram squints at it; Vera points',lines:[
  ['v','Europe slowly rebuilt: abbey schools, then universities like Paris, Bologna, Oxford and Cambridge. The textbook was mostly Aristotle, often from Arabic translations.'],
  ['a','The confident-wrong guy from Chapter I.'],
  ['v','Brilliant at a lot of things. Weak at physics. So for centuries the sky looked like this: Earth in the middle, circles on circles to make the planets behave.'],
  ['a','That’s not a universe. That’s spaghetti.'],
  ['v','Spaghetti that worked well enough to predict things. That’s why it lasted.']]},
 {img:'../../../assets/art/ch2/p5.jpg',alt:'Copernicus at a desk with a diagram of the Sun at the centre of the planets; a freshly printed book beside him with an extra loose page tucked in the front',lines:[
  ['n','1543. NUREMBERG. A BOOK GOES TO PRINT.'],
  ['v','Printing presses arrived in the mid-1400s. In 1543 Copernicus’s book comes out: the Sun in the middle, Earth just one of the planets going around it.'],
  ['a','Plot twist. Respect.'],
  ['v','Except the book shipped with a preface saying, roughly: relax, this is only a handy maths trick, not how nature really is. Probably written by the editor, not Copernicus. It kept the book out of trouble.'],
  ['a','So the patch came with a disclaimer saying “please don’t install this patch”.'],
  ['v','Correct. One more problem: Copernicus still used perfect circles at steady speed. The data didn’t quite fit.']]},
 {img:'../../../assets/art/ch2/p6.jpg',alt:'A Renaissance island observatory: astronomers at a giant brass wall quadrant at night, one calling out a star position, another writing in a big ledger',lines:[
  ['n','THE ISLAND OF HVEN, NEAR COPENHAGEN. URANIBORG.'],
  ['v','Tycho Brahe built an observatory on an island and spent years measuring planet positions. No telescope yet. Just huge instruments and very careful eyes.'],
  ['a','So he’s the guy collecting the replay data.'],
  ['v','The best naked-eye data anyone had ever collected. And he had an assistant who was very good at maths.']]},
 {img:'../../../assets/art/ch2/p7.jpg',alt:'Johannes Kepler at night, surrounded by crumpled pages of circle drawings, draws an ellipse with two pins and a loop of string; a candle burns low',lines:[
  ['n','JOHANNES KEPLER. YEARS OF WRONG ANSWERS.'],
  ['v','Kepler took Tycho’s data for Mars and tried circle after circle. Every time, the planet missed by a little. A little is too much.'],
  ['a','So he just… stopped believing in circles?'],
  ['v','Eventually. Two pins, a loop of string, a pencil pulling it tight: that draws an ellipse. The Sun sits on one pin. That’s law one, published in 1609.'],
  ['a','The day the circle died.'],
  ['v','Two thousand years of “perfect circles”, gone. Note it.']]},
 {img:'../../../assets/art/ch2/p8.jpg',alt:'A glowing hologram ellipse with the Sun at one focus and shaded wedges of equal area, a fat short wedge far out and a long thin wedge close in; Avram traces a wedge; Vera’s tablet glows',lines:[
  ['v','Law two: near the Sun the planet speeds up, far away it slows down. A line from the Sun to the planet sweeps equal areas in equal times.'],
  ['a','Short and fat when it’s far, long and thin when it’s close. Same area.'],
  ['v','Law three took him nine more years of wrong guesses, including one where the planets fitted between perfect solids. The square of a planet’s year matches the cube of its distance.'],
  ['a','Wait. I said circles. Earlier. In my head.'],
  ['v','I know. I started a Ledger. Avram: one. Me: zero.'],
  ['a','You keep score of wrong answers?'],
  ['v','Somebody has to.']]},
 {img:'../../../assets/art/ch2/p9.jpg',alt:'The suit’s left forearm now carries a glowing ring tracker projecting a tiny orbit; Avram throws another paper ball and misses; Vera does not look up from her tablet',lines:[
  ['n','ORBIT TRACKER Mk I: READY TO INSTALL.'],
  ['a','Tracker’s on. Watch: swish.'],
  ['v','It tracks planets. It doesn’t throw paper. That’s file three.'],
  ['a','Fine. What’s left that Kepler couldn’t do?'],
  ['v','He knew HOW the planets move. Nobody knew WHY. That takes another half-century and a very difficult man called Newton. First: fit a planet yourself.']]}
];
```
Panel image map (full sheet prompts in section 7): p1 L1-q1 (lab), p2 H1-q1 (historical), p3 H1-q2 (historical), p4 L1-q2 (lab), p5 H1-q3 (historical), p6 H1-q4 (historical), p7 H2-q1 (historical, Kepler), p8 L1-q3 (lab), p9 L1-q4 (lab).
Per-panel image prompts (the quadrant text used in the sheet):
- **p1** (lab): the lab at night; the red-and-silver suit stands in its bay, its left forearm carries an empty, unlit metal rail; Avram, blue hair, black hoodie, mid-throw of a crumpled paper ball that is clearly flying wide of a metal waste bin across the room; three more paper balls on the floor around the bin; Vera leaning on a console, tablet in hand, deadpan.
- **p2** (historical): a medieval stone monastery scriptorium at night; one hooded monk copies a manuscript by a single candle; tall shelves of books fading into darkness; cold blue moonlight through a narrow window.
- **p3** (historical): a bright, airy hall in medieval Baghdad, arches and patterned tiles; three scholars in turbans and robes at a long table, one reading an old Greek scroll aloud, one writing a translation, one holding up a brass astrolabe; warm respectful lighting.
- **p4** (lab): a large cyan hologram above the lab table of an Earth-centred universe: a small Earth in the middle, planets riding on little circles on top of bigger circles, the paths looping and tangling like spaghetti; Avram squinting with his head tilted; Vera pointing at one loop with a stylus.
- **p5** (historical): Nicolaus Copernicus, clean-shaven, shoulder-length dark hair, dark red Renaissance robe, seated at a wooden desk; a large diagram of the Sun at the centre with planets on rings; a freshly printed thick book with one extra loose page tucked in at the front; a printer's workshop visible through a doorway.
- **p6** (historical): a Renaissance observatory on a small island at night; a huge curved brass wall quadrant; one astronomer with a big moustache and a fine doublet sighting a star, another calling out, a third writing in a large ledger by lantern light; the sea and stars beyond.
- **p7** (historical): Johannes Kepler, thin face, dark pointed beard and moustache, white ruff collar, in a cramped study at night; crumpled papers with circles all over the floor; he presses two pins into a board and pulls a loop of string taut with a pencil, drawing a clean ellipse; low candle.
- **p8** (lab): a glowing cyan hologram ellipse over the lab table with a bright amber sun at one focus; two shaded wedges of equal area, one short and fat on the far side, one long and thin near the sun; Avram tracing a wedge edge with his finger; Vera holding her tablet, its screen glowing with a simple tally of marks.
- **p9** (lab): close on the suit's left forearm, now fitted with a glowing cyan ring that projects a tiny orbit; in the background Avram has just thrown a paper ball that misses the bin again; Vera looking down at her tablet, not watching, eyebrow slightly raised.

### II.1 TOY: "Fit the Planet" (`chapters/ch2/f1/toys.js`, root `#orbit-root`)
Toy `<h2>`: **Toy: Fit the Planet**. Lead text: *Tycho gives you a planet's positions, one night at a time. The Sun is pinned. You have one more pin and a loop of string. Make the string's curve pass through every dot. Circles welcome to try.*

**Goal.** Three missions, all on one SVG. M1 FIT: fit a hidden orbit to 12 observed dots. M2 FORECAST: predict where the planet will be a quarter of a year later from two different starting points. M3 ROCK X: use the period-distance law to predict a new rock's year. Win = all three passed.

**Hidden model (the physics).**
- Orbit around the Sun at focus F1 = S = (450, 280) in a `viewBox="0 0 900 560"`. Three presets, one picked at random per attempt (so retries aren't memorised): A `a=210, e=0.32, ω=20°`; B `a=190, e=0.40, ω=-35°`; C `a=220, e=0.28, ω=145°`. `c=a·e`, `b=a·√(1−e²)`. Second focus `F2 = S + 2c·(cos ω, sin ω)` (SVG y down; fine either way, use the same convention everywhere).
- Kepler timing: for step k (0..11), mean anomaly `M = 2πk/12 + M0` (`M0` random), solve `E − e·sin E = M` by Newton (6 iterations from `E=M`), then in the orbit frame relative to the Sun: `x = a(cos E − e)`, `y = b·sin E`; position = S + R(ω+180°)·(x, y) so that perihelion points away from F2. (Check: the dot nearest the Sun is on the opposite side from F2.)
- Observation noise: add Gaussian noise σ = 1.5 px to each dot (Box-Muller).

**Controls (pointer events, `touch-action:none` on the SVG, hit radius 26 px drawn as an invisible circle).**
- `OBSERVE NIGHT ▶` button: reveals the next dot (night 1..12) with a small pop. Nights are numbered beside the dots (SVG text, 11 px).
- Pin 2 (silver thumbtack, draggable anywhere in the frame). The Sun is pin 1 and cannot move (a tooltip on tap: "The Sun stays on a pin. That's law one.").
- Pencil (amber dot on the curve, draggable): string length `L = |P−F1| + |P−F2|` is fixed by where the pencil is dropped. The curve redraws live as an ellipse with foci F1, F2 and major axis L (draw as SVG `<ellipse>` rotated: centre = midpoint, `rx = L/2`, `ry = √((L/2)² − d²)` with `d = |F1F2|/2`). Also draw the string as two thin lines from the pins to the pencil.
- `CHECK FIT` button (enabled after all 12 nights): costs one check. Error per dot `err = | |P−F1| + |P−F2| − L | / 2`. Pass if every dot has `err ≤ 8 px`. After a check, each dot turns green (≤8) or red (>8) for the rest of that mission; the curve is not auto-corrected.
- Checks: **4**. Out of checks: "Tycho sends you a fresh season of data" (new preset, nights reset, checks reset 4). No game over.
- If pin 2 is within 12 px of the Sun, the readout says `MODE: CIRCLE (COPERNICUS)`; otherwise `MODE: ELLIPSE`. A circle around the Sun cannot pass (the worst dot is about a·e ≈ 60 to 76 px off).

**M2 FORECAST (unlocks after M1 passes).** The fitted curve snaps to the true orbit. A planet marker sits at perihelion (round 1), then at aphelion (round 2). Prompt: "Where will it be after a quarter of its year? Drag the ghost along the orbit." The ghost is constrained to the orbit (project the finger angle from the Sun onto the ellipse). While dragging, the wedge Sun-start-ghost is shaded (no number). `COMMIT` → the planet flies the quarter year with true Kepler timing; then the readout shows `YOU SWEPT x% OF THE ORBIT · A QUARTER YEAR SWEEPS 25%`. Swept area fraction = `(M_ghost − M_start)/(2π)` (mean anomaly difference, which is exactly the area fraction). Pass round if `|x − 25| ≤ 5`; "bullseye" if ≤ 2. Two rounds; you may retry a failed round (each retry costs nothing but drops the M2 star).

**M3 ROCK X.** A table card (HTML, under the SVG):
| Planet | Distance (Earth = 1) | Year (Earth years) | Distance³ | Year² |
|---|---|---|---|---|
| Mercury | 0.387 | 0.241 | 0.058 | 0.058 |
| Venus | 0.723 | 0.615 | 0.378 | 0.378 |
| Earth | 1.000 | 1.000 | 1.000 | 1.000 |
| Mars | 1.524 | 1.881 | 3.54 | 3.54 |
| **Rock X** | **2.8** | **?** | | |
Prompt: "A rock no one has named is at 2.8 times Earth's distance. Kepler's ghost wants its year. Set the dial." Control: a slider 1.00 to 8.00 years, step 0.05, plus ◀ ▶ nudges; the SVG shows Rock X on a big circle-ish orbit and Earth on its own; `LAUNCH CLOCK` runs both and shows whether Rock X comes back to its start when the dial says. Answer `T = 2.8^1.5 = 4.685` years. Pass if within ±4% (4.50 to 4.87). Two tries for the star, unlimited for the pass. (The squared and cubed columns are the book's figure; the plain distances and years are standard values: label the column header with a small "BONUS DATA" chip.)
Optional bonus line after passing (no score): "Rock Y takes 11.86 years. How far out is it?" slider 1 to 10, answer 5.20 (that's Jupiter: BONUS DATA).

**Win and stars.** Win (sets `subs[1]`) when M1, both M2 rounds (±5%) and M3 pass. Toy stars: 1 for the win, +1 if M1 passed in ≤2 checks without a fresh dataset, +1 if both M2 rounds were bullseyes (±2%) on first commit. Save with `PW_STORE.best(2,'toy',1,stars)`.

**On-screen text (exact).**
- Readout line: `NIGHTS {n}/12 · CHECKS LEFT {c} · MODE: {CIRCLE (COPERNICUS)|ELLIPSE}`
- M1 pass: `FIT! Every dot within tolerance. Kepler took years. You took {c} checks.`
- M1 fail check: `{r} dots off. Red means your curve misses Tycho. Move a pin or the pencil and check again.`
- M1 fail while in circle mode: `{r} dots off. Circles around the Sun can't do it. Kepler tried for years. Move the second pin.`
- Fresh data: `Out of checks. Tycho sends a fresh season of data. Same rules, new planet.`
- M2 pass: `On target. Equal areas, equal times: law two did the forecasting.`
- M2 too short from perihelion: `Short. Near the Sun the planet sprints: a quarter of its year carries it a long way round.`
- M2 too far from aphelion: `Too far. Out here it crawls: a quarter year is a short arc.`
- M3 pass: `Rock X confirmed: {T} years. Year squared = distance cubed. Kepler, nine years. You, one dial.`
- M3 fail: `The rock isn't back yet (or came back early). Year² should equal distance³. Try again.`
- Win: `ORBIT TRACKER Mk I ONLINE. The suit can predict where an orbiting thing will be.`

**Vera lines (popup bubble, `.vera` class, max one at a time, 4 s):**
- First CHECK in circle mode: "Circles. Bold. Copernicus says hi. Kepler says no."
- After 2 failed checks: "Look at where the dots bunch up. That's where it's slow. That's the far end."
- M1 pass on first check: "Huh. First try. Logging that. In the other column." (no smile)
- M2 fail from perihelion: "You gave it equal angles. It wants equal areas."
- M3 pass: "Correct. Kepler's ghost is mildly impressed. So am I. Mildly."
- Win: "Tracker online. The suit knows where things go. Not why. Not yet."

**Difficulty tuning.** Tolerance 8 px with noise σ 1.5 px leaves a ~3 px design margin. Too hard in playtest: raise tolerance to 10 px and checks to 5. Too easy: tolerance 6 px, checks 3. Presets keep e between 0.28 and 0.40 so the circle always fails and the ellipse looks clearly lopsided.

**SVG layout (900x560).** Background deep navy radial gradient; faint star field (60 random 1 px dots, seeded). Sun: amber circle r=14 at (450,280) with glow filter. Dots: white r=4. Pins: silver r=8 with darker head. Pencil: amber r=9. Curve: cyan stroke 2, dashed during drag. String: thin grey lines. Wedge shading: cyan 25% opacity. Top-left readout text (Michroma-like UI font from shared.css, 14 px). Table and sliders below the SVG in `.ctrls`, as Chapter I.

**Test hook.** `window.PW_ORBIT={preset(){..}, observeAll(), setPin2(x,y), setPencil(x,y), check()->{pass,bad}, truth()->{a,e,w,F2}, forecast(round,deg)->{pct,pass}, rockX(T)->bool, won:()=>bool}`.

**Drummer's tie-in (text).** *A drum roll that speeds up and slows down but always fills exactly one bar is Kepler's second law: the "area" of each beat is the same, the spacing is not. Planets play rubato.*

### II.1 FIELD TEST: "The Moon Roster" (FORECAST) · optional, 0 to 3 stars (`field.js`, root `#ft-root`)
**Scenario (lead text).** *You're running traffic for a research station orbiting the gas giant Veldt. Moon A is charted. Moon B just got a dock, and nobody knows its schedule. Then a survey probe needs a long, steady photo of Moon B's dark side. No table, no circles to fit: just the law.*

**Why it's one level up.** The toy gave you Kepler's table in Earth units and a fit. Here the units are kilometres and days around a different world, you have to scale from one known moon, and Part 2 flips law two: you don't predict a position, you choose where in the orbit to be slow on purpose.

**Part 1: Schedule Moon B.**
- Given card: `MOON A · distance 150,000 km · period 2.00 days`; `MOON B · distance {d} km · period ???`. `d` is drawn per attempt from {300,000; 420,000; 600,000}.
- Answer: `T_B = 2.00 × (d / 150,000)^1.5` → 5.66, 9.37, 16.0 days.
- Input: a rotary dial (drag around a ring; 0.0 to 30.0 days; 0.1 step; ◀ ▶ nudges). No formula shown. A small "Scratchpad" textarea is allowed (not checked).
- `COMMIT SCHEDULE` → the sim runs both moons 3 of Moon B's real orbits in about 10 s. A ghost of Moon B runs on your period; the drift between them is visible.
- Score part 1: error ≤2% = 2 pts, ≤5% = 1 pt, more = 0. One attempt per draw; `NEW CONTRACT` draws again (score recorded is the best).

**Part 2: Long Exposure.**
- The probe orbits Moon B on an eccentric path, `e = 0.6`, period 10 h, shown top-down. The camera needs a 30° sector (fixed, centred on Moon B) to stay pointed while the probe is inside it. The player rotates the sector (drag its edge) to any angle, then presses `RUN ONE ORBIT`.
- Dwell time inside a sector of half-width 15° centred at true anomaly ψ: `t = T·((M(ψ+15°) − M(ψ−15°)) mod 2π)/(2π)` with `M(ν)` from `E = 2·atan2(√(1−e)·sin(ν/2), √(1+e)·cos(ν/2))`, `M = E − e·sin E`.
- Reference numbers (e = 0.6, T = 10 h): centred on the far point (ψ = 180°) 2.58 h (the max); ψ = 150° 1.85 h; ψ = 120° 0.90 h; ψ = 90° 0.44 h; at the near point 0.17 h.
- Score part 2: ≥2.45 h (95% of max) = 1 pt; ≥1.55 h = pass, no point. Two runs.
- Stars: 3 = 3 pts; 2 = 2 pts; 1 = 1 pt or any pass. Save `PW_STORE.best(2,'ft',1,stars)`.

**Text.**
- Part 1 result: `Moon B docks every {T_true} days. You scheduled {T_you}. Off by {p}%.` plus one of: `Dock crew sends cake.` (≤2%) / `Close. The crew waits {h} hours with the cake.` (≤5%) / `The crew missed the moon. Twice.` (more)
- Part 2 result: `Exposure: {t} h inside the frame (best possible {max} h).` plus `Parked on the slow end. Beautiful.` / `Usable, but blurry at the edges.` / `The probe blasted through the frame. Fast end?`
- Vera, after Part 1 commit: "Bigger orbit, longer year, and not in a straight line. Cube, then root." Vera, on a near-point Part 2 run: "You pointed the camera where the probe sprints. It's a photo, not a race."
- Vera, on 3 stars: "Three. Kepler would put you in his dedication. You don't want that. Read the Archive."

### II.1 PATCH NOTES (in `f1/index.html`, `#s-patch`)
```html
<h2 class="hd">Patch notes · II.1 · The Sky's Rulebook</h2>
<div class="patch">
 <div class="pn"><h3>v2.0 — COPERNICUS MODE (1543)</h3><ul>
  <li><span class="tag dep">OUTAGE</span>After Rome: about a thousand years of no new physics in Europe. Learning moves into monasteries and turns into theology. Hot topics include angels on needles.</li>
  <li><span class="tag fix">BACKUP</span>Scholars in Baghdad and Córdoba translate and keep the Greek files. Shipped extras: algebra, the numerals you count with, and words like alcohol, alkali and almanac.</li>
  <li><span class="tag new">NEW FEATURE</span>Copernicus: the Sun goes in the middle; Earth is one of the planets.</li>
  <li><span class="tag dep">KNOWN BUG</span>Shipped with a preface calling the whole thing "just a handy maths trick", probably written by the editor, not the author. Also still uses perfect circles.</li></ul></div>
 <div class="pn"><h3>v2.1 — TYCHO DATASET</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Island observatory near Copenhagen. Best planet positions ever measured with the naked eye. No telescope yet.</li></ul></div>
 <div class="pn"><h3>v2.2 — KEPLER: THE SKY'S RULEBOOK (1609 and later)</h3><ul>
  <li><span class="tag fix">FIX</span>Law 1: orbits are ellipses with the Sun on one focus. Circles deprecated after 2,000 years in production.</li>
  <li><span class="tag new">NEW FEATURE</span>Law 2: equal areas in equal times. Fast when close, slow when far.</li>
  <li><span class="tag new">NEW FEATURE</span>Law 3 (after nine years of wrong guesses): year squared matches distance cubed. 0.058, 0.378, 1, 3.54 in both columns.</li>
  <li><span class="tag dep">KNOWN ISSUE</span>Describes HOW planets move, not WHY. Fix scheduled: Newton, Chapter III.</li>
  <li><span class="tag note">LEDGER</span>Wrong-Counter started. Avram 1 (circles). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>Suit: ORBIT TRACKER Mk I on the left forearm. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>II.2: a ramp, a water clock and the end of "heavy falls faster".</li></ul></div>
</div>
```
Part card: `ORBIT TRACKER Mk I`; online message `Orbit Tracker Mk I installed. The suit can predict where an orbiting thing will be. It still can't throw.`; offline message `Fit the planet, forecast it, and time Rock X to bring this part online.`

### II.1 LAB ARCHIVE records unlocked (when `ch[2].subs[1]` is true)
Add to `archive/records.js` (same shape as Chapter I records; image paths relative to `archive/`):
```js
 dedication:{type:'DELETED SCENE',title:'The dedication letter',sub:'Chapter II · Kepler asks for money',panels:[
  {img:'../assets/art/ch2/a1.jpg',alt:'Kepler at a desk writes a long, flowery letter with an elaborate quill; a pile of earlier drafts beside him',lines:[
   ['n','DELETED SCENE. 1596. STYRIA.'],
   ['v','Before the famous laws, Kepler published his first book and dedicated it to the nobles of Styria, the region that paid his salary. Gamow prints the dedication to show the style of the time.'],
   ['a','How long is it?'],
   ['v','Long. He reminds them he promised the work seven months ago, calls it the most precious and beautiful thing ever offered, compares nature to God’s temple, brings in Pythagoras, King David and Saint Paul, and then argues the sphere is not the most perfect shape.'],
   ['a','That’s a sponsor pitch.'],
   ['v','That’s exactly what it is.']]},
  {img:'../assets/art/ch2/a2.jpg',alt:'Avram at the lab console reads his own over-the-top holographic sponsor pitch aloud with big gestures; Vera holds her tablet up like a judge’s scorecard',lines:[
   ['a','Okay, my version. “Most noble and generous Lords of the Snack Budget: what I promised seven minutes ago, I now present to your gracious company.”'],
   ['v','Keep going.'],
   ['a','“Nothing greater, nothing more precious, nothing more beautiful has ever been offered than this suit, which also needs a new forearm.”'],
   ['v','Funded. Barely. Kepler got paid too, by the way. Flattery was the grant system.'],
   ['n','FILED: HOW SCIENCE GOT PAID IN 1596.']]}]},
 disclaimer:{type:'HOLO-RECORD',title:'The disclaimer nobody asked for',sub:'Chapter II · the preface in Copernicus’s book',panels:[
  {img:'../assets/art/ch2/a3.jpg',alt:'In a candlelit print shop, an editor slips an extra printed page into the front of a thick new book while the printer looks away',lines:[
   ['n','HOLO-RECORD. NUREMBERG, 1543.'],
   ['v','Copernicus’s big book came out with an unsigned preface. It told readers not to worry: the moving Earth was just a convenient assumption for calculating, not a claim about real nature.'],
   ['a','Who wrote it?'],
   ['v','Probably the editor, a man named Osiander. Gamow says “probably” and so do we. It made the book look harmless enough to survive.'],
   ['a','So the most important patch in astronomy shipped with “this is fine, ignore it” on page one.'],
   ['v','And it worked, for a while. Then Galileo read it and believed the actual book. File four.']]}]},
 wisdom:{type:'HOLO-RECORD',title:'House of Wisdom',sub:'Chapter II · who kept the files',panels:[
  {img:'../assets/art/ch2/a4.jpg',alt:'A brass astrolabe, a manuscript of algebra with numerals and diagrams, and a translated Greek scroll on a sunlit table in an arched library',lines:[
   ['n','HOLO-RECORD. BAGHDAD, AROUND AD 800. CÓRDOBA, LATER.'],
   ['v','Gamow credits the caliph from the Thousand and One Nights with starting a school in Baghdad. Scholars there translated the Greek works Europe had lost and kept working on them.'],
   ['a','So the Greek save file survived because someone else backed it up.'],
   ['v','Yes. And Arabic gave us algebra, the digits we count with, and words like alcohol, alkali, amalgam and almanac. Astronomy also drifted into astrology, and chemistry into alchemy.'],
   ['a','Alchemy. Turning lead into gold.'],
   ['v','Gamow’s joke: alchemy is the ancestor of turning one element into another, which physicists finally did for real. Chapter VIII.'],
   ['n','NOTE: historians often credit the caliph’s son with building up the House of Wisdom. BONUS, NOT IN THE BOOK.']]}]},
 angels:{type:'HOLO-RECORD',title:'How many angels on a needle?',sub:'Chapter II · the greatest hits of the long pause',panels:[
  {img:'../assets/art/ch2/p2.jpg',alt:'A medieval monastery scriptorium at night: one monk copies a manuscript by candlelight',lines:[
   ['n','HOLO-RECORD. EUROPE, THE LONG PAUSE.'],
   ['v','Gamow sums up the era’s scholarly debates with two questions. How many angels can stand on the point of a needle? And can God make a stone so heavy that He can’t lift it?'],
   ['a','Easy. Six angels, and that’s a trick question.'],
   ['v','Both are trick questions. You can argue them forever and never need an experiment. That was the problem: arguing replaced measuring.'],
   ['a','And nobody just… dropped a stone?'],
   ['v','Not for centuries. Remember that line in file three, when they argue about a stone on a ship.']]}]},
```
Record list entries for `archive/index.html` `R` (new 6th field = sub-file that unlocks it):
```js
 [2,'DELETED SCENE','The dedication letter','Kepler’s 1596 sponsor pitch, and Avram’s.','dedication',1],
 [2,'HOLO-RECORD','The disclaimer nobody asked for','The preface that called Copernicus “just maths”.','disclaimer',1],
 [2,'HOLO-RECORD','House of Wisdom','Who kept the Greek files alive, and the words they left us.','wisdom',1],
 [2,'HOLO-RECORD','How many angels on a needle?','The long pause, in two questions.','angels',1],
```
Sealed text for a locked Chapter II record: `SEALED · finish file II.{k} to open this record.`

### II.1 BUILD PROMPT
1. Create `chapters/ch2/f1/` with `index.html` (shell from 0.3, title `Holo-file II.1 — The Sky's Rulebook`), `f1.css` (copy `chapters/ch1/f4/f4.css`, add `.stamp`, `.vera` bubble if not shared), `f1.js` (copy `ch1/f4/f4.js`; read `CH2_F1_STORY`; tabs `story|toy|field|patch`; part card reads `PW_STORE.chapter(2).subs[1]`), `story.js` (above), `toys.js` (Fit the Planet, hook `window.PW_ORBIT`), `field.js` (Moon Roster, hook `window.PW_FT21={setDist(km),commit(T),setSector(deg),run()->hours,stars:()=>n}`).
2. Store: on win `PW_STORE.sub(2,1)`, `PW_STORE.best(2,'toy',1,stars)`, dispatch `pw-built`. Field Test: `PW_STORE.best(2,'ft',1,stars)`, dispatch `pw-ft`.
3. Art: `assets/art/ch2/p1..p9.jpg`, archive `a1..a4.jpg` (reuses `p2.jpg`).
4. Archive: add the four records to `archive/records.js`; add the four `R` rows; change the unlock rule (see 6.0).
5. `sw.js`: add the five f1 files and its images; bump `CACHE`.
6. **iPad Safari test (f1):** (a) open the hub, Chapter II shows open, tap into File II, tap II.1; (b) story: 9 panels, images load, no clipped captions in portrait and landscape; (c) toy: OBSERVE 12 nights; drag pin 2 onto the Sun: readout says CIRCLE; CHECK fails with the circle message; drag pin 2 and pencil to fit; CHECK passes; page did not scroll or zoom while dragging (no double-tap zoom on buttons); (d) M2 both rounds, M3 dial; (e) WIN text, part card ONLINE, the toy tab gets its done tick; (f) Field Test: commit a schedule, rotate the sector to the far side, RUN: about 2.6 h; stars show on the tab; (g) leave and reopen: progress kept; (h) Archive shows the four II.1 records open, the other Chapter II ones sealed; (i) airplane mode: reload works from cache.

---
## II.2 "Slow-Motion Gravity" (f2) · CORE · Part: FALL SENSOR Mk I · patches v2.3 to v2.4
Header small line: `HOLO-FILE II.2 · FALLING`. Story `<h2>`: **A chain that won't cheat, a lamp, and a ramp that slows gravity down**. Picker hook: *Gravity is too fast to watch. So a bored medical student puts it on a ramp and counts drips.*
Sources: notes "Stevinus' chain", "The pendulum", "The laws of fall". Vera smile: no (tell only).

### II.2 STORY (`chapters/ch2/f2/story.js`)
```js
/* Holo-file II.2 "Slow-Motion Gravity": STORY panels. Facts: ch2 notes, Stevinus / pendulum / laws of fall (paraphrased). Art: assets/art/ch2/p10..p18.jpg */
window.CH2_F2_STORY=[
 {img:'../../../assets/art/ch2/p10.jpg',alt:'From a lab mezzanine Avram drops a heavy steel ball and a drumstick at the same moment; Vera below holds up her tablet as a timer, unimpressed',lines:[
  ['n','LAB STATUS: FALL SENSOR: NONE. EXPERIMENT IN PROGRESS. SORT OF.'],
  ['a','Heavy ball, drumstick. The ball wins. Obviously.'],
  ['v','They hit the floor together. It took under a second. What did you measure?'],
  ['a','…The vibe?'],
  ['v','Gravity is too fast to watch with your eyes. Galileo had the same problem and no phone. He solved it. Ledger: Avram, two.'],
  ['a','I didn’t even say it out loud!'],
  ['v','You said “obviously”.']]},
 {img:'../../../assets/art/ch2/p11.jpg',alt:'A Flemish engineer in a workshop drapes a closed loop of chain over a triangular wooden block with one steep side and one long gentle side',lines:[
  ['n','THE LOW COUNTRIES. SIMON STEVINUS, ENGINEER.'],
  ['v','Before the falling: balance. Stevinus was a practical Flemish engineer, the kind who finishes what Archimedes started. His puzzle: a loop of chain hung over a triangle with a steep side and a long gentle side.'],
  ['a','The long side has more chain on it. More weight. So it pulls the whole loop round.'],
  ['v','Forever? A chain that spins by itself and runs machines for free?'],
  ['a','…That sounds too good.']]},
 {img:'../../../assets/art/ch2/p12.jpg',alt:'A cyan hologram of the chain over the triangle; Avram pushes it to make it spin; it stays perfectly still; small arrows show the pull along each slope',lines:[
  ['v','Stevinus said: free endless work doesn’t exist, so the chain must sit still. And if it sits still, the pull along a slope must get weaker as the slope gets gentler. Exactly enough to balance the extra links.'],
  ['a','So steep slope, few links, strong pull. Gentle slope, lots of links, weak pull. Tie.'],
  ['v','The pull along a slope follows the slope’s sine, the same sine Ptolemy forgot in Chapter I. On flat ground: zero pull.'],
  ['a','He proved physics by refusing to believe in a free lunch.'],
  ['v','First “perpetual motion? No” in the book. Not the last.']]},
 {img:'../../../assets/art/ch2/p13.jpg',alt:'Pisa Cathedral: a young clean-shaven Galileo of seventeen watches a hanging lamp swing, two fingers pressed to the pulse at his own wrist',lines:[
  ['n','1581. PISA. GALILEO GALILEI, AGE 17, MEDICAL STUDENT.'],
  ['v','His father wanted a doctor, because doctors earned more than mathematicians. Galileo found the medical classes dull.'],
  ['a','Relatable.'],
  ['v','The famous story: in the cathedral he watches a lamp swing. The swings get smaller, but each one seems to take the same time. No stopwatch, so he times it with his own pulse.'],
  ['a','He used his heartbeat as a metronome. That’s a drummer move.'],
  ['v','Gamow doubts the cathedral part. It may have been a stone on a string at home. Same result either way.']]},
 {img:'../../../assets/art/ch2/p14.jpg',alt:'A Renaissance doctor holds a small pendulum on a string beside a patient, counting the pulse at the patient’s wrist',lines:[
  ['v','At home he tried it with heavy and light stones. Same timing. And the swing size didn’t change it either.'],
  ['a','So the weight doesn’t matter and the size doesn’t matter. Why?'],
  ['v','Nobody could say. The swing-size part needs maths that doesn’t exist yet. That’s an open case in the Archive. Meanwhile doctors used a standard pendulum to time patients’ pulses. Gamow calls it Galileo’s last medical contribution.'],
  ['a','He quit medicine with a parting gift.']]},
 {img:'../../../assets/art/ch2/p15.jpg',alt:'Galileo, now a bearded man, releases a bronze ball down a long grooved wooden ramp while an assistant collects drips from a water vessel into a small cup',lines:[
  ['n','THE RAMP. GRAVITY, DILUTED.'],
  ['v','A pendulum is a stone forced to fall along an arc. If heavy and light ones keep the same time, heavy and light things fall together. Aristotle said the opposite.'],
  ['a','Then prove it. Drop stuff.'],
  ['v','Falling is too fast to time with drips of water. So he made gravity weaker: a ball rolling down a gentle ramp is still falling, just slowly. Steeper ramp, faster. Straight up and down: free fall.'],
  ['a','He put gravity in slow motion. With a plank.']]},
 {img:'../../../assets/art/ch2/p16.jpg',alt:'A cyan hologram ramp with a ball and glowing flags spaced wider and wider apart; drips fall from a water clock; Avram taps the beat on the desk with a drumstick',lines:[
  ['v','The clock: water dripping out of a small hole. Equal amounts of water, equal times. He marked where the ball was at each beat.'],
  ['a','And the gaps get bigger. One, then three, then five, then seven.'],
  ['v','Add them up: one, four, nine, sixteen. Distance grows with time squared. Twice the time, four times the distance.'],
  ['a','So it’s a speed-up groove. Every beat it moves more than the last.'],
  ['v','And it’s the same pattern at every slope. So it’s also true when the ramp is vertical.']]},
 {img:'../../../assets/art/ch2/p17.jpg',alt:'The Leaning Tower of Pisa; from the top a man lets go of a large iron ball and a wooden ball together; robed students look up from below',lines:[
  ['n','THE LEANING TOWER. SO THEY SAY.'],
  ['a','This one I know. He dropped two balls off the tower and they landed together.'],
  ['v','Great story. Historians say it probably never happened. Gamow agrees.'],
  ['a','But it’s the most famous experiment ever!'],
  ['v','Famous isn’t the same as true. The ramp is how he actually knew. Stamping it.']],stamp:'LEGEND'},
 {img:'../../../assets/art/ch2/p18.jpg',alt:'Avram jumps off a crate in the suit’s boots; a cyan HUD arc shows the fall curve and drip ticks; Vera writes on her tablet',lines:[
  ['n','FALL SENSOR Mk I: READY TO INSTALL.'],
  ['a','Sensor says I fell for a beat and a bit. Heavy suit, light me: same fall.'],
  ['v','Aristotle’s heavy-falls-faster rule: retired. About two thousand years late.'],
  ['a','And why does weight not matter?'],
  ['v','Excellent question. The real answer is filed for Chapter VI. First: run the ramp yourself. You get five runs. The water jar is small.']]}
];
```
Panel image map: p10 L2-q1, p11 H2-q2 (Stevinus), p12 L2-q2, p13 H3-q1 (young Galileo), p14 H3-q2, p15 H3-q3 (Galileo ~40s), p16 L2-q3, p17 H3-q4, p18 L2-q4.
Per-panel image prompts:
- **p10** (lab): Avram on the lab's metal mezzanine, letting go of a heavy steel ball and one wooden drumstick at the same moment, both mid-air; Vera on the floor below holding her tablet up like a stopwatch, flat expression; the suit stands in its bay behind, its boots plain.
- **p11** (historical): a Flemish Renaissance workshop; Simon Stevinus, a practical engineer with a short brown beard, plain dark doublet and small white ruff, drapes a closed loop of chain with round beads over a big triangular wooden block that has one short steep side and one long gentle side; tools and a windmill visible through the window.
- **p12** (lab): a cyan hologram of the bead chain looped over a triangle above the lab table; Avram pushing a bead with one finger, straining; the chain perfectly still; small amber arrows along each slope, a long one on the steep side and short ones on the gentle side.
- **p13** (historical): inside Pisa Cathedral; a young GALILEO, about seventeen, clean-shaven, dark curly hair, simple student's dark robe, looking up at a large bronze oil lamp swinging on a long chain; two fingers of his right hand pressed to his left wrist; shafts of light; worshippers small in the background.
- **p14** (historical): a Renaissance sickroom; a doctor in a black cap holds a small pendulum on a string beside a seated patient and counts the pulse at the patient's wrist; calm warm light.
- **p15** (historical): GALILEO about forty, reddish-brown beard and moustache, releases a bronze ball at the top of a long grooved wooden ramp; an assistant beside it holds a cup under a water vessel with a small dripping spout; small chalk marks along the ramp.
- **p16** (lab): a cyan hologram ramp above the table with a glowing ball and four amber flags spaced wider and wider apart down the slope; a small hologram water vessel dripping beside it; Avram tapping a drumstick on the desk in rhythm; Vera watching the flags.
- **p17** (historical): the Leaning Tower of Pisa in bright daylight; at the top balcony a bearded man releases one large iron ball and one wooden ball together; a crowd of robed students below shading their eyes; (no text, no stamp: the page adds the LEGEND stamp).
- **p18** (lab): Avram, wearing only the suit's red-and-silver boots and shin guards over his jeans, jumping down from a crate; a cyan heads-up arc traces his fall with small tick marks; Vera writing on her tablet without looking up.

### II.2 TOY: "Ramp & Water Clock" (`chapters/ch2/f2/toys.js`, root `#ramp-root`)
Toy `<h2>`: **Toy: Ramp & Water Clock**. Lead: *Gravity is too fast, so we dilute it. The water clock drips every half second. Put flags where the ball will be at each drip. You have one jar of water: five runs, total. No numbers on the ramp until you've earned them.*

**Physics.** Ramp length `L = 400 cm`. Drip period `τ = 0.5 s`. Acceleration along the ramp `a = g·sinθ·f`, `g = 981 cm/s²`, `f` = friction noise drawn per run uniformly in [0.98, 1.00]. Distance at drip n: `d(n) = ½·a·(nτ)²`. Distance at drip 1: `d1 = 122.6·sinθ·f` cm. Ratios 1:3:5:7 per drip, 1:4:9:16 totals. (The rolling-ball factor 5/7 is deliberately left out to match Gamow's ideal ramp: note it in the toy's source comment as BONUS, NOT IN THE BOOK, off.)
Reference: θ = 10°: d1 = 21.3 cm; drips 2..4: 85.2, 191.6, 340.6 cm. θ = 20°: d1 = 41.9; end of ramp at drip `√(400/41.9) = 3.09`. θ = 30°: d1 = 61.3. Vertical: 122.6 cm.

**Run budget.** `RUNS LEFT: 5` shared across the three missions. A run = pressing RELEASE. At 0, `REFILL THE JAR` resets all missions with a new noise seed (stars drop). Never a dead end.

**M1 "Mark the Beats" (θ = 10°).** Step 1: an observation run (costs 1): the ball rolls, drips plink, and only at drip 1 a glowing chalk mark stays on the ramp. Step 2: three flags (drip 2, 3, 4) sit at the top; drag them down the ramp (pointer drag along the ramp line, projected). Step 3: `RELEASE` (costs 1): at each drip the ball's position is marked; each flag within ±14 cm of the mark turns green. Pass = all three green. Otherwise a ghost of the true marks stays visible and the player may re-place and re-run (costs runs).
**M2 "How Many Drips?" (θ = 20°).** An observation run (costs 1) shows only the drip-1 mark again. Then the player drags a marker on a horizontal drip timeline (0 to 6 drips, quarter-drip snaps, labelled 0,1,2,3,4,5,6) to say when the ball will hit the end block. `RELEASE` (costs 1) plays it; pass if their marker is within ±0.25 drips of the true time (true ≈ 3.09 → 3.0 or 3.25 accepted with noise).
**M3 "Straight Down" (no run needed, optional run).** A small chart: x axis = "ramp top height" for the 400 cm ramp (`h = 400·sinθ`, so 10° → 69 cm, 20° → 137 cm, 30° → 200 cm, vertical → 400 cm); y axis = drip-1 distance. The player's measured points (10° and 20°, with their noise) are plotted; they may spend a run at 30° to add a point. They drag a star marker at x = 400 up or down to predict drip-1 distance for a vertical fall. Answer 122.6 cm; pass if within ±6% (115 to 130). `DROP TEST` animates a vertical drop beside the ramp with the true mark. (This is Stevinus's sine in disguise: the height of the ramp top is what sets the pull.)
Reveal line on pass: `Free fall: about 1.2 m in the first half second. That's ½·g·t²: about 4.9 m in the first second.`

**Side game "Pulse Timer" (unscored, a small panel under the toy).** Pendulum 25 cm long (`T = 2π√(0.25/9.81) = 1.003 s` small-angle; large-angle correction `T ≈ T0·(1 + θ0²/16)`, θ0 in radians). A heart icon beats at 72 per minute. Toggle `HEAVY BOB / LIGHT BOB`, slider `SWING 5°..30°`. Counter: swings in 30 heartbeats (25 s): about 24.9 at 5°, 24.5 at 30°. Text: `Heavy or light: same count. Big swing: almost the same. That "almost" is a cold case.`

**Win and stars.** Win (sets `subs[2]`) = M1 + M2 + M3 passed. Stars: 3 = no refill; 2 = one refill; 1 = more.

**On-screen text.**
- Header readout: `RAMP {θ}° · RUNS LEFT {r} · DRIP EVERY ½ s`
- M1 instruction: `Watch one run. Only the first drip leaves a mark. Then place flags for drips 2, 3 and 4.`
- M1 pass: `Three for three. One, four, nine, sixteen. You just did what took Galileo a plank and a jar.`
- M1 miss: `{k} flag(s) off. Look at the gaps: each one grows by the same step.`
- M2 instruction: `Steeper ramp. One look at drip 1, then call the drip when it hits the end.`
- M2 pass / miss: `Called it: drip {t}.` / `It hit at drip {t}. Distance grows with time squared, so time grows with the square root of distance.`
- M3 instruction: `Tip the ramp all the way up. How far does it fall by drip 1?`
- M3 miss: `Off. Your points make a straight line through zero on this chart. Follow it all the way out.`
- Refill: `The jar is empty. Refill: new jar, new wobble, same physics.`
- Win: `FALL SENSOR Mk I ONLINE. The suit knows how far it falls in any time.`

**Vera lines.** First M1 placement with even spacing: "Even spacing. That's a ball at constant speed. This one is speeding up." · Out of runs: "Galileo also ran out of water. He refilled. Refill." · M3 pass: "That's free fall, measured on a plank. Fine. Good." · Pulse timer heavy/light toggle: "Heavy, light. Same count. Aristotle is typing a complaint." · Win: "Ledger update: Galileo one, Aristotle zero. Retroactively."

**Difficulty.** Too hard: flag tolerance ±18 cm, runs 6. Too easy: ±10 cm, runs 4, noise [0.96, 1.00].

**SVG layout (900x520).** Ramp: a long brown-gold line from (80, 120) down to (820, y) where y depends on θ (pivot at the bottom-left of the drawn ramp scaled so the ramp always spans 740 px for 400 cm: 1.85 px/cm); a dashed horizontal baseline; water vessel top-left with a drip animation and a "plink" (Web Audio 1200 Hz, 40 ms, only after first user tap). Flags: amber triangles on poles, 44 px hit targets. Drip timeline and chart drawn as HTML/SVG below. Vertical drop column at the right edge for DROP TEST.

**Test hook.** `window.PW_RAMP={mission:()=>m, setFlags([cm2,cm3,cm4]), release()->{marks:[...],pass}, setDripGuess(n), setVertical(cm), runsLeft:()=>r, refill(), seed(s)}`.

**Drummer's tie-in.** *Galileo kept time with drips because nothing else was steady enough. You keep time with a click track. Same tool: an even beat you trust more than your feelings. If the fills get faster and you still land on the one, you just played 1:3:5:7.*

### II.2 FIELD TEST: "Cliff Rescue" (CASE FILE) · optional (`field.js`)
**Scenario.** *A survey rover has rolled onto a ledge below a cliff. You're at the top with a 20 m rope, a water clock and some rocks. Nobody has a tape measure. Then the rover has to be hauled up three slopes on a sled, held by a counterweight over a pulley.*
**Why it's one level up.** The toy measured falling on a ramp. Here you use your own result (about 1.2 m in the first drip) backwards to get a height you can't reach, then combine it with Stevinus's slope rule to build a counterweight from limited parts.

**Part A: How high?** Press `DROP A ROCK`. The water clock drips every 0.5 s; the rock's clack lands on a drip strip at `n` drips, drawn as a mark between tick marks (no number). `n` is drawn per attempt from {2.6, 3.2, 3.8} (heights 8.3, 12.6, 17.7 m). The player may drop up to 3 rocks (same n, a little visual jitter ±0.05 drip). Then cut the rope with a slider 0.0 to 20.0 m (0.1 step). Height `h = 1.226·n²` m (= ½·9.81·(0.5n)²). OK if `h ≤ rope ≤ h + 1.5`. Too short: the rope dangles above the rover. Too long: it tangles in the wheels. Score: within +0.5 m = 2 pts, within +1.5 m = 1 pt, else 0; one re-cut allowed for 1 pt max.
**Part B: Hold the sled.** Sled 60 kg. Three slopes, each drawn as a triangle labelled with its rise per 10 m of track: 2.6 m, 5.0 m, 7.1 m (sines 0.26, 0.50, 0.71; angles not shown). Weight chips available (each used at most once per slope): 20, 10, 10, 5, 2, 2, 1 kg. The player taps chips onto the hanger, then `TEST`. Needed counterweight `C = 60·rise/10` → 15.6, 30.0, 42.6 kg. Holds if `|C_you − C| ≤ 1.0 kg` ("the runners grip a little"); otherwise the sled visibly slides down (too light) or up (too heavy). 2 tests per slope for the point; unlimited to pass. Score: 1 pt per slope held within 2 tests (max 3).
**Stars.** Total points (max 5): 5 = 3 stars, 3–4 = 2 stars, 1–2 = 1 star. Save `best(2,'ft',2,stars)`.
**Text.** Part A result: `Ledge height: {h} m. Your rope: {r} m. {verdict}` with verdicts `Rover hooked. Clean cut.` / `Rover hooked. Some rope to spare.` / `The rope stops {x} m above the rover. Count the drips again.` / `Too much rope: it's in the wheels.` Part B: `HELD.` / `Sliding down: more weight.` / `Pulling up: too much.` Final: `Rover recovered. Stars: {s}.`
**Vera.** Part A start: "You measured the first drip in the toy. That number is now a ruler." Part B first fail: "Twice as steep doesn't mean twice the weight. It means twice the rise." 3 stars: "Rover's home. You can tell it about Stevinus. It won't listen either."

### II.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · II.2 · Slow-Motion Gravity</h2>
<div class="patch">
 <div class="pn"><h3>v2.3 — STEVINUS: NO FREE LUNCH</h3><ul>
  <li><span class="tag dep">REJECTED</span>Endless chain that runs machines forever for free. Perpetual motion: denied.</li>
  <li><span class="tag new">NEW FEATURE</span>Pull along a slope follows the slope's sine. Flat ground: zero pull. Ptolemy's sine table finally gets a job.</li></ul></div>
 <div class="pn"><h3>v2.4 — GALILEO: FALLING, PATCHED (1581 onward)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Pendulum: the timing ignores the weight and (almost) the swing size. First measured with a pulse.</li>
  <li><span class="tag new">NEW FEATURE</span>Gravity diluted on a ramp, timed with a water clock. Distances per beat: 1, 3, 5, 7. Totals: 1, 4, 9, 16. Distance grows with time squared.</li>
  <li><span class="tag fix">FIX</span>Aristotle's "heavy falls faster": patched. About 2,000 years late.</li>
  <li><span class="tag note">LEGEND</span>The Leaning Tower drop: probably never happened. The cathedral lamp: maybe. The pulse pendulum for doctors: real.</li>
  <li><span class="tag dep">OPEN CASE</span>Why the swing size doesn't matter: needs maths that isn't invented yet. Filed.</li>
  <li><span class="tag dep">KNOWN ISSUE</span>WHY weight doesn't matter: deferred to a much later patch (Chapter VI).</li>
  <li><span class="tag note">LEDGER</span>Avram 2 ("obviously"). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>Suit: FALL SENSOR Mk I in the boots. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>II.3: throwing things sideways, a pop gun, and a ship nobody climbed.</li></ul></div>
</div>
```
Part card: `FALL SENSOR Mk I`; online `Fall Sensor Mk I installed. The suit knows how far it falls in any time, heavy or light.`; offline `Mark the beats, call the drip and tip the ramp vertical to bring this part online.`

### II.2 LAB ARCHIVE records unlocked (`subs[2]`)
```js
 pulse:{type:'HOLO-RECORD',title:'The pulse timer',sub:'Chapter II · a doctor’s pendulum',panels:[
  {img:'../assets/art/ch2/p14.jpg',alt:'A Renaissance doctor holds a small pendulum beside a patient and counts the pulse at the wrist',lines:[
   ['n','HOLO-RECORD. ITALY, LATE 1500s.'],
   ['v','Gamow points out that the first everyday pendulum was medical. Doctors of the time carried a standard-length pendulum and compared it with a patient’s pulse.'],
   ['a','So Galileo timed the lamp with his pulse, and then doctors timed pulses with his lamp.'],
   ['v','Neat loop. Gamow calls it Galileo’s last contribution to medicine before he switched to maths and physics for good.'],
   ['a','Best career change ever.'],
   ['v','His father disagreed. Fathers usually do, at first.']]}]},
 swing:{type:'COLD CASE',title:'The pendulum’s swing size',sub:'Galileo vs a question he couldn’t answer',panels:[
  {img:'../assets/art/ch2/a5.jpg',alt:'A hologram pendulum shows a small swing and a large swing overlaid with identical timing marks; a case folder with a cyan seal hovers beside it',lines:[
   ['n','COLD CASE. OPENED 1581. STATUS: PARTLY OPEN.'],
   ['v','Two questions from the swinging lamp. Why does the timing not depend on the weight? And why does it not depend on how big the swing is?'],
   ['a','And the answers are…'],
   ['v','Not in this chapter. The swing-size one needs a kind of maths that doesn’t exist yet. The weight one is answered partly by Newton and fully by Einstein, much later.'],
   ['a','And is it really exactly the same for a giant swing?'],
   ['v','Our pulse timer says almost. Big swings run a tiny bit slow. That “almost” is the clue. ASSIGNED: Chapter III and Chapter VI.']]}]},
```
`R` rows:
```js
 [2,'HOLO-RECORD','The pulse timer','Galileo’s last gift to medicine.','pulse',2],
 [2,'COLD CASE','The pendulum’s swing size','Why doesn’t the swing size matter? (Almost.) Filed for Newton and Einstein.','swing',2],
```

### II.2 BUILD PROMPT
1. Create `chapters/ch2/f2/` (`index.html` title `Holo-file II.2 — Slow-Motion Gravity`, `f2.css`, `f2.js` reading `CH2_F2_STORY` and `subs[2]`, `story.js`, `toys.js` hook `window.PW_RAMP`, `field.js` hook `window.PW_FT22={dropN:()=>n,cut(m),load(slope,[kg]),test(slope)->'held'|'down'|'up',stars:()=>s}`).
2. Story renderer must support `stamp` (p17 gets `LEGEND`, red, rotated −12°, top-right of the art).
3. Audio: drip plink only after a user gesture (Safari), muted if the hub's sound setting `pw.ui.v1.sound` is false.
4. Art `assets/art/ch2/p10..p18.jpg`; archive `a5.jpg` (pulse reuses `p14.jpg`).
5. Store: `sub(2,2)`, `best(2,'toy',2,s)`, `best(2,'ft',2,s)`.
6. **iPad test:** story 9 panels with the LEGEND stamp on the tower; toy: observation run leaves only the drip-1 mark; flags drag along the ramp without page scroll; run counter decrements; exhausting runs shows REFILL and resets; M2 timeline snaps to quarters; M3 star marker drags vertically; pulse timer counts with heavy/light toggles; win sets the part card ONLINE; Field Test parts A and B; stars on the tab; reload keeps progress; offline works.

---
## II.3 "Shots & Ships" (f3) · CORE · Part: BALLISTIC COMPUTER Mk I · patches v2.5 to v2.6
Header small line: `HOLO-FILE II.3 · PROJECTILES`. Story `<h2>`: **Two motions at once, a falling target, and a ship nobody climbed**. Picker hook: *Throw it sideways and it still falls on schedule. Also: a debate that lasted centuries because nobody climbed a mast.*
Sources: notes "The laws of fall" (composite motion, Fig. II-6, II-7, mast, Dialogue, the ship cabin). Vera smile: no; her first sincere "Correct." is the beat (tell: she pushes the tablet across to him).

### II.3 STORY (`chapters/ch2/f3/story.js`)
```js
/* Holo-file II.3 "Shots & Ships": STORY panels. Facts: ch2 notes, composite motion, popgun puzzle, mast, Dialogue, cabin (paraphrased). Art: assets/art/ch2/p19..p27.jpg */
window.CH2_F3_STORY=[
 {img:'../../../assets/art/ch2/p19.jpg',alt:'In a lab test range Avram fires a foam ball from a small launcher; it sails high over a round target; Vera stands by the target with her tablet',lines:[
  ['n','LAB STATUS: TARGETING: GUESSWORK.'],
  ['a','I aimed right at it.'],
  ['v','You aimed right at it, and then the ball fell on the way. Gravity doesn’t wait for you to finish aiming.'],
  ['a','So I aim above it? How much above?'],
  ['v','That’s the question. The suit needs a ballistic computer. Galileo wrote the first one, on paper.']]},
 {img:'../../../assets/art/ch2/p20.jpg',alt:'Bearded Galileo at a table lets one ball drop straight down while another rolls off the table edge; both are about to hit the floor together; a squared grid is drawn on the wall behind',lines:[
  ['n','GALILEO. TWO STONES, ONE TABLE.'],
  ['v','Drop one stone from about shoulder height. At the same moment throw another one sideways from the same height. Which lands first?'],
  ['a','The dropped one. The thrown one has further to go.'],
  ['v','They land together. Just over half a second each. Sideways speed doesn’t change how fast you fall.'],
  ['a','Wait. Really?'],
  ['v','The two motions don’t interfere. Sideways: steady. Downward: the same speed-up as the ramp.']]},
 {img:'../../../assets/art/ch2/p21.jpg',alt:'A cyan hologram grid: equal sideways steps and downward drops of 1, 4, 9, 16 and 25 squares trace a glowing curve; Avram traces it; Vera slides her tablet across the desk to him',lines:[
  ['v','Put it on a grid. Every beat, one step sideways. Every beat, the downward drop grows like the ramp: one, four, nine, sixteen, twenty-five.'],
  ['a','That’s a curve. That’s… the arc of a thrown ball. Every jump shot ever. It’s a parabola, isn’t it?'],
  ['v','Correct.'],
  ['a','No sarcasm?'],
  ['v','None. Write it down before I change my mind. Air resistance ignored, as Gamow says.']]},
 {img:'../../../assets/art/ch2/p22.jpg',alt:'A cyan hologram puzzle: a foam-ball launcher aims straight at a tin can hanging from a branch; the can drops at the moment of firing and the ball’s dotted path curves down to meet it',lines:[
  ['n','PUZZLE: THE TARGET THAT DROPS.'],
  ['v','Gamow tells this one with a kid in a tree and a pop gun. We’ll use a can. The can lets go of the branch the instant you fire.'],
  ['a','So I aim below it, where it’s going to be.'],
  ['v','Aim straight at it. The ball falls. The can falls. Same fall, same time. They meet.'],
  ['a','So gravity cancels out of the aiming. That’s rude. And awesome.'],
  ['v','As long as the ball gets there before the can hits the ground. You’ll test that.']]},
 {img:'../../../assets/art/ch2/p23.jpg',alt:'A sailing ship under way; a sailor at the masthead drops a stone that falls straight to the foot of the mast; on the shore scholars in robes argue and point; a mallard paddles by the hull',lines:[
  ['n','THE MAST. A QUESTION NOBODY TESTED.'],
  ['v','Drop a stone from the top of a moving ship’s mast. Aristotle’s followers said it lands behind, because the ship sails out from under it.'],
  ['a','Yeah, that makes sense. The ship moves away.'],
  ['v','It lands at the foot of the mast. The stone was already moving with the ship. Ledger: three.'],
  ['a','Ugh. How long did they argue about this?'],
  ['v','Gamow’s point: for ages, when anyone could have climbed a mast and tried. Also, there’s a duck. It doesn’t care either.']]},
 {img:'../../../assets/art/ch2/p24.jpg',alt:'Galileo, older and grey-bearded, writes a book at a desk while three translucent figures in Renaissance clothes debate around him: a sharp scholar, a curious nobleman and a puzzled man clutching an old book',lines:[
  ['n','1632. FLORENCE. THE DIALOGUE.'],
  ['v','Galileo wrote it as a conversation between three people. Salviati speaks for Galileo. Sagredo is the smart, open-minded listener. Simplicio defends Aristotle, and he is… not the brightest.'],
  ['a','He named the Aristotle fan Simplicio. That’s a roast.'],
  ['v','In it, Simplicio admits a stone from the mast falls straight down as seen from the ship, and on a slant as seen from shore. So you can’t use falling stones to prove the Earth stands still.'],
  ['a','Both are right. It depends where you’re standing.']]},
 {img:'../../../assets/art/ch2/p25.jpg',alt:'A cabin below the deck of a ship with no windows: a fish bowl, flies in the air, a bottle dripping into a basin, a man tossing a ball to a friend; everything calm',lines:[
  ['n','GALILEO’S SHIP. THE CABIN EXPERIMENT.'],
  ['v','His most famous thought experiment: lock yourself in a cabin below deck with some flies, a bowl of fish and a dripping bottle. The ship is either docked or sailing smoothly at a steady speed.'],
  ['a','And you can tell which, because… stuff slides?'],
  ['v','Nothing changes. Flies fly the same, fish swim the same, drips fall straight down, a thrown ball takes the same effort. From inside, you can’t tell.'],
  ['a','That’s like being in a plane with the window shade down.'],
  ['v','Exactly that. It’s called Galileo’s relativity. Remember the word. Einstein picks it up three hundred years later.']]},
 {img:'../../../assets/art/ch2/p26.jpg',alt:'Avram sits in a closed windowless test pod on lab rails, juggling two drumsticks; through a monitor window Vera watches from outside',lines:[
  ['n','LAB TEST: THE POD IS MOVING. OR NOT.'],
  ['v','You’re in the test pod. Is it moving?'],
  ['a','I’m juggling, everything’s normal, so… no?'],
  ['v','It’s moving at a steady speed. It has been for a minute.'],
  ['a','Prove it.'],
  ['v','I can’t, from inside. Neither can you. That’s the point. If it speeds up or brakes, you’ll know.']]},
 {img:'../../../assets/art/ch2/p27.jpg',alt:'The suit’s left forearm projects a glowing cyan parabola onto the range; Avram’s foam ball hits the target dead centre; Vera, behind, gives a small approving nod without smiling',lines:[
  ['n','BALLISTIC COMPUTER Mk I: READY TO INSTALL.'],
  ['a','Arc predicted. Fire. Bullseye.'],
  ['v','Sideways steady, downward speeding up, and it doesn’t matter if you’re on a ship. That’s the whole file.'],
  ['a','Say it again. The word.'],
  ['v','…Correct. Now go earn the computer in the toy. Three missions. One has a ceiling.']]}
];
```
Panel image map: p19 L3-q1, p20 H4-q1, p21 L3-q2, p22 L3-q3, p23 H4-q2 (the chapter's duck), p24 H4-q3, p25 H4-q4, p26 L3-q4, p27 L4-q1.
Per-panel image prompts:
- **p19** (lab): a long lab test range with a round amber-and-white target on a stand; Avram holding a chunky toy foam-ball launcher (bright orange, clearly a toy), the foam ball flying high over the target; Vera standing beside the target with her tablet, deadpan.
- **p20** (historical): GALILEO about forty-five, reddish-brown beard, at a heavy wooden table in a Padua study: one hand has just let a small ball drop straight down from the table edge while a second ball rolls off the edge beside it; both balls mid-air at the same height; a squared grid drawn in chalk on the wall behind.
- **p21** (lab): a big cyan hologram grid over the lab table; dots at equal sideways steps and growing downward drops trace a glowing amber parabola; Avram tracing the curve with his finger, surprised; Vera sliding her tablet across the desk toward him.
- **p22** (lab): a cyan hologram puzzle above the table: a toy foam-ball launcher on a stand aims straight along a thin dotted sight line at a tin can hanging from a hologram tree branch; the can is falling and the ball's dotted curve bends down to meet it; Avram and Vera watching from the side.
- **p23** (historical): a three-masted sailing ship moving across a bright bay, wake visible; a sailor at the masthead lets go of a stone that falls straight down beside the mast toward its foot; on the shore a group of robed scholars argue, one pointing behind the ship; a single mallard duck paddles near the hull.
- **p24** (historical): GALILEO about sixty-eight, grey full beard, writing at a desk in a Florentine room; around him three translucent, faintly cyan figures in Renaissance clothes in mid-debate: a sharp-faced scholar gesturing, a curious elegant nobleman, and a puzzled man clutching an old leather book to his chest.
- **p25** (historical): a low wooden cabin below deck with no windows, lit by a lantern: a glass bowl with small fish, a few flies in the air, a bottle hanging upside down dripping into a basin below, one man tossing a ball to a friend; everything calm and level.
- **p26** (lab): a small closed metal test pod on rails inside the lab, its side cut away so we see Avram inside juggling two drumsticks; outside, Vera watching him on a monitor, arms folded.
- **p27** (lab): the suit's left forearm extended, projecting a glowing cyan parabola across the range; a foam ball strikes the exact centre of the target; Avram cheering; Vera behind with a small approving nod, NOT smiling.

### II.3 TOY: "Target Lock" (`chapters/ch2/f3/toys.js`, root `#target-root`)
Toy `<h2>`: **Toy: Target Lock**. Lead: *No trajectory preview. You set the angle and the speed, you fire, you see where it went. Three missions: a ceiling, a falling can, a moving ship. Shots are limited.*

**Physics (SI, g = 9.81 m/s², no air).** `x = v·cosθ·t`, `y = v·sinθ·t − ½gt²`. Range on flat ground `R = v²·sin2θ/g`. Apex `H = v²·sin²θ/(2g)`. The SVG scale: 20 px per metre horizontally and vertically (M1 and M2), origin at the launcher.

**Controls.** Angle slider 5° to 75° (1° steps) with ◀ ▶; speed slider 5 to 40 m/s (0.5 steps) with ◀ ▶; big `FIRE` button. The angle is shown as a short barrel on the launcher. Previous shots stay as faint dotted ghosts (last 3). No predicted path.

**M1 "Under the Ceiling".** Target: a 2 m wide pad centred at x = 30 m on the floor. A ceiling slab at y = 6 m spans x = 3 to 27 m. A shot that reaches y ≥ 6 m while 3 ≤ x ≤ 27 hits the ceiling ("CLONK", the ball drops). Hit if it lands with |x − 30| ≤ 1 and never touched the ceiling. Valid solutions exist for angles up to about 38° (e.g. 20° at 21.4 m/s, apex 2.7 m; 30° at 18.4 m/s, apex 4.3 m; 40° needs 17.3 m/s but its apex is 6.3 m and clonks). Shots: 5; out of shots → target moves to 26 m or 34 m, shots reset.
**M2 "The Can Drops".** Can (0.6 m radius hit circle) hangs at (25 m, 8 m) and releases the instant you fire. Hit if the ball passes within 0.6 m of the can's centre at any time step (simulate with dt = 1/120 s). Aiming straight at it: θ = atan(8/25) = 17.7°. A thin laser sight line along the barrel is visible (this is the hint). Minimum speed for the ball to reach x = 25 m before the can hits the ground: can falls 8 m in 1.277 s, so `v·cosθ ≥ 19.6` → `v ≥ 20.6 m/s` at 17.7°. Pass = two hits at speeds at least 5 m/s apart (proves speed doesn't matter). Shots: 4 per try.
**M3 "The Mast".** Side view, 10 px per metre. A ship sails right at V (round 1: 3 m/s; round 2: 6 m/s). Mast height 20 m → fall time `t = √(2·20/9.81) = 2.02 s`. Before dropping, the player drags two cups: CUP 1 sits on the deck (moves with the ship), placed between 10 m behind and 10 m ahead of the mast; CUP 2 is anchored to the seabed (a buoy cup), placed relative to a buoy marking where the masthead will be at release, from −20 m to +20 m. `DROP` releases when the mast passes the buoy. Truth: CUP 1 at the mast foot (0 m, tolerance ±0.5 m); CUP 2 at `+V·t` = +6.1 m (round 1) or +12.1 m (round 2) ahead, tolerance ±0.75 m. Two views play side by side after the drop: SHIP VIEW (camera moves with the ship: the stone falls straight down) and SHORE VIEW (camera fixed: the stone falls on a curve). Drops: 3 per round.
**Ledger moment:** if CUP 1 is placed behind the mast by ≥ 3 m, show a ghost labelled `ARISTOTLE'S GUESS` and Vera's line.

**Win and stars.** Win (sets `subs[3]`) = M1 + M2 + M3 (both rounds). Shots used across missions: ≤ 9 → 3 stars; ≤ 14 → 2; else 1.

**On-screen text.**
- Readout: `MISSION {m} · SHOTS LEFT {s} · ANGLE {θ}° · SPEED {v} m/s`
- M1: `Hit the pad. Mind the ceiling.` · clonk: `CLONK. Too high. Flatter angle, more speed.` · short/long: `Landed {d} m {short|long}.` · pass: `Pad hit under a 6 m roof. Low and fast beats high and lazy.`
- M2: `The can drops when you fire. Hit it. Then hit it again at a very different speed.` · miss-under: `Under it. Did you aim at the can, or below it?` · too slow: `The can hit the floor first. Same aim, more speed.` · pass: `Two speeds, two hits, one aim. Gravity cancelled out of the aiming.`
- M3: `Place both cups, then drop. Cup 1 rides the ship. Cup 2 sits on the seabed.` · pass: `Both caught. On the ship it fell straight. From shore it curved. Same stone.`
- Win: `BALLISTIC COMPUTER Mk I ONLINE. The suit can predict any throw, from anything moving smoothly.`

**Vera lines.** M1 first clonk: "The ceiling is not a suggestion." · M2 aiming low: "You aimed where it'll be. It's falling. So is your shot. Aim at it." · M3 Aristotle's guess: "Ah. The Aristotle cup. Ledger, page two." · Win: "Ballistics online. You can now miss on purpose."

**Difficulty.** Too hard: pad 3 m wide, shots 6. Too easy: ceiling at 5 m (forces ≤ 33°), pad 1.5 m.

**SVG layout (900x480).** M1/M2: ground line at y = 440, launcher at (40, 440), metres → px ×20 horizontally from x=40 (30 m = 640 px) and ×20 vertically (6 m = 120 px). Ceiling slab: grey with hazard stripes (drawn, no text). M3: two stacked half-height panels (ship view, shore view), waves animated, buoy as a red float. Ball: amber r=6; ghosts dotted cyan.

**Test hook.** `window.PW_TARGET={mission:()=>m, set(angle,speed), fire()->{hit,landX,clonk}, cups(c1,c2), drop()->{c1,c2}, shots:()=>n}`.

**Drummer's tie-in.** *Throwing a stick and catching it on the beat while the band keeps playing is a moving-frame problem: you, the stick and the stage all move together, so you just toss it straight up. On a bus braking hard? Different story.*

### II.3 FIELD TEST: "Mail Drop" (FORECAST) · optional (`field.js`)
**Scenario.** *A delivery drone has to drop a package onto the back of a moving truck. No hovering, no second pass. You set a countdown, then watch. Three runs: a chase, a pull-up, and a head-on.*
**Why it's one level up.** The toy fired from a standing launcher. Here the thrower AND the target move, so you need the package's own sideways speed (it keeps the drone's speed, like the stone on the mast) and the fall time together, and you have to turn them into a release time in advance.
**Numbers.** Height 45 m → fall time `t = √(2·45/9.81) = 3.03 s`. Drone 12 m/s. Truck bed 4 m long (round 3: 6 m).
- Round 1 CHASE: truck ahead by 30 m, same direction, 8 m/s. Gap closes at 4 m/s; package gains `(12 − 8)·3.03 = 12.1 m` while falling, so release when the gap is 12.1 m: at **4.47 s**. Tolerance ±0.5 s.
- Round 2 PULL-UP: same, but the drone pulls up at release and the package leaves with 3 m/s upward. Fall time solves `4.905t² − 3t − 45 = 0` → **3.35 s**; release at **4.15 s**. ±0.5 s.
- Round 3 HEAD-ON: truck 120 m ahead, coming toward the drone at 8 m/s; closing speed 20 m/s; release when the gap is `20·3.03 = 60.6 m`: at **2.97 s**. ±0.15 s.
**Inputs.** For each round a countdown dial `RELEASE AT` 0.0 to 10.0 s (0.05 steps, ◀ ▶), then `COMMIT`. The sim plays at 1x with a side view; the package lands, error in metres shown. No retry within a round; `NEW SHIFT` restarts all three.
**Gamow card (sidebar, small):** *Gamow's own example: something dropped from a plane is falling at about 322 feet per second after 10 seconds and has fallen about 1,610 feet. Speed grows with time; distance with time squared.*
**Stars.** One per round landed on the bed. Save `best(2,'ft',3,stars)`.
**Text.** Land: `ON THE BED. Signature not required.` Miss: `Landed {d} m {behind|ahead of} the truck.` Round 2 intro: `New rule: the drone pulls up as it drops. The package starts by going UP.` Round 3 intro: `Head-on. Everything happens fast. Don't react. Calculate.`
**Vera.** Round 1 miss behind: "The package keeps the drone's speed. Like the stone on the mast. You let go too late." Round 2: "Going up first buys it extra time in the air. More time, more drift." 3 stars: "Three drops, three deliveries. The truck driver never knew."

### II.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · II.3 · Shots &amp; Ships</h2>
<div class="patch">
 <div class="pn"><h3>v2.5 — GALILEO: BALLISTICS</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Sideways and downward motions are independent. A dropped stone and a thrown one from the same height land together (about half a second from five feet).</li>
  <li><span class="tag new">NEW FEATURE</span>Steady sideways + speeding-up downward = parabola. Air resistance: ignored for now.</li>
  <li><span class="tag fix">FIX</span>The falling-target puzzle: aim straight at it. The shot and the target fall together.</li></ul></div>
 <div class="pn"><h3>v2.6 — GALILEO'S RELATIVITY (1632)</h3><ul>
  <li><span class="tag fix">FIX</span>A stone from a moving ship's mast lands at the foot of the mast, not behind. Debated for ages. Nobody climbed the mast.</li>
  <li><span class="tag new">NEW FEATURE</span>Closed-cabin rule: from inside a smoothly moving ship you can't tell you're moving. Flies, fish and drips agree.</li>
  <li><span class="tag note">LORE</span>The Dialogue: Salviati (Galileo), Sagredo (smart listener), Simplicio (the Aristotle fan; not the brightest).</li>
  <li><span class="tag dep">KNOWN ISSUE</span>Sagredo asks why a spinning Earth doesn't fling things off. Answered later, by others.</li>
  <li><span class="tag note">FLAGGED</span>Einstein extends the cabin rule to light in v6.x (Chapter VI).</li>
  <li><span class="tag note">LEDGER</span>Avram 3 (the mast). Vera 0. Vera said "Correct" once, sincerely. Not logged; she refused.</li>
  <li><span class="tag new">INSTALLED</span>Suit: BALLISTIC COMPUTER Mk I on the left forearm. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>II.4: a telescope, four moons and a trial.</li></ul></div>
</div>
```
Part card: `BALLISTIC COMPUTER Mk I`; online `Ballistic Computer Mk I installed. The suit can predict any throw, even from a moving ship.`; offline `Clear the ceiling, hit the falling can twice and catch the mast stone in both cups to bring this part online.`

### II.3 LAB ARCHIVE record unlocked (`subs[3]`)
```js
 dialogue:{type:'RIVALRY FILE',title:'Simplicio vs Salviati',sub:'Chapter II · the most one-sided debate in print',panels:[
  {img:'../assets/art/ch2/a6.jpg',alt:'Three Renaissance men debate in a Venetian palazzo: a sharp scholar with a raised finger, a relaxed nobleman listening, and a flustered man hugging an old book; a birdcage hangs by the window',lines:[
   ['n','RIVALRY FILE. FLORENCE, 1632. THE DIALOGUE.'],
   ['v','In the corner wearing the sharp collar: Salviati, Galileo’s voice. In the middle: Sagredo, the clever listener. Defending Aristotle: Simplicio.'],
   ['a','Who wins?'],
   ['v','Guess who wrote the book. Salviati argues that falling stones can’t prove the Earth stands still, because a stone falls the same on a moving ship. Aristotle had assumed the thing he wanted to prove.'],
   ['a','Any good moves from Simplicio?'],
   ['v','He gets the slant right: straight down seen from the ship, slanted seen from shore. Then there’s the bird argument.']]},
  {img:'../assets/art/ch2/a6.jpg',alt:'The same palazzo scene, with the bird in the cage by the window',lines:[
   ['v','Salviati’s bird point: a bird that isn’t flying just rides along with the Earth, like the stone. A living bird can add its own flight on top. Carried motion versus motion you make yourself.'],
   ['a','So the Earth gives everything a free ride, and you add your own moves on top.'],
   ['v','Yes. And Sagredo asks a good one: why doesn’t a spinning Earth fling everything off? The book leaves that for later scientists.'],
   ['a','Galileo named the loser Simplicio and published it. That had to cause trouble.'],
   ['v','It did. File four.']]}]},
```
`R` row: `[2,'RIVALRY FILE','Simplicio vs Salviati','The Dialogue: three speakers, one roast, a bird argument.','dialogue',3],`

### II.3 BUILD PROMPT
1. `chapters/ch2/f3/` (`index.html` title `Holo-file II.3 — Shots & Ships`, `f3.css`, `f3.js` with `CH2_F3_STORY` and `subs[3]`, `story.js`, `toys.js` hook `window.PW_TARGET`, `field.js` hook `window.PW_FT23={round:()=>r,commit(sec)->{err,hit},stars:()=>s}`).
2. Physics simulation with fixed dt = 1/120 s, independent of frame rate (accumulate `requestAnimationFrame` time).
3. Art `p19..p27.jpg`, archive `a6.jpg` (used twice).
4. Store `sub(2,3)`, `best(2,'toy',3,s)`, `best(2,'ft',3,s)`.
5. **iPad test:** sliders and nudges are thumb-sized (≥44 px); FIRE never double-fires on a fast double tap (disable for the flight); M1 ceiling clonk at 40°/17.3 m/s; hit at 20°/21.4 m/s; M2 two hits at 17.7° with 22 and 30 m/s, miss at 17.7°/18 m/s with the "can hit the floor first" text; M3 cups drag, both views animate; Field Test round 1 at 4.45 s lands on the bed; stars saved; reload; offline.

---
## II.4 "The Star Messenger" (f4) · CORE · Part: STAR SCOPE Mk I · patches v2.7 to v2.9 · CHAPTER FINALE
Header small line: `HOLO-FILE II.4 · TELESCOPE`. Story `<h2>`: **A new star, a tube with two lenses, and a price**. Picker hook: *Galileo points a homemade telescope at the sky and the old universe breaks. Then the bill arrives.*
Sources: notes "Galileo the astronomer", the trial. **Vera smile: YES** (p37, the rare small half-smile, chapter finale). Register: the trial panels are calm and serious; Avram stops joking (as with Hypatia in Chapter I).

### II.4 STORY (`chapters/ch2/f4/story.js`)
```js
/* Holo-file II.4 "The Star Messenger": STORY panels. Facts: ch2 notes, Galileo the astronomer + trial (paraphrased; the confession and the letter are NOT quoted). Art: assets/art/ch2/p28..p37.jpg */
window.CH2_F4_STORY=[
 {img:'../../../assets/art/ch2/p28.jpg',alt:'Night in the lab with the roof hatch open; Avram in the suit helmet looks up at a blurry smear of sky in the visor feed; Vera holds a small brass spyglass',lines:[
  ['n','LAB STATUS: ROOF OPEN. VISOR ZOOM: NONE.'],
  ['a','I can see the Moon. It’s… a bright blob.'],
  ['v','The visor sees angles. It doesn’t magnify. Last file of the chapter: the scope.'],
  ['a','Let me guess: Galileo invented the telescope.'],
  ['v','No. He heard someone else had. Then he built a better one himself. Ledger stays at three, but only because you said “guess”.']]},
 {img:'../../../assets/art/ch2/p29.jpg',alt:'Galileo at about forty points from a balcony at a brilliant new star in the night sky while two robed clerics behind him frown',lines:[
  ['n','1604. A NEW STAR.'],
  ['v','A brand-new star blazes up in the sky. The official view since Aristotle: the heavens never change. Galileo, about forty, shows it’s a real star far away, not something in the air, and that it fades.'],
  ['a','So the “never changes” sky just changed.'],
  ['v','And he said so, loudly. That made him enemies who didn’t forget.']]},
 {img:'../../../assets/art/ch2/p30.jpg',alt:'Galileo in his workshop grinds a lens; a tube with a lens at each end lies on the bench beside a letter',lines:[
  ['v','Then he hears that a Dutchman made a tube that makes far things look near. A letter from a friend in Paris confirms it.'],
  ['a','And he ordered one.'],
  ['v','He worked out the theory from how lenses bend light, and built his own: one curved-out lens, one curved-in lens, a tube. Then he pointed it up. Nobody had done that properly before.'],
  ['a','Refraction. That’s Ptolemy’s bendy-light thing from Chapter I.'],
  ['v','Same physics, finally pointed at the sky.']]},
 {img:'../../../assets/art/ch2/p31.jpg',alt:'Galileo on a rooftop at night at his telescope; above him a large rough Moon with mountains, craters and long shadows',lines:[
  ['n','THROUGH THE TUBE.'],
  ['v','The Moon was supposed to be a perfect smooth sphere. Through the tube: mountains, hollows, valleys, shadows.'],
  ['a','So it’s a rock. A big, beat-up rock.'],
  ['v','The planets show little round discs. The stars stay points, but there are far more of them. And the Milky Way is a huge crowd of stars packed together.'],
  ['a','Every look was a new patch.']]},
 {img:'../../../assets/art/ch2/p32.jpg',alt:'A cyan hologram of Jupiter with three small dots in a line beside it, shown as a stack of night-by-night strips where the dots shift position; Avram counts on his fingers',lines:[
  ['n','JANUARY 7, 1610. JUPITER.'],
  ['v','Next to Jupiter: three little “stars” in a straight line. The next night they’d moved. Night after night they swung back and forth.'],
  ['a','They’re circling it. They’re moons!'],
  ['v','That was his conclusion. A whole little system going around Jupiter, the way planets go around the Sun. He ended up counting four.'],
  ['a','So not everything goes around the Earth. Copernicus mode: confirmed.']]},
 {img:'../../../assets/art/ch2/p33.jpg',alt:'A cyan hologram shows Venus going around the Sun, drawn at several points as a large thin crescent near Earth and a small round disc far away; Vera holds her tablet; Avram leans in',lines:[
  ['v','And Venus has phases, like the Moon: crescent, half, almost full. Mercury too.'],
  ['a','Why does that matter?'],
  ['v','Run it in the toy. If Venus circles the Sun, sometimes it’s on the far side, small and nearly full. If it just hung around between us and the Sun, you’d only ever see crescents.'],
  ['a','So the sky itself votes for Copernicus.'],
  ['v','Proved with your own eyes, through a tube. That was the problem.']]},
 {img:'../../../assets/art/ch2/p34.jpg',alt:'A vast dim hall: an old grey-bearded Galileo kneels quietly before a long table of robed judges; candles; calm, solemn',lines:[
  ['n','JUNE 22, 1633. ROME.'],
  ['v','The discoveries supported the moving Earth more than the Inquisition would allow. Galileo was arrested and questioned for a long time.'],
  ['a','How old was he?'],
  ['v','Sixty-nine. On his knees before the judges, he read a statement rejecting the idea that the Earth moves, and promised never to teach it again. Gamow prints the whole text. We won’t.'],
  ['a','…'],
  ['v','There’s a famous line he supposedly muttered when he stood up: “and yet it moves.” Gamow says it didn’t happen. It’s in the Archive with the other legends.']],stamp:'LEGEND'},
 {img:'../../../assets/art/ch2/p35.jpg',alt:'An old blind Galileo sits by an open window in a hillside villa near Florence at dusk while a young assistant reads to him; an old telescope leans in the corner',lines:[
  ['n','ARCETRI, NEAR FLORENCE.'],
  ['v','He was convicted and confined to his villa outside Florence. He lost his sight. He died on January 8, 1642, blind and tired.'],
  ['a','That’s… not a fair ending.'],
  ['v','No. The man who first really looked at the sky couldn’t see it at the end. Months before the trial he wrote a letter about why studying nature can’t be wrong. It’s in the Archive. Read it when you’re ready.']]},
 {img:'../../../assets/art/ch2/p36.jpg',alt:'In the quiet lab Avram sits without his usual grin, watching a slow hologram of the Earth circling the Sun; Vera stands beside him, tablet lowered',lines:[
  ['a','So he was right, and he had to say he was wrong.'],
  ['v','Yes.'],
  ['a','And it still moves.'],
  ['v','It still moves. Whatever anyone says out loud. That’s the thing about measurements: they don’t take back what they saw.'],
  ['a','Okay. Not joking about this one.'],
  ['v','Good.']]},
 {img:'../../../assets/art/ch2/p37.jpg',alt:'The full suit stands in its bay, its left arm glowing with tracker ring, fall sensor, ballistic arc and a slim scope on the wrist; Avram bumps fists with the suit’s hand; Vera gives a rare small half-smile',lines:[
  ['n','STAR SCOPE Mk I: READY TO INSTALL. TARGETING & TRAJECTORY: ONE PART AWAY.'],
  ['a','Tracker, fall sensor, ballistics, scope. The left arm is done. It can find anything and hit it.'],
  ['v','It knows how things move. Orbits, falls, throws. It still has no idea why.'],
  ['a','So who fixes the why?'],
  ['v','Galileo died in 1642. That same year, in England, a baby was born who would answer it. Isaac Newton. Chapter III.'],
  ['a','Is that a smile?'],
  ['v','No. Install the scope.']]}
];
```
Panel image map: p28 L4-q2, p29 H5-q1, p30 H5-q2, p31 H5-q3, p32 L4-q3, p33 L4-q4, p34 H5-q4, p35 H6-q1, p36 L5-q1, p37 L5-q2.
Fact note: the notes say Galileo saw three little stars on Jan 7, 1610; "he ended up counting four" is standard history (BONUS detail, not in our notes; it is safe and widely known, keep or cut).
Per-panel image prompts:
- **p28** (lab): night in the lab with a large roof hatch open to a starry sky; Avram wearing only the suit's red-and-silver helmet with the visor up, looking at a floating cyan visor feed that shows a blurry white blob of a Moon; Vera beside him holding a small old brass spyglass, deadpan.
- **p29** (historical): night, a stone balcony in Padua; GALILEO about forty, reddish-brown beard, points up at one brilliant new star outshining the others; behind him two clerics in dark robes frown at each other.
- **p30** (historical): GALILEO about forty-five in a workshop, grinding a small glass lens on a stone wheel; on the bench a long leather-covered tube with a lens at each end, lens blanks, and a folded letter with a wax seal.
- **p31** (historical): a Venetian rooftop at night; GALILEO at a slender wooden telescope on a stand; above him a huge detailed Moon with rugged mountains, craters and long shadows on its edge; many stars.
- **p32** (lab): a cyan hologram of Jupiter as a striped disc with three small white dots in a straight line beside it, repeated in a vertical stack of thin night strips where the dots shift left and right; Avram counting on his fingers; Vera behind.
- **p33** (lab): a cyan hologram of the Sun with Venus drawn at several points around it: a large thin crescent on the near side close to a small blue Earth, a small nearly full disc on the far side; Vera holding her tablet; Avram leaning in with interest.
- **p34** (historical): a vast, dim, solemn hall in Rome lit by candles; an old GALILEO, about seventy, grey full beard, in a plain dark robe, kneeling quietly before a long table of judges in robes; calm, still, dignified. NO violence, NO chains, NO weapons.
- **p35** (historical): a simple room in a hillside villa above Florence at dusk; an old blind GALILEO, white beard, eyes closed, sitting by an open window; a young assistant reading to him from a book; an old wooden telescope leaning in the corner; cypress trees and soft gold light outside.
- **p36** (lab): the lab lights dimmed; Avram sitting on a stool, serious, no grin, hood down, watching a slow cyan hologram of the Earth circling the Sun; Vera standing beside him with her tablet lowered, gentle and quiet.
- **p37** (lab): the full red-and-silver suit in its bay, plain chest, its LEFT ARM complete and glowing: a cyan ring tracker on the forearm, a fall sensor glow at the boots, a faint parabola projected from the wrist, a slim scope barrel on the wrist; Avram fist-bumping the suit's hand; Vera with her tablet and a rare small half-smile.

### II.4 TOY: "Night Shift at the Eyepiece" (`chapters/ch2/f4/toys.js`, root `#sky-root`)
Toy `<h2>`: **Toy: Night Shift at the Eyepiece**. Lead: *You get Galileo's view: Jupiter and some dots in a line. You have 20 nights and the budget to observe 8 of them, and some will be cloudy. Work out how many moons there are and which dot is which. Then settle Venus.*

**M1 "Moons of Jupiter" (data: BONUS DATA, standard values, label it in the toy footer).**
- Moons (internal names A to D, colours cyan, amber, mint, violet assigned to the player's tags, not to the truth): periods 1.769, 3.551, 7.155, 16.689 days; orbit radii 5.9, 9.4, 15.0, 26.4 Jupiter radii. Phases φ random per session (seeded).
- Position seen from Earth (edge-on): `x = R·cos(2πt/T + φ)`, in Jupiter radii; depth `z = R·sin(...)`. Hidden if `|x| < 1.1` and the moon is behind (z > 0) or in front (z < 0: draw it on the disc as a tiny dark dot; still counts as hidden for tagging).
- Calendar strip of 20 nights (t = 1..20, observed at the same hour). The player taps a night to observe it (costs 1 of 8). Cloudy nights: 3 random nights; observing one costs the night and shows clouds. (The cloud nights are not revealed in advance.)
- Each observed night becomes a horizontal strip in the NIGHT LOG (newest at the bottom, as in Galileo's sketches): Jupiter disc in the middle (r = 10 px), dots as white circles r = 4, scale 14 px per Jupiter radius (26.4 → 370 px; viewBox width 900 so it fits).
- Tagging: four coloured tag chips (plus `+ TAG` up to 6). Drag a tag onto a dot to label it. The SWING PLOT (right panel or below on portrait) draws each tag's x versus night as coloured points; when a tag has ≥3 points it draws the best-fit wave through them (`x = A·cos(2πt/P + φ)`; fit by a coarse grid search P in 1..20 days step 0.01, φ step 5°, A = max |x| seen ×1..1.3), so a consistent tag makes a smooth wave and a mixed-up tag makes a mess.
- `CHECK` (unlimited): pass when (1) the number of tags in use is 4, and (2) on at least 5 clear observed nights every visible dot is tagged, and (3) the tagging is consistent with the truth up to renaming colours. Feedback names how many tags are consistent, never which.
- Stars: ≤6 nights used → bonus star.
**M2 "Venus Test".** Top-down diagram: Sun at centre, Earth fixed on a circle of radius 1.0 (right side), Venus draggable on a circle of radius 0.723. An EYEPIECE inset draws Venus as seen from Earth: illuminated fraction `k = (1 + cos α)/2` where α = angle Sun–Venus–Earth (at Venus); apparent diameter = `80 px × 0.277 / |Earth − Venus|` (nearest 0.277 → 80 px, farthest 1.723 → 13 px). Four observation cards: (1) big thin crescent k = 0.15; (2) half k = 0.50; (3) small gibbous k = 0.80; (4) small nearly full k = 0.95. Match = drag Venus until `|k − k_card| ≤ 0.06` and size within 15%, then `LOG`. Mode toggle `SUN-CENTRED` / `EARTH-CENTRED`: in Earth-centred mode Venus rides a small circle (radius 0.25) whose centre stays on the Earth–Sun line at 0.55 of the way to the Sun; nothing reaches k > 0.21 there (checked: max 0.204), so cards 2, 3 and 4 cannot be matched. Card geometry in Sun-centred mode (angle of Venus from the Sun–Earth line, seen from the Sun; Earth–Venus distance in Earth-orbit units): card 1 at 14° (0.35), card 2 at 44° (0.70), card 3 at 92° (1.25), card 4 at 136° (1.60). Each card's target size is computed from that distance with the same size rule (size = 80 px × 0.277 / distance). Mission passes when all 4 cards are matched in Sun-centred mode AND the player has tried card 4 in Earth-centred mode at least once (the attempt shows `NO MATCH POSSIBLE: in this layout Venus never shows its lit face.`).
**Win and stars.** Win (sets `subs[4]`, completes Chapter II when 1 to 3 are done) = M1 + M2. Stars: 1 + (M1 with ≤6 nights) + (M1 passed on first CHECK).

**On-screen text.**
- Readout: `NIGHTS USED {u}/8 · TAGS {k} · CLEAR NIGHTS LOGGED {c}`
- Cloudy: `Clouds. Galileo had these too. Night lost.`
- CHECK fail: `{g} of your tags track a single moon. The others jump between moons: look at the plot.` / `Not enough clear nights tagged yet (need 5).` / `You've got {k} tags. Is that how many moons there are?`
- M1 pass: `Four moons, tracked. A small solar system in a telescope. Galileo, January 1610.`
- Out of nights before passing: `All 8 nights used. Keep tagging what you have, or start a NEW SEASON (new positions).`
- M2 card matched: `Match: card {n}.` · M2 pass: `Only a Venus that circles the Sun shows a full face. The sky voted.`
- Win: `STAR SCOPE Mk I ONLINE. Targeting & Trajectory complete.`

**Vera lines.** First cloudy night: "Weather. The oldest bug in astronomy." · A tag mixing two moons: "That purple line looks like a seismograph. Two moons are wearing one tag." · Trying Earth-centred mode: "Ptolemy's layout. Try to make it full. I'll wait." · M1 pass: "Four. He said three on the first night. You're ahead of Galileo. Don't tell him." · Win: "Scope online. Go look at something far away."

**Difficulty.** Too hard: nights budget 10, cloudy nights 2, pass at 4 clear tagged nights. Too easy: budget 7, cloudy 4.

**Test hook.** `window.PW_SKY={seed(s), observe(night)->{cloudy,dots:[{id,x}]}, tag(night,dotIndex,tagId), check()->{pass,good}, truth(), venus(angleDeg)->{k,size}, mode(m), matchCard(n), won:()=>bool}`. `truth()` is for tests only.

**Drummer's tie-in.** *Four moons with four different periods are four drummers playing 2, 4, 7 and 17 beats to the bar. Line them up once and you'll wait a long time for it to happen again. Polyrhythm, but in orbit.*

### II.4 FIELD TEST: "Night Watch" (FORECAST + DEBUG) · optional (`field.js`)
**Scenario.** *Your survey probe at a far planet logged two moons twice a night for six nights: 12 readings each. The base needs a radio relay window: both moons on the east side, each past half of its widest swing. When is the next window after night 6? One reading in the log is a glitch.*
**Why it's one level up.** In the toy you tracked moons. Here you build a model from a log (period, swing, phase), use Kepler's third law to catch a bad reading, then forecast from your model.
**Truth (fixed, so the text stays stable).** Positions in planet radii, east positive. Moon 1: swing 4.0, period 2.60 d, `x1 = 4.0·cos(2πt/2.6)`. Moon 2: swing 8.0, period `2.6·2^1.5 = 7.35` d, `x2 = 8.0·cos(2πt/7.354 + 2.0 rad)`. Readings at t = 0, 0.5, …, 5.5:
| t (days) | 0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 | 4.0 | 4.5 | 5.0 | 5.5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Moon 1 | +4.00 | +1.42 | −2.99 | −3.54 | +0.48 | +3.88 | +2.27 | −2.27 | −3.88 | −0.48 | +3.54 | +2.99 |
| Moon 2 | −3.33 | −6.04 | −7.67 | −7.92 | −6.75 | −4.36 | −1.19 | +2.20 | **−5.19** (GLITCH; true +5.19) | +7.24 | +8.00 | +7.32 |
- Relay window: `x1 > 2.0 and x2 > 4.0`. Windows start at t = 4.77 d (inside the log: a check for the player's model) and next at **t = 12.57 d** (ends 13.44 d). Compute in code by scanning at 0.01 d; do not hardcode.
**Inputs.** (1) For each moon, three sliders: SWING 1.0–10.0 (0.1), PERIOD 1.00–12.00 d (0.05), PHASE 0–355° (5°). The plot shows the log dots and the player's dashed wave; points the wave misses by more than 0.6 turn red. (2) Tap a log dot to flag it as a glitch (one flag; tap again to clear). (3) KEPLER CHECK readout, always visible: `period² ÷ swing³: Moon 1 {a} · Moon 2 {b}` (they should match for moons of the same planet; this is the nudge). (4) Forecast: drag a marker on a timeline from night 6 to night 16 (0.05 d) and `COMMIT`.
**Scoring.** Star 1: both waves fit all unflagged points within 0.6. Star 2: the flagged dot is the glitch (if the player fits Moon 2 through the glitch the period comes out wrong and the Kepler check disagrees). Star 3: forecast within ±0.3 d of 12.57. After commit, the plot extends both true waves to night 16 and shades the true window. Save `best(2,'ft',4,stars)`.
**Text.** Fit OK: `Both moons modelled.` · Kepler mismatch: `Kepler check disagrees: same planet, different ratio. One of your fits is wrong, or one reading is.` · Glitch found: `Glitch confirmed: Moon 2 at day 4.0 was logged on the wrong side.` · Forecast: `Next window opens day {true}. You said day {you}.` + `Relay up on time.` / `The relay team waited {h} hours.`
**Vera.** Start: "Six nights. Galileo had fewer and no spreadsheet." · On a red point: "Your model and the log disagree. One of them is lying. Usually it's the model. Not always." · 3 stars: "Model, glitch, forecast. That's astronomy. The rest is cold coffee."

### II.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · II.4 · The Star Messenger</h2>
<div class="patch">
 <div class="pn"><h3>v2.7 — THE SKY CHANGES (1604)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A new star appears. Galileo shows it's a real star, far away, and that it fades.</li>
  <li><span class="tag dep">DEPRECATED</span>"The heavens never change." Removed. Several powerful users are very upset.</li></ul></div>
 <div class="pn"><h3>v2.8 — TELESCOPE FIRMWARE (1609–1610)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Built from a rumour and the theory of lenses: one bulging lens, one hollow lens, one tube.</li>
  <li><span class="tag new">NEW FEATURE</span>Moon: rough, with mountains and valleys. Planets: little discs. Stars: many more of them. Milky Way: a crowd of stars.</li>
  <li><span class="tag new">NEW FEATURE</span>Jupiter has moons (January 7, 1610: three little dots in a line that move each night).</li>
  <li><span class="tag fix">CONFIRMED</span>Venus and Mercury show phases like the Moon, so they go around the Sun. Copernicus mode verified by observation.</li></ul></div>
 <div class="pn"><h3>v2.9 — HOTFIX: SERVER SEIZED (1633)</h3><ul>
  <li><span class="tag dep">OUTAGE</span>June 22, 1633: Galileo, 69, is made to reject the moving Earth before the Inquisition, and is confined to his villa near Florence.</li>
  <li><span class="tag note">LEGEND</span>"And yet it moves": he probably never said it. It still does.</li>
  <li><span class="tag dep">END OF LIFE</span>Galileo dies January 8, 1642, blind.</li>
  <li><span class="tag note">LEDGER</span>Chapter II final: Avram 3, Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>Suit: STAR SCOPE Mk I on the left wrist. Win the toy to bring it online.</li>
  <li><span class="tag note">CHAPTER II</span>When all four files are done: TARGETING &amp; TRAJECTORY ONLINE.</li>
  <li><span class="tag note">NEXT</span>Chapter III: the same year Galileo dies, Newton is born. The WHY patch.</li></ul></div>
</div>
```
Part card: `STAR SCOPE Mk I`; online `Star Scope Mk I installed. The suit can see moons, mountains and phases. Copernicus would like a word.`; offline `Track Jupiter's moons and settle the Venus test to bring this part online.`
Chapter-done box (shown when `PW_STORE.chapterDone(2)`): **CHAPTER II COMPLETE ✓** — *TARGETING & TRAJECTORY ONLINE. The left arm tracks orbits, senses falls, computes throws and sees far. It knows HOW things move. Chapter III explains WHY. Needs the next part of the book.*

### II.4 LAB ARCHIVE records unlocked (`subs[4]`)
```js
 legends:{type:'MYTH BUSTED',title:'Three Galileo legends',sub:'Chapter II · the tower, the lamp and the muttered line',panels:[
  {img:'../assets/art/ch2/p17.jpg',alt:'The Leaning Tower of Pisa; two balls released together from the top',stamp:'LEGEND',lines:[
   ['n','MYTH 1 OF 3: THE LEANING TOWER.'],
   ['v','The story: Galileo drops a wooden ball and an iron ball off the tower in front of students, and they land together.'],
   ['v','Verdict: historians say it probably never happened. Gamow agrees. The physics is right. The show probably wasn’t real.'],
   ['a','So the most famous experiment ever is fan fiction.'],
   ['v','Fan fiction with the correct answer.']]},
  {img:'../assets/art/ch2/p13.jpg',alt:'Young Galileo in Pisa Cathedral watching a swinging lamp, fingers on his pulse',stamp:'UNSURE',lines:[
   ['n','MYTH 2 OF 3: THE CATHEDRAL LAMP.'],
   ['v','The story: at seventeen, bored in church, he times a swinging lamp with his pulse.'],
   ['v','Verdict: unsure. Gamow suspects the real version was less dramatic, dropping things from his roof or swinging stones in his backyard. The finding itself is real.'],
   ['a','Same result, worse lighting.']]},
  {img:'../assets/art/ch2/a7.jpg',alt:'In the lab Vera brings a big holographic rubber stamp down onto a floating card; two stamped cards already float beside it; Avram watches, arms folded',stamp:'LEGEND',lines:[
   ['n','MYTH 3 OF 3: “AND YET IT MOVES.”'],
   ['v','The story: after the trial, getting up off his knees, he mutters “and yet it moves”.'],
   ['v','Verdict: Gamow says it didn’t happen. He mentions that the story got mixed up with a silly anecdote about a dog wagging its tail and a bit of comic verse. We don’t have the details, so we won’t invent them.'],
   ['a','I wanted that one to be true.'],
   ['v','Me too. But the Earth moves whether he said it or not. That’s the better ending.']]}]},
 letter:{type:'DELETED SCENE',title:'The letter on Scripture and Nature',sub:'Chapter II · January 1633, months before the trial',panels:[
  {img:'../assets/art/ch2/a8.jpg',alt:'An old grey-bearded Galileo writes a letter by candlelight at night, a telescope by the shuttered window',lines:[
   ['n','DELETED SCENE. JANUARY 1633. A LETTER TO A FRIEND.'],
   ['v','Months before the trial, Galileo wrote to his friend Diodati. Gamow prints it in full. Here’s the argument, in our words.'],
   ['v','He asks: does God speak only through Scripture, or also through Nature? Nature doesn’t change and doesn’t bend to fit anyone’s reading. So if careful observation shows the Earth moves, that observation is also God’s work.'],
   ['a','So he wasn’t against religion. He was saying science and faith read two different books.'],
   ['v','Close. He also pointed out that nobody reads every line of Scripture literally anyway, so why insist on it for astronomy?']]},
  {img:'../assets/art/ch2/a9.jpg',alt:'Avram and Vera sit side by side in the dim lab reading a glowing holographic letter; neither speaks',lines:[
   ['a','He wrote this, and then they put him on trial anyway.'],
   ['v','Yes. Months later.'],
   ['a','Was the letter wrong?'],
   ['v','No. It was early. That’s different.'],
   ['n','FILED. NO JOKE ATTACHED.']]}]},
```
`R` rows (replace the three old Chapter II placeholder rows: "Galileo vs the Inquisition", "Tycho's island and the new star of 1572" and "Roger Bacon and da Vinci"; none matches the book's chapter as written):
```js
 [2,'MYTH BUSTED','Three Galileo legends','The tower, the lamp, the muttered line. Stamped.','legends',4],
 [2,'DELETED SCENE','The letter on Scripture and Nature','January 1633. Why studying nature can’t be wrong.','letter',4],
```
`archive/record.html` must render `stamp` on archive panels too (same `.stamp` CSS).

### II.4 BUILD PROMPT
1. `chapters/ch2/f4/` (`index.html` title `Holo-file II.4 — The Star Messenger`, `f4.css`, `f4.js` with `CH2_F4_STORY`, `subs[4]`, and the `#chapter-done` box shown when `PW_STORE.chapterDone(2)`), `story.js`, `toys.js` hook `window.PW_SKY`, `field.js` hook `window.PW_FT24={setFit(moon,swing,period,phaseDeg),flag(moon,index),kepler()->[a,b],commit(day)->{truth,err},stars:()=>s}`.
2. Story renderer: p34 stamp `LEGEND` refers to the muttered line, so place it at the bottom-left, smaller, with the caption chip `the muttered line` beside it (CSS only).
3. Art `p28..p37.jpg`; archive `a7..a9.jpg` (legends reuses `p17`, `p13`).
4. **iPad test:** night strips stack and scroll inside the toy without moving the page; tag chips drag onto 4 px dots (use a 30 px invisible hit radius and snap to the nearest dot); clouds appear on some nights; CHECK messages; the swing plot draws waves; Venus drag along its circle; Earth-centred mode blocks card 4 with the message; win: part card ONLINE, chapter-done box visible; hub shows Chapter II complete (all four `subs`); Archive opens the II.4 records; Field Test: set the true values (Moon 1: 4.0, 2.60, 0°; Moon 2: 8.0, 7.35, 115°), flag day 4.0 Moon 2, commit 12.6 → 3 stars.

---
## 6. CHAPTER-LEVEL BUILD PROMPT (do once, before or with II.1)

### 6.0 Steps
1. **`assets/js/chapters.js`** (Chapter II row only now; other rows per SUIT-PLAN 1.2 when their chapters ship):
```js
 {n:2,roman:'II', part:'Targeting & Trajectory',people:'Kepler · Stevinus · Galileo', status:'open', icon:'target',zone:'armL', subs:4},
```
2. **`assets/js/store.js`**: add `sub()` and `best()` and the new `chapterDone()` from 0.2. Run the Chapter I checks after the change (I.1 to I.4 still complete Chapter I).
3. **`chapters/ch2/index.html`**: copy `chapters/ch1/index.html`; title `File II — Targeting & Trajectory`; back link to `../../index.html`; SUBS:
```js
const SUBS=[
 {n:1,t:'The Sky’s Rulebook',who:'Copernicus · Tycho · Kepler',q:'The lights go out for a thousand years. Then a man with a pin, a string and nine years of wrong guesses fixes the sky.',href:'f1/index.html',img:'../../assets/art/ch2/p7.jpg',state:'play'},
 {n:2,t:'Slow-Motion Gravity',who:'Stevinus · Galileo',q:'Gravity is too fast to watch. So a bored medical student puts it on a ramp and counts drips.',href:'f2/index.html',img:'../../assets/art/ch2/p15.jpg',state:'play'},
 {n:3,t:'Shots & Ships',who:'Galileo',q:'Throw it sideways and it still falls on schedule. Also: a debate that lasted centuries because nobody climbed a mast.',href:'f3/index.html',img:'../../assets/art/ch2/p23.jpg',state:'play'},
 {n:4,t:'The Star Messenger',who:'Galileo',q:'A homemade telescope breaks the old universe. Then the bill arrives.',href:'f4/index.html',img:'../../assets/art/ch2/p31.jpg',state:'play'}];
```
   Each card's done tick reads `PW_STORE.chapter(2).subs[n]`; show `★{toy} · FT ★{ft}` small under the title when present. If Chapter I's `preview.html` pattern is used, skip it for Chapter II (no preview needed).
4. **Hub `index.html`**: no code change expected (it reads `status` and `chapterDone`). Check the left-arm zone lights when Chapter II completes and the segment bar counts it.
5. **Archive**: `archive/records.js` gets the 9 Chapter II records (`dedication, disclaimer, wisdom, angels, pulse, swing, dialogue, legends, letter`). In `archive/index.html`, `R` rows gain a 6th field (unlocking sub-file); Chapter I rows keep the old rule. New rule:
```js
const live=!!r[4]&&(r[0]===1?done1:!!((PW_STORE.chapter(r[0]).subs||{})[r[5]]));
// sealed text: r[0]===1 ? (old text) : 'SEALED · finish file '+['','I','II','III'][r[0]]+'.'+r[5]+' to open this record.'
```
   `archive/record.html` gains `stamp` rendering.
6. **`sw.js`**: add `chapters/ch2/index.html`, the 24 f-files (4 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch2/p1..p37.jpg`, `a1..a9.jpg`; bump `CACHE`.
7. **Field Test shared CSS** (in `shared.css`, used by Chapter I's BTS-3 too): `.ft-stars`, `.dial` (rotary input), `.stamp`, `.vera` bubble.
8. **Headless test** (`tools/test_headless.py`): add one smoke test per file using the hooks (`PW_ORBIT`, `PW_RAMP`, `PW_TARGET`, `PW_SKY`, `PW_FT21..24`): solve each toy via the hook and assert `subs[k]`; assert `chapterDone(2)` after all four.
9. **Save string (T9)**: export a save after finishing II.1 with 2 toy stars and 3 FT stars; reset; import; assert `ch["2"].subs["1"]`, `toy["1"]==2`, `ft["1"]==3`. Then merge an older save with `toy["1"]==3`: result 3 (larger wins inside nested objects).
10. **Commit plan** (milestone rule): one commit per file (f1..f4) plus one for the chapter shell, so any file can be rolled back; push to `main` only after the iPad test of each file.

### 6.1 iPad Safari full-chapter test (after all four files)
T1 Hub: Chapter II tile open, tapping it opens File II with 4 cards. T2 Each file: STORY → TOY → FIELD TEST → PATCH NOTES tabs; the hash keeps the tab on reload. T3 Drag interactions never scroll or zoom the page (`touch-action:none` on every SVG; buttons have `touch-action:manipulation`). T4 Portrait and landscape at 1024x768 and 834x1194: SVGs scale to width, controls wrap, no horizontal scroll. T5 Sounds only after a tap and only if sound is on. T6 Complete II.1–II.4 → Chapter II COMPLETE box, hub segment lit. T7 Archive: 9 Chapter II records open progressively by file. T8 Airplane mode reload of every Chapter II page. T9 Save string round trip (above). T10 Hub reset clears Chapter II.

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH2.md` when used)

**Counts: 46 shipped images (37 story panels p1–p37 + 9 archive panels a1–a9), 3 reused in the Archive (p2, p13/p14, p17), 13 generation calls: 6 lab sheets + 7 historical sheets (H0 is a Galileo model sheet used only as a reference). 52 quadrant slots, 6 spare (2 lab in L6, 4 in H0 not shipped).**

**LAB HEADER (prefix of every L sheet).** "A 2x2 sheet of four separate illustrations of a holographic inventor's lab, each in its own equal quadrant separated by thin dark gaps. Describe the quadrants as panel one (upper left), panel two (upper right), panel three (lower left), panel four (lower right). Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text anywhere in the image. Style: anime / game-cinematic painted illustration exactly matching the reference swatch and model sheets: glowing cyan holograms, warm amber lamps, dark blue lab, red-and-silver suit with a plain chest (no badge, no logo, no circle, no chest light). Characters: AVRAM is a 14-year-old boy with bright blue hair, black hoodie (match the two canonical references exactly); VERA is a teen-appropriate young woman with dark ponytail, navy blazer, holding a tablet; Vera is dry and does NOT smile unless a panel says so."
References for every L sheet: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`.

**HISTORICAL HEADER (prefix of every H sheet).** "A 2x2 sheet of four separate historical illustrations, each in its own equal quadrant separated by thin dark gaps. Describe the quadrants as panel one (upper left), panel two (upper right), panel three (lower left), panel four (lower right). Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text anywhere in the image. Style: anime / game-cinematic painted illustration exactly matching the style of the reference image: painterly lighting, clean expressive faces, a hint of cyan holographic glow, set in medieval and Renaissance Europe and the medieval Arab world. Historical scenes only: NO modern people, NO teenagers, NO blue hair, NO hoodies. GALILEO always matches the Galileo model reference at the stated age."
References: `docs/style/ref-hist-pythagoras.jpg` for every H sheet; plus `tools/sheets/ch2-H0/galileo-model.jpg` (crop of H0's full sheet) for H3, H4, H5, H6. **Never pass the Avram references to an H sheet.**

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **H0** (reference only) | Galileo Galilei at 17: clean-shaven, dark curly hair, slim, plain dark student robe, three-quarter view, neutral background | Galileo at about 40: reddish-brown short beard and moustache, receding dark hair, black scholar's gown with a small white collar | Galileo at about 68: grey full beard, grey hair, same gown, a little stooped | Galileo at about 75, blind: white beard, eyes closed, seated, a blanket over his knees |
| **L1** | p1 | p4 | p8 | p9 |
| **H1** | p2 | p3 | p5 | p6 |
| **H2** | p7 (Kepler) | p11 (Stevinus) | a1: "Johannes Kepler (same look as panel one) at a desk writing a long flowery letter with an elaborate feather quill, a pile of crossed-out drafts beside him, a velvet purse on the shelf" | a3: "a candlelit Renaissance print shop: an editor in a dark gown slips one extra printed page into the front of a thick new book while the printer works the press in the background" |
| **L2** | p10 | p12 | p16 | p18 |
| **H3** | p13 (Galileo 17) | p14 | p15 (Galileo ~40) | p17 |
| **L3** | p19 | p21 | p22 | p26 |
| **H4** | p20 (Galileo ~45) | p23 (with the duck) | p24 (Galileo ~68) | p25 |
| **L4** | p27 | p28 | p32 | p33 |
| **H5** | p29 (~40) | p30 (~45) | p31 (~45) | p34 (~69) |
| **L5** | p36 | p37 (Vera's rare small half-smile) | a2: "Avram at the lab console reading aloud from a glowing over-the-top hologram scroll with big theatrical gestures; Vera holds her tablet up flat like a judge's score card, unimpressed" | a5: "a cyan hologram pendulum swinging in a small arc and, overlaid, the same pendulum in a big arc, with matching rows of tick marks; a holographic case folder with a cyan seal floats beside it; the lab dim" |
| **H6** | p35 (blind, ~75) | a4: "a sunlit arched library in medieval Baghdad: on a table a brass astrolabe, an open manuscript of algebra with geometric diagrams and numerals drawn as shapes only, and an unrolled Greek scroll; no people" | a6: "a Venetian palazzo room: three Renaissance men in debate, a sharp-faced scholar with a raised finger, a relaxed elegant nobleman listening, a flustered man hugging an old leather book; a birdcage with a small bird by the window" | a8: "Galileo at about 68 (grey full beard) writing a letter by candlelight at night, a telescope by the shuttered window, calm and thoughtful" |
| **L6** | a7: "Vera bringing a big holographic rubber stamp down onto a floating cyan card; two already-stamped floating cards beside it (the stamps are blank red shapes, no letters); Avram watching with arms folded" | a9: "Avram and Vera sitting side by side in the dim lab, reading a softly glowing holographic letter, quiet and serious, no smiles" | spare (re-roll any failed lab panel here) | spare |

Each table cell that names a panel uses that panel's per-panel prompt from its file section, verbatim, after "panel one (upper left):" etc. Teen-safety words for p34 and p35: add "calm, dignified, NO violence, NO chains, NO weapons, NO suffering shown". For p23 add "exactly one mallard duck". For p37 add "the chest is plain red and silver, nothing on it".
Crops: `python3 tools/crop_sheet.py tools/sheets/ch2-L1/sheet.jpg assets/art/ch2 p1 p4 p8 p9 --w 576` (and so on, in the table's order). Expect re-rolls; keep failed quadrants in the sheet folders.

---
## 8. FLAGS, BONUS ITEMS AND CHECKS FOR THIS CHAPTER
- **Paraphrase only.** Kepler's dedication, Galileo's telescope account, the Dialogue, the 1633 confession and the Diodati letter are all quoted in full in the book; every line above is our own wording. No sentence of the book is reproduced.
- **"Probably"** kept for Osiander's preface; "probably never happened" for the tower; "unsure" for the cathedral lamp; "didn't happen" for "and yet it moves" (Gamow's position).
- **Dropped from notes on purpose:** the "Moor" remark and the dated phrasing about Arab history; "antler" from the word list (not Arabic); Gamow's Lysenkoism joke (needs too much background for a 14-year-old); the dog-and-doggerel anecdote is mentioned only as "a silly anecdote" because the notes don't give its details.
- **BONUS, NOT IN THE BOOK:** Jupiter's four moons' periods and distances (II.4 toy data); the plain distances and years for Mercury to Mars and Rock Y = Jupiter (II.1, the squared/cubed columns ARE the book's); "he ended up counting four" (p32); the House of Wisdom note about the caliph's son; Rock X, Veldt, the moons, rover, drone and truck numbers are invented scenarios (no label needed, they are clearly fiction).
- **Simplifications stated in code comments:** ideal sliding ramp (no rolling factor); no air resistance (the story says so, as Gamow does); pendulum large-swing correction used only in the unscored pulse timer.
- **Dates used:** 1543, ~800, 1596, 1604, January 7 1610, 1609 (laws one and two), 1581 (age 17), 1632 (Dialogue), June 22 1633 (age 69), January 1633 (letter), January 8 1642. Paris/Bologna/Oxford/Cambridge are named without dates (Gamow's "Paris 1100" is early by most accounts).
- **Brand check:** no third-party brands, franchise names or vocabulary; the suit's chest stays plain in every prompt; the "foam-ball launcher" is a toy, and the popgun puzzle uses a tin can instead of a kid in a tree.
- **Ledger tally:** Avram 1 (II.1 circles), 2 (II.2 "obviously"), 3 (II.3 the mast); stays 3 in II.4. Vera 0.
- **The duck:** p23, by the ship's hull.

## 9. OPEN QUESTIONS (for the owner; defaults already used)
1. Vera's smile is only in II.4 (finale). Want a second one in II.3 at her sincere "Correct"? (Swap is two prompt words and an alt text.)
2. The trial panels (p34, p35) are calm and short, with the "Avram stops joking" beat. OK for Avram, or even lighter (one panel)?
3. The II.4 toy (tag four moons across nights) is the hardest toy so far. Keep it, or use the "too easy" tuning (10 nights, 2 cloudy) for the first release?
4. Field Test II.3 says "something dropped from a plane" for Gamow's 10-second example (the book's example is a bomb). OK, or drop the sidebar?
5. Should Chapter II files unlock in order (II.2 after II.1), or stay all open like Chapter I? (Script assumes all open.)

---
END OF CHAPTER II SCRIPT.
