# CHAPTER IV FULL CONTENT SCRIPT: "Heat as Energy" (systems 6 Heat Management, 7 Spectral Scanner)

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter IV, via `/workspace/book-notes/ch4-gamow-notes.md` (paraphrase only; Rumford's sentence, Joule's statement and the blind-date example are summarised, never quoted). Plan: `SUIT-PLAN.md` section 2, Chapter IV (5 sub-lessons). Structure, rules and conventions are identical to `ch2-script.md` and `ch3-script.md`; where this file says "as Chapter II/III", that text is the spec.
Written 2026-12-11. No images were made, the app was not touched, nothing was pushed.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value | Note |
|---|---|---|
| Systems | 6 **Heat Management** (IV.1 Thermal Sensors, IV.2 Energy Ledger, IV.3 Cooling Loop, IV.4 Acoustic Sensors Mk II + Flow Governor), 7 **Spectral Scanner** (IV.5) | hub: one chapter slot, 5 pips |
| STRETCH | None: all five files are CORE (as in SUIT-PLAN). | `REQ[4]=[1,2,3,4,5]` |
| Patch numbering | v4.0 to v4.16 | |
| Field Test | optional stars 0–3 | |
| Vera's smile | **1 of 5 files: IV.5 (finale, p43)**. Running total: II.4, III.2, III.6, IV.5 = **4 smiles in 15 files**. Elsewhere tells only: she watches the dunking duck "like it owes her money" (IV.3), and hands Avram a broom (IV.3 finale). | swap "rare small half-smile" in prompts to move it |
| The Ledger | Enters at **Avram 6, Vera 0**. +1 IV.1 (his hand is a thermometer: 7), +1 IV.3 (his self-powering generator: 8), +1 IV.4 (oxygen is hotter because it's heavier: 9). Ends at **Avram 9, Vera 0** (Vera's first entry is still reserved for Chapter VI). | |
| The duck | **Once**: the lab's dunking bird is a small glass duck (p24, IV.3). Its big moment, as the plan promised. It also appears in the IV.3 Field Test pitch (same object, no new image). | |
| "Second law of Avram" | Running gag in IV.3–IV.4: his desk only ever gets messier. | |
| Hand-off | IV.5 ends on "Electricity" (Chapter V). | |

### 0.1 File map
```
chapters/ch4/index.html                 picker (5 cards)
chapters/ch4/f1..f5/ index.html fN.css fN.js story.js toys.js field.js
assets/art/ch4/p1..p43.jpg  a1..a4.jpg  576 px crops
tools/sheets/ch4-L1..L7, ch4-H1..H5      tools/PROMPTS_CH4.md = section 7
```
### 0.2 Storage: `ch["4"].subs["1".."5"]`, `ch["4"].toy[k]`, `ch["4"].ft[k]` (0–3, Math.max). `store.js` `REQ` gets `4:[1,2,3,4,5]`.
### 0.3 Page shell: as Chapter III (four tabs, `stamp`, Drummer's tie-in, part card, `#chapter-done` on f5).
### 0.4 Art rules: as Chapter III. Lab sheets pass both canonical Avram images + swatch + Vera sheet + Avram lab sheet. Historical sheets pass `docs/style/ref-hist-pythagoras.jpg` only, plus `tools/sheets/ch2-H0/galileo-model.jpg` for H1 (Galileo appears in p4). No new model sheet: no historical figure recurs in more than two panels in this chapter. Young Einstein appears once (p34): describe him in words; Chapter VI should crop p34 as a reference when it makes its Einstein model sheet. No text in images; plain chest on the suit.

---
## IV.1 "Hot or Not" (f1) · CORE · Part: THERMAL SENSORS Mk I · patches v4.0 to v4.3
Header small line: `HOLO-FILE IV.1 · TEMPERATURE`. Story `<h2>`: **Your skin is a liar, and gas is the only honest thermometer**. Picker hook: *The suit just cooked itself and you didn't notice. Turns out nobody could measure “hot” for about two thousand years.*
Sources: notes "opening & Thermometers", "Gas laws", "Gas thermometer and absolute temperature", "Heat fluid". Smile: no (tell: she sets an ice pack on his hand without looking up). Ledger +1 → **Avram 7**.

### IV.1 STORY (`chapters/ch4/f1/story.js`)
```js
/* Holo-file IV.1 "Hot or Not": STORY. Facts: ch4 notes, thermometers + gas laws + heat fluid (paraphrased). Art: assets/art/ch4/p1..p9.jpg */
window.CH4_F1_STORY=[
 {img:'../../../assets/art/ch4/p1.jpg',alt:'The lab after a thruster test: the red-and-silver suit stands in its bay with faint heat shimmer rising off its back pack; Avram has just yanked his hand off the armour, shaking it; Vera at a console, unimpressed',lines:[
  ['n','LAB STATUS: THRUSTER TEST COMPLETE. ARMOUR TEMPERATURE: UNKNOWN.'],
  ['a','Ow. Okay, it’s warm. Medium warm. I can tell by touch, I don’t need a sensor.'],
  ['v','Your hand is not a sensor. Your hand is a complaint department.'],
  ['a','My hand has never been wrong.'],
  ['v','LEDGER: AVRAM, SEVEN. Chapter IV: Heat Management. The suit can fly now. It can also cook you from the inside, and right now it wouldn’t notice.']]},
 {img:'../../../assets/art/ch4/p2.jpg',alt:'A prehistoric cave at night: a man warms his hands at a fire while a woman roasts meat on a stick over it; a second man in the background chews a raw bone and looks jealous',lines:[
  ['n','A LONG TIME AGO. A CAVE.'],
  ['v','Gamow starts with a caveman who discovers fire and uses it to keep warm. Then his partner invents cooking, which tastes better and is easier to digest than raw food.'],
  ['a','Best patch ever shipped.'],
  ['v','Humans have felt hot and cold ever since. Measuring it took until about four hundred years ago.']]},
 {img:'../../../assets/art/ch4/p3.jpg',alt:'A cyan hologram above a lab bench shows a blindfolded figure reaching toward two objects: a smoking block of dry ice and a glowing red-hot iron bar; nerve endings in the hand drawn as tiny lights; Avram leans in, sceptical; Vera points at the dry ice',lines:[
  ['v','Test. Blindfold on. One of these is red-hot iron, one is dry ice, way below freezing. Which one burnt you?'],
  ['a','Obviously I’d know.'],
  ['v','You wouldn’t. Both feel like a burn. The nerves in your skin report damage, not temperature. Your hand is an alarm, not a ruler.'],
  ['a','So the suit needs a ruler.'],
  ['v','And so did everyone in history.']]},
 {img:'../../../assets/art/ch4/p4.jpg',alt:'Galileo in his late twenties in a 1590s Italian workshop holds up a glass flask with a long thin neck, upside down in a bowl of coloured water; he warms the bulb with his hand and the coloured water in the neck drops',lines:[
  ['n','1592. GALILEO, AGAIN.'],
  ['v','Galileo makes the first scientific thermometer: a flask with a long neck, upside down in coloured water. Warm the air in the bulb, it expands, and the water in the neck goes down.'],
  ['a','He’s in everything. He’s the main character.'],
  ['v','Gamow says it shouldn’t even be called a thermometer. There’s no scale: it shows warmer or colder, but no numbers. Call it a thermoscope.']]},
 {img:'../../../assets/art/ch4/p5.jpg',alt:'A richly dressed Tuscan duke in a 1630s palace laboratory watches a glassblower seal the top of a thin tube of alcohol over a flame; on the table behind, a row of finished thermometers, one gleaming with silver mercury',lines:[
  ['n','1630s–1640s. TUSCANY.'],
  ['v','Then the upgrades. A Tuscan duke, Ferdinand, likes science. His thermometer uses alcohol, which doesn’t freeze as easily as water, and the top is sealed so it can’t evaporate.'],
  ['v','An Italian science academy builds the prototype of the modern one: mercury, with the air pumped out of the top.'],
  ['a','Fifty years from toy to product.'],
  ['v','Gamow notes the same lag later: about half a century from radio waves to radio, and from splitting uranium to a bomb. Discovery is fast. Engineering takes a lifetime.']]},
 {img:'../../../assets/art/ch4/p6.jpg',alt:'Robert Boyle, a tall thin man in a long dark 1660s wig, in an Oxford laboratory works a large brass-and-glass air pump with a big glass globe on top; an assistant turns the crank; a J-shaped glass tube with mercury stands on the bench',lines:[
  ['n','1660s. OXFORD.'],
  ['v','While Newton does light and gravity in Cambridge, Robert Boyle in Oxford improves a German air pump and starts squeezing air.'],
  ['v','His law: keep the temperature fixed, and a gas’s volume is the inverse of its pressure. Double the squeeze, half the volume.'],
  ['a','So air is a spring.'],
  ['v','A very well-behaved one. A century later two Frenchmen, Charles and then Gay-Lussac, heat a gas in a fixed box: the pressure rises by 1/273 of its starting value for every degree.']]},
 {img:'../../../assets/art/ch4/p7.jpg',alt:'A large cyan hologram graph floats in the lab: a straight line of gas pressure against temperature, with dots between 0 and 100 degrees, continued as a dashed line down to the left until it hits zero pressure at minus 273; Avram traces the dashed line with a finger; Vera stands at the end of the axis',lines:[
  ['v','Here’s why gas wins. Water, alcohol and mercury thermometers all disagree between freezing and boiling. Water even shrinks when you warm it from zero to a few degrees.'],
  ['a','Water’s glitched.'],
  ['v','Water has issues. But gases all expand the same way. So the honest thermometer is a box of gas and a pressure gauge.'],
  ['a','And if you keep cooling the gas, the line keeps going down…'],
  ['v','…until the pressure hits zero, at about 273 degrees below zero. Absolute zero. Nothing gets colder. Count from there and you have kelvins: the Celsius number plus 273.'],
  ['v','Real gases turn liquid before they get there. The rare gases, helium, neon, argon, behave the most honestly.']]},
 {img:'../../../assets/art/ch4/p8.jpg',alt:'Joseph Black, a calm Scottish physician in an 18th-century coat and wig, pours a jug of hot water into a basin of cold water while a thermometer stands in it; beside him a flask of silver mercury and a bowl of melting ice',lines:[
  ['n','1700s. SCOTLAND.'],
  ['v','Joseph Black, a doctor, decides heat is a quantity you can measure, like water. He calls it a fluid: “calor”. That’s where the word calorie comes from.'],
  ['v','Mix equal amounts of boiling and freezing water: you land in the middle. Fair split. But hot water with the same weight of cold mercury lands much nearer the water’s temperature.'],
  ['a','So water holds more heat per kilo.'],
  ['v','Heat capacity. And melting ice soaks up heat without warming at all until it’s all water. Black’s fluid idea explained a lot.'],
  ['a','So heat is a fluid.'],
  ['v','No. Black was useful and wrong. Next file, a soldier breaks it.']]},
 {img:'../../../assets/art/ch4/p9.jpg',alt:'The suit in its bay, seen from behind: thin silver sensor strips with tiny cyan dots now run down the back pack and along the arms; a small cyan temperature graph glows in the air; Avram holds an ice pack on his hand; Vera stands beside the bay, not looking at him',lines:[
  ['n','THERMAL SENSORS Mk I: READY TO INSTALL.'],
  ['v','Gas-calibrated sensors. Zero means zero. They’ll tell you the armour is hot before your hand files a complaint.'],
  ['a','My hand is fine.'],
  ['n','VERA PLACES AN ICE PACK ON HIS HAND. SHE DOES NOT LOOK UP.'],
  ['v','Toy first. Find absolute zero yourself, with three readings and a shaky gauge.']]}
];
```
Image prompts (sheets L1, H1, H2; section 7):
- **p1** (lab): the suit in its bay after a test, faint heat shimmer above the thruster pack; Avram (canonical look, lab hoodie) jerks his hand away from the armour, shaking it; Vera at a console, flat expression.
- **p2** (historical): prehistoric cave at night lit by a fire; a man warms his hands; a woman roasts meat on a stick; another man in the back gnaws a raw bone, jealous. Warm, slightly comic.
- **p3** (lab): cyan hologram above the bench: a blindfolded figure reaching toward a smoking dry-ice block and a glowing red iron bar, nerve endings as tiny lights in the hand; Avram leaning in sceptically; Vera pointing at the dry ice.
- **p4** (historical, Galileo model ref): Galileo in his late twenties (darker beard, fewer grey hairs than his Chapter II portrait), 1590s workshop, holding an upside-down long-necked flask whose neck dips into a bowl of coloured water, his palm warming the bulb.
- **p5** (historical): a richly dressed 1630s Tuscan duke watches a glassblower seal a thin alcohol tube over a flame; a row of finished thermometers behind, one with silver mercury.
- **p6** (historical): Robert Boyle, tall and thin, long dark wig, 1660s Oxford lab, a brass-and-glass air pump with a large glass globe; an assistant cranks; a J-shaped glass tube with mercury on the bench.
- **p7** (lab): huge cyan hologram graph: dots between 0 and 100, a straight line, dashed extension down-left to zero pressure; Avram traces it with a finger; Vera standing at the far end of the axis like a signpost.
- **p8** (historical): Joseph Black, calm Scottish physician, 18th-century coat and short wig, pouring hot water into a basin of cold water with a thermometer standing in it; a flask of mercury and a bowl of melting ice beside him.
- **p9** (lab): the suit from behind, thin silver sensor strips with cyan dots down the pack and arms; a small cyan graph in the air; Avram holding an ice pack on his hand; Vera beside the bay, not looking at him.

### IV.1 TOY: "Find Absolute Zero" (`toys.js`, root `#zero-root`)
Toy `<h2>`: **Toy: Find Absolute Zero**. Lead: *A sealed bulb of gas and a shaky pressure gauge. Three readings, that's all the budget allows. Draw the line, follow it into the cold and find where pressure dies. Then: mix mercury and water and land on a target temperature.*
**Physics.** Fixed-volume gas: `P(T) = P0·(T + 273.15)/273.15` with `P0 = 100.0 kPa` at 0 °C (hidden; the 273 is the answer). Each reading adds noise `N(0, 0.3 kPa)` and is shown to 0.1 kPa. Mixing: `m_w·c_w·(T_w − T) = m_Hg·c_Hg·(T − T_Hg)`, `c_w = 1.00`, `c_Hg = 0.033 cal/g·°C` (mercury value BONUS DATA, label the chip; the book only says water holds more).
**Readings.** `READINGS LEFT 3` per attempt; `NEW BULB` resets (new noise) and costs nothing but counts attempts.
- **M1 "Three Readings".** Temperature knob 0–100 °C in 5° steps; `READ` adds a dot. After 3 dots the chart's T-axis unfolds to −320…100 and the player drags two cyan handles to lay a line through the dots (no auto-fit). A red marker sits where the line meets P = 0; `LOCK` it. Pass if the marker is within **±8 °C of −273**. Built-in lesson: spreading the readings (0, 50, 100) gives a typical error of ~3 °C; bunching them (40, 45, 50) gives ~30 °C and fails. Hidden scorer also computes the least-squares intercept so the "best line" ghost can be shown after a fail.
- **M2 "Cold Mercury".** 1000 g of mercury at 10 °C in a steel cup; hot water at 80 °C from a tap. Slider water mass 0–200 g (1 g). Target final temperature **50 ± 2 °C**. Answer `m_w = 1000·0.033·40/30 = 44 g` (accept 39–50 g). `POUR` animates the mix; the thermometer settles over 2 s. Misses show where it landed.
- **M3 "Melt Plateau" (demo, no fail).** Heat a beaker of ice at a steady rate: the temperature trace climbs to 0 °C, sits flat while the ice melts, then climbs again. Player taps `WHERE DID THE HEAT GO?` on the flat part to finish; the chip says `Latent heat: melting eats heat without warming`.
**Win** (sets `subs[1]`): M1 + M2 + M3. Stars: 1 + (M1 within ±4 °C) + (M1 and M2 each passed on the first attempt).
**On-screen text.** Readout `READINGS LEFT {r} · BULB #{n}`. M1 pass `Absolute zero: {T} °C. The real number is −273.15. Three readings and a ruler got you there.`; M1 miss `Your line hits zero at {T} °C. Off by {d}°. Were your readings too close together?`. M2 `Landed at {T} °C.` / pass `Fifty on the nose. Water holds about thirty times more heat per gram than mercury.` / too hot `Too much hot water. Mercury barely fights back.`. M3 `Flat line. Heat going in, temperature not moving.` Win `THERMAL SENSORS Mk I ONLINE. Zero is a real place now.`
**Vera lines.** First bunched readings: "Three readings in a ten-degree huddle. That's a line drawn through a dot." · M1 fail twice: "Spread them out. Far apart points, steady line." · M2 too hot: "Mercury is heavy, not thirsty." · Win: "Minus 273. You found the bottom of the universe with a cheap gauge. Fine work."
**Difficulty.** Easier: noise 0.15 kPa, tolerance ±12. Harder: noise 0.5 kPa, tolerance ±5, readings limited to 0–60 °C.
**SVG (900x420).** Left: glass bulb in a water bath on a hot plate, a dial gauge with a twitchy needle. Right: chart with dots, two draggable handles, dashed extension and a red "zero" marker on the T-axis. M2: steel cup, tap, mixing swirl, thermometer column.
**Hook.** `window.PW_ZERO={mission:()=>m, read(T)->P, setLine(T1,P1,T2,P2), lock()->{T0,pass}, pour(g)->T, plateau(), readings:()=>r}`.
**Drummer's tie-in.** *A drumhead tightens on a hot stage and goes flat in a cold hall. The air inside a sealed drum pushes harder when it's warm. Same law, louder.*

### IV.1 FIELD TEST: "Coolant Swap" (BUDGET BUILD) · optional
**Scenario.** *The suit's left forearm panel just came off a thruster test at 300 °C. It's 2 kg of steel. It has to be at 40 °C (±1.5°) before you can bolt it back on, and the hangar's coolant shelf is limited: water at 20 °C (up to 1000 g), coolant oil at 20 °C (up to 1000 g), and crushed ice at 0 °C (up to 300 g). Everything goes into one sealed, pressurised tank (no boiling off).*
**One level up.** The toy mixed two things at a time with one heat capacity. Here three stocks fight one hot panel, ice brings a hidden heat cost (melting), and the stock limits force a specific combination: water alone isn't enough.
**Physics.** Steel heat capacity `2000 g × 0.11 = 220 cal/°C` (steel value BONUS DATA). Ice: 80 cal/g to melt (BONUS DATA, standard value, not in the notes; flag on the chip), then warms like water from 0 °C. Oil `c = 0.5`. Final T solves `220(300 − T) = m_i(80 + T) + m_w(T − 20) + 0.5·m_o(T − 20)`. Reference solution: ice 300 g, water 1000 g, oil 120 g → T = 40.0 °C. Water alone would need 2860 g.
**Inputs.** Three sliders (10 g steps) with stock bars; a FORECAST box where the player types the expected final temperature; `DUNK` (3 dunks per run, panel reheats between dunks).
**Stars.** ★ final T within 38.5–41.5 °C · ★ forecast within ±2 °C of the actual result before dunking · ★ first dunk lands in the window.
**Text.** `Panel at {T} °C. {verdict}` with `Bolt it on.` / `Still too hot to touch: more coolant or more ice.` / `Overcooled: condensation in the joints.` / `Out of stock: {item}.`
**Vera.** Start: "Water alone won't cut it. Check the shelf." · First ice use: "Ice pays twice. Once to melt, once to warm up." · 3 stars: "Forty degrees. The forearm thanks you. So does the hangar's water budget."

### IV.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · IV.1 · Hot or Not</h2>
<div class="patch">
 <div class="pn"><h3>v4.0 — GALILEO: THERMOSCOPE (1592)</h3><ul>
  <li><span class="tag note">LORE</span>Caveman finds fire. Partner invents cooking. Humanity's best update.</li>
  <li><span class="tag fix">FIX</span>Skin can't measure temperature: dry ice and red-hot iron both report "burn". Nerves log damage, not degrees.</li>
  <li><span class="tag new">NEW FEATURE</span>Flask of coloured water: shows warmer or colder. <b>No scale shipped.</b> Gamow: call it a thermoscope.</li>
  <li><span class="tag new">NEW FEATURE</span>Upgrades: sealed alcohol tube (a Tuscan duke), then mercury with no air on top (an Italian academy). About half a century from idea to product.</li></ul></div>
 <div class="pn"><h3>v4.1 — BOYLE: AIR IS A SPRING</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Fixed temperature: double the pressure, half the volume.</li></ul></div>
 <div class="pn"><h3>v4.2 — CHARLES / GAY-LUSSAC: ABSOLUTE ZERO</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Fixed volume: pressure rises 1/273 per degree. Extend the line: zero pressure at about −273 °C.</li>
  <li><span class="tag fix">FIX</span>Liquid thermometers disagree between the fixed points (water even shrinks as it warms from 0). Gases agree. Gas is now the standard.</li>
  <li><span class="tag new">NEW UNIT</span>Kelvin = Celsius + 273. Zero means nothing left to remove.</li></ul></div>
 <div class="pn"><h3>v4.3 — BLACK: HEAT IS A FLUID ("CALOR")</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Heat capacity: water holds far more heat than the same weight of mercury.</li>
  <li><span class="tag new">NEW FEATURE</span>Latent heat: melting ice soaks up heat without warming.</li>
  <li><span class="tag dep">KNOWN BUG</span>Heat is not actually a fluid. Patch in the next file.</li>
  <li><span class="tag note">LEDGER</span>Avram 7 (my hand is a thermometer). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>THERMAL SENSORS Mk I: gas-calibrated strips on the back pack and arms. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>IV.2: a soldier, a cannon and a horse prove heat is motion.</li></ul></div>
</div>
```
Part card: `THERMAL SENSORS Mk I` · online `Thermal Sensors Mk I installed. The armour reports its own temperature, from absolute zero up. Your hand is retired.` · offline `Find absolute zero, land the mercury mix and watch ice eat heat to bring this part online.`

### IV.1 LAB ARCHIVE records (unlock `ch[4].subs[1]`)
```js
 thermoscope:{type:'HOLO-RECORD',title:'Thermoscope to thermometer',sub:'Chapter IV · fifty years from a flask to a product',panels:[
  {img:'../assets/art/ch4/p4.jpg',alt:'Galileo with his upside-down flask in coloured water',lines:[
   ['n','HOLO-RECORD. THE SLOW ROAD TO A NUMBER.'],
   ['v','Galileo’s flask, 1592: air in the bulb, coloured water in the neck. It reacts to warmth but also to the weather, because the bowl is open to the air. No scale.'],
   ['v','In 1631 a man named Rey flips it around so the liquid itself expands, not the air.'],
   ['a','Version two: upside down. Classic.']]},
  {img:'../assets/art/ch4/p5.jpg',alt:'The Tuscan duke watching a glassblower seal an alcohol thermometer',lines:[
   ['v','1635: Duke Ferdinand of Tuscany seals alcohol in a tube so it can’t evaporate. Around 1640 an Italian academy uses mercury, with the air removed from the top. That’s basically the one in your medicine cabinet.'],
   ['a','So Galileo didn’t really invent the thermometer.'],
   ['v','He invented the question. Other people spent fifty years making the answer readable. Gamow says big inventions often take about that long.'],
   ['n','FILED. SPELLING NOTE: OUR SOURCE NOTES SAY “RAY”; THE USUAL SPELLING IS REY. BONUS, NOT IN THE BOOK.']]}]},
```
`R` row: `[4,'HOLO-RECORD','Thermoscope to thermometer','A flask, a duke, an academy, fifty years.','thermoscope',1],`

### IV.1 BUILD PROMPT
1. `chapters/ch4/index.html` (picker, 5 cards, built from `chapters/ch3/index.html`; title `File IV — Heat as Energy`). `chapters/ch4/f1/`: `index.html` (title `Holo-file IV.1 — Hot or Not`, back link `◀ File IV`), `f1.css`, `f1.js` (`CH4_F1_STORY`, `subs[1]` of chapter 4), `story.js`, `toys.js` (hook `PW_ZERO`), `field.js` (hook `PW_FT41={set(ice,water,oil),forecast(T),dunk()->{T,ok},stars:()=>s}`).
2. Art `assets/art/ch4/p1..p9.jpg` (archive reuses `p4, p5`).
3. Store: `sub(4,1)`, `best(4,'toy',1,s)`, `best(4,'ft',1,s)`; `store.js` `REQ` gains `4:[1,2,3,4,5]`. `chapters.js`: chapter 4 `status:'open'` only when chapter 3 is done (same unlock rule as before).
4. iPad test: line handles draggable with a thumb (44 px hit area), red zero marker updates live; bunched readings fail and show the ghost best line; mercury pour animation; plateau tap target; Field Test sliders respect stock caps; forecast box uses the numeric keypad (`inputmode="decimal"`); stars; reload; offline.

---
## IV.2 "The Cannon Borer" (f2) · CORE · Part: ENERGY LEDGER Mk I · patches v4.4 to v4.7
Header small line: `HOLO-FILE IV.2 · HEAT IS MOTION`. Story `<h2>`: **A soldier, a cannon and a horse walk into a theory**. Picker hook: *Heat isn't stuff. A war minister proved it by drilling a cannon until it nearly boiled, and a brewer's son put a price on it.*
Sources: notes "Heat fluid" (calorie), "Heat is motion", "Mechanical equivalent of heat", start of "Thermodynamics" (first law). Smile: no (tell: she writes the exchange rate on his drum skin with a marker). Ledger unchanged (7).

### IV.2 STORY (`chapters/ch4/f2/story.js`)
```js
/* Holo-file IV.2 "The Cannon Borer": STORY. Facts: ch4 notes, Rumford + Mayer + Joule + first law (paraphrased). Art: assets/art/ch4/p10..p17.jpg */
window.CH4_F2_STORY=[
 {img:'../../../assets/art/ch4/p10.jpg',alt:'Avram at a practice drum pad in the lab, mid-fill, sticks blurred, sweat on his forehead; a cyan thermal-sensor readout over the pad shows its surface warming; Vera holds a stopwatch',lines:[
  ['n','LAB STATUS: THERMAL SENSORS ONLINE. TEST SUBJECT: DRUM PAD.'],
  ['v','Ten minutes of your fastest fill. The pad is two degrees warmer.'],
  ['a','I put heat into it? I didn’t put anything into it. I just hit it.'],
  ['v','Exactly the question. Black said heat is a fluid. So where did you pour it from?'],
  ['a','…My sticks?'],
  ['v','Your sticks are cold. Meet the man who asked that question about cannons.']]},
 {img:'../../../assets/art/ch4/p11.jpg',alt:'A 1790s Munich arsenal: a bronze cannon barrel clamped on its side while a horse walks in a circle turning a big wooden gear that drives a blunt steel borer into the muzzle; steam and heat haze rise from the barrel; an officer in a Bavarian uniform with a sharp nose watches closely',lines:[
  ['n','1790s. MUNICH. THE ARSENAL.'],
  ['v','Benjamin Thompson. Born in Massachusetts, fought in the American Revolution as a young man, moved to England, got knighted, then became Bavaria’s minister of war. They made him a count: Count Rumford.'],
  ['a','That’s a full skill tree.'],
  ['v','And he liked physics. At the arsenal, cannons are bored out by horse-powered drills. The metal gets extremely hot, especially when the borer is blunt.']]},
 {img:'../../../assets/art/ch4/p12.jpg',alt:'Rumford at a workbench with a large brass balance: on one pan a pile of curly metal shavings, on the other a solid metal block of the same weight; the balance is perfectly level; he frowns at it',lines:[
  ['v','The caloric explanation: shavings hold less calor than a solid block, so cutting squeezes heat out. Rumford checks. Same weight of shavings, same weight of block, same heat capacity. Nothing squeezed out.'],
  ['v','Then he tries to weigh the heat itself. Nothing. Whatever heat is, it doesn’t weigh anything he can measure.'],
  ['a','And the horse can keep going all day.'],
  ['v','That’s his killer point. As long as the horse walks, heat keeps coming. A fluid stored in metal would run out. So heat isn’t a substance. His conclusion, roughly: the only thing being fed in continuously is motion.']]},
 {img:'../../../assets/art/ch4/p13.jpg',alt:'A German paper mill in the 1840s: a horse walks in a circle turning a shaft that stirs pulp in a big iron cauldron; a young doctor in a frock coat holds a thermometer in the pulp and scribbles in a notebook; a patient waits at the door holding his arm',lines:[
  ['n','1842. A GERMAN PAPER MILL.'],
  ['v','Julius Mayer, a doctor, watches a horse stir paper pulp in a cauldron, measures how much warmer the pulp gets, and estimates how much heat one horse’s work makes.'],
  ['a','So he solved it.'],
  ['v','Roughly. Then he had patients. He was too busy doctoring to chase it further. Someone else got the precise number.'],
  ['a','Lost the speedrun to a day job.']]},
 {img:'../../../assets/art/ch4/p14.jpg',alt:'James Joule, a young Englishman with side-whiskers in an 1840s Manchester workroom, beside a copper vessel of water with a paddle wheel inside; a cord from the paddle axle runs over a pulley to a hanging lead weight; a long precise thermometer dips into the vessel',lines:[
  ['n','1843. MANCHESTER.'],
  ['v','James Joule builds the precise version. A tank of water with paddles inside, and fixed vanes on the walls so the water can’t just spin along. A falling weight turns the paddles.'],
  ['v','Work in: the weight times how far it fell. Heat out: the water’s mass times its rise in temperature. He repeats it again and again, in different setups.'],
  ['a','And they line up?'],
  ['v','Every time. His number: the work of lifting one pound by 772 feet heats one pound of water by one degree Fahrenheit. We still use that rate, in modern units.']]},
 {img:'../../../assets/art/ch4/p15.jpg',alt:'A cyan hologram exchange board in the lab like a currency rate display: a falling weight icon on the left, a thermometer icon on the right, a glowing equals sign between them; Avram reads it with his arms crossed; Vera taps the equals sign',lines:[
  ['v','So motion and heat are two currencies with a fixed exchange rate. Not a fluid. A conversion.'],
  ['a','Like turning coins into gems in a game.'],
  ['v','Except the shop never cheats. Work turns into heat, heat can turn into work, and the total never changes. That’s the first law of thermodynamics: energy is conserved.'],
  ['a','So it can’t be destroyed?'],
  ['v','Or made from nothing. Every joule is accounted for. Write that down, because the suit is about to start keeping score.']]},
 {img:'../../../assets/art/ch4/p16.jpg',alt:'Back at the drum pad: Vera writes a number on the white drum skin with a black marker while Avram holds his sticks up, watching; a cyan ledger hologram shows two bars, WORK and HEAT, the same height',lines:[
  ['a','So my ten minutes of drumming is in the pad. As heat.'],
  ['v','Most of it. Some went into sound, and the sound ends up as heat in the walls. The ledger balances.'],
  ['n','VERA WRITES THE EXCHANGE RATE ON HIS DRUM SKIN. IN MARKER.'],
  ['a','That’s my good pad.'],
  ['v','Now it’s educational.']]},
 {img:'../../../assets/art/ch4/p17.jpg',alt:'The suit in its bay with a thin silver panel on the lower back glowing cyan, connected to sensor strips; a floating cyan display shows two balanced columns, IN and OUT; Avram nods at it; Vera arms crossed beside the bay',lines:[
  ['n','ENERGY LEDGER Mk I: READY TO INSTALL.'],
  ['v','The suit now counts every joule. Thruster fuel in, motion out, heat out. If the columns don’t match, something is leaking or something is lying.'],
  ['a','A cheat detector for physics.'],
  ['v','Toy. Heat a tank by exactly five degrees using only falling weights. Then drill a cannon before the arsenal closes.']]}
];
```
Image prompts (sheets L2, H2, H3):
- **p10** (lab): Avram mid-fill on a practice drum pad, sticks blurred, a bead of sweat; a cyan thermal readout above the pad; Vera holding a stopwatch, deadpan.
- **p11** (historical): 1790s Munich arsenal; bronze cannon barrel clamped on its side; a horse walking a circle turning a big wooden gear driving a blunt borer into the muzzle; heat haze and steam rising; Count Rumford (sharp nose, Bavarian officer's coat) watching closely.
- **p12** (historical): Rumford at a workbench with a big brass balance, metal shavings on one pan and a solid block on the other, perfectly level; he frowns.
- **p13** (historical): 1840s German paper mill; a horse turns a shaft stirring pulp in an iron cauldron; young doctor Mayer in a frock coat with a thermometer in the pulp and a notebook; a patient waiting in the doorway holding his arm.
- **p14** (historical): James Joule, young, side-whiskers, 1840s Manchester workroom; copper vessel with a paddle wheel visible through a cutaway; cord over a pulley to a hanging lead weight; long thermometer in the water.
- **p15** (lab): cyan hologram "exchange board" like a currency display: falling-weight icon, glowing equals sign, thermometer icon (no text); Avram arms crossed reading it; Vera tapping the equals sign.
- **p16** (lab): Vera writing on the white skin of Avram's practice pad with a black marker (marks only, no legible text); Avram holding his sticks up, mildly outraged; cyan ledger with two equal bars.
- **p17** (lab): the suit in its bay, a thin silver panel on the lower back glowing cyan, wired to the sensor strips; a cyan display of two balanced columns; Avram nodding; Vera arms crossed.

### IV.2 TOY: "Paddle Wheel Rig" (`toys.js`, root `#joule-root`)
Toy `<h2>`: **Toy: Paddle Wheel Rig**. Lead: *Joule's machine, rebuilt. Drop a weight, the paddles churn, the water warms by a hair. Find the exchange rate yourself from a noisy thermometer, then use it to hit an exact temperature in one shot. Then help Rumford drill a cannon before the shift ends.*
**Physics.** Work per drop `W = w·h` (ft·lb). Heat `ΔT(°F) = W·(1 − f)/(772·m_water)` with friction loss `f` drawn uniformly 0–4% per drop (lost in the pulley, not the water). Thermometer reads to 0.01 °F with noise `N(0, 0.02)`. M3 in SI: horse 750 W (BONUS DATA: about one horsepower, label the chip), 1 cal = 4.186 J (BONUS DATA), bronze `c = 0.09 cal/g·°C` (BONUS DATA).
- **M1 "Find the Rate".** 1 lb of water, 10 lb weight, drop height fixed at 7 ft (70 ft·lb a drop, ≈ 0.09 °F). `DROP` (×1) and `WIND ×5`; budget **40 drops**. A notebook logs total work and temperature after each wind. The player dials the exchange rate (ft·lb per lb·°F, 500–1000, step 1). Pass within **±5% of 772** (734–811). Friction biases the measured rate a little high; within budget the tolerance always works if the player uses ≥ 15 drops. With < 10 drops the noise (±0.02 on ~0.9°) can push them out: lesson about averaging.
- **M2 "Exactly Five".** 2 lb of water. Choose weight {10, 20, 50 lb}, height 1–7 ft (0.5), and number of drops (≤ 30). One `RUN` (no peeking). Pass if the rise is **5.0 ± 0.2 °F**. Example: 50 lb × 7 ft × 22 drops = 7700 ft·lb → 4.99 °F ideal, ≈ 4.89 with average friction. With the rate from M1 shown in the corner; if M1's rate was off, M2 will be off the same way.
- **M3 "Blunt vs Sharp".** A 50 kg bronze cannon block must warm by 40 °C (needs ≈ 753 kJ) before the 20-minute shift ends. Choose borer {BLUNT: 95% of the horse's work stays in the block, SHARP: 70% (the rest leaves in hot chips)} and horses {1, 2, 3}. Clock runs at 60× speed. 1 horse + blunt = 17.6 min ✓, 1 horse + sharp = 23.9 min ✗, 2 horses + sharp = 12.0 min ✓. Pass with any success; the "Rumford's choice" star needs 1 horse. A side counter `HEAT OUT SO FAR` keeps climbing with no upper limit: the visual proof that heat isn't stored stuff.
**Win** (sets `subs[2]`): M1 + M2 + M3. Stars: 1 + (M2 on the first run) + (M3 with one horse).
**On-screen text.** Readout `DROPS LEFT {d} · WATER +{T} °F`. M1 pass `Your rate: {r}. Joule's: 772. You just measured the price of heat.`; M1 miss `Off by {p}%. Few drops, noisy thermometer. More data, steadier answer.`. M2 `Rise: {T} °F.` / pass `Five degrees, one shot, no peeking.` / miss `{T} °F. Check your rate and the friction.`. M3 `Block +{T} °C · shift {m} min left` / pass `Bored and boiling. The horse is still walking and the heat is still coming.` / fail `Shift's over. Sharp borers cut fast but carry heat away in the chips.`. Win `ENERGY LEDGER Mk I ONLINE. Every joule in, every joule out.`
**Vera lines.** M1 < 10 drops: "Two data points and a hunch. Joule would be embarrassed for you." · M2 miss: "Your exchange rate came from somewhere. Go check where." · M3 sharp fail: "The chips are leaving with your heat." · Win: "You converted falling lead into hot water at a fixed price. That's the first law, with plumbing."
**Difficulty.** Easier: friction 0–2%, M2 ±0.3. Harder: thermometer noise 0.04, M2 ±0.1, 25 drops in M1.
**SVG (900x420).** Cutaway copper tank with paddle wheel and wall vanes, cord over a pulley, lead weight, tall thermometer with a magnifier on the scale; a notebook panel listing work and temperature. M3: side view of the arsenal, horse on a circular track, cannon, borer selector, a big clock.
**Hook.** `window.PW_JOULE={mission:()=>m, drop(n)->T, rate(v)->{pass}, plan(w,h,n), run()->T, bore(type,horses)->{min,pass}, drops:()=>d}`.
**Drummer's tie-in.** *A long, loud set warms the drumheads and the room. Every stroke you play ends up as heat somewhere: the skins, the air, the walls. The ledger always balances, even at a gig.*

### IV.2 FIELD TEST: "Brake Heat" (FORECAST) · optional
**Scenario.** *The suit's landing dampers turn the fall into heat in a small fluid reservoir on each boot. Next test: three drops in a row from 20 m, no time to cool in between. Suit plus pilot: 120 kg. The reservoir starts at 30 °C and must never pass 90 °C, or the seals cook. Lighter reservoirs mean a lighter suit.*
**One level up.** The toy turned falling weights into warm water at a known rate. Here the player applies the same exchange in a new machine, in SI units, across repeated events, and has to trade safety against weight.
**Physics.** `E = m·g·h = 120 × 9.81 × 20 = 23,544 J` per landing; three landings 70,632 J. `ΔT = E/(m_r·c)`. Water `c = 4186 J/kg·°C`, oil `c = 2000` (both BONUS DATA, standard values). Reservoir sizes {0.1, 0.25, 0.5, 0.75, 1.0 kg}. Water: 0.25 → 97.5 °C ✗, 0.5 → 63.7 ✓ (lightest safe). Oil: 0.5 → 100.6 ✗, 0.75 → 77.1 ✓ (lightest safe).
**Inputs.** Step 1 FORECAST: type the final temperature after three landings with a 0.5 kg water reservoir. Step 2 CHOOSE the lightest safe reservoir for water. Step 3 the supplier switches to oil: CHOOSE again. `TEST DROP` runs the animation and shows the thermometer.
**Stars.** ★ forecast within ±2 °C (63.7) · ★ lightest safe water reservoir (0.5 kg) · ★ lightest safe oil reservoir (0.75 kg).
**Text.** `After 3 landings: {T} °C. {verdict}` with `Seals fine.` / `SEALS COOKED: reservoir boiled.` / `Safe but heavy: could you go lighter?`
**Vera.** Start: "Height times weight times gravity. Then pay it in degrees." · Oil swap: "Oil is cheaper per kilo. It also holds half as much heat. Nothing is free." · 3 stars: "Three landings, no cooked boots. I'll allow it."

### IV.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · IV.2 · The Cannon Borer</h2>
<div class="patch">
 <div class="pn"><h3>v4.4 — RUMFORD: CALORIC DEPRECATED (1799)</h3><ul>
  <li><span class="tag note">LORE</span>Massachusetts soldier → English knight → Bavarian war minister → Count Rumford. Hobby: physics.</li>
  <li><span class="tag fix">FIX</span>Shavings and solid metal hold the same heat. Nothing gets "squeezed out" by cutting.</li>
  <li><span class="tag fix">FIX</span>Heat has no weight he could measure, and it keeps coming as long as the horse walks. Not a fluid. <b>Heat is motion.</b></li>
  <li><span class="tag dep">DEPRECATED</span>Caloric theory (v4.3). Black's numbers still work; his explanation doesn't.</li></ul></div>
 <div class="pn"><h3>v4.5 — MAYER: FIRST ESTIMATE (1842)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A horse stirs paper pulp; the pulp warms. A rough heat-per-work number.</li>
  <li><span class="tag dep">PRIORITY BUG</span>Author too busy with patients to follow up. Credit went elsewhere.</li></ul></div>
 <div class="pn"><h3>v4.6 — JOULE: THE EXCHANGE RATE (1843)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Falling weight, paddle wheel, water tank. Lifting 1 lb by 772 ft = heating 1 lb of water by 1 °F. Still in use, in modern units.</li></ul></div>
 <div class="pn"><h3>v4.7 — FIRST LAW OF THERMODYNAMICS</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Energy is conserved. It changes form (motion, heat, sound) but is never made or destroyed.</li>
  <li><span class="tag note">LEDGER</span>Avram 7. Vera 0. (Avram's practice pad now has a number written on it. In marker.)</li>
  <li><span class="tag new">INSTALLED</span>ENERGY LEDGER Mk I: counts every joule in and out. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>IV.3: why no engine can ever be perfect, and a duck that drinks forever. Almost.</li></ul></div>
</div>
```
Part card: `ENERGY LEDGER Mk I` · online `Energy Ledger Mk I installed. Fuel in, work out, heat out: the columns always balance. If they don't, something is leaking.` · offline `Measure Joule's rate, hit five degrees in one shot and bore the cannon in time to bring this part online.`

### IV.2 LAB ARCHIVE records (unlock `subs[2]`)
```js
 rumford:{type:'RIVALRY FILE',title:'The count, the doctor and the brewer’s son',sub:'Chapter IV · Rumford’s wild life, and Mayer vs Joule',panels:[
  {img:'../assets/art/ch4/p11.jpg',alt:'Rumford watching the cannon being bored at the Munich arsenal',lines:[
   ['n','RIVALRY FILE. MUNICH, 1790s.'],
   ['v','Benjamin Thompson grew up in Massachusetts, fought in the Revolutionary War while young, then crossed to England, where he was knighted. Bavaria hired him as minister of war, and he got the title Count Rumford for reorganising the army.'],
   ['a','He switched teams like three times.'],
   ['v','And somewhere in between, he took down a whole theory of heat with a cannon and a horse. Gamow likes how short his path was: he saw the hot barrel, ran two tests, and said it plainly: it’s motion.'],
   ['v','He even tried to weigh heat and set an upper limit. We’re not printing his number; our check didn’t match the figure in our notes. FLAG.']]},
  {img:'../assets/art/ch4/p13.jpg',alt:'Mayer at the paper mill with his thermometer in the pulp',lines:[
   ['v','Round two: who found the exchange rate? Mayer, the German doctor, published a rough version first, from a horse stirring pulp. Joule, in England, measured it carefully over many runs.'],
   ['a','So who wins?'],
   ['v','Gamow gives Mayer the idea and Joule the precise number. Mayer simply ran out of time: his patients came first.'],
   ['a','First to the idea, second to the leaderboard.'],
   ['v','BONUS, NOT IN THE BOOK: Joule came from a brewing family, which is why the file title calls him the brewer’s son. Temperature control was the family business.']]}]},
```
`R` row: `[4,'RIVALRY FILE','The count, the doctor and the brewer’s son','Rumford’s career, and who really found the exchange rate.','rumford',2],`

### IV.2 BUILD PROMPT
1. `chapters/ch4/f2/`: `index.html` (title `Holo-file IV.2 — The Cannon Borer`), `f2.css`, `f2.js` (`CH4_F2_STORY`, `subs[2]`), `story.js`, `toys.js` (hook `PW_JOULE`), `field.js` (hook `PW_FT42={forecast(T),pick(fluid,kg),drop()->{T,safe},stars:()=>s}`).
2. Art `assets/art/ch4/p10..p17.jpg` (archive reuses `p11, p13`).
3. Store: `sub(4,2)`, `best(4,'toy',2,s)`, `best(4,'ft',2,s)`.
4. iPad test: WIND ×5 button debounced (no double counting); thermometer magnifier legible on iPad; rate dial ±1 steppers; M2 runs once and locks inputs until RESET; M3 60× clock; Field Test reservoir picker; stars; reload; offline.

---
## IV.3 "The Engine Law" (f3) · CORE · Part: COOLING LOOP Mk I · patches v4.8 to v4.9
Header small line: `HOLO-FILE IV.3 · THE SECOND LAW`. Story `<h2>`: **No engine is perfect, no machine runs forever, and the duck is not an exception**. Picker hook: *Avram invents free energy. The universe files a complaint. Also: a glass duck that drinks all day and is technically an engine.*
Sources: notes "Heat fluid" (Carnot), "Thermodynamics" (hydro analogy, efficiency, entropy, fridge), "Dunking birds", "Perpetual motion machines of the first and second kind". Smile: no (tells: she watches the duck like it owes her money; hands Avram the broom). Ledger +1 → **Avram 8**. **The duck appears here (p24), its only appearance in Chapter IV.**

### IV.3 STORY (`chapters/ch4/f3/story.js`)
```js
/* Holo-file IV.3 "The Engine Law": STORY. Facts: ch4 notes, Carnot + thermodynamics + dunking birds + perpetual motion (paraphrased). Art: assets/art/ch4/p18..p26.jpg */
window.CH4_F3_STORY=[
 {img:'../../../assets/art/ch4/p18.jpg',alt:'Avram proudly presents a contraption on his messy desk: an electric motor belted to a small generator whose wires loop back into the motor, with a flywheel in between; he gestures like a game-show host; Vera stands with her arms crossed, looking at the wires',lines:[
  ['n','LAB STATUS: ENERGY LEDGER ONLINE. AVRAM HAS AN IDEA.'],
  ['a','Hear me out. The motor spins the generator. The generator powers the motor. Infinite power. The suit never needs fuel again.'],
  ['v','You learned the first law yesterday.'],
  ['a','And I’m using it! The energy goes round and round.'],
  ['v','And a little leaks out as heat every lap. Friction, wires, bearings. It slows down and stops. LEDGER: AVRAM, EIGHT.'],
  ['a','What if I make it really smooth?'],
  ['v','That’s not a theory, that’s a vibe. Sit down. Today: the law that says even a perfect engine can’t win.']]},
 {img:'../../../assets/art/ch4/p19.jpg',alt:'Sadi Carnot, a slim young Frenchman with dark curly hair in an 1820s coat, sits by a river sketching; on one side a water wheel turns in the current, on the other a steam engine puffs; his sketch links the two with arrows',lines:[
  ['n','1820s. FRANCE.'],
  ['v','Sadi Carnot, a young French engineer, looks at a steam engine and sees a water wheel. Water falling from high to low turns a wheel. Heat “falling” from a hot boiler to a cold condenser drives an engine.'],
  ['a','So the bigger the drop, the more work.'],
  ['v','Right instinct. He died at thirty-six, and he also had a bug: he thought all the heat arrived at the bottom, untouched, like water. It doesn’t. Some of it becomes the work. That’s the first law you just learned.']]},
 {img:'../../../assets/art/ch4/p20.jpg',alt:'A cyan hologram diorama above the bench: a house on a hillside, a creek below with a small dam, a water wheel turning at the dam and driving a pump that pushes water up a pipe to the house; part of the creek goes over the wheel and part up the pipe; Avram tilts his head at it',lines:[
  ['v','Gamow’s picture. A house on a hill gets its water from a creek below. Instead of an electric pump, they power the pump with a water wheel in the same creek.'],
  ['a','Free water. The creek pumps itself.'],
  ['v','Partly. The water that falls over the wheel pays for the water that goes up. The dam drops 3 feet. The house is 12 feet up. Work in must equal work out.'],
  ['a','So… one part up for every four parts down?'],
  ['v','At best one fifth of the creek reaches the house. The rest has to fall to pay for it. No wheel design changes that.']]},
 {img:'../../../assets/art/ch4/p21.jpg',alt:'A cyan hologram of a steam engine with a tall red column labelled only by colour for the hot boiler and a short blue column for the cold condenser; a glowing gauge needle stops at about a quarter; Vera stands beside it like a referee; Avram stares at the needle',lines:[
  ['v','Heat engines obey the same rule, with absolute temperatures as the heights. The most any engine can turn into work is the drop divided by the hot temperature.'],
  ['v','Boiler of boiling water, 373 kelvins. Condenser cooled with ice, 273. The ceiling: 100 out of 373. About 26 percent.'],
  ['a','Seventy-four percent just gets thrown away?'],
  ['v','At best. Real steam engines do worse because of friction and leaks. The waste isn’t bad engineering. It’s the rule. Make it bigger by getting the boiler hotter or the cold side colder.']]},
 {img:'../../../assets/art/ch4/p22.jpg',alt:'Two 19th-century scientists at a blackboard covered in diagrams of arrows flowing from a red block to a blue block: a German professor with a neat beard and a British lord with a tall forehead and side-whiskers; a cup of tea cools on the desk with steam curling away',lines:[
  ['n','MID-1800s. GERMANY AND BRITAIN.'],
  ['v','Rudolf Clausius in Germany and Lord Kelvin in Britain finish the job. Heat flows from hot to cold by itself. Never the other way.'],
  ['v','You can turn motion completely into heat: friction does it all day. You can never turn heat completely into motion. Some heat always has to go down to something colder.'],
  ['a','So the conversion shop has a one-way fee.'],
  ['v','That’s the second law of thermodynamics. Clausius gave it a number: entropy, the heat a thing gains or loses divided by its absolute temperature. In a closed-off system, total entropy never goes down.']]},
 {img:'../../../assets/art/ch4/p23.jpg',alt:'Close-up in the lab: an ice cube floating in a glass of warm water on the bench with cyan arrows showing heat flowing into the ice; behind it, the lab fridge door is open with a hologram showing a motor pumping heat out of the freezer into the room; Avram holds the glass',lines:[
  ['v','Ice in warm water. Could the ice get colder while the water starts boiling? Energy-wise, sure. Entropy-wise, it would go down. Forbidden.'],
  ['a','Then how does the fridge work? It takes heat out of a cold box and dumps it in the warm kitchen.'],
  ['v','It pays. The motor does work, and that pays the entropy bill. The law only says heat won’t go uphill by itself. Pay it, and it goes anywhere.'],
  ['a','Like a lift. Nothing goes up the stairs on its own.']]},
 {img:'../../../assets/art/ch4/p24.jpg',alt:'On the lab bench a small glass dunking toy shaped like a duck with a felt-covered head bobs down to drink from a beaker of water and swings back up; Vera sits on a stool watching it with narrowed eyes like it owes her money; Avram grins, delighted',lines:[
  ['n','THE DUCK.'],
  ['a','Okay, but explain THIS. It drinks, it stands up, it drinks again. All day. No battery. Perpetual motion. Checkmate.'],
  ['v','It’s a heat engine. Sealed glass, a liquid inside that boils at room temperature. The wet felt head evaporates and cools. Warm body, cool head: vapour rises, condenses in the head, the head gets heavy, it tips, drinks, rewets the felt, and resets.'],
  ['a','So it runs on…'],
  ['v','On the room’s heat and the dry air. Put it under a glass dome and the air gets humid and it stops. Gamow couldn’t get one to work at all on a muggy Washington summer day.'],
  ['n','VERA KEEPS WATCHING THE DUCK. THE DUCK KEEPS DRINKING.']]},
 {img:'../../../assets/art/ch4/p25.jpg',alt:'A whimsical 1950s-style imagined scene: a big ocean liner steams across a calm sea while dropping enormous blocks of ice off its stern with a splash; its funnels are clean, no smoke; a faint red X hologram-style frame surrounds the picture',lines:[
  ['n','IMAGINE: A SHIP WITH NO FUEL.'],
  ['v','Perpetual motion comes in two flavours. The first kind makes energy from nothing. Breaks the first law. Stevin’s endless chain on a slope was an old example.'],
  ['v','The second kind is sneakier. A liner sucks in seawater, takes its heat to run the engines, and drops the leftovers off the back as ice blocks. No energy is created.'],
  ['a','So that one’s fine!'],
  ['v','It breaks the second law. The sea is the only reservoir, and there’s nothing colder to dump heat into. Both kinds: WONTFIX. Forever.']]},
 {img:'../../../assets/art/ch4/p26.jpg',alt:'The suit in its bay with thin silver cooling channels now glowing faint blue along the back pack and down the legs to small radiator fins at the calves; Vera hands Avram a broom without looking at him; his desk behind him is a disaster of wires and snack wrappers',lines:[
  ['n','COOLING LOOP Mk I: READY TO INSTALL.'],
  ['v','The thrusters make waste heat, and now you know it’s the law, not a fault. The loop pumps it to fins on the legs and dumps it. Like your fridge: costs a little power, keeps you from cooking.'],
  ['a','Nice. What’s the broom for?'],
  ['v','Your desk. Entropy only goes up unless someone does work. Your desk is a heat death.'],
  ['a','The second law of Avram.'],
  ['v','Toy first. Then sweep.']]}
];
```
Image prompts (sheets L3, L4, H3):
- **p18** (lab): Avram on his messy desk presenting a contraption: a motor belted to a small generator with its wires looping back to the motor and a flywheel between; game-show-host gesture; Vera arms crossed, looking at the wires.
- **p19** (historical): Sadi Carnot, slim young Frenchman, dark curly hair, 1820s coat, by a river sketching; a water wheel in the current on one side, a puffing steam engine on the other; arrows on his sketch.
- **p20** (lab): cyan hologram diorama: house on a hillside, creek below with a small dam, water wheel at the dam driving a pump up a pipe to the house; Avram tilting his head.
- **p21** (lab): cyan hologram steam engine with a tall red column (hot) and short blue column (cold), a gauge needle stopping at about a quarter; Vera beside it like a referee; Avram staring at the needle.
- **p22** (historical): Clausius (neat beard, German professor) and Lord Kelvin (tall forehead, side-whiskers) at a blackboard of arrows from a red block to a blue block (no writing); a cup of tea cooling with steam.
- **p23** (lab): close-up, ice cube in a glass of warm water on the bench, cyan arrows into the ice; behind, the lab fridge open with a hologram of a motor pumping heat out into the room; Avram holding the glass.
- **p24** (lab, THE DUCK): a small glass dunking toy shaped like a duck, felt-covered head, bobbing down to a beaker; Vera on a stool watching it with narrowed eyes like it owes her money; Avram grinning.
- **p25** (historical-style imagined scene, no Avram/Vera): a 1950s ocean liner on a calm sea dropping huge ice blocks off its stern with splashes; clean funnels; a faint red X frame around the image.
- **p26** (lab): the suit with silver cooling channels glowing faint blue down the back and legs to radiator fins at the calves; Vera handing Avram a broom without looking at him; his desk behind is chaos (wires, wrappers).

### IV.3 TOY: "Engine Room" (`toys.js`, root `#engine-root`)
Toy `<h2>`: **Toy: Engine Room**. Lead: *Three challenges with one law. Split a creek to get the most water up the hill. Pick hot and cold sides to deliver exact work with the least fuel. Then try to build a machine that runs forever. (It won't. Try anyway.)*
**Physics.** Hill pump: `x·H = D·(1 − x)` → `x_max = D/(D + H)`. Engine: Carnot ceiling `η_C = 1 − T_c/T_h` (kelvins); the toy's engine reaches `η = 0.7·η_C` (simplification, BONUS DATA: real engines run below the ceiling; Gamow only says "lower"). Fuel `F` heat units in → work `W = η·F`, waste `F − W`. Ledger bars always satisfy `F = W + waste`.
- **M1 "Hill House" (Gamow's numbers).** Dam drop 3 ft, house 12 ft up. Valve slider: fraction of creek sent up the pipe, 0–50% (0.5% steps). Above the maximum the wheel stalls and water pours back (`STALL`). Pass: set **20% ± 1%** and the house tank fills. Then a second dam (4 ft drop, house 12 ft) appears: pass at **25% ± 1%**.
- **M2 "Exactly 100".** Hot side slider 400–700 K (boiler limit 700 K), cold side: river at 285 K (free) or ice bath at 273 K (costs 20 fuel units to make the ice). Fuel slider 100–400 units (1). Goal: deliver **W ≥ 100** with the least fuel. A needle shows `η_C` and the engine's actual η; a red line marks the ceiling and the needle physically can't pass it. Best: 700 K / river → η = 0.415 → **F = 241**. Ice bath trap: 235 + 20 = 255. Pass if W ≥ 100 and F ≤ 250.
- **M3 "Perpetual Loop" (demo, cannot be won).** Parts tray: motor (90% efficient), generator (90%), flywheel, extra battery, "ultra bearing" (99%). Drag into a loop and `SPIN UP` (one free starting push of 100 J). The flywheel's energy decays each lap by the product of the efficiencies, waste glowing as heat; it always stalls. Completed after **three different loops** have stalled; the chip reads `WONTFIX: perpetual motion, first kind.` Adding the "sea heat" module (takes heat from the room, no cold side) shows `NO COLD SIDE: η_C = 0` and `WONTFIX: second kind`.
**Win** (sets `subs[3]`): M1 + M2 + M3. Stars: 1 + (M2 with F = 241) + (M1 both dams on the first try).
**On-screen text.** M1 `Up the pipe: {x}% · {state}` / pass `One part up, four parts down. The creek paid for the climb.` / `STALL: the wheel can't lift that much.`. M2 `Fuel {F} · work {W} · waste {Q} · ceiling {c}%` / pass `100 units of work for {F} fuel. You hit the ceiling's best deal.` / ice trap `Colder side, better ceiling, but the ice cost more than it saved.`. M3 `Lap {n}: {E} J left` / `STALLED after {n} laps. The heat went into the room.`. Win `COOLING LOOP Mk I ONLINE. Waste heat is the law. Now it has somewhere to go.`
**Vera lines.** M1 stall: "The house is greedy. The creek is not." · M2 ice trap: "You paid for a colder winter and got a worse deal." · M3 third stall: "Three loops, three stalls. The universe doesn't do free refills." · Win: "You can't beat the ceiling. You can only stop wasting what's under it."
**Difficulty.** Easier: M1 ±2%, M2 limit F ≤ 260. Harder: engine 0.6·η_C (best F = 282, pass ≤ 290), M1 hides the heights until after the first stall.
**SVG (900x420).** M1: hillside cross-section, dam, wheel, pipe, house tank. M2: boiler (red) and condenser (blue) columns with draggable tops, an arc gauge with a red ceiling line, three ledger bars (FUEL / WORK / WASTE). M3: workbench grid with drag-and-drop parts and a spinning flywheel whose glow fades.
**Hook.** `window.PW_ENGINE={mission:()=>m, valve(x)->{stall,flow}, setT(h,c), fuel(F)->{W,waste,eta,ceil}, loop(parts)->{laps}, stalls:()=>n}`.
**Drummer's tie-in.** *Your arms are an engine too: most of the food energy you burn on a long set leaves as heat, not drumbeats. That's why you sweat before you finish the song.*

### IV.3 FIELD TEST: "Investor Pitch Audit" (AUDIT) · optional
**Scenario.** *Three start-ups want to supply the suit's power and they all promise the impossible-sounding thing. You're the auditor. For each pitch, find the maximum efficiency the laws allow and set it on the slider. Then the deck gets stamped.*
**One level up.** The toy gave the numbers and asked for the setting. Here the player has to pick the right law for each machine (first law, ceiling formula, no cold side) from what the pitch says, and nobody tells them which one applies.
**Pitches.**
1. **HillFlow.** A creek with a 3 m dam drives a wheel that pumps water up 9 m to a station. Claim: 40% of the creek delivered. Truth: `3/(3+9) = 25%`. Slider tolerance ±1%.
2. **Ice Liner.** A ship pulls in 15 °C seawater, runs on its heat and drops ice off the stern. Claim: 30% efficiency, no fuel. Truth: there's no colder reservoir: **0%**. Tolerance: exactly 0 (slider snaps).
3. **Bird Pump.** A field of dunking ducks (yes, our duck, in a brochure photo: reuse p24) pumps water uphill. Body at 300 K, head about 3 K cooler. Claim: 15%. Truth: `3/300 = 1%`. Tolerance ±0.3%. After stamping, a footnote card: *Gamow's own back-of-envelope guess: with about 1% efficiency, the work from evaporating one gram could lift a gram of seawater roughly 2 km. A crude estimate, his words, not a spec.*
**Probe tools.** Each pitch has a probe panel: tap the dam or house for heights, tap the hot and cold parts for temperatures. Only the numbers the player taps appear in their workspace.
**Stars.** One ★ per pitch with the slider inside tolerance (stamp `APPROVED AT {x}%`). A wrong slider gets `RE-CHECK` and one retry.
**Text.** `Pitch {n}: claimed {c}% · your max {x}% · {verdict}` with `CLAIM REJECTED: breaks the {law}.` / `Your number's off. Which law is this?`.
**Vera.** Start: "Every pitch is a perpetual motion machine with good fonts." · Ice Liner wrong: "Where is the cold side? Point to it." · 3 stars: "Three decks, three rejections. You'd be a terrible investor and a great auditor."

### IV.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · IV.3 · The Engine Law</h2>
<div class="patch">
 <div class="pn"><h3>v4.8 — CARNOT: THE EFFICIENCY CAP (1820s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A heat engine is a water wheel for heat: heat falls from hot to cold and drives it.</li>
  <li><span class="tag new">NEW FEATURE</span>Ceiling: (T<sub>hot</sub> − T<sub>cold</sub>) ÷ T<sub>hot</sub>, in kelvins. Boiling water vs ice: about 26%.</li>
  <li><span class="tag dep">KNOWN ISSUE</span>Carnot assumed all the heat arrives at the bottom. Wrong: some becomes work. Fixed by the first law (v4.7).</li></ul></div>
 <div class="pn"><h3>v4.9 — CLAUSIUS / KELVIN: THE SECOND LAW</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Heat flows hot → cold by itself, never back. Motion → heat: 100%. Heat → motion: never 100%.</li>
  <li><span class="tag new">NEW FEATURE</span>Entropy = heat ÷ absolute temperature. In an isolated system it never goes down.</li>
  <li><span class="tag fix">FIX</span>Fridges don't break the law: the motor's work pays for pumping heat uphill.</li>
  <li><span class="tag note">DEMO</span>Dunking duck: a real heat engine running on room heat and dry air. Stops in humid air. Not perpetual.</li>
  <li><span class="tag dep">WONTFIX</span>Perpetual motion, first kind (energy from nothing) and second kind (running on the sea's heat). Both. Forever.</li>
  <li><span class="tag note">LEDGER</span>Avram 8 (the self-powering motor). Vera 0. Also: the second law of Avram (his desk only gets messier).</li>
  <li><span class="tag new">INSTALLED</span>COOLING LOOP Mk I: channels down the back and legs to fins at the calves. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>IV.4: you play the demon. You will lose.</li></ul></div>
</div>
```
Part card: `COOLING LOOP Mk I` · online `Cooling Loop Mk I installed. Waste heat goes down the legs and out the fins. The law takes its cut; the loop makes sure it isn't you.` · offline `Split the creek, beat 100 units of work with the least fuel and stall three perpetual loops to bring this part online.`

### IV.3 LAB ARCHIVE records (unlock `subs[3]`)
```js
 bellJar:{type:'HOLO-RECORD',title:'Proof by impossible machine',sub:'Chapter IV · how the second law wins arguments, and why it rains',panels:[
  {img:'../assets/art/ch4/a2.jpg',alt:'A 19th-century laboratory bench: a glass bell jar over a dish of water with a thin glass tube standing in it, the water risen inside the tube; a vacuum pump hose attached; tall rain clouds drawn faintly behind as if seen through the window',lines:[
   ['n','HOLO-RECORD. THE SECOND LAW AS A LIE DETECTOR.'],
   ['v','A dish of water under a glass jar with the air pumped out. A thin tube stands in it, and water climbs up the tube: its surface curves inward, like a shallow bowl.'],
   ['v','Some water evaporates and fills the jar. The vapour is a bit thinner higher up, like the air on a mountain. So at the top of the tube there’s less vapour pressure than at the dish.'],
   ['a','So what?'],
   ['v','If the curved surface in the tube didn’t also have a lower vapour pressure, water would keep condensing in the tube and evaporating from the dish. A forever loop you could hang a tiny mill on. Second-kind perpetual motion.'],
   ['a','And that’s forbidden, so…'],
   ['v','So a curved-in surface must have lower vapour pressure, and a bulging one higher. The law proved a fact nobody had measured yet.']]},
  {img:'../assets/art/ch4/a2.jpg',alt:'The same bell jar bench, with the rain clouds outside the window',lines:[
   ['v','Now clouds. A cloud is a fog of tiny droplets, light enough to float. Tiny droplets bulge more, so they have higher vapour pressure than bigger ones.'],
   ['a','So the small ones evaporate and the big ones grab the vapour.'],
   ['v','Big ones grow, small ones vanish, and eventually the big ones are too heavy to float. Rain. Gamow’s line, roughly: thermodynamics explains why we need umbrellas.'],
   ['n','FILED.']]}]},
 duckSea:{type:'OPEN CASE',title:'The duck at the sea',sub:'Chapter IV · could a dunking bird pump water up a mountain?',panels:[
  {img:'../assets/art/ch4/p24.jpg',alt:'The glass duck bobbing at its beaker while Vera watches it suspiciously',lines:[
   ['n','OPEN CASE. GAMOW’S BACK-OF-ENVELOPE.'],
   ['v','Gamow imagines gearing a dunking bird to a pump that lifts seawater up to its own glass. How high could it go?'],
   ['v','Evaporating a gram of water takes a lot of heat. With the head about 3 degrees cooler than the body at room temperature, the engine ceiling is about 1 percent. One percent of that heat is enough to lift a gram roughly 2 kilometres.'],
   ['a','So a duck could drink from the sea on a mountain.'],
   ['v','In a crude estimate, yes. Gamow says himself it’s rough, and admits he couldn’t even get one to work on a muggy Washington summer day.'],
   ['a','The duck has a weather setting.'],
   ['v','STATUS: OPEN. Real numbers depend on humidity, wind and friction. If you ever test one, the case is yours. BONUS, NOT IN THE BOOK: our version is a duck. His was a bird.']]}]},
```
`R` rows: `[4,'HOLO-RECORD','Proof by impossible machine','A bell jar, a thin tube, and why it rains.','bellJar',3],` `[4,'OPEN CASE','The duck at the sea','Gamow’s rough guess: a bird pumping seawater 2 km up.','duckSea',3],`
Image prompt **a2** (historical, sheet H5): 19th-century lab bench; a glass bell jar over a dish of water, a thin glass tube standing in it with the water risen inside; a vacuum-pump hose; through the window behind, tall rain clouds and a hint of rain.

### IV.3 BUILD PROMPT
1. `chapters/ch4/f3/`: `index.html` (title `Holo-file IV.3 — The Engine Law`), `f3.css`, `f3.js` (`CH4_F3_STORY`, `subs[3]`), `story.js`, `toys.js` (hook `PW_ENGINE`), `field.js` (hook `PW_FT43={probe(pitch,part)->v,set(pitch,x),stamp(pitch)->{ok},stars:()=>s}`).
2. Art `assets/art/ch4/p18..p26.jpg`, archive `a2` (+ reuse `p24`; the Field Test also reuses `p24`).
3. Store: `sub(4,3)`, `best(4,'toy',3,s)`, `best(4,'ft',3,s)`.
4. iPad test: valve slider shows STALL instantly above the limit; the M2 needle can't exceed the red line even with fast drags; M3 drag-and-drop with pointer events, three distinct loops counted (same layout twice doesn't count); Ice Liner slider snaps to 0; stars; reload; offline.

---
## IV.4 "Crowd Physics" (f4) · CORE · Part: ACOUSTIC SENSORS Mk II (temperature-aware) + FLOW GOVERNOR · patches v4.10 to v4.13
Header small line: `HOLO-FILE IV.4 · MOLECULES`. Story `<h2>`: **Twenty billion billion tiny idiots, and how to predict them anyway**. Picker hook: *You can't track one molecule. You can predict all of them, the way an insurance company predicts you. Then you play Maxwell's demon, and lose, and find out why.*
Sources: notes "Kinetic theory of heat", "Maxwell's demon", "Microscopic thermal motion", "Thermal motion and the propagation of sound". Smile: no (tell: she lets the popcorn bowl stay on her console, which is new). Ledger +1 → **Avram 9**.

### IV.4 STORY (`chapters/ch4/f4/story.js`)
```js
/* Holo-file IV.4 "Crowd Physics": STORY. Facts: ch4 notes, kinetic theory + entropy as probability + demon + Brownian motion + sound (paraphrased). Art: assets/art/ch4/p27..p35.jpg */
window.CH4_F4_STORY=[
 {img:'../../../assets/art/ch4/p27.jpg',alt:'Avram at the far end of the lab opens a bag of fresh popcorn; across the room Vera at her console lifts her head, already irritated, sniffing; faint cyan swirls drift through the air between them',lines:[
  ['n','LAB STATUS: COOLING LOOP ONLINE. SNACK DETECTED.'],
  ['v','I can smell that from here. Ten metres. In seconds.'],
  ['a','Because popcorn molecules are fast. Like, really fast.'],
  ['v','They are fast: about a thousand miles an hour. But if they had to find me on their own, bumping through still air, it would take them around twenty days.'],
  ['a','Then why can you smell it now?'],
  ['v','Air currents carry them. The vent, your arms, the heat off the bag. On their own, molecules are terrible at getting anywhere. Let me show you why.']]},
 {img:'../../../assets/art/ch4/p28.jpg',alt:'A split cyan hologram: on the left an old-fashioned insurance office with clerks at desks and filing cabinets; on the right a box of air crammed with countless tiny dots; Avram looks from one side to the other',lines:[
  ['v','Late 1800s: Boltzmann in Austria, Maxwell in Britain, Gibbs in America. They realise following each molecule is impossible, and pointless.'],
  ['v','So they do what insurance companies do. An insurer can’t predict one customer’s life, but it can predict a whole country. Gamow’s comparison: about 170 million Americans, against roughly 20 billion billion molecules in one cubic centimetre of air.'],
  ['a','So statistics works way better on molecules than on people.'],
  ['v','Molecules don’t have opinions.']]},
 {img:'../../../assets/art/ch4/p29.jpg',alt:'A cyan hologram box full of molecules hammering its walls with tiny impact flashes; next to it two kinds of dots, a few big slow ones labelled only by size and many small quick ones; Avram points confidently at the big dots; Vera raises one eyebrow',lines:[
  ['v','Pressure is the molecules hammering the walls. Squeeze the box to half the size: twice as many molecules per space, twice the hits. Boyle’s law, explained.'],
  ['v','Heat them and they move faster: more hits, and harder hits. Temperature is just a measure of how much motion energy each molecule has, on average.'],
  ['a','Then oxygen is hotter than hydrogen. Oxygen’s sixteen times heavier, so it hits harder.'],
  ['v','Same room, same temperature, same average energy. Heavier means slower: oxygen moves four times slower than hydrogen and hits exactly as hard on average. LEDGER: AVRAM, NINE.'],
  ['a','Nine.']]},
 {img:'../../../assets/art/ch4/p30.jpg',alt:'A cyan hologram of a football field: a single player sprinting toward the goal keeps getting tackled and knocked in random directions, his zigzag path traced in light, barely ahead of where he started; Avram watches, wincing',lines:[
  ['v','Why is a molecule so slow to get anywhere? In air it crashes into another one after about a hundred-thousandth of a centimetre. Then it bounces off in a random direction.'],
  ['a','Like a player tackled every two steps.'],
  ['v','And blind. That’s a random walk. Your distance from the start only grows with the square root of the number of steps. A hundred steps gets you about ten steps away.'],
  ['a','So ten metres takes…'],
  ['v','About ten thousand trillion bumps. Roughly twenty days. That’s the number from the start of the file.']]},
 {img:'../../../assets/art/ch4/p31.jpg',alt:'Avram shakes a clear bucket that started with black beads on the bottom and white beads on top; they are now thoroughly mixed; Vera holds a stopwatch and looks bored',lines:[
  ['v','Same thing for entropy. Half black beads, half white. Shake. They mix. Keep shaking. Will they ever un-mix?'],
  ['a','If I shake long enough?'],
  ['v','In theory. In practice, not in millions of years. Hot gas and cold gas mix their speeds the same way. Boltzmann’s idea: entropy going up just means the system sliding to the more probable state.'],
  ['v','Probabilities multiply, entropies add. So entropy goes with the logarithm of probability. That bridge between heat and statistics is Boltzmann’s.'],
  ['a','Rare drops stack by multiplying. Like a loot table.'],
  ['v','There’s an archive file for that.']]},
 {img:'../../../assets/art/ch4/p32.jpg',alt:'James Clerk Maxwell, a bearded Scotsman in a Victorian study, sketches at his desk; above the paper a small playful horned imp with little wings stands beside a sliding door in a wall, letting fast molecules through to one side',lines:[
  ['n','1870s. MAXWELL’S THOUGHT EXPERIMENT.'],
  ['v','Maxwell imagines a tiny demon at a door between two rooms of gas. It sees each molecule and works the door as fast as a tennis champion. Fast ones through to the right. Slow ones stay left.'],
  ['a','So the right side gets hot and the left gets cold. For free.'],
  ['v','Heat flowing the wrong way. The second law, broken. So why can’t we build one?'],
  ['a','We could try.'],
  ['v','You’re about to.']]},
 {img:'../../../assets/art/ch4/p33.jpg',alt:'Robert Brown, a 19th-century British botanist with side-whiskers, peers into a brass microscope; a large round inset shows tiny grains in water jittering along zigzag paths',lines:[
  ['n','1820s. A BOTANIST’S MICROSCOPE.'],
  ['v','The proof molecules are real comes from a plant guy. Robert Brown watches tiny particles from pollen in water. They never sit still. They jump around as if kicked by something invisible.'],
  ['a','Something is kicking them.'],
  ['v','Water molecules. The particles are small enough to get shoved around by the crowd, and big enough to see. Brown couldn’t explain it. For decades, nobody could.']]},
 {img:'../../../assets/art/ch4/p34.jpg',alt:'Split historical scene: on the left a young Albert Einstein, about 26, dark wavy hair and a moustache, writing at a desk in a 1905 Swiss office; on the right a French scientist with a beard measuring particles through a microscope in a Paris lab around 1908',lines:[
  ['n','1905 AND AFTER.'],
  ['v','In 1905, a young Albert Einstein works out the exact maths of the jiggle. Same year he also publishes on light and on relativity.'],
  ['a','Three papers in one year? That’s a speedrun.'],
  ['v','Then Jean Perrin, in France, measures the jiggling and nails it: molecules are real, and the statistics are right.'],
  ['v','Last piece. Sound is a push passed from molecule to molecule. So it travels about as fast as they move: it speeds up with the square root of absolute temperature, and doesn’t care how dense the air is. Your old sensors assumed one speed. Wrong in a hot hangar.']]},
 {img:'../../../assets/art/ch4/p35.jpg',alt:'The suit helmet on a bench with its ear sensors open, now with tiny silver temperature probes beside them glowing cyan; a small cyan valve-like governor sits on the back pack; on the console next to Vera an open bag of popcorn',lines:[
  ['n','ACOUSTIC SENSORS Mk II + FLOW GOVERNOR: READY TO INSTALL.'],
  ['v','Your ears now read the air’s temperature and correct the sound speed. And the governor stops the cooling loop from fighting the thrusters.'],
  ['a','So… you’re keeping the popcorn?'],
  ['n','THE POPCORN STAYS ON VERA’S CONSOLE.'],
  ['v','Evidence. Toy: you’re the demon. Make one side hot.']]}
];
```
Image prompts (sheets L4, L5, H4; archive a1/a3/a4 on L7):
- **p27** (lab): Avram at the far end opening a bag of popcorn; Vera at her console across the room lifting her head, irritated, nose up; faint cyan swirls in the air between.
- **p28** (lab): split cyan hologram: an old insurance office with clerks and filing cabinets vs a box of air crowded with countless tiny dots; Avram looking from one to the other.
- **p29** (lab): cyan hologram box, molecules hammering walls with small impact flashes; beside it a few large slow dots and many small quick dots; Avram pointing confidently at the big ones; Vera, one eyebrow raised.
- **p30** (lab): cyan hologram football field; a lone player keeps being tackled in random directions, his zigzag path drawn in light, barely past the start; Avram wincing.
- **p31** (lab): Avram shaking a clear bucket of thoroughly mixed black and white beads; Vera holding a stopwatch, bored.
- **p32** (historical): James Clerk Maxwell, bearded, Victorian study, sketching; above the paper, a small playful horned imp with little wings (cartoonish, friendly, not scary) beside a sliding door in a wall, letting fast molecules through.
- **p33** (historical): Robert Brown, botanist with side-whiskers, 1820s, at a brass microscope; a large round inset of tiny grains jittering on zigzag paths in water.
- **p34** (historical, two halves): left, young Albert Einstein about 26, dark wavy hair, moustache, writing at a 1905 Swiss office desk; right, Jean Perrin, bearded, Paris lab c.1908, at a microscope. (Chapter VI: crop the left half as the young-Einstein reference.)
- **p35** (lab): the suit helmet on a bench with ear sensors open and tiny silver temperature probes glowing cyan; a small cyan valve-like governor on the back pack; an open bag of popcorn on Vera's console.

### IV.4 TOY: "Shutter Duty" (`toys.js`, root `#demon-root`)
Toy `<h2>`: **Toy: Shutter Duty**. Lead: *Two chambers of gas, one door, and you're the demon. Let fast molecules through to the right, keep slow ones on the left, and make a temperature gap with your bare finger. Then try it as a demon made of a few atoms. Then predict how long a smell takes to cross the room on its own.*
**Physics.** 2D hard-disk gas, 60 molecules (30 per side), speeds drawn from a 2D Maxwell distribution; colour by speed (red above the median, blue below). Chamber temperature ∝ mean kinetic energy. Gap `G = (KE_R − KE_L)/KE_avg` in %. The wall conducts a little: with the door shut, G relaxes toward 0 with a 20 s time constant. Random walk: `d = ℓ·√N`, time ∝ d².
- **M1 "Demon"** (60 s). Press and hold the door to open it (it slides in 80 ms). Pass at **G ≥ 40%** at any moment. Every second, 2 new molecules enter at random spots (the crowd keeps arriving).
- **M2 "Tiny Demon"** (60 s). The demon is now "made of a few atoms": the door opens with a random 0–250 ms lag, the colours flicker (20% of molecules shown in the wrong colour each frame), and the door itself jiggles open for 50 ms at random (about once a second). Pass at **G ≥ 15%**. Most players fail; after **2 failed attempts** the mission completes anyway with the explanation card (the failure is the lesson). The card: `A demon small enough to see molecules is small enough to be shoved by them. Too few atoms, too many mistakes.`
- **M3 "Smell Clock".** Reference: still air, 10 m → about 20 days. Dial 1: time for 1 m (answer 0.2 days ≈ 4.8 h). Dial 2: time for 30 m (answer 180 days). Tolerance ±10%. A side chip recalibrates the ears: sound 331 m/s at 273 K (BONUS DATA, standard value), speed ∝ √T; the player sets the speed for a 303 K hangar (**349 m/s ± 3**).
**Win** (sets `subs[4]`): M1 + M2 (passed or 2 attempts) + M3. Stars: 1 + (M1 at G ≥ 60%) + (M2 actually passed at G ≥ 15%).
**On-screen text.** Readout `GAP {G}% · {t} s LEFT`. M1 pass `Hot side, cold side, made by hand. The second law sends its regards.`; M1 fail `Gap {G}%. You let slow ones through, or the wall leaked it back.`. M2 `TINY DEMON · {G}%` / fail `Your own jitter mixed it again.` / explanation card above. M3 `{d} m → {t}` / pass `Ten times further, a hundred times longer.` / sound `Hangar sound speed {v} m/s. Ears recalibrated.`. Win `ACOUSTIC SENSORS Mk II + FLOW GOVERNOR ONLINE. You can't sort the crowd. You can predict it.`
**Vera lines.** M1 start: "Red goes right. Blue stays left. Blink and they mix." · M1 when G drops after the door closes: "The wall is leaking your hard work. Heat always goes back." · M2 second fail: "Now you know why the demon has to be big. And a big demon needs food. Nothing's free." · M3 linear guess (1 m → 2 days): "Distance grows with the square root. Time grows with the square." · Win: "Brilliant demon, temporary result. Classic."
**Difficulty.** Easier: M1 target 30%, wall time constant 40 s. Harder: M1 target 50%, 4 new molecules per second.
**SVG (900x420).** Two rectangular chambers with a central wall and a sliding door, molecules as dots with short motion trails, a big temperature bar over each chamber, the gap meter at top. M3: a corridor with a random-walk trace and two dials; a small ear icon with a speed readout.
**Hook.** `window.PW_DEMON={mission:()=>m, door(open), gap:()=>G, tiny(bool), smell(d)->t, guess(which,val)->{pass}, sound(T)->v}` (sim runs on requestAnimationFrame; pause when the tab is hidden).
**Drummer's tie-in.** *In a cold room your kit sounds the same pitch but the echo comes back a little later: sound is slower in cold air. Sound engineers on outdoor stages adjust their delays when the evening cools.*

### IV.4 FIELD TEST: "Corridor Sniffer" (FORECAST) · optional
**Scenario.** *A pipe in the sealed suit-test corridor has a slow leak. The ventilation is off for the test, so the gas only spreads by random walk. Your sniffer drone has to sit as far from the leak as possible (the gas may be nasty), but it must get its first whiff within one 8-hour shift. Molecule step length: 0.00001 cm. Molecule speed: 50,000 cm/s.*
**One level up.** The toy scaled a known case. Here the player builds the time formula from step length and speed (Gamow's own numbers), solves it backwards for distance, and then adapts it when the gas changes.
**Physics.** Steps `N = (d/ℓ)²`, time per step `ℓ/v`, so `t = d²/(ℓ·v) = d²/0.5 s` (d in cm). 10 m → 2,000,000 s ≈ 23 days (Gamow rounds to about 20). 8 h = 28,800 s → **d_max = 120 cm**. Second leak: a gas 4× heavier at the same temperature → half the speed (equipartition) → time doubles → **d_max ≈ 85 cm**. (Assumes the same step length: a simplification, labelled on the card.)
**Inputs.** Distance slider 10–500 cm (1 cm) with a live forecast panel that only shows the player's typed formula result (they type time for their chosen distance in hours); `DEPLOY` runs a fast-forward sim with a clock.
**Stars.** ★ first whiff within the shift · ★ distance within 10% of 120 cm (108–120) · ★ second gas within 10% of 85 cm (77–85).
**Text.** `Drone at {d} cm. First whiff after {t} h. {verdict}` with `Inside the shift.` / `Shift ended with no reading. Too far.` / `Safe reading, but you were standing close. Could you back off?`
**Vera.** Start: "Twice as far is four times as long. Don't let that surprise you twice." · Heavy gas: "Heavier molecule, same temperature. Slower. How much slower?" · 3 stars: "You read a gas leak like a bus timetable. Useful."

### IV.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · IV.4 · Crowd Physics</h2>
<div class="patch">
 <div class="pn"><h3>v4.10 — BOLTZMANN / MAXWELL / GIBBS: STATISTICS (late 1800s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Don't track molecules. Average them, like an insurer. Works better on molecules (~20 billion billion per cm³) than on people.</li>
  <li><span class="tag fix">FIX</span>Pressure = molecules hitting walls. Temperature = their average motion energy.</li>
  <li><span class="tag new">NEW FEATURE</span>Same temperature, same average energy: oxygen (16× heavier) moves 4× slower than hydrogen.</li>
  <li><span class="tag new">NEW FEATURE</span>Random walk: a molecule bumps every ~0.00001 cm. Distance grows with √steps. 10 m of still air ≈ 20 days.</li></ul></div>
 <div class="pn"><h3>v4.11 — BOLTZMANN: ENTROPY IS PROBABILITY</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Mixed beads don't un-mix. Systems slide to the more probable state. Entropy ∝ log(probability).</li></ul></div>
 <div class="pn"><h3>v4.12 — MAXWELL'S DEMON</h3><ul>
  <li><span class="tag dep">WONTFIX</span>A door-keeper sorting fast from slow would break the second law. Built from a few atoms, it's too jittery; anything with a brain and muscles needs a crowd of atoms.</li></ul></div>
 <div class="pn"><h3>v4.13 — BROWN / EINSTEIN / PERRIN: THE JIGGLE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Pollen particles in water dance, kicked by molecules. Einstein's maths (1905), Perrin's measurements: molecules are real.</li>
  <li><span class="tag fix">FIX</span>Sound speed ∝ √(absolute temperature), not density. Acoustic sensors recalibrated.</li>
  <li><span class="tag note">LORE</span>Push air faster than its molecules can pass it on, and it piles up: shock waves. Details in the Archive.</li>
  <li><span class="tag note">LEDGER</span>Avram 9 (heavier = hotter). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>ACOUSTIC SENSORS Mk II + FLOW GOVERNOR. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>IV.5: hot things glow, and every element signs its name in light.</li></ul></div>
</div>
```
Part card: `ACOUSTIC SENSORS Mk II + FLOW GOVERNOR` · online `Acoustic Sensors Mk II and Flow Governor installed. The ears correct for hot and cold air; the governor keeps the cooling loop from fighting the thrusters.` · offline `Play the demon twice and time the smell to bring this part online.`

### IV.4 LAB ARCHIVE records (unlock `subs[4]`)
```js
 robotDemon:{type:'HOLO-RECORD',title:'Why can’t a robot demon work?',sub:'Chapter IV · Maxwell’s demon, and why we are so big',panels:[
  {img:'../assets/art/ch4/p32.jpg',alt:'Maxwell sketching the imp at its sliding door',lines:[
   ['n','HOLO-RECORD. THE DEMON PROBLEM.'],
   ['v','Maxwell’s demon is a thought experiment: a doorkeeper sorting fast molecules from slow ones. If it worked, heat would flow uphill for free.'],
   ['a','So build a robot one. Small. Fast.'],
   ['v','Schrödinger once asked why atoms are so small. Gamow flips it: why are we so big? Because anything with a brain and muscles needs a huge number of atoms. You can’t build a cathedral from a handful of stones.']]},
  {img:'../assets/art/ch4/a1.jpg',alt:'A cyan hologram of a small car in the lab whose parts keep swapping places: the wheels turning into a steering wheel, the radiator sliding into the fuel tank’s spot; Avram laughs; Vera watches the car flatly',lines:[
   ['v','A demon built from a few atoms would be shaken by the same molecules it’s trying to sort. Gamow’s picture: a car where the wheels randomly become the steering wheel and the radiator swaps places with the fuel tank.'],
   ['a','That car would crash every second.'],
   ['v','And the demon would make mistakes every second. Too few atoms, too much jitter. You felt it in the toy.'],
   ['v','BONUS, NOT IN THE BOOK: later physicists added another bill. Even a perfect demon has to remember and then forget what it saw, and forgetting costs energy. The second law still wins.'],
   ['n','FILED.']]}]},
 lootOdds:{type:'HOLO-RECORD',title:'Loot-drop odds',sub:'Chapter IV · why entropy uses a logarithm',panels:[
  {img:'../assets/art/ch4/a3.jpg',alt:'A cyan hologram loot table hovers in the lab: three glowing item slots, each with its own drop chance shown as a fraction-like bar; Avram, excited, taps the rarest slot; Vera stands back holding a tablet',lines:[
   ['n','HOLO-RECORD. THE LOOT TABLE.'],
   ['v','Gamow uses a dating example from the 1950s. We’re re-skinning it as loot. Say an item has a one-in-four chance of being epic, one-in-three of having the right element, one-in-fifty of the perfect stat roll.'],
   ['a','All three at once?'],
   ['v','Multiply: four times three times fifty. One in six hundred.'],
   ['a','That’s why god rolls are so rare.'],
   ['v','Now Boltzmann’s point. Join two systems and their probabilities multiply, but their entropies add. The only maths that turns multiplying into adding is the logarithm. So entropy is a constant times the log of probability.'],
   ['a','So entropy is like the number of zeros in the drop rate.'],
   ['v','That’s… actually a decent way to put it. Don’t let it go to your head.']]}]},
 shock:{type:'HOLO-RECORD',title:'Shock waves',sub:'Chapter IV · when the push outruns the crowd',panels:[
  {img:'../assets/art/ch4/a4.jpg',alt:'A cyan hologram in two halves: on the left a tuning fork sending gentle, evenly spaced ripples through dots of air; on the right a pointed dart-shaped projectile with air dots piled up in a sharp cone in front of it',lines:[
   ['n','HOLO-RECORD. SHOCK WAVES.'],
   ['v','A tuning fork pushes air slower than the molecules move, so they pass the push along neatly: sound.'],
   ['v','An explosion, or a plane or missile flying faster than sound, pushes faster than the molecules can pass it on. The air piles up in front of it in a thin, very high-pressure layer: a shock wave.'],
   ['a','That’s the sonic boom.'],
   ['v','From an explosion the shock spreads out and weakens. A supersonic plane drags a standing shock with it as long as it stays that fast. The suit doesn’t go supersonic. Yet.'],
   ['n','FILED. “SONIC BOOM” IS OUR WORD, NOT GAMOW’S. BONUS, NOT IN THE BOOK.']]}]},
```
`R` rows: `[4,'HOLO-RECORD','Why can’t a robot demon work?','Why a small demon makes mistakes, and why we are so big.','robotDemon',4],` `[4,'HOLO-RECORD','Loot-drop odds','1 in 600, and why entropy uses a logarithm.','lootOdds',4],` `[4,'HOLO-RECORD','Shock waves','When the push outruns the crowd.','shock',4],`
Image prompts: **a1** (lab): cyan hologram of a small car whose parts keep swapping places (wheels becoming the steering wheel, radiator sliding into the fuel tank's spot); Avram laughing; Vera watching flatly. **a3** (lab): cyan hologram loot table with three glowing item slots and drop-chance bars (no text); Avram tapping the rarest slot, excited; Vera standing back with a tablet. **a4** (lab, no characters needed; hologram only, lab background): split hologram, tuning fork with evenly spaced ripples through air dots vs a pointed projectile with air dots piled into a sharp cone ahead of it.

### IV.4 BUILD PROMPT
1. `chapters/ch4/f4/`: `index.html` (title `Holo-file IV.4 — Crowd Physics`), `f4.css`, `f4.js` (`CH4_F4_STORY`, `subs[4]`), `story.js`, `toys.js` (hook `PW_DEMON`), `field.js` (hook `PW_FT44={place(cm),forecast(h),deploy()->{t,ok},gas(heavy),stars:()=>s}`).
2. Art `assets/art/ch4/p27..p35.jpg`, archive `a1, a3, a4` (+ reuse `p32`).
3. Store: `sub(4,4)`, `best(4,'toy',4,s)`, `best(4,'ft',4,s)`.
4. iPad test: the 60-molecule sim holds 60 fps on an older iPad (use canvas inside the SVG frame if needed; profile); press-and-hold door responds to touch without text selection or callouts (`-webkit-user-select:none`, `touch-action:none`); M2 auto-completes after 2 fails; dials accept hours and days; sim pauses on tab switch; stars; reload; offline.

---
## IV.5 "Rainbow Fingerprints" (f5) · CORE · Part: SPECTRAL SCANNER Mk I (system 7) · patches v4.14 to v4.16 · CHAPTER FINALE
Header small line: `HOLO-FILE IV.5 · LIGHT FROM HEAT`. Story `<h2>`: **Every element signs its name in light**. Picker hook: *Hot things glow, hotter things glow bluer, and a pinch of table salt in a flame tells you what the Sun is made of.*
Sources: notes "Light emission by hot bodies", "Light emission by hot gases", "Absorption of light". Smile: **YES (p43), the chapter's only one.** Ledger unchanged (Avram 9, Vera 0).

### IV.5 STORY (`chapters/ch4/f5/story.js`)
```js
/* Holo-file IV.5 "Rainbow Fingerprints": STORY. Facts: ch4 notes, hot bodies + hot gases + absorption + Fraunhofer (paraphrased). Art: assets/art/ch4/p36..p43.jpg */
window.CH4_F5_STORY=[
 {img:'../../../assets/art/ch4/p36.jpg',alt:'The lab with the lights off: a hot-plate coil on the bench glows dull red; Avram crouches at eye level with it, face lit red; Vera stands behind him holding a small glass prism',lines:[
  ['n','LAB STATUS: LIGHTS OFF. HOT PLATE: ON.'],
  ['a','Why does it glow red? Why not blue? Or green? Green would be cooler.'],
  ['v','Because it’s only about six or seven hundred degrees. Turn it up and it would go orange, then yellow, then white.'],
  ['a','So colour is a thermometer.'],
  ['v','For anything hot and solid, yes. It’s how we know the temperature of the Sun without visiting.']]},
 {img:'../../../assets/art/ch4/p37.jpg',alt:'A 19th-century iron foundry: molten iron pours from a crucible in a stream that glows from orange to bright yellow-white; a bar on an anvil nearby glows dull red; workers in leather aprons shield their faces',lines:[
  ['n','THE HEAT LADDER.'],
  ['v','Room-temperature heaters give heat but no light you can see. A kitchen stove: dull red. A light-bulb filament, above two thousand degrees: yellowish. An electric arc, three or four thousand. The Sun’s surface: about six thousand.'],
  ['a','Hotter, brighter, bluer.'],
  ['v','And a lot brighter. Some stars are so hot they shine mostly in ultraviolet, colours you can’t even see.']]},
 {img:'../../../assets/art/ch4/p38.jpg',alt:'A cyan hologram graph of three glowing hump-shaped curves of light intensity against wavelength, the smallest one low and far to the right, the biggest one tall with its peak over a rainbow band; Avram stretches his arms to show the size difference; Vera points to the peak of the tallest curve',lines:[
  ['v','Here’s the glow of a hot body, colour by colour. Two laws. Wien: the peak colour moves to shorter waves as temperature rises. Triple the temperature, a third the wavelength.'],
  ['v','At six thousand kelvins the peak sits in the visible, around yellow-green: white sunlight. At two thousand it’s three times longer, out in the invisible heat rays.'],
  ['a','And the size of the hump?'],
  ['v','Stefan, and later Boltzmann: total light goes with temperature to the fourth power. Three times hotter is three times three times three times three. Eighty-one times more light.'],
  ['a','That’s not a power-up, that’s a cheat code.']]},
 {img:'../../../assets/art/ch4/p39.jpg',alt:'Robert Bunsen, a broad bearded German chemist, and Gustav Kirchhoff, a slighter man with spectacles, in an 1850s Heidelberg lab: a nearly invisible blue gas flame burns bright yellow where Bunsen holds a pinch of salt in it on a wire; Kirchhoff looks at it through a small prism instrument',lines:[
  ['n','1850s. HEIDELBERG.'],
  ['v','Robert Bunsen’s burner makes a very hot, almost invisible flame. Drop table salt in, and it blazes yellow.'],
  ['v','Through a prism: not a rainbow. One sharp yellow line, nothing else. That’s sodium. Potassium gives a red line at the far end. Every element its own pattern.'],
  ['a','Like a barcode.'],
  ['v','Like a fingerprint. Spectral analysis: tell what something is made of by its light.']]},
 {img:'../../../assets/art/ch4/p40.jpg',alt:'A split cyan hologram: on the left a single tuning fork ringing with one clean wave; on the right a cloth sack stuffed with tangled instruments, a trumpet bell and violin neck sticking out, giving off a noisy blur of waves; Avram laughs; Vera keeps a straight face',lines:[
  ['a','Why lines for gas and a full rainbow for the hot plate?'],
  ['v','In a gas, each atom flies free, gets bumped and rings like a tuning fork. Its own notes, nothing else.'],
  ['v','In a solid, atoms are packed tight. Gamow’s picture: a whole orchestra stuffed in a sack and shaken. You get noise at every pitch.'],
  ['a','So red-hot iron and red-hot copper look the same.'],
  ['v','Exactly. The sack drowns the fingerprint. Gas keeps it.']]},
 {img:'../../../assets/art/ch4/p41.jpg',alt:'In the lab, a bright white lamp shines through a yellow salt flame and a prism onto a white screen showing a full rainbow with one thin dark line in the yellow; in the foreground a small cyan hologram of a child on a swing being pushed in rhythm; Avram points at the dark line',lines:[
  ['v','Now the trick. Shine a bright white light through that salt flame and then through a prism.'],
  ['a','A rainbow… with a dark line. In the yellow. Exactly where the sodium line was.'],
  ['v','Resonance. A swing only goes higher if you push it in time with its own rhythm. The sodium atoms soak up exactly the colour they ring at and scatter it in all directions. The rest passes straight through.'],
  ['v','Kirchhoff’s law: whatever an element can give out, it can also absorb. Same colours.'],
  ['a','So dark lines are fingerprints too. Negative ones.']]},
 {img:'../../../assets/art/ch4/p42.jpg',alt:'Joseph von Fraunhofer, a young German optician in an early-1800s workshop full of glass, looks into a telescope-mounted prism aimed at a sunbeam; a projected solar spectrum on the wall is crossed by many fine dark lines',lines:[
  ['n','EARLY 1800s. MUNICH. A GLASSMAKER.'],
  ['v','Joseph von Fraunhofer makes better prisms than anyone and repeats Newton’s sunlight experiment. The Sun’s rainbow is crossed by many fine dark lines.'],
  ['v','The explanation came later. The Sun’s dense inside glows like a solid: every colour. Its thin outer gas absorbs the colours of its own elements.'],
  ['a','So the dark lines are the Sun’s ingredients list.'],
  ['v','Read from a hundred and fifty million kilometres away. Nobody has to go there. That’s the best trick in this chapter.']]},
 {img:'../../../assets/art/ch4/p43.jpg',alt:'The suit standing in the lab under a skylight; a slim silver spectral strip glows across its visor, projecting a small rainbow with dark lines in the air; Avram, in the suit with the helmet open, looks up at the filtered sunlight; Vera beside him gives a rare small half-smile',lines:[
  ['n','SPECTRAL SCANNER Mk I: READY TO INSTALL. CHAPTER IV: COMPLETE ON WIN.'],
  ['a','So now the suit can tell how hot something is just by looking. And what it’s made of.'],
  ['v','From across a room or across the galaxy. Heat management on the inside, a spectral scanner on the visor.'],
  ['a','Not bad for a chapter about getting my hand burnt.'],
  ['n','VERA SMILES. BRIEFLY. IT IS LOGGED.'],
  ['v','Don’t get used to it. Next file runs on electricity. You’re going to be shocked.'],
  ['a','Was that a joke?'],
  ['v','No.']]}
];
```
Image prompts (sheets L6, L7, H4, H5):
- **p36** (lab): lights off; a hot-plate coil glowing dull red on the bench; Avram crouched at eye level, face lit red; Vera behind him holding a small glass prism.
- **p37** (historical): 19th-century iron foundry; molten iron pouring from a crucible, orange to yellow-white; a bar on an anvil glowing dull red; workers in leather aprons shielding their faces. No injuries.
- **p38** (lab): cyan hologram of three hump-shaped glow curves, small one low and right, big one tall with its peak over a rainbow band (no numbers or text); Avram stretching his arms wide; Vera pointing at the tallest peak.
- **p39** (historical): Bunsen (broad, bearded) and Kirchhoff (slighter, spectacles), 1850s Heidelberg lab; a near-invisible blue gas flame blazing yellow where Bunsen holds salt on a wire; Kirchhoff looking through a small prism instrument.
- **p40** (lab): split cyan hologram: one tuning fork with one clean wave vs a cloth sack stuffed with tangled instruments (trumpet bell, violin neck) giving off a noisy blur of waves; Avram laughing; Vera straight-faced.
- **p41** (lab): white lamp through a yellow salt flame and a prism onto a white screen: a full rainbow with one thin dark line in the yellow; small cyan hologram of a child on a swing pushed in rhythm; Avram pointing at the dark line.
- **p42** (historical): young Joseph von Fraunhofer in an early-1800s glass workshop, eye to a telescope-mounted prism aimed at a sunbeam; a solar spectrum on the wall crossed by many fine dark lines.
- **p43** (lab, FINALE): the suit under a skylight with a slim silver spectral strip across its visor projecting a small rainbow with dark lines; Avram in the suit, helmet open, looking up; **Vera beside him with a rare small half-smile**. Plain chest.

### IV.5 TOY: "Spectrum Doctor" (`toys.js`, root `#spec-root`)
Toy `<h2>`: **Toy: Spectrum Doctor**. Lead: *Four mystery flames and a partial fingerprint library. Identify what's burning, including the one that's a mix and the one that isn't in the book. Then read hot bodies by their glow: set the temperature from the peak colour, and predict how much brighter one is than another.*
**Physics.** Line library (BONUS DATA: standard wavelengths, nm; label the chip): sodium 589 · potassium 766, 404 · copper 510, 515, 522 · hydrogen 656, 486, 434 · calcium 423, 397, 393. Lithium (671, 610) is deliberately NOT in the library. Wien with the book's numbers: `λ_peak = 3.0×10⁶ nm·K / T` (6000 K → 500 nm, 2000 K → 1500 nm). Stefan: `L ∝ T⁴`. Spectrum display 350–800 nm (glow curves extend to 2000 nm on a compressed axis).
- **M1 "Four Flames".** Flame A: sodium. B: copper. C: **mix** of sodium + potassium. D: lithium (unknown). Drag library cards onto a flame's spectrum: matching lines snap and light up; wrong ones show red ghosts. The player tags each flame with one or more elements or `NOT IN LIBRARY`. `CHECK` per flame; **2 checks per flame**. Pass: A, B, C correct (C needs both). D: correct answer `NOT IN LIBRARY`, which unlocks a lithium card (bonus star).
- **M2 "Read the Glow".** Three glowing bodies with a measured curve (with noise). Temperature slider 1000–10000 K (50 K): the model curve overlays the data. Targets **3000 K (peak 1000 nm), 5000 K (600 nm), 7500 K (400 nm)**, tolerance ±5%.
- **M3 "How Much Brighter".** Same-size bodies at 6000 K and 3000 K: dial the brightness ratio (answer **16×**, ±10%). Then 4500 vs 3000: **5.06×** (±10%). Linear guess (2× and 1.5×) triggers Vera's line.
**Win** (sets `subs[5]`; f5 also shows `#chapter-done`): M1 (A–C) + M2 + M3. Stars: 1 + (D tagged `NOT IN LIBRARY`) + (all M1 flames on the first check and M2 within ±2%).
**On-screen text.** M1 `Flame {X}: {tags}` / match `Lines match: {el}.` / miss `Some lines are unexplained. Is something else burning?` / D `No match in the library. Unknown isn't wrong: it's honest.`. M2 `Model {T} K · peak {λ} nm` / pass `Peak matched. That's {T} kelvins, read from colour alone.`. M3 `Brightness ×{r}` / pass `Twice as hot, sixteen times brighter. Fourth power.`. Win `SPECTRAL SCANNER Mk I ONLINE. HEAT MANAGEMENT + SPECTRAL SCANNER: CHAPTER IV COMPLETE.`
**Vera lines.** C tagged sodium only: "Sodium explains the yellow. What explains the red?" · D forced into a library element: "If the lines don't match, the lines win." · M3 linear guess: "Not double. Fourth power. Multiply it four times." · Win: "You can read a star's temperature and shopping list from its light. Most people can't read a receipt."
**Difficulty.** Easier: 3 checks per flame, M2 ±10%. Harder: noisier spectra, a faint calcium contamination in flame A that must be tagged.
**SVG (900x420).** Top: a Bunsen flame in the colour of the current sample. Middle: spectrum strip with a wavelength ruler (no labels except nm ticks), emission lines as bright bars. Bottom: draggable library cards. M2/M3: intensity graph with a rainbow band under the visible range and a temperature slider; two glowing spheres with a brightness bar for the ratio.
**Hook.** `window.PW_SPEC={mission:()=>m, tag(flame,[els])->{pass}, setT(T)->{peak}, check(i)->{pass}, ratio(v)->{pass}}`.
**Drummer's tie-in.** *A cymbal is a lot of tones at once, like a hot solid; a tuned tom is one clean note, like a gas atom. Sound engineers read a mix on a spectrum display the same way the scanner reads a star.*

### IV.5 FIELD TEST: "Alien Star Survey" (CASE FILE) · optional
**Scenario.** *Deep-space shakedown flight. Three stars ahead, all at a distance where they look the same size. The suit's solar panels need at least ten times the power they'd get from the reference star (a 4000 K star at that size). Read each star's spectrum: its temperature and two gases in its outer layer. Then pick where to recharge.*
**One level up.** The toy did temperature, fingerprints and the fourth power separately, each with a clean sample. Here one dark-line spectrum per star carries all three at once (absorption, not emission), and the decision depends on chaining them.
**Data.** Star A: 4000 K (peak 750 nm), dark lines hydrogen + sodium. Star B: 6000 K (peak 500 nm), hydrogen + potassium. Star C: 7500 K (peak 400 nm), hydrogen + calcium. Power relative to reference `(T/4000)⁴`: A 1.0, B 5.06, C 12.4 → **only C** passes ≥ 10×. (Game data; real star chemistry is simplified: label `SIMULATED STARS`.)
**Inputs.** For each star: temperature slider (50 K), tag two gases from the library (dark lines now), then a `DOCK` button on one star. Running power estimate shown only after temperatures are set.
**Stars.** ★ all three temperatures within ±8% · ★ all six gases right · ★ dock at C.
**Text.** `Star {X}: {T} K · {gas1}, {gas2} · power ×{p}` / dock `Recharging at {X}. Panel input ×{p}. {verdict}` with `Full charge.` / `Underpowered: brighter is hotter, and hotter is much more.`
**Vera.** Start: "Dark lines now, not bright. Same fingerprints, in negative." · Dock at B: "Hotter, yes. Fourth-power hotter, no." · 3 stars: "You navigated by chemistry. Fraunhofer would be thrilled. I'm adequately impressed."

### IV.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · IV.5 · Rainbow Fingerprints</h2>
<div class="patch">
 <div class="pn"><h3>v4.14 — WIEN / STEFAN / BOLTZMANN: HOT THINGS GLOW</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Glow ladder: stove ~600–700 °C dull red, filament >2,000° yellowish, arc 3,000–4,000°, Sun ~6,000°.</li>
  <li><span class="tag new">NEW FEATURE</span>Wien: peak wavelength ∝ 1/T. Hotter = bluer.</li>
  <li><span class="tag new">NEW FEATURE</span>Stefan (Boltzmann derived it): total light ∝ T⁴. 6,000 K shines 81× a same-size 2,000 K body.</li></ul></div>
 <div class="pn"><h3>v4.15 — BUNSEN / KIRCHHOFF: LINE FINGERPRINTS (1850s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Hot gas: sharp lines, one pattern per element. Sodium yellow, potassium red. Hot solid: every colour (the orchestra in a sack).</li>
  <li><span class="tag new">NEW FEATURE</span>Resonance: atoms absorb exactly the colours they emit. Dark lines where bright ones would be.</li></ul></div>
 <div class="pn"><h3>v4.16 — FRAUNHOFER: THE SUN'S INGREDIENTS (early 1800s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Many fine dark lines in sunlight = gases in the Sun's thin outer layer. Chemistry at a distance.</li>
  <li><span class="tag note">DATA</span>Line wavelengths in the toy are standard reference values: BONUS, NOT IN THE BOOK.</li>
  <li><span class="tag note">LEDGER</span>Avram 9. Vera 0. Vera smiled (logged).</li>
  <li><span class="tag new">INSTALLED</span>SPECTRAL SCANNER Mk I: slim strip across the visor. Win the toy to bring it online.</li>
  <li><span class="tag new">ONLINE</span><b>HEAT MANAGEMENT + SPECTRAL SCANNER. CHAPTER IV COMPLETE.</b></li>
  <li><span class="tag note">NEXT</span>Chapter V: electricity. Frogs, kites and a man who made a motor from a magnet.</li></ul></div>
</div>
```
Part card: `SPECTRAL SCANNER Mk I` · online `Spectral Scanner Mk I installed. Temperature and composition of anything that glows, from across the lab or across the galaxy.` · offline `Fingerprint four flames, read three glows and price the fourth power to bring this part online.`
`#chapter-done` box (f5, after win): `CHAPTER IV COMPLETE · HEAT MANAGEMENT + SPECTRAL SCANNER ONLINE · ◀ Back to the suit`.

### IV.5 LAB ARCHIVE: none new (all seven Chapter IV records unlock in IV.1–IV.4, as planned).

### IV.5 BUILD PROMPT
1. `chapters/ch4/f5/`: `index.html` (title `Holo-file IV.5 — Rainbow Fingerprints`), `f5.css`, `f5.js` (`CH4_F5_STORY`, `subs[5]`, `#chapter-done`), `story.js`, `toys.js` (hook `PW_SPEC`), `field.js` (hook `PW_FT45={setT(star,T),tag(star,[a,b]),dock(star)->{p,ok},stars:()=>s}`).
2. Art `assets/art/ch4/p36..p43.jpg`.
3. Store: `sub(4,5)`, `best(4,'toy',5,s)`, `best(4,'ft',5,s)`; after the win, `chapterDone(4)` must be true if subs 1–4 are done.
4. iPad test: library cards drag with pointer events and snap; spectrum colours readable on iPad (check the sodium yellow vs copper green contrast); temperature slider fine control (long-press steppers); chapter-done box appears only when all five subs are done; stars; reload; offline.

---
## 6. CHAPTER-LEVEL BUILD PROMPT

### 6.0 Steps
1. **`assets/js/chapters.js`**, Chapter IV row (currently `part:'Heat Management', people:'Rumford · Joule · Kelvin · Boltzmann', icon:'heat', zone:'waist'`):
```js
 {n:4,roman:'IV',part:'Heat Management · Spectral Scanner',people:'Rumford · Joule · Carnot · Maxwell · Boltzmann',status:'open',icon:'heat',zone:'waist',subs:5},
```
   (Short hub label if needed: `Heat & Spectra`.) Zone stays `waist`: Chapter IV's parts sit on the back, legs and visor, never the chest. Status `open` only when this chapter ships; Chapter V stays locked.
2. **`store.js`**: `REQ` gains `4:[1,2,3,4,5]`. Re-run the Chapter I–III completion checks.
3. **`chapters/ch4/index.html`** (copy Chapter III's picker), title `File IV — Heat as Energy`, two system badges (Heat Management · Spectral Scanner), SUBS:
```js
const SUBS=[
 {n:1,t:'Hot or Not',who:'Galileo · Boyle · Black',q:'The suit just cooked itself and you didn’t notice. Turns out nobody could measure “hot” for about two thousand years.',href:'f1/index.html',img:'../../assets/art/ch4/p7.jpg',state:'play'},
 {n:2,t:'The Cannon Borer',who:'Rumford · Mayer · Joule',q:'Heat isn’t stuff. A war minister proved it by drilling a cannon until it nearly boiled, and a brewer’s son put a price on it.',href:'f2/index.html',img:'../../assets/art/ch4/p11.jpg',state:'play'},
 {n:3,t:'The Engine Law',who:'Carnot · Clausius · Kelvin',q:'Avram invents free energy. The universe files a complaint. Also: a glass duck that drinks all day and is technically an engine.',href:'f3/index.html',img:'../../assets/art/ch4/p24.jpg',state:'play'},
 {n:4,t:'Crowd Physics',who:'Maxwell · Boltzmann · Brown · Einstein',q:'You can’t track one molecule. You can predict all of them. Then you play Maxwell’s demon, and lose, and find out why.',href:'f4/index.html',img:'../../assets/art/ch4/p32.jpg',state:'play'},
 {n:5,t:'Rainbow Fingerprints',who:'Wien · Bunsen · Kirchhoff · Fraunhofer',q:'Hot things glow, hotter things glow bluer, and a pinch of salt in a flame tells you what the Sun is made of.',href:'f5/index.html',img:'../../assets/art/ch4/p41.jpg',state:'play'}];
```
4. **Hub**: the waist zone lights when Chapter IV completes; the segment bar counts it.
5. **Archive**: add 7 records to `records.js` (`thermoscope, rumford, bellJar, duckSea, robotDemon, lootOdds, shock`). Replace any old Chapter IV placeholder rows in `archive/index.html` with the 7 rows given per file. **Count: 7 records.**
6. **`sw.js`**: add `chapters/ch4/index.html`, 30 file assets (5 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch4/p1..p43.jpg`, `a1..a4.jpg`; bump `CACHE`.
7. **Headless tests**: hooks `PW_ZERO, PW_JOULE, PW_ENGINE, PW_DEMON, PW_SPEC, PW_FT41..45`; assert `chapterDone(4)` after all five; assert the IV.3 M2 needle can never exceed the Carnot line for any slider input; assert `PW_DEMON` M2 auto-completes after 2 fails.
8. **Save string**: round-trip test with `ch["4"]`.
9. **Commits**: one per file plus one for the shell; push after each file's iPad test.

### 6.1 iPad Safari full-chapter test
T1 hub tile open → File IV with 5 cards. T2 four tabs per file, hash restore. T3 no page scroll/zoom during drags; press-and-hold door (IV.4) shows no iOS callout. T4 portrait and landscape at 1024x768 and 834x1194. T5 sounds only after a tap and only if sound is on. T6 the IV.4 sim stays smooth (≥ 45 fps) on the oldest test iPad. T7 finish all five → Chapter IV COMPLETE box in f5, hub waist lit. T8 Archive: 7 Chapter IV records open by file. T9 offline reload of every page. T10 save string round trip. T11 reset clears Chapter IV.

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH4.md` when used)

**Counts: 47 shipped images (43 story panels p1–p43 + 4 archive panels a1–a4), 12 generation calls (7 lab sheets + 5 historical sheets). No model sheet this chapter. 6 story images are reused in the Archive (p4, p5, p11, p13, p24, p32), and p24 again in the IV.3 Field Test; a2 is used for both panels of `bellJar`. Spare slot: H5-q4 (used for a young-Einstein reference portrait for Chapter VI; not shipped).**

**LAB HEADER** and **HISTORICAL HEADER**: exactly as Chapter II section 7, with one change to the historical header's setting sentence: "set in prehistoric times, 1590s–1660s Italy and England, 18th–19th-century Scotland, Bavaria, France, Germany, Britain, Switzerland and 1950s seas", and the character sentence: "GALILEO (p4 only) matches the Galileo model reference but in his late twenties, darker beard." Lab references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`. Historical references: `docs/style/ref-hist-pythagoras.jpg` (+ `tools/sheets/ch2-H0/galileo-model.jpg` for H1 only). Never pass the Avram references to an H sheet. The suit's chest stays plain in every lab prompt; new parts go on the back, legs, calves, helmet ears and visor.

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **L1** | p1 | p3 | p7 | p9 |
| **H1** | p2 | p4 | p5 | p6 |
| **L2** | p10 | p15 | p16 | p17 |
| **H2** | p8 | p11 | p12 | p13 |
| **L3** | p18 | p20 | p21 | p23 |
| **H3** | p14 | p19 | p22 | p25 (no people; whimsical, calm sea) |
| **L4** | p24 (exactly one small glass duck-shaped dunking toy) | p26 | p27 | p28 |
| **L5** | p29 | p30 | p31 | p35 |
| **H4** | p32 (the imp is cartoonish and friendly, not scary) | p33 | p34 | p37 (no injuries) |
| **L6** | p36 | p38 | p40 | p41 |
| **H5** | p39 | p42 | a2 | reference only: "young Albert Einstein about 26, head and shoulders, three-quarter view, dark wavy hair, small moustache, high collar, neutral background" (save as `tools/sheets/ch4-H5/einstein-young-ref.jpg` for Chapter VI) |
| **L7** | p43 (Vera's rare small half-smile) | a1 | a3 | a4 |

Each named panel uses that panel's per-panel prompt from its file section verbatim after "panel one (upper left):" etc. Every other Vera panel adds "Vera: neutral or dry expression, no smile". Teen-safety: p2 add "no gore, the bone is a cartoonish prop"; p11 add "the horse is calm, no distress"; p37 add "no injuries, workers safe behind shields"; p25 add "no people in danger". Crops: `python3 tools/crop_sheet.py tools/sheets/ch4-L1/sheet.jpg assets/art/ch4 p1 p3 p7 p9 --w 576`, and so on in table order.

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY CHECKS
- **Paraphrase only.** Rumford's sentence about motion, Joule's 772 ft-lb statement, the insurance comparison, the orchestra-in-a-sack image and the blind-date example are all in our words. The blind date is re-skinned as a loot table (archive `lootOdds`); no quoted sentence from the book.
- **Corrections applied from SUIT-PLAN:** Rumford's heat-weight numbers are NOT printed (the notes' second figure doesn't check out; flagged inside the `rumford` record). The notes' "calorie = 1 lb by 1 °F" is not used as a definition; the story only says "that's where the word calorie comes from" and uses Joule's 772 ft-lb rate as given. Gamow's dunking-bird 2 km lift is shown only as "a crude estimate" (IV.3 FT footnote and `duckSea`). Boltzmann's life and death are not added (a tombstone line was drafted and removed).
- **Spelling:** the notes write "Ray" for the 1631 thermometer; the usual spelling is Jean Rey. The archive uses "Rey" with a BONUS note. Verify against the book if possible.
- **Gamow's random-walk numbers:** 10 m in about 20 days with steps of 0.00001 cm at 50,000 cm/s; our formula gives about 23 days, so the FT text says "Gamow rounds to about 20".
- **Smell vs random walk:** the story's opening says the popcorn smell arrives fast because of air currents, not random walk. This is our framing (BONUS, NOT IN THE BOOK) to stop the obvious objection; physically correct.
- **BONUS, NOT IN THE BOOK (labelled in the UI):** mercury, steel, bronze and oil heat capacities; ice's 80 cal/g; 1 cal = 4.186 J; horse ≈ 750 W; water 4186 J/kg·°C; sound 331 m/s at 273 K; the 0.7×Carnot engine; all spectral line wavelengths; lithium; the simulated stars; Joule as a brewer's son; "sonic boom"; the demon's memory cost; the duck (Gamow's was a bird).
- **Facts to double-check before build:** Brown's observations in the 1820s; Fraunhofer's lines early 1800s (c.1814); Bunsen and Kirchhoff in Heidelberg in the 1850s (their spectroscope work is c.1859–60, BONUS place/date). Our dates are standard history, not from the notes, except where the notes give them.
- **Teen-safety:** the cave panel has no gore; the demon is a cartoon imp (Gamow's figure), friendly; no injuries in the foundry; the ice liner has no people in danger; the blind-date example is replaced by a loot table.
- **Brand check:** no brands. The dunking toy is a generic "dunking duck" (no product name; Gamow's "Japanese dunking bird" label is not used in the UI). Popcorn has no brand. No hero-franchise words; the suit's chest stays plain.
- **Ledger:** enters at Avram 6 / Vera 0 → IV.1 7 → IV.3 8 → IV.4 9. Ends Chapter IV at **Avram 9, Vera 0** (printed in v4.3, v4.7, v4.9, v4.13, v4.16).
- **Duck:** once, p24 (reused in the IV.3 Field Test and the `duckSea` record, same image, no new duck art).
- **Vera's smile budget:** II.4, III.2, III.6, IV.5 → **4 smiles in 15 files** (about one in four, within "about one in three"). Tells instead of smiles in IV.1 (ice pack), IV.2 (marker on the drum pad), IV.3 (the duck stare, the broom), IV.4 (keeps the popcorn).

## 9. OPEN QUESTIONS (defaults used)
1. The suit plan's IV.4 is called "Crowd Physics" and installs two parts (Acoustic Sensors Mk II + Flow Governor). Keep the double part (default) or drop the Flow Governor to keep one part per file?
2. IV.4's "Tiny Demon" mission is designed to be failed and auto-completes after two tries. OK, or should it be winnable?
3. Joule's toy uses his original units (pounds, feet, °F) while the Field Test uses SI. Keep the mix (default, honours the book) or go all SI?
4. The spectral line wavelengths and the simulated star chemistry are BONUS data. OK to ship labelled (default)?
5. Chapter IV ends on Vera's dry "You're going to be shocked." / "Was that a joke?" / "No." Keep the pun, or is it too dad-joke for her?
6. Hub zone: Chapter IV keeps `zone:'waist'` from `chapters.js`. OK, or move to `back` since the parts sit on the back and legs?

---
END OF CHAPTER IV SCRIPT.
