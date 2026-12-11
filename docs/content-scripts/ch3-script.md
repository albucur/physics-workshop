# CHAPTER III FULL CONTENT SCRIPT: "God Said, 'Let Newton Be!'" (systems 3 Thrust & Flight, 4 Orbital Guidance, 5 Light Filters)

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter III, via `/workspace/book-notes/ch3-gamow-notes.md` (paraphrase only; the *Principia* and *Opticks* passages, the apple verse, the Huygens preface and the Charterhouse letter are quoted in the book and are NOT reproduced here). Plan: `SUIT-PLAN.md` section 2, Chapter III. Structure, rules and conventions are identical to `ch2-script.md`; where this file says "as Chapter II", the Chapter II text is the spec.
Written 2026-12-11. No images were made and the app was not touched.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value in this script | Note |
|---|---|---|
| Systems | 3 **Thrust & Flight** (III.1 Thrusters, III.4 Boosters + Wings), 4 **Orbital Guidance** (III.2 Orbital Guidance, III.3 Gyro Stabilizer), 5 **Light Filters** (III.5 Prism Filters, III.6 Anti-Glare Coat + Polarizer) | hub: chapter 3 stays one slot with 6 pips |
| STRETCH | **III.4 "Pressure Points"** and **III.6 "Wave vs Bullet"** are written in full and marked STRETCH. If they are cut: III.5 becomes the finale (move Vera's finale smile to p40, see 0.3) and their Archive records move to III.3 / III.5 unlocks. | `chapterDone(3)` counts 6, or 4 if cut (one constant) |
| Patch numbering | v3.0 to v3.14 | |
| Field Test | optional stars 0 to 3 | |
| Vera's smile | **2 of 6 files**: III.2 (p17, "it keeps missing") and the finale III.6 (p48). III.3 has her "first visible excitement" instead: the stamp thump she pretends didn't happen (no smile). Running total so far: II.4, III.2, III.6 = 3 smiles in 10 files. | swap the words "rare small half-smile" between prompts |
| The Ledger | Starts Chapter III at **Avram 3, Vera 0**. +1 in III.1 (the stone can't move: 4), +1 in III.3 (pumpkin Earth: 5), +1 in III.5 (the prism adds colour: 6). Ends Chapter III at **Avram 6, Vera 0**. | the count is printed in patch notes |
| The duck | Chapter III's duck: p22, sitting on the mud of a harbour at low tide (and it floats off again at high tide in the toy, as a tiny easter egg). | |
| Hand-off | III.6 ends with the ether headache and "Heat" next (Chapter IV). | |

### 0.1 File map
```
chapters/ch3/index.html                      chapter picker (6 cards; STRETCH cards show a small STRETCH chip)
chapters/ch3/f1..f6/ index.html fN.css fN.js story.js toys.js field.js
assets/art/ch3/p1..p48.jpg  a1..a3.jpg       576 px wide crops
tools/sheets/ch3-L1..L7, ch3-H0..H6           source sheets; tools/PROMPTS_CH3.md = section 7
```
### 0.2 Storage (`pw.v1`)
`ch["3"].subs["1".."6"]` (true when the toy is won), `ch["3"].toy["1".."6"]` (0–3, Math.max), `ch["3"].ft["1".."6"]` (0–3, Math.max). Helpers `PW_STORE.sub/best` from Chapter II. In `store.js`, replace Chapter II's `({2:4})[n]` count with a list of required files so STRETCH can be cut without renaming folders:
```js
 const REQ={2:[1,2,3,4],3:[1,2,3,4,5,6]};   // STRETCH cut: 3:[1,2,3,5]
 chapterDone(n){const c=this.chapter(n),s=c.subs||{};
   if(n===1)return !!c.built&&!!s[2]&&!!s[3]&&!!s[4];
   const r=REQ[n]; if(!r)return !!c.built; return r.every(k=>!!s[k])}
```
### 0.3 Page shell: as Chapter II (four tabs STORY / TOY / FIELD TEST / PATCH NOTES, `stamp` support, Drummer's tie-in, part card, `#chapter-done` on the finale). STRETCH files show a small amber `STRETCH` chip in the header and on the picker card. The finale is f6; if f6 is cut, move the `#chapter-done` box to f5.
### 0.4 Art rules: as Chapter II 0.4. Lab sheets pass the two canonical Avram images (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`) + `docs/style/holo-lab-swatch-v2-approved.jpg` + `docs/style/characters/vera-model-sheet.jpg` + `docs/style/characters/avram-lab-model-sheet.jpg`. Historical sheets pass `docs/style/ref-hist-pythagoras.jpg` and, from H1 on, the Newton model sheet crop `tools/sheets/ch3-H0/newton-model.jpg`; never the Avram images. No text in images. Suit: red and silver, plain chest; the new parts sit on the BACK (thruster pack), the BOOTS, the forearms and the VISOR, never on the chest.

---
## III.1 "Three Laws and a Bad Roommate" (f1) · CORE · Part: THRUSTERS Mk I · patches v3.0 to v3.1
Header small line: `HOLO-FILE III.1 · MOTION`. Story `<h2>`: **A weird kid, a plague year, and three laws that run everything**. Picker hook: *The universe's rulebook, written during a lockdown by a man who cut a door for his cat. And then smaller doors for the kittens.*
Sources: notes "Opening biography", "Progress during the pestilence", "Definitions" (laws, units, rockets, countdown joke). Smile: no (tell: she turns the tablet face down).

### III.1 STORY (`chapters/ch3/f1/story.js`)
```js
/* Holo-file III.1 "Three Laws and a Bad Roommate": STORY. Facts: ch3 notes, biography + definitions (paraphrased). Art: assets/art/ch3/p1..p9.jpg */
window.CH3_F1_STORY=[
 {img:'../../../assets/art/ch3/p1.jpg',alt:'The lab floor is flooded with a sheet of ice; Avram in the suit’s boots stands frozen in the middle, arms out, unable to move; Vera watches from the edge holding a tablet and a small crate',lines:[
  ['n','LAB STATUS: FLOOR: ICE (TEST). SUIT: STUCK.'],
  ['a','Okay, I can’t walk. There’s nothing to push on. How do I get off this?'],
  ['v','The suit can aim now. It can’t move itself. That’s Chapter III: Thrust & Flight. Also Orbital Guidance. Also Light Filters. Newton was busy.'],
  ['a','Can you just pull me off?'],
  ['v','No. But I’ll throw you this crate, and you’ll figure it out by the end of the file.']]},
 {img:'../../../assets/art/ch3/p2.jpg',alt:'A small, thin farm boy in 1650s England works at a bench making a tiny wooden windmill while sheep graze outside a stone farmhouse',lines:[
  ['n','CHRISTMAS 1642 (OLD CALENDAR). LINCOLNSHIRE, ENGLAND.'],
  ['v','Isaac Newton was born the year Galileo died. Early, small and weak, on a farm. A strange, bookish kid who built his own toys and showed no sign of genius.'],
  ['a','The year Galileo died. The game literally respawned him.'],
  ['v','Don’t say that in front of a historian.']]},
 {img:'../../../assets/art/ch3/p3.jpg',alt:'In an old schoolyard a skinny boy stands his ground after a scuffle with a bigger boy; through the window behind, the same skinny boy sits at the top of the class with a book',lines:[
  ['v','A classmate bullied him. Newton fought him and won. Then he decided winning the fight wasn’t enough, and beat him in class too, until he was top of the school.'],
  ['a','Two-phase boss fight. Respect.'],
  ['v','His mother wanted him to run the farm. He beat that too and went to Trinity College, Cambridge, at eighteen. His degree in 1665 was nothing special.'],
  ['a','So far he’s me with a windmill.']]},
 {img:'../../../assets/art/ch3/p4.jpg',alt:'Young Newton with long brown hair writes at a desk by an open window at his family’s farmhouse; an orchard outside; pages of diagrams cover the desk',lines:[
  ['n','1665. THE GREAT PLAGUE. CAMBRIDGE CLOSES.'],
  ['v','Plague hits London. The university shuts down. Newton goes home to the farm for about eighteen months.'],
  ['a','A lockdown.'],
  ['v','The most productive lockdown in history. In that time he starts calculus, works on light and colour, and begins wondering whether the pull that drops things reaches the Moon.'],
  ['a','I did a lot of gaming in mine.'],
  ['v','He told almost nobody. Some of it he kept to himself for twenty years.']]},
 {img:'../../../assets/art/ch3/p5.jpg',alt:'A rumpled professor with uncombed hair lectures to an empty lecture hall; behind him his study door has one large cat flap and several small kitten flaps cut into it',lines:[
  ['n','CAMBRIDGE. PROFESSOR AT 26.'],
  ['v','As a professor he forgot to eat, skipped combing his hair for days, and sometimes lectured to an empty room.'],
  ['a','Wait, what’s with the door?'],
  ['v','The story goes he cut a hole in it for his cat. When she had kittens, he cut a smaller hole for each kitten.'],
  ['a','The smartest man alive.'],
  ['v','Gamow tells it as a joke about how absent-minded he was. And he fought with almost everyone: Hooke, Leibniz, Huygens. It’s in the Archive. Genius. Terrible roommate.']]},
 {img:'../../../assets/art/ch3/p6.jpg',alt:'Three cyan hologram scenes over the lab table: a ball gliding forever across empty space, a cart pushed harder and speeding up faster, and two skaters pushing apart in opposite directions',lines:[
  ['n','THE PRINCIPIA, 1687. THE THREE LAWS.'],
  ['v','Law one: a moving thing keeps moving in a straight line until something stops it. On Earth, air and friction stop things. In space, planets just keep going.'],
  ['v','Law two: push harder, it speeds up faster. Heavier, it speeds up slower.'],
  ['v','Law three: every push gets an equal push back.'],
  ['a','That one’s wrong. If a horse pulls a stone and the stone pulls back the same, nothing can move.'],
  ['v','Ledger: four.']]},
 {img:'../../../assets/art/ch3/p7.jpg',alt:'A 17th-century horse strains on a rope tied to a big stone block on a dirt road, its hooves dug into the ground; a farmer watches',lines:[
  ['v','Newton used that exact example. The rope pulls the horse back as hard as it pulls the stone forward. So why does the stone move?'],
  ['a','Because… the horse is stronger?'],
  ['v','Because the horse’s hooves grip the ground and push it backwards. The ground pushes the horse forward. Put the horse on ice and the stone stays put while the hooves slip.'],
  ['a','So the ground is the secret third player.'],
  ['v','The ground is always the secret third player. Which is your problem right now.']]},
 {img:'../../../assets/art/ch3/p8.jpg',alt:'On the lab ice Avram throws the crate hard away from himself and slides off the other way; Vera ducks the crate',lines:[
  ['v','Two people push apart on ice: the light one slides back faster. A rifle kicks back, but slowly, because it’s heavier than the bullet. A rocket throws gas backwards and goes forwards.'],
  ['a','So if I throw the crate that way…'],
  ['a','…I go this way! I’m free!'],
  ['v','You also threw a crate at me.'],
  ['v','Gamow’s rocket joke: a teacher at a rocket base teaches a kid to count. He goes: ten, nine, eight… The kid had never heard anyone count upwards.']]},
 {img:'../../../assets/art/ch3/p9.jpg',alt:'The suit seen from behind: a compact red-and-silver thruster pack on its back and small nozzles in the boots glow cyan; Avram grins; Vera places her tablet face down',lines:[
  ['n','THRUSTERS Mk I: READY TO INSTALL.'],
  ['a','Back pack, boot jets. Throw gas, go the other way.'],
  ['v','How fast you end up depends on how much of the rocket is fuel. Gamow says to leave Earth for good, the fuel share gets ridiculous fast.'],
  ['a','How ridiculous?'],
  ['v','Find out in the toy. Ice rink first.']]}
];
```
Image map: p1 L1-q1, p2 H1-q1, p3 H1-q2, p4 H1-q3 (Newton 23), p5 H1-q4 (Newton ~28), p6 L1-q2, p7 H2-q1, p8 L1-q3, p9 L1-q4.
Per-panel prompts:
- **p1** (lab): the lab floor covered by a glossy sheet of ice; Avram, wearing the suit's red-and-silver boots and gauntlets over his hoodie, stands frozen in the middle with arms out for balance; Vera at the edge on dry floor, tablet in one hand, a small metal crate at her feet, deadpan.
- **p2** (historical): 1650s rural England, a stone farmhouse with sheep; a small thin boy of about ten with straight brown hair works at an outdoor bench carving a tiny wooden windmill model with a knife; grey sky.
- **p3** (historical): an old English schoolyard; a skinny boy of about thirteen stands his ground with fists lowered, a bigger boy sitting in the dirt looking surprised; through a schoolroom window behind them, the same skinny boy sits at the front desk with a book and a quill.
- **p4** (historical): NEWTON at about 23, long straight brown hair to the shoulders, no wig, plain shirt and waistcoat, writing at a desk by an open farmhouse window; an apple orchard outside; papers covered with diagrams of curves and circles.
- **p5** (historical): NEWTON at about 28, long brown hair uncombed, scholar's black gown, lecturing to a completely empty wooden lecture hall; in a side view, his study door with one cat flap and several smaller kitten flaps cut into it, a cat and kittens nearby.
- **p6** (lab): three floating cyan hologram scenes in a row over the lab table: a ball gliding through starry empty space with a straight trail; a small cart being pushed with a big amber arrow and a speed trail; two skater silhouettes pushing apart with equal opposite arrows; Avram raising a finger to object; Vera beside him.
- **p7** (historical): a 17th-century country road; a sturdy horse straining forward on a rope tied to a large stone block, its hooves dug into the earth; a farmer in a wide hat watching; dust.
- **p8** (lab): on the lab ice, Avram has just hurled the metal crate away from himself and is sliding backwards the opposite way, delighted; Vera ducking to the side as the crate skids past her.
- **p9** (lab): the suit seen from behind in its bay: a compact red-and-silver thruster pack on its back and small nozzles at the heels glowing cyan; Avram grinning at it; Vera laying her tablet face down on a console.

### III.1 TOY: "Ice Rink Recoil" (`toys.js`, root `#ice-root`)
Toy `<h2>`: **Toy: Ice Rink Recoil**. Lead: *Two carts on ice, a spring between them. Release and they fly apart. You can't see the forces, only the speeds. Three missions: weigh a mystery crate without a scale, launch a payload without crashing into the wall, then try to build a rocket for three target speeds.*
**Physics.** Momentum `mA·vA = mB·vB`. Spring energy `E = ½·k·x²` with `k = 2000 N/m` is shared: `E = ½mA·vA² + ½mB·vB²`, so `vB = √(2E / (mB·(1 + mB/mA)))`, `vA = mB·vB/mA`. Speeds are shown only as distance markers after exactly 1 s (ghost carts at t = 1 s), no numbers until a mission passes.
**Runs.** `RUNS LEFT 6` shared by M1 and M2; refill resets M1+M2 with new draws.
- **M1 "No Scale".** Cart A is the suit cart, 60 kg (labelled). Crate C has a hidden mass drawn from {15, 24, 40} kg. Spring compression fixed at 0.20 m. RELEASE (costs a run) → markers show distances after 1 s, a grid every 0.1 m. The player sets a mass dial 5–100 kg (0.5 steps). Answer `mC = 60·dA/dC`. Pass within ±5%. (Reference with 15 kg: E = 40 J, vC = 2.07, vA = 0.52 m/s.)
- **M2 "Payload Launch".** Payload cart B = 10 kg. Player picks cart A's mass 20–80 kg (10 kg steps; plates added to the cart) and the compression 0.05–0.40 m (0.01). Goal: payload at 3.0 ± 0.15 m/s AND cart A's recoil ≤ 1.0 m/s (a wall 2 m behind A flashes `WALL HIT` if vA > 1.0). Valid: mA ≥ 30 kg; e.g. 40 kg at 0.24 m → vB 3.04, vA 0.76. Each RELEASE costs a run.
- **M3 "Fuel Share" (rocket; runs free).** Rocket with 1 t payload; tank structure weighs 10% of the fuel; exhaust speed `u = 2.5 km/s`. Burnout speed `v = u·ln((P + 1.1F)/(P + 0.1F))` (the rocket equation: BONUS, NOT IN THE BOOK, label the chip; Gamow gives only the qualitative rule). Slider fuel F 0–200 t (0.1 t steps, log-feel). Targets: 2.5 km/s (F ≈ 2.07 t, fuel share 67%), 5.0 km/s (F ≈ 17.7 t, 93%), then 7.5 km/s: impossible for one stage (the ratio can never pass 11, max ≈ 6.0 km/s). Pass when the first two are reached within ±0.1 km/s and the player has pushed F to 200 t on the third and seen `MAX 5.99 km/s · NOT ENOUGH, EVER`. A graph plots v against fuel share and flattens visibly.
**Win** (sets `subs[1]`): M1 + M2 + M3. Stars: 1 + (M1 and M2 with ≤ 4 runs, no refill) + (M1 first-try within ±2%).
**On-screen text.** Readout `MISSION {m} · RUNS LEFT {r}`. M1 pass `Crate: {m} kg. You weighed it with a spring and a ruler. No scale needed.`; M1 miss `Off by {p}%. Who slid further? The lighter one. By how much?`. M2 `WALL HIT: the suit cart recoiled at {vA} m/s. Heavier cart, or less spring.` / `Payload at {vB} m/s. Target 3.0.` / pass `Payload away, wall safe. Every push got its push back.`. M3 `Fuel share {s}% · burnout {v} km/s` / third target `MAX 5.99 km/s · NOT ENOUGH, EVER. One stage can't do it. (Later rockets drop empty stages.)` / pass `You just met the reason rockets are mostly fuel.`. Win `THRUSTERS Mk I ONLINE. Throw stuff backwards, go forwards.`
**Vera lines.** M1 first miss: "Lighter slides further. Twice as far means half the mass." · WALL HIT: "The wall is not a spring. Neither am I." · M3 at 7.5: "More fuel means more tank to carry. That's the trap." · Win: "Three laws, one ice rink. Newton would take the credit and sue someone."
**Difficulty.** Easier: ±8% in M1, vB ± 0.25. Harder: wall limit 0.8 m/s (forces mA ≥ 40).
**SVG (900x420).** Ice lane with reflections; carts as red-and-silver blocks with mass plates; spring as a zigzag compressed between them with a release latch; 1 s ghosts in cyan; wall at the left in hazard grey. Rocket mission: tall rocket silhouette with a fuel bar, graph to the right.
**Hook.** `window.PW_ICE={mission:()=>m, crate:()=>mass, release()->{dA,dB,vA,vB}, guess(kg), setA(kg), setX(m), fuel(t)->{v,share}, runs:()=>r}`.
**Drummer's tie-in.** *Hit a floor tom hard and the stick bounces back at you: the drum pushed back exactly as hard as you hit it. Law three is why rebounds feel free.*

### III.1 FIELD TEST: "Float Off" (BUDGET BUILD) · optional
**Scenario.** *Spacewalk gone wrong: your tether snapped. You're drifting away from the station at 0.30 m/s, and the handhold is 6 m behind you. You have 90 seconds of air on this tank and three tools you could throw: wrench 2 kg, drill 5 kg, toolbox 10 kg. You weigh 80 kg with the suit. Grabbing the handhold above 0.6 m/s breaks your wrist guard.*
**One level up.** The toy pushed two carts apart once. Here every throw changes your mass for the next one, you must throw AWAY from where you want to go, and you must hit a speed window, not just "fast".
**Physics.** Start mass 97 kg, v0 = −0.30 m/s (away). Throw i: tool mass m at speed s (1.0–6.0 m/s, 0.5 steps) in a chosen direction (AWAY FROM HANDHOLD or TOWARD); `Δv = ±m·s / M_after`, where `M_after` = mass after the throw. All throws happen at t = 0 in the chosen order; then the drift runs. Arrive if final v > 0 and `6 / v ≤ 90 s`; safe if `v ≤ 0.6`.
**Inputs.** Drag tools into a 3-slot throw queue; per slot a direction toggle and a speed slider; `GO`. Replays allowed (new attempt resets).
**Stars.** ★ arrive safely within 90 s · ★ keep the drill (the station needs it) · ★ arrive within 30 s (v ≥ 0.2) safely. Example 3-star plan: wrench at 6 m/s away (+0.126), toolbox at 6 m/s away (+0.706, M_after 85) → v = +0.532, arrive in 11 s, under the 0.6 limit. A toolbox thrown TOWARD the handhold makes it worse (Ledger trap; Vera line).
**Text.** `Arrived in {t} s at {v} m/s. {verdict}` with `Clean grab.` / `Too fast: the wrist guard took it.` / `Still drifting away: wrong direction?` / `Air ran out at {d} m.`
**Vera.** Start: "Every throw, you get lighter. The second throw pushes harder than you think." · Toward-throw: "You threw it at the handhold. Like hitting the brakes to go faster." · 3 stars: "You kept the drill. The station says thanks. I say: barely."

### III.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.1 · Three Laws and a Bad Roommate</h2>
<div class="patch">
 <div class="pn"><h3>v3.0 — NEWTON: THE RULEBOOK (1642–1687)</h3><ul>
  <li><span class="tag note">LORE</span>Born Christmas 1642 (old calendar), the year Galileo died. Weak, bookish, built toys. Beat a bully in a fight, then in class. Beat his mother's farm plan too.</li>
  <li><span class="tag new">NEW FEATURE</span>Plague year at home (1665–66): calculus, colour, and the idea that gravity might reach the Moon. Kept quiet for years.</li>
  <li><span class="tag new">NEW FEATURE</span>Law 1: things keep moving until something stops them. Law 2: more push, more speed-up; more mass, less. Law 3: every push gets an equal push back.</li>
  <li><span class="tag new">NEW FEATURE</span>Units desk: force (dyne, newton), work and energy (erg, joule), power (watt). Details in the Archive.</li>
  <li><span class="tag fix">FIX</span>Horse vs stone: the ground is the secret third player. On ice, the hooves slip.</li>
  <li><span class="tag note">ROCKETS</span>Burnout speed depends on how much of the rocket is fuel. Escape speed needs an absurd fuel share.</li>
  <li><span class="tag dep">KNOWN BUG</span>Personality: feuds with Hooke, Leibniz and Huygens. Forgets meals. Cat door, plus kitten doors.</li></ul></div>
 <div class="pn"><h3>v3.1 — SUIT: THRUSTERS</h3><ul>
  <li><span class="tag note">LEDGER</span>Avram 4 (the stone can't move). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>THRUSTERS Mk I: back pack and heel jets. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>III.2: an apple, the Moon, and a cannon on a very tall mountain.</li></ul></div>
</div>
```
Part card: `THRUSTERS Mk I` · online `Thrusters Mk I installed. Throw gas backwards, go forwards. Ice is no longer a trap.` · offline `Weigh the crate, launch the payload and meet the fuel trap to bring this part online.`

### III.1 LAB ARCHIVE records (unlock `ch[3].subs[1]`)
```js
 newtonvs:{type:'RIVALRY FILE',title:'Newton vs everyone',sub:'Chapter III · the genius with a conflict-resolution problem',panels:[
  {img:'../assets/art/ch3/a1.jpg',alt:'Three 17th-century scientists in a row, each frowning toward a fourth figure in shadow: a thin, sharp-featured Englishman, a German in a huge curly wig, and a Dutchman with a long wig holding a lens',lines:[
   ['n','RIVALRY FILE. ENGLAND AND EUROPE, LATE 1600s.'],
   ['v','Newton’s feuds, by opponent. Robert Hooke: elasticity, colours, and above all who first had the idea that gravity weakens with the square of distance. Gottfried Leibniz: who invented calculus. Christiaan Huygens: what light is.'],
   ['a','He fought the whole leaderboard.'],
   ['v','And the astronomer Flamsteed described him as ambitious, hungry for praise and suspicious, though good underneath. Gamow quotes him.'],
   ['a','Was Newton right in the fights?'],
   ['v','Mixed. Calculus: both men got there on their own. Light: we’ll see in file six. Newton isn’t a role model for group projects.']]},
  {img:'../assets/art/ch3/p5.jpg',alt:'Newton lectures to an empty hall; the cat door and the kitten doors',lines:[
   ['v','There’s another side. He sat on his discoveries for years: the mechanics came out when he was about forty-four, the optics book much later. Gamow says he waited partly to avoid Hooke.'],
   ['a','He didn’t publish because he didn’t want comments.'],
   ['v','Some of the greatest physics ever, delayed by someone afraid of the comment section.'],
   ['n','FILED. LESSON: SHARE YOUR WORK. ALSO: FEED YOUR CAT.']]}]},
 units:{type:'HOLO-RECORD',title:'The units desk',sub:'Chapter III · dyne, erg, joule, watt',panels:[
  {img:'../assets/art/ch3/a2.jpg',alt:'Vera at a lab desk arranges glowing cyan blocks like a price list: a tiny feather-weight block, a stack of blocks, a lightning-shaped block; Avram holds a gram weight in his palm',lines:[
   ['n','HOLO-RECORD. THE UNITS DESK.'],
   ['v','Newton’s second law made force measurable. One dyne is the push that makes one gram speed up by one centimetre per second, every second. A newton is a hundred thousand dynes.'],
   ['a','So a dyne is basically nothing.'],
   ['v','A mosquito landing is about that. Work is force times distance, which you met with the lever: an erg is a dyne pushed one centimetre; a joule is ten million ergs. Power is work per second: one joule per second is a watt.'],
   ['a','And horsepower?'],
   ['v','A bit under 750 watts. The notes give a slightly odd number, so we won’t print it. BONUS footnote: the mosquito is our comparison, not Gamow’s.']]}]},
```
`R` rows: `[3,'RIVALRY FILE','Newton vs everyone','Hooke, Leibniz, Huygens, and a man who hated comments.','newtonvs',1],` `[3,'HOLO-RECORD','The units desk','Dyne, erg, joule, watt: what a push costs.','units',1],`

### III.1 BUILD PROMPT
1. `chapters/ch3/f1/`: `index.html` (title `Holo-file III.1 — Three Laws and a Bad Roommate`, back link `◀ File III`), `f1.css`, `f1.js` (`CH3_F1_STORY`, `subs[1]` of chapter 3), `story.js`, `toys.js` (hook `PW_ICE`), `field.js` (hook `PW_FT31={queue([{tool,dir,speed}]),go()->{v,t,safe},stars:()=>s}`).
2. Art `assets/art/ch3/p1..p9.jpg`, archive `a1, a2` (+ reuse `p5`).
3. Store: `sub(3,1)`, `best(3,'toy',1,s)`, `best(3,'ft',1,s)`.
4. iPad test: ghosts appear at exactly 1 s; dials and sliders thumb-sized; WALL HIT state; the rocket graph flattens and the 7.5 km/s message appears at F = 200 t; Field Test queue drag-and-drop works with touch (use pointer events, not HTML5 drag); stars on the tab; reload; offline.

---
## III.2 "The Apple Question" (f2) · CORE · Part: ORBITAL GUIDANCE Mk I · patches v3.2 to v3.3
Header `HOLO-FILE III.2 · GRAVITY`. Story `<h2>`: **The Moon is falling. It just keeps missing.** Picker hook: *An apple, maybe. The Moon, definitely. And a planet found with a pencil before anyone saw it.*
Sources: notes on the apple verse, the Moon test (Fig. III-3), universal gravitation, the mountain cannon (Fig. III-2), Neptune. **Vera smile: YES (p17).**

### III.2 STORY (`chapters/ch3/f2/story.js`)
```js
/* Holo-file III.2 "The Apple Question": STORY. Facts: ch3 notes, apple, Moon test, cannon, Neptune (paraphrased; the apple verse is NOT quoted). Art: assets/art/ch3/p10..p17.jpg */
window.CH3_F2_STORY=[
 {img:'../../../assets/art/ch3/p10.jpg',alt:'Night on the lab roof: Avram in the suit helmet points up at the Moon while a dropped drumstick falls past his boots; Vera looks up from her tablet',lines:[
  ['n','LAB STATUS: THRUSTERS ONLINE. NAVIGATION: NONE.'],
  ['a','Question. I drop a stick, it falls. Why doesn’t the Moon fall?'],
  ['v','It does.'],
  ['a','It’s right there. Not falling.'],
  ['v','It falls toward us every second of every day. It just keeps missing. That’s what an orbit is. This file is how Newton figured that out.']]},
 {img:'../../../assets/art/ch3/p11.jpg',alt:'Newton sits under an apple tree in a farmhouse garden, deep in thought over papers, while a chatty neighbour in a straw hat leans on the fence holding a basket of apples',lines:[
  ['n','WOOLSTHORPE. THE APPLE. ALLEGEDLY.'],
  ['a','The apple fell on his head and boom, gravity.'],
  ['v','On his head: no source. Watching one fall: maybe. Gamow even prints a joke poem about a neighbour who interrupts Newton’s thinking to chat about apple blossoms and then asks what he charges for a load of apples.'],
  ['a','The neighbour is a legend.'],
  ['v','Newton sent him away. The real question wasn’t the apple. It was: does the same pull reach all the way up to the Moon?']]},
 {img:'../../../assets/art/ch3/p12.jpg',alt:'A cyan hologram: Earth, the Moon on its orbit, a straight dotted line where the Moon would go with no pull, and a small gap between that line and the curved orbit labelled only with an amber arrow',lines:[
  ['v','Without a pull, the Moon would fly off in a straight line. Every second, it ends up a tiny bit below that line. That gap is how far it fell.'],
  ['a','How tiny?'],
  ['v','Its pull toward Earth is about 0.27 centimetres per second, every second. Down here, things speed up at 981. The ratio is about 3,600.'],
  ['a','And the Moon is about sixty Earth-radii away. Sixty times sixty… is 3,600.'],
  ['v','So the pull weakens with the square of the distance. Twice as far, a quarter of the pull. That’s gravity, everywhere, between everything.']]},
 {img:'../../../assets/art/ch3/p13.jpg',alt:'An old engraving-style scene come alive: a cannon on top of an impossibly tall mountain on a small round Earth fires balls that land farther and farther away, the fastest curving all the way round',lines:[
  ['n','NEWTON’S MOUNTAIN.'],
  ['v','Newton drew a cannon on a giant mountain. Fire slowly: the ball lands nearby. Faster: further away. Faster still: the ground curves away under it as fast as it falls.'],
  ['a','And it never lands.'],
  ['v','That’s a satellite. In a book from the 1680s.'],
  ['a','He invented satellites before cars.']]},
 {img:'../../../assets/art/ch3/p14.jpg',alt:'Hologram orbits around a small Earth: a short arc hitting the ground, a perfect circle, and a long ellipse; the Sun hologram behind shows Kepler’s ellipse; Avram traces the ellipse',lines:[
  ['v','Even faster, and the circle stretches into an ellipse. Newton worked out that an inverse-square pull gives exactly Kepler’s three laws.'],
  ['a','Wait. Chapter II said Kepler knew how but not why.'],
  ['v','This is the why. Known issue from Chapter II: closed.'],
  ['a','So the apple and the Moon run the same code.'],
  ['v','Same code, same pull, all the way out to the planets.']]},
 {img:'../../../assets/art/ch3/p15.jpg',alt:'Split scene: a French astronomer in Paris and a young English mathematician in Cambridge, each working by lamplight over pages of orbit calculations and a sky chart',lines:[
  ['n','1846. TWO DESKS, TWO COUNTRIES.'],
  ['v','The planet Uranus kept drifting off its predicted path. Two mathematicians, Le Verrier in France and Adams in England, separately blamed an unseen planet pulling on it.'],
  ['a','With what, a telescope?'],
  ['v','With pencils. They calculated where it had to be.']]},
 {img:'../../../assets/art/ch3/p16.jpg',alt:'Astronomers at a big telescope at night; one looks up from the eyepiece in astonishment; a faint blue dot in the sky',lines:[
  ['v','Astronomers pointed a telescope where the maths said, and there it was: Neptune.'],
  ['a','They found a planet on paper. That’s the hardest flex in this whole book.'],
  ['v','Close. One more case: the planet Mercury doesn’t quite follow Newton’s maths. It’s a tiny miss. It’s now a cold case.'],
  ['a','Who solves it?'],
  ['v','Einstein. Chapter VI.']]},
 {img:'../../../assets/art/ch3/p17.jpg',alt:'The suit’s helmet visor displays glowing orbit paths around the Earth and Moon; Avram holds a drumstick up beside the Moon in the sky; Vera with her tablet and a rare small half-smile',lines:[
  ['n','ORBITAL GUIDANCE Mk I: READY TO INSTALL.'],
  ['a','So the Moon is falling.'],
  ['v','Constantly.'],
  ['a','It just keeps missing.'],
  ['v','…Correct. I like that one. Don’t tell anyone.'],
  ['a','You’re smiling.'],
  ['v','I’m calculating. Go launch something off a mountain.']]}
];
```
Image map: p10 L2-q1, p11 H2-q2 (Newton 23), p12 L2-q2, p13 H2-q3, p14 L2-q3, p15 H2-q4, p16 H3-q1, p17 L2-q4.
Per-panel prompts:
- **p10** (lab): night on the lab's flat roof; Avram wearing the suit's helmet with visor up, pointing at a full Moon; a drumstick falling past his boots; Vera looking up from her tablet.
- **p11** (historical): a farmhouse garden in 1666 England; NEWTON at about 23 (long brown hair, no wig, shirt and waistcoat) sitting under an apple tree deep in thought over papers; a chatty neighbour in a straw hat leans on the wooden fence holding a basket of apples, mid-sentence; one apple falling from a branch.
- **p12** (lab): a large cyan hologram: Earth, the Moon on a curved orbit, a straight dotted line leaving the Moon's position, and a small amber arrow showing the gap between the straight line and the curve; Avram counting on his fingers; Vera pointing at the gap.
- **p13** (historical): a scene in the style of a hand-coloured 17th-century engraving come alive, soft cyan glow: a small round Earth with one impossibly tall mountain; a cannon on its peak fires balls along several curves, the short ones landing nearby, the longest one curving all the way around the globe; stars around.
- **p14** (lab): several cyan hologram orbit paths around a small Earth: a short arc that hits the ground, a perfect circle, and a long ellipse; behind them, faintly, a Sun with an ellipse; Avram tracing the ellipse with his finger; Vera nodding.
- **p15** (historical): a split scene with a vertical divide: on the left a French astronomer in 1840s dress with dark hair at a Paris desk by lamplight; on the right a young English mathematician with fair hair at a Cambridge desk; both covered in pages of calculations and a star chart.
- **p16** (historical): a large 1840s brass refracting telescope in an observatory dome at night; one astronomer looking up from the eyepiece in astonishment, another holding a star chart; a faint small blue dot visible through the dome slit.
- **p17** (lab): the suit's helmet in close-up, its visor projecting glowing cyan orbit paths around the Earth and the Moon; Avram holding a drumstick up beside the real Moon in the sky; Vera with her tablet and a rare small half-smile.

### III.2 TOY: "Newton's Mountain" (`toys.js`, root `#mount-root`)
Toy `<h2>`: **Toy: Newton's Mountain**. Lead: *A cannon on top of a mountain sticking 300 km out of the Earth (Newton's mountain was imaginary too). Set the speed, fire sideways, watch the shot. Eight launches for the first two missions. Then find a planet nobody can see.*
**Physics.** Earth radius 6,371 km; launch point r0 = 6,671 km; `GM = 398,600 km³/s²`. Horizontal launch speed v (slider 0.00–11.00 km/s, 0.05 steps, ◀ ▶). Integrate with velocity Verlet, dt = 10 s simulated, drawn at 60x speed up to two orbits. Orbit elements for scoring: `ε = v²/2 − GM/r0`, `a = −GM/(2ε)`, `e = |r0·v²/GM − 1|` (horizontal launch). Ground hit if r < 6,371 km.
Reference: circular `√(GM/r0) = 7.73 km/s`; escape `10.93 km/s`; for apogee 13,000 km, `v = √(2GM·ra/(r0(ra + r0))) = 8.89 km/s`.
- **M1 "Skim the Peaks".** Pass when the orbit is nearly circular: `e ≤ 0.02` (v between about 7.65 and 7.80). Below circular the shot loops low and hits the ground if v < ~7.6 (perigee below the surface).
- **M2 "Ellipse on Order".** Target ring at apogee 13,000 km (drawn as a dashed ring with a gate). Pass if apogee within ±300 km (v ≈ 8.83–8.94).
- Launch budget: 8 for M1 + M2 together; at 0, "Mountain crew reloads" (budget resets, star lost).
- **M3 "Paper Planet".** A screen shows a planet's measured position error over 40 years (the "drift curve": ahead of schedule, then behind), drawn as dots. The player drags a ghost planet around an outer orbit ring (angle) and sets its mass (slider 0.5–3× a reference). The toy's model of the drift (a simplification for the toy; state it in the code comment): `drift(t) = k·m·sin(2π·t/Tsyn + θx)` with `Tsyn = 30 yr` (time between line-ups), `k` fixed; truth `m = 1.7, θx = 140°`. A live line shows the player's drift; pass when RMS error ≤ 12% of the curve's amplitude. Unlimited tries (the tension here is the fit, not a budget). Then `POINT TELESCOPE` reveals the planet at the true spot.
**Win** = M1 + M2 + M3 (sets `subs[2]`). Stars: 1 + (M1+M2 in ≤ 5 launches) + (M3 within 6% RMS).
**Text.** Readout `LAUNCHES LEFT {n} · SPEED {v} km/s`. Crash `Landed {d} km downrange. Faster.` · M1 pass `Circular. The ground falls away exactly as fast as the shot falls. You built a satellite in 1687.` · M1 too fast `That's an ellipse: too fast for a circle. Ease off.` · M2 pass `Apogee {r} km. Ordered and delivered.` · escape (v ≥ 10.93) `It's not coming back. That's escape speed. Mission failed, technically.` · M3 pass `Planet found on paper. Le Verrier and Adams, 1846. You, just now.` · Win `ORBITAL GUIDANCE Mk I ONLINE.`
**Vera.** First crash: "Faster. The Earth has to curve away before the ball lands." · Escape: "Congratulations. You've lost the cannonball forever." · M3 close: "Your ghost is in the right sky, wrong weight." · Win: "Apple, Moon, cannon, Neptune. Same rule every time."
**SVG (900x600).** Earth disc r = 150 px (scale 150/6371 px per km), mountain as an exaggerated spike; the orbit trail in cyan, dots fading; target ring dashed amber; M3 drift chart below.
**Hook.** `window.PW_MOUNT={fire(v)->{hit,e,apogee}, launches:()=>n, drift(theta,m)->rms, won:()=>bool}`.
**Drummer's tie-in.** *Spin a stick on your finger: let go and it flies off in a straight line. Your grip was the "gravity". An orbit is a grip that never lets go.*

### III.2 FIELD TEST: "Ghost Mass" (CASE FILE) · optional
**Scenario.** *A probe flew through an empty-looking patch of space and its path bent. Its accelerometer logged two readings. Something dark is out there. Place it, weigh it, and then predict what the next probe will feel.*
**One level up.** The toy fired shots around a mass you could see. Here you invert it: from pulls (direction and size) find where the mass is and how big, using the inverse square.
**Truth.** Hidden mass at X. Reading 1 at P1, 1,000 km from X: 2.0 mm/s², arrow pointing to X. Reading 2 at P2, 2,000 km from X: 0.50 mm/s². Mass from `GM = a·r² = 0.002 × (10⁶)² = 2×10⁹ m³/s²` → `M = GM/G = 3.0×10¹⁹ kg` (G = 6.67×10⁻¹¹; BONUS DATA).
**Inputs.** (1) Drag a marker to place X (the two arrows extend as dashed lines when tapped, so the crossing is findable). (2) A mass dial on a log scale 10¹⁸–10²¹ kg. (3) Predict reading 3 at P3 (1,500 km from the true X): a slider 0.1–3.0 mm/s². Truth `2.0 × (1000/1500)² = 0.89`.
**Stars.** ★ X within 50 km · ★ mass within ±10% · ★ reading 3 within ±8%. Save `best(3,'ft',2,s)`.
**Text.** `Hidden mass placed {d} km from the truth. Mass {m}. Reading 3 predicted {a}, measured {t}.` Verdicts `Found it. Dark rock, 30 million billion tonnes.` / `The arrows cross somewhere else.` / `Twice as far, a quarter of the pull: check the mass.`
**Vera.** "Two arrows, one crossing. Then the size of the pull tells you the weight." · 3 stars: "That's how Neptune was found. And, much later, a lot of things nobody can see."

### III.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.2 · The Apple Question</h2>
<div class="patch">
 <div class="pn"><h3>v3.2 — UNIVERSAL GRAVITY</h3><ul>
  <li><span class="tag note">LEGEND</span>The apple: maybe he watched one fall. On his head: no source.</li>
  <li><span class="tag new">NEW FEATURE</span>The Moon falls toward Earth all the time and keeps missing. Its pull (about 0.27 cm/s²) vs ground level (981 cm/s²): about 3,600 = 60², and the Moon is about 60 Earth-radii away.</li>
  <li><span class="tag new">NEW FEATURE</span>Every mass pulls every other mass; the pull weakens with the square of the distance.</li>
  <li><span class="tag new">NEW FEATURE</span>Newton's mountain: fast enough and the shot never lands. Satellites, on paper, in the 1680s.</li>
  <li><span class="tag fix">FIX</span>Kepler's three laws now derived from one rule. Chapter II known issue "HOW but not WHY": CLOSED.</li></ul></div>
 <div class="pn"><h3>v3.3 — PLANET FOUND ON PAPER (1846)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Le Verrier (France) and Adams (England) predict Neptune from the wobble of Uranus. The telescope confirms.</li>
  <li><span class="tag note">BONUS CORRECTION</span>The book adds that Pluto was found "the same way" in 1930. The search did start from predicted disturbances, but those predictions turned out far too big for Pluto's tiny mass, and Pluto is now a dwarf planet. BONUS, NOT IN THE BOOK.</li>
  <li><span class="tag dep">OPEN CASE</span>Mercury's orbit doesn't quite match Newton's maths. Filed. Assigned: Einstein, Chapter VI.</li>
  <li><span class="tag new">INSTALLED</span>ORBITAL GUIDANCE Mk I: gravity-aware navigation in the helmet. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>III.3: tides, a squashed Earth and an old cold case.</li></ul></div>
</div>
```
Part card: `ORBITAL GUIDANCE Mk I` · online `Orbital Guidance Mk I installed. The suit knows that everything falls, and how to keep missing.` · offline `Skim the peaks, deliver the ellipse and find the paper planet to bring this part online.`

### III.2 LAB ARCHIVE records (unlock `subs[2]`)
```js
 apple:{type:'MYTH BUSTED',title:'The apple',sub:'Chapter III · fruit, a neighbour and the Moon',panels:[
  {img:'../assets/art/ch3/p11.jpg',alt:'Newton under an apple tree with a chatty neighbour at the fence',stamp:'UNSURE',lines:[
   ['n','MYTH BUSTED. WOOLSTHORPE, 1666.'],
   ['v','The story: an apple falls, Newton has the idea of gravity. Gamow tells it with a comic poem he translated from Russian, about a neighbour who drops by while Newton is working, chats about blossoms and fruit, and finally asks the price of apples by the load.'],
   ['a','Verdict?'],
   ['v','Unsure. He may have seen an apple fall; nothing says it hit him. And the apple isn’t the point: the Moon is. The apple was just the first data point.'],
   ['a','So the neighbour interrupted the most important thought in history to talk about fruit prices.'],
   ['v','Allegedly. Newton showed him out. For once, I side with Newton.']]}]},
 paperplanet:{type:'HOLO-RECORD',title:'Paper Planet',sub:'Chapter III · two pencils, one planet',panels:[
  {img:'../assets/art/ch3/p15.jpg',alt:'Le Verrier in Paris and Adams in Cambridge at their desks',lines:[
   ['n','HOLO-RECORD. 1846.'],
   ['v','Uranus was running ahead of its timetable, then behind. Two mathematicians who didn’t know about each other’s work used Newton’s law to work backwards: what unseen planet, where, would cause exactly that drift?'],
   ['a','And they both got the same spot?'],
   ['v','Close enough that a telescope pointed there found it: Neptune. Gamow calls it a triumph of celestial mechanics.'],
   ['a','Physics as a detective story.'],
   ['v','Physics IS a detective story. Some cases just take longer. See: Mercury.']]}]},
 mercury:{type:'COLD CASE',title:'Mercury’s orbit',sub:'Opened Chapter III · assigned Chapter VI',panels:[
  {img:'../assets/art/ch3/a3.jpg',alt:'A cold-case board in the lab: a hologram of Mercury’s orbit as a loop that slowly turns, petal-like, around the Sun; one red string leads to an empty frame; Avram studies it',lines:[
   ['n','COLD CASE. OPENED: CHAPTER III. STATUS: OPEN.'],
   ['v','Neptune was found because an orbit didn’t match the maths. Mercury’s orbit doesn’t match either: the whole ellipse slowly turns a bit more than Newton’s law and the other planets can explain.'],
   ['a','Another hidden planet?'],
   ['v','People looked. Nothing. The answer is not a planet. It’s gravity itself, done more precisely.'],
   ['a','So Newton is… wrong?'],
   ['v','Newton is almost perfectly right. That “almost” is Chapter VI. ASSIGNED: Einstein. NOTE: we tie these two cases together; the book tells them in separate chapters.']]}]},
```
`R`: `[3,'MYTH BUSTED','The apple','A neighbour, a fruit price and the Moon.','apple',2],` `[3,'HOLO-RECORD','Paper Planet','Neptune, found with pencils in 1846.','paperplanet',2],` `[3,'COLD CASE','Mercury’s orbit','The orbit Newton couldn’t quite explain. Filed for Einstein.','mercury',2],`

### III.2 BUILD PROMPT
1. `chapters/ch3/f2/` with `CH3_F2_STORY`, hooks `PW_MOUNT` and `PW_FT32={place(x,y),mass(kg),predict(a),stars:()=>s}`.
2. Art `p10..p17.jpg`, archive `a3` (+ reuse `p11`, `p15`).
3. Orbit integration in fixed steps independent of frame rate; cap 2 orbits or 30 s of animation; a `SKIP` button.
4. iPad test: 7.75 km/s gives a near-circle and passes M1; 7.4 crashes with the text; 8.9 passes M2; 11 shows escape text; M3 drag and slider update the drift line live without lag (throttle to animation frames); Field Test arrows extend on tap; stars; reload; offline.

---
## III.3 "Gravity's Receipts" (f3) · CORE · Part: GYRO STABILIZER Mk I · patch v3.4 · CLOSES THE CHAPTER I WOBBLE CASE
Header `HOLO-FILE III.3 · TIDES & WOBBLE`. Story `<h2>`: **Case closed: the 26,000-year wobble**. Picker hook: *A cold case from Chapter I, a squashed planet, wolves in Lapland, and the sea doing gravity's paperwork twice a day.*
Sources: notes on precession (Fig. III-4), Earth's shape, Maupertuis, tides (Fig. III-5). Smile: no. Vera's "first visible excitement": the stamp thump (p24), then she pretends it didn't happen.

### III.3 STORY (`chapters/ch3/f3/story.js`)
```js
/* Holo-file III.3 "Gravity's Receipts": STORY. Facts: ch3 notes, precession, Earth's shape, Lapland, tides (paraphrased; Voltaire's couplet is NOT quoted). Art: assets/art/ch3/p18..p25.jpg */
window.CH3_F3_STORY=[
 {img:'../../../assets/art/ch3/p18.jpg',alt:'Avram slaps a dusty glowing case folder onto the lab table; a hologram of Hipparchus’s star globe and a wobbling top float above it; Vera raises an eyebrow',lines:[
  ['n','LAB STATUS: COLD CASE FILE REOPENED. FILED: CHAPTER I.4.'],
  ['a','Remember this? Hipparchus. The sky slowly slides, one full lap every 26,000 years. Nobody could explain it. You said, “filed for Newton”.'],
  ['v','I did say that.'],
  ['a','Well, he’s here. Let’s close it.'],
  ['v','Fine. But you’re doing the detective work. I’m holding the stamp.']]},
 {img:'../../../assets/art/ch3/p19.jpg',alt:'A big cyan hologram of a spinning top leaning over, its axis slowly tracing a circle; next to it the Earth, tilted, its axis tracing the same slow circle against the stars',lines:[
  ['v','Start with a toy. Spin a top and tip it. It doesn’t fall over. Its axis slowly swings round in a circle instead.'],
  ['a','Yeah, tops do that. It’s weird.'],
  ['v','The Earth is a spinning top, tilted. And it isn’t a perfect ball: it bulges around the middle. The Sun pulls on that bulge, trying to straighten the Earth up.'],
  ['a','And instead of straightening up, it does the top thing. The axis circles.'],
  ['v','Once every 26,000 years. Newton worked it out. That’s the wobble.']]},
 {img:'../../../assets/art/ch3/p20.jpg',alt:'An 18th-century French expedition in snowy Lapland: men in fur coats set up a brass surveying instrument on a frozen ridge; wolves watch from the tree line',lines:[
  ['n','1730s. LAPLAND. AN EXPEDITION.'],
  ['v','One problem. Astronomers at the time had measurements saying the Earth was stretched at the poles, like a pumpkin standing up. Newton said it was squashed, wider at the middle.'],
  ['a','So who checked?'],
  ['v','The French sent Maupertuis to Lapland to measure the curve of the Earth near the pole. Gamow mentions many adventures, wolves included.'],
  ['a','And?'],
  ['v','Squashed. Newton was right. A famous writer joked that Maupertuis went to the land of boredom to confirm what Newton knew without leaving his chair.']]},
 {img:'../../../assets/art/ch3/p21.jpg',alt:'Three hologram Earths on the lab table: a perfect sphere, a tall pumpkin shape and a slightly squashed shape; Avram has his hand on the tall one; Vera taps her tablet',lines:[
  ['v','Quick check. Which shape spins?'],
  ['a','The tall one. Pumpkin. The French had measurements.'],
  ['v','Wrong measurements. Ledger: five.'],
  ['a','I was siding with data!'],
  ['v','Bad data. Spin anything soft and it flattens at the poles and bulges at the middle. Like pizza dough.']]},
 {img:'../../../assets/art/ch3/p22.jpg',alt:'An old harbour at low tide: wooden fishing boats lie tilted on the mud; a mallard duck sits on the wet mud beside a boat, waiting; a stone quay with tide marks',lines:[
  ['n','RECEIPT #2: THE TIDES.'],
  ['v','Twice a day the sea comes in and goes out. The Moon is the main reason, the Sun helps.'],
  ['a','The Moon pulls the water up. Got it. But why twice?'],
  ['v','Because the Moon pulls the near water a bit more than the Earth’s middle, and the Earth’s middle a bit more than the far water. Everything gets stretched: a bulge on the near side, and one on the far side.'],
  ['a','And the duck?'],
  ['v','Waiting for the water. Like the boats. Like you will, in the toy.']]},
 {img:'../../../assets/art/ch3/p23.jpg',alt:'A cyan hologram: the Earth with two water bulges, the Moon and Sun lined up on one side making the bulges tall; a second view with the Sun and Moon at a right angle making them small',lines:[
  ['v','When the Sun and the Moon line up, at new moon and full moon, their bulges add: extra-high highs and extra-low lows. Spring tides.'],
  ['a','In spring?'],
  ['v','Twice a month. Nothing to do with the season. When they pull at right angles, at half moon, they fight: small tides. Neap tides.'],
  ['a','And the timing?'],
  ['v','The book says the Earth’s spin gives a daily rhythm. A small correction: because the Moon moves along its orbit too, the full cycle is a bit under 25 hours, so high water comes about 50 minutes later each day. BONUS, NOT IN THE BOOK.']]},
 {img:'../../../assets/art/ch3/p24.jpg',alt:'Vera brings a big holographic stamp down on the glowing case folder with real force; papers jump; Avram flinches back, then grins',lines:[
  ['a','So: Hipparchus saw the wobble. Newton explained it: the Sun pulling on a squashed, spinning Earth. Lapland proved the squash.'],
  ['v','Evidence complete.'],
  ['n','THUMP.'],
  ['a','Whoa. You slammed that.'],
  ['v','I placed it firmly.'],
  ['a','You were excited.'],
  ['v','I was being thorough. Case closed. Moving on.']],stamp:'CASE CLOSED'},
 {img:'../../../assets/art/ch3/p25.jpg',alt:'The suit balances on one boot in the lab bay; a glowing gyroscope ring spins inside its back pack; Avram pokes the suit’s shoulder and it does not tip; Vera holds her tablet',lines:[
  ['n','GYRO STABILIZER Mk I: READY TO INSTALL.'],
  ['a','A spinning wheel in the back pack. Push it, it doesn’t tip. It just turns, slowly.'],
  ['v','Same trick as the top and the Earth. The suit keeps its balance the way the planet keeps its axis.'],
  ['a','Gravity’s receipts. The wobble, the shape, the tides. All paid.'],
  ['v','Your turn. A ship is stuck in a harbour. Get it out without scraping the bottom.']]}
];
```
Image map: p18 L3-q1, p19 L3-q2, p20 H3-q2, p21 L3-q3, p22 H3-q3 (the duck), p23 L3-q4, p24 L4-q1, p25 L4-q2. Archive a1 is H3-q4.
Per-panel prompts:
- **p18** (lab): Avram slapping an old dusty glowing case folder onto the lab table; above it float a cyan hologram of an ancient bronze star globe and a small wobbling top; Vera holding a large holographic rubber stamp at her side, one eyebrow raised.
- **p19** (lab): a big cyan hologram of a spinning top leaning over, a faint ring showing its axis circling; beside it the tilted Earth with a faint bulge at the equator, its axis tracing the same slow circle against a star background; Avram and Vera looking up at it.
- **p20** (historical): 1730s Lapland in deep snow; French explorers in fur coats and tricorn hats set up a brass surveying quadrant on a frozen ridge; sledges and reindeer; a few wolves watching from the dark pine tree line; low winter sun.
- **p21** (lab): three hologram Earths in a row on the lab table: a perfect sphere, a tall stretched pumpkin shape, and a slightly squashed wide shape; Avram with his hand confidently on the tall one; Vera tapping her tablet.
- **p22** (historical): an old stone harbour at low tide in the 1700s; wooden fishing boats lying tilted on the mud; exactly one mallard duck sitting on the wet mud beside a boat; seaweed and tide marks on the stone quay; gulls.
- **p23** (lab): a cyan hologram in two parts: the Earth stretched into two water bulges with the Moon and Sun lined up on one side (tall bulges); and the Earth with the Moon and Sun at a right angle (small bulges); Avram pointing at the second; Vera explaining.
- **p24** (lab): Vera bringing a large holographic rubber stamp down onto the glowing case folder with real force, papers jumping off the table; Avram flinching back then grinning; the stamp face is a plain glowing red shape (no letters).
- **p25** (lab): the suit balancing on one boot in its bay, a glowing gyroscope ring spinning inside its back pack; Avram poking the suit's shoulder; the suit not tipping; Vera with her tablet.

### III.3 TOY: "Harbour Master" (`toys.js`, root `#tide-root`)
Toy `<h2>`: **Toy: Harbour Master**. Lead: *A cargo ship is stuck inside the harbour. It needs deep water to cross the shallow mouth, and the pilot boat only works in three time slots a day. You get one day of tide-gauge readings and a Moon calendar. Pick the day and the minute. Every wrong try costs a day of harbour fees.*
**Tide model (a simplification for the toy; label the numbers "toy model, BONUS").** Height above mean sea level at the mouth, day d (1–14), clock time t in hours:
`h(d,t) = 1.00·cos(2π(t − tL(d))/12.42) + 0.46·cos(2π(t − 12)/12)`, with `tL(d) = 6.0 + 0.84·(d − 1)` hours (lunar high water 50.4 min later each day; the lunar half-day cycle is 12 h 25 min). Day 1 is half moon (neap); full moon (spring) falls on day 8.
**Ship.** Mouth depth at mean sea level 2.5 m; the ship needs 3.8 m of water (draft + safety), so it needs `h ≥ 1.30 m`. Pilot slots: 06:00–08:00, 11:00–13:00, 16:00–18:00.
Reference (computed): days 6–10 have valid times, all in the 11:00–13:00 slot (day 6: 11:00–11:05; day 7: 11:00–12:10; day 8: 11:00–12:50; day 9: 11:40–13:00; day 10: 12:30–13:00). Days 1–5 and 11–14: impossible.
- **Given:** a day-1 gauge strip (hourly readings for day 1, as bars); a 14-day Moon calendar with phase icons; an explore hologram where the player drags the Moon around the Earth and sees the two bulges and the Sun's bulges add or fight (sandbox; no cost).
- **M1 "Pick the Day and Minute".** Day picker 1–14 and a time dial (10-minute steps, 00:00–23:50). `SAIL` → the harbour animates; pass if `h ≥ 1.30` at that time and the time is inside a slot. Fail costs a "fee day" (3 fees allowed for the star; unlimited to pass). The hull scrapes on fail with the actual water level shown.
- **M2 "Best Margin".** After M1, a bonus: pick the time with the most water under the keel among valid choices (day 8 at about 11:55, h ≈ 1.46). Pass if h ≥ 1.42.
- **M3 "Next Time".** On a 30-day calendar strip, mark the next neap tide after day 8 and the next spring tide after that. Truth comes from the model (compute in code: the day the lunar high water lines up with 00:00/12:00 or 06:00/18:00): next neap ≈ day 15.3, next spring ≈ day 22.4 (the toy's rhythm is 14.3 days; the real one is about 14.8, a small toy-model difference). Pass within ±1 day each.
- **Side game "Top and Planet" (unscored).** A spinning top: tilt slider 5–45°, spin slider; precession speed shown proportional to tilt pull ÷ spin (`Ω ∝ 1/spin`). Toggle `EARTH MODE`: the top becomes the Earth, the bulge glows, and a counter runs `ONE LAP = 26,000 YEARS`. Text: `Faster spin, slower wobble. The Earth spins once a day and wobbles once in 26,000 years.` Easter egg: in the harbour, a duck floats up when the water comes in.
**Win** (sets `subs[3]`) = M1 + M2 + M3. Stars: 1 + (M1 with ≤ 1 fee) + (M2 and M3 first try).
**Text.** Readout `DAY {d} · {hh:mm} · WATER AT MOUTH {h} m · NEED 1.30 m`. Scrape `SCRAAAPE. Only {h} m of tide. The ship stays. Fee day.` · Outside slot `Water's fine, but the pilot is having lunch. Pick a slot.` · M1 pass `Out to sea with {margin} m to spare. Sun and Moon lined up for you.` · M3 pass `Spring, neap, spring: twice a month, every month.` · Win `GYRO STABILIZER Mk I ONLINE. Case closed, harbour cleared.`
**Vera.** Neap-day try: "Half moon. Sun and Moon are fighting. Nobody wins, especially not your ship." · First scrape: "The gauge said what time the water peaks on day one. It's later every day." · Win: "You read the Moon to move a ship. Sailors did that for centuries. Without the hologram."
**SVG (900x520).** Top half: harbour side-section (sea, the mouth's sandbar, the ship's hull with keel line, water level live); bottom half: tide curve of the selected day with slot bands shaded and the 1.30 m line dashed. Calendar strip and dials in HTML below.
**Hook.** `window.PW_TIDE={h(d,t), sail(d,minutes)->{ok,h}, mark(neap,spring)->bool, fees:()=>n}`.
**Drummer's tie-in.** *Two drummers, one playing a beat every 12 hours, one every 12 h 25 min. Sometimes they hit together (huge), sometimes they're opposite (weak). That drift is spring and neap tides, and it's also what you hear when two drums are slightly out of tune: a slow wah-wah.*

### III.3 FIELD TEST: "Tide Forensics" (CASE FILE + DEBUG) · optional
**Scenario.** *A harbour office lost its calendar. All you have is a month of daily high-water readings from the gauge, one number per day, no dates, no Moon phases. The new harbour master wants to know when the next really high tide is. One reading was taken during a storm.*
**One level up.** The toy gave you the Moon calendar. Here you reconstruct the Moon's rhythm from the water alone, reject a bad reading, and forecast past the end of the data.
**Data.** Day 1–30: `H(d) = 2.00 + 0.46·cos(4π(d − 3.2)/29.53) + noise` (noise uniform ±0.04 m, fixed seed so the table is stable), plus a storm surge of +0.40 m on day 22. Springs at day 3.2 and 18.0; neaps at 10.6 and 25.4; next spring **day 32.7**.
**Inputs.** The readings plot as bars. (1) Tap bars to place SPRING markers (2) and NEAP markers (2). (2) Tap a bar and `FLAG AS STORM` (one flag). (3) Drag a FORECAST marker on days 30–40 for the next spring.
**Stars.** ★ springs and neaps all within ±1 day · ★ storm day 22 flagged (a wrong flag loses it) · ★ forecast within ±1 day of 32.7. Save `best(3,'ft',3,s)`.
**Text.** `Springs {a}, {b} · Neaps {c}, {d} · Storm: {flag} · Next spring: day {f} (true {t}).` Verdicts `The sea keeps a calendar. You read it.` / `A storm isn't the Moon. Day 22 is weather.` / `Springs come about every 15 days. Count on from the last one.`
**Vera.** Start: "Highs bunch up twice a month. Find the bunches." · Storm unflagged: "If the Moon caused day 22, it would have caused day 21 and 23 too."

### III.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.3 · Gravity's Receipts</h2>
<div class="patch">
 <div class="pn"><h3>v3.4 — NEWTON: THE RECEIPTS</h3><ul>
  <li><span class="tag fix">CASE CLOSED</span>The 26,000-year wobble (filed Chapter I.4, Hipparchus). The Sun pulls on the Earth's bulging middle; a spinning, tilted Earth answers like a top: its axis circles slowly.</li>
  <li><span class="tag fix">FIX</span>Earth's shape: squashed, not pumpkin-shaped. The Lapland expedition (Maupertuis, wolves included) confirms Newton.</li>
  <li><span class="tag new">NEW FEATURE</span>Tides: the Moon (helped by the Sun) stretches the oceans into two bulges. Lined up: spring tides. At right angles: neap tides.</li>
  <li><span class="tag note">BONUS CORRECTION</span>The book links the tide rhythm to the Earth's spin; the full cycle is a bit under 25 hours because the Moon moves too. BONUS, NOT IN THE BOOK.</li>
  <li><span class="tag note">LEDGER</span>Avram 5 (pumpkin Earth). Vera 0. Vera also stamped a case "firmly". Not logged.</li>
  <li><span class="tag new">INSTALLED</span>GYRO STABILIZER Mk I in the back pack. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>III.4 (STRETCH): how deep things go, a garage jack and why wings lift.</li></ul></div>
</div>
```
Part card: `GYRO STABILIZER Mk I` · online `Gyro Stabilizer Mk I installed. Push the suit and it doesn't tip. It just turns, like a planet.` · offline `Get the ship out, find the best margin and call the next tides to bring this part online.`

### III.3 LAB ARCHIVE records (unlock `subs[3]`)
The Chapter I record `wobble` (built) gets a CASE CLOSED follow-up. Do NOT edit its text; add a new record and, in `archive/index.html`, show a small green `CLOSED IN III.3 ›` link on the Chapter I `wobble` card once `ch[3].subs[3]` is true.
```js
 wobbleclosed:{type:'COLD CASE',title:'CASE CLOSED: the 26,000-year wobble',sub:'Opened Chapter I.4 · closed Chapter III.3',panels:[
  {img:'../assets/art/ch1/a6.jpg',alt:'The cold-case board from Chapter I: star charts and a spinning top around an empty glowing frame',lines:[
   ['n','COLD CASE. OPENED: ABOUT 130 BC. CLOSED: 1680s.'],
   ['v','The file so far. Hipparchus compared his star positions with older ones and saw the whole sky had slid. Slowly: one full lap in about 26,000 years. Nobody could say why.'],
   ['a','And the frame in the middle was empty.'],
   ['v','Waiting for a suspect.']]},
  {img:'../assets/art/ch3/p19.jpg',alt:'Hologram of a leaning spinning top and the tilted Earth, both axes tracing slow circles',lines:[
   ['v','The suspect: gravity. The Earth spins and bulges at its middle. The Sun tugs on the bulge. A spinning thing that gets tugged sideways doesn’t fall over; its axis circles. Newton showed the numbers fit.'],
   ['a','And the bulge was proved by guys fighting wolves in Lapland.'],
   ['v','Measuring, mostly. The wolves were a side quest.']]},
  {img:'../assets/art/ch3/p24.jpg',alt:'Vera brings the holographic stamp down hard on the case folder',stamp:'CASE CLOSED',lines:[
   ['n','CASE CLOSED. TIME OPEN: ABOUT 1,800 YEARS.'],
   ['a','Longest case in the archive.'],
   ['v','So far. There’s a Mercury file with Einstein’s name on it.'],
   ['a','You’re going to stamp that one hard too.'],
   ['v','I’ll stamp it appropriately.']]}]},
 lapland:{type:'HOLO-RECORD',title:'The Lapland expedition',sub:'Chapter III · a long trip to measure a curve',panels:[
  {img:'../assets/art/ch3/p20.jpg',alt:'French explorers survey on a snowy ridge in Lapland; wolves watch from the trees',lines:[
   ['n','HOLO-RECORD. LAPLAND, 1730s.'],
   ['v','How do you measure the shape of a planet? Measure how long one degree of the curve is near the pole, and compare with one degree further south. If the Earth is squashed, the northern degree is longer.'],
   ['a','So they walked a degree.'],
   ['v','They surveyed it, in snow, with wolves. Maupertuis came back with a squashed Earth.'],
   ['a','And the famous joke?'],
   ['v','A famous writer said he’d travelled to dreary places to prove what Newton found sitting at home. Gamow prints it in French. Paraphrase: you could have just believed him.']]}]},
```
`R`: `[3,'COLD CASE','CASE CLOSED: the 26,000-year wobble','Hipparchus saw it. Newton explained it. Stamped.','wobbleclosed',3],` `[3,'HOLO-RECORD','The Lapland expedition','Snow, wolves and a squashed Earth.','lapland',3],`

### III.3 BUILD PROMPT
1. `chapters/ch3/f3/` with `CH3_F3_STORY` (p24 `stamp:'CASE CLOSED'` in green), hooks `PW_TIDE` and `PW_FT33={mark(type,day),flag(day),forecast(day),stars:()=>s}`.
2. Art `p18..p25.jpg` (archive reuses `ch1/a6`, `p19`, `p20`, `p24`).
3. Archive: the Chapter I `wobble` card shows `CLOSED IN III.3 ›` (links to `record.html?id=wobbleclosed`) when `ch[3].subs[3]`.
4. iPad test: day 8 at 11:50 passes; day 3 at 12:00 scrapes; 14:00 on day 8 gives the pilot message; M3 calendar taps; the sandbox Moon drags around the Earth; the side-game top precesses; the duck easter egg floats; Field Test bars tappable at 30 bars across a 900-wide SVG (each ≥ 26 px); reload; offline.

---
## III.4 "Pressure Points" (f4) · **STRETCH** · Part: HYDRAULIC BOOSTERS + WINGS Mk I · patches v3.5 to v3.7
Header `HOLO-FILE III.4 · FLUIDS` + amber `STRETCH` chip. Story `<h2>`: **How deep, how high, and why wings work**. Picker hook: *A dart that stops when it's pushed aside its own weight, a jack that lifts a car with one hand, and a breath that sticks a card to a tube.*
Sources: notes "Penetration of projectiles" (Fig. III-6), "Fluid statics and dynamics" (Pascal, Bernoulli, Figs. III-7, III-8). Smile: no. If STRETCH files are cut, this file's Archive record (`armour`) unlocks with III.3 instead.
**Stretch audit v2 (2026-12-11):** complete (story, toy, FT, notes, record, prompts, hook all present; jack, dart and depth numbers re-checked). Added optional **Expert M3 "Hold the Card"** so the Bernoulli half of the lesson has a calculation, not just an unscored demo.

### III.4 STORY (`chapters/ch3/f4/story.js`)
```js
/* Holo-file III.4 "Pressure Points" (STRETCH): STORY. Facts: ch3 notes, penetration, Pascal, Bernoulli (paraphrased). Art: assets/art/ch3/p26..p32.jpg */
window.CH3_F4_STORY=[
 {img:'../../../assets/art/ch3/p26.jpg',alt:'Avram drops a steel rod into a tall glass water tank in the lab; it sinks to a certain depth and stops in the soft gel at the bottom; Vera measures with her tablet',lines:[
  ['n','LAB STATUS: THRUSTERS, GUIDANCE, GYRO ONLINE. LIFTING HEAVY THINGS: STILL BAD.'],
  ['a','Question. If I fire something into water really fast, it goes in forever, right? Faster, deeper.'],
  ['v','Newton says no. Fast things stop at about the same depth whatever their speed.'],
  ['a','That can’t be right.'],
  ['v','It’s in the Principia. The army once asked why bombs from different heights dug in to the same depth. The answer was already in a book from the 1680s.']]},
 {img:'../../../assets/art/ch3/p27.jpg',alt:'An 18th-century warship fires a cannon broadside at sea; a long glowing cyan trail shows a shell’s path stretching across the water toward the horizon',lines:[
  ['n','THE PENETRATION RULE.'],
  ['v','Newton’s idea: a fast object keeps going until it has shoved aside its own weight of whatever it’s flying through. So depth is about its length times how much denser it is than the stuff around it.'],
  ['a','Iron is way denser than air.'],
  ['v','So an iron ball can go thousands of its own lengths through air. A naval shell about five feet long: something like ten miles. In water, divers use long metal arrows, because length is what buys depth.'],
  ['a','Long and heavy wins. Speed just has to be “fast enough”.']]},
 {img:'../../../assets/art/ch3/p28.jpg',alt:'Blaise Pascal, a young French thinker with long dark hair, demonstrates a hydraulic press: a small piston pushed by hand and a big piston lifting a heavy carriage wheel',lines:[
  ['n','FRANCE. BLAISE PASCAL.'],
  ['v','Pascal was nineteen when Newton was born. His rule: push on a trapped liquid and the pressure spreads everywhere in it, equally.'],
  ['a','So I push on a small piston…'],
  ['v','…and the same pressure acts on a big piston. Bigger area, bigger force. A hand pump can lift a carriage. Gamow draws a man in a garage doing exactly that.'],
  ['a','That’s the lever again.'],
  ['v','It is. Small force, long push. Work in equals work out. Chapter I is following you around.']]},
 {img:'../../../assets/art/ch3/p29.jpg',alt:'Daniel Bernoulli in an 18th-century Swiss study examines a glass pipe that narrows in the middle, with thin glass tubes showing lower water levels at the narrow part',lines:[
  ['n','SWITZERLAND. DANIEL BERNOULLI.'],
  ['v','Bernoulli found something that feels backwards. Water flowing through a pipe speeds up where the pipe narrows. And right there, its pressure drops.'],
  ['a','Squeeze it and the pressure goes down? That’s wrong.'],
  ['v','Think about it: to speed water up going into the narrow part, the wide part has to push harder. So the narrow, fast part has lower pressure. Faster flow, lower pressure.']]},
 {img:'../../../assets/art/ch3/p30.jpg',alt:'Avram blows hard through a short glass tube against a small cardboard disc held loosely in place by a pin; the disc sticks to the tube instead of flying off; Vera watches with folded arms',lines:[
  ['v','The book’s demo: a tube, a cardboard disc, a pin through the disc to keep it centred. Blow through the tube at the disc.'],
  ['a','Easy. It flies off.'],
  ['a','…It’s stuck. The harder I blow, the tighter it sticks.'],
  ['v','Air rushes fast through the thin gap, so its pressure drops. The still air on the other side pushes the disc in.'],
  ['a','I’m blowing it on, not off. Physics is trolling me.']]},
 {img:'../../../assets/art/ch3/p31.jpg',alt:'A big cyan hologram of an airplane wing cross-section with air streaming faster over the curved top, arrows showing lift pushing up',lines:[
  ['v','Same idea on a wing. The wing’s shape makes air go faster over the top. Faster on top, lower pressure on top. The air underneath pushes it up.'],
  ['a','So planes are just a very large cardboard disc.'],
  ['v','Roughly. The full story of lift has more parts, but the book’s point is right: faster flow, lower pressure.'],
  ['a','Then the suit needs wings.'],
  ['v','Small ones. You’re not a plane. You’re a drummer in a tin can.']]},
 {img:'../../../assets/art/ch3/p32.jpg',alt:'The suit in its bay with slim fold-out wing fins on its back pack and hydraulic pistons glowing at the knees and elbows; Avram lifts the front of a small car with one gauntlet; Vera unimpressed',lines:[
  ['n','HYDRAULIC BOOSTERS + WINGS Mk I: READY TO INSTALL.'],
  ['a','Hydraulic knees, hydraulic elbows, fold-out fins. I can lift a car.'],
  ['v','You can lift a car slowly. The pump trades force for distance. You pay in strokes.'],
  ['a','Worth it.'],
  ['v','Prove it in the garage. You get thirty seconds.']]}
];
```
Image map: p26 L4-q3, p27 H4-q1, p28 H4-q2, p29 H4-q3, p30 L4-q4, p31 L5-q1, p32 L5-q2.
Per-panel prompts:
- **p26** (lab): a tall glass tank of water in the lab with a soft gel layer at the bottom; Avram letting go of a short steel rod above it, a second rod already stopped partway down; Vera measuring with her tablet held against the glass.
- **p27** (historical): an 18th-century wooden warship at sea firing a cannon broadside in white smoke; one long faint glowing cyan trail shows a shell's path stretching far across the water to the horizon; no people hurt, no other ships hit.
- **p28** (historical): mid-1600s France; BLAISE PASCAL, a young thin man with long dark hair and a white collar, demonstrating a wooden-and-brass hydraulic press: one hand pushing a small piston, a big piston lifting a heavy carriage wheel; onlookers impressed.
- **p29** (historical): an 18th-century Swiss study; DANIEL BERNOULLI, powdered wig, blue coat, examining a horizontal glass pipe that narrows in the middle with water flowing through it, three thin vertical glass tubes on top showing the water lower above the narrow part.
- **p30** (lab): Avram blowing hard through a short glass tube against a small cardboard disc with a pin through its middle; the disc pressed tight against the tube instead of flying off; Avram's cheeks puffed and eyes wide; Vera with folded arms.
- **p31** (lab): a big cyan hologram of an airplane wing cross-section, air streamlines bunching and speeding over the curved top, amber arrows pushing up from underneath; Avram mimicking a wing with his hand; Vera explaining.
- **p32** (lab): the suit in its bay with two slim fold-out wing fins on its back pack and glowing hydraulic pistons at the knees and elbows; Avram, wearing one gauntlet, lifting the front of a small boxy lab buggy (no brand, no logo); Vera unimpressed with her tablet.

### III.4 TOY: "Garage Jack" (`toys.js`, root `#jack-root`)
Toy `<h2>`: **Toy: Garage Jack**. Lead: *A 2-tonne wreck has to come up 15 cm in 30 seconds so the tow arm fits under it. You pump by hand: max 300 N of push, 40 cm of hand travel, one stroke a second. Choose the pump lever and the piston sizes. Then the boss changes the order.*
**Physics.** Weight `W = 2000 × 9.81 = 19,620 N`. Lever ratio L ∈ {2, 4, 6, 8} (hand travel 0.40 m → pump piston travel 0.40/L). Piston area ratio N ∈ {5, 10, 16, 20, 40}. Hand force needed `F = W/(N·L)`; must be ≤ 300 N, so `N·L ≥ 65.4`. Rise per stroke `0.40/(N·L)` m; 30 strokes must give ≥ 0.15 m, so `N·L ≤ 80`. Valid: (N 10, L 8), (N 20, L 4), (N 40, L 2), all exactly 80. Hand work per stroke ≤ 300 × 0.40 = 120 J.
- **M1 "Lift It".** Choose L and N (two tap-selectors), then `PUMP` (hold to pump: the toy pumps one stroke per second, with the hand force gauge). Fail states: `TOO HEAVY` (F > 300: the hand can't push the handle down) or `TIME'S UP` at 30 s with the rise shown. Tries: 4 for the star.
- **M2 "New Order".** The boss: "Make it 30 cm, same 30 seconds." The player may try any combination (all fail: needs `N·L ≤ 40` and `≥ 65.4`). A `THIS CAN'T WORK` button opens a form: "What do you need?" with a time slider 30–120 s. Pass if the requested time is 50–55 s (work needed `19,620 × 0.30 = 5,886 J`; at 120 J per stroke that's 49.05 strokes → 50 s). Pressing `THIS CAN'T WORK` before trying at least two combinations shows Vera's line and doesn't count.
- **Side demo "Blow Card" (unscored).** Blow-strength slider; the disc's gap closes; a pressure readout in the gap drops as the airflow speeds up (`p_gap = p0 − ½ρv²`, ρ = 1.2 kg/m³).
- **M3 EXPERT "Hold the Card" (optional; BONUS, NOT IN THE BOOK; toy model).** The blow-card demo becomes a puzzle. A disc hangs under a tube and sticks when the pressure drop times its face area beats its weight: `½ρv² × A ≥ m·g` (toy: the drop acts over the whole face; the real trick is messier). The player sets the blow speed (slider 0–25 m/s, readout `ΔP` in Pa) and must find the **gentlest** blow that holds, with 3 tries per disc, no formula shown.
  | Disc | Mass | Face area | Needs ΔP | Needs speed | Pass window |
  |---|---|---|---|---|---|
  | A | 10 g | 20 cm² | 49 Pa | **9.0 m/s** | 9.0–10.0 |
  | B | 20 g | 20 cm² | 98 Pa | **12.8 m/s** | 12.8–13.8 |
  | C | 20 g | 10 cm² | 196 Pa | **18.1 m/s** | 18.1–19.1 |
  Disc C is the trap: half the area needs double the pressure drop, so about 1.4 times the speed. Below the window the disc falls (`It drops. Not enough suction.`); above it, `Holds, but you're blowing harder than you need.` and the try does not count.
  **Expert stars (ring on the card, `ch[3].ex[4]`):** ✦ A and B; ✦✦ all three. Vera: "Same weight, half the area. The card doesn't care about your lungs." Win line `Hold the Card done: faster air, lower pressure. Bernoulli, with a stopwatch.` Store: optional `ch[3].ex[4]=true` (never gates `subs`, `chapterDone` or archive unlocks).
**Win** (sets `subs[4]`) = M1 + M2. Stars: 1 + (M1 in ≤ 2 tries) + (M2 first request exact: 50 s).
**Text.** Readout `LEVER ×{L} · PISTONS ×{N} · HAND FORCE {F} N / 300 · RISE {r} cm / {target}`. M1 pass `Up 15 cm in {t} s. Small force, lots of strokes: work in = work out.` · too heavy `Your arm can't push {F} N. More leverage.` · time's up `Only {r} cm. Each stroke moves it too little. Less leverage.` · M2 every fail `No combination does it. Count the joules.` · M2 pass `Correct: 5,886 J of lifting, 120 J per stroke. 50 strokes. You didn't need a bigger jack. You needed more time.` · Win `HYDRAULIC BOOSTERS + WINGS Mk I ONLINE.`
**Vera.** Early "can't work": "Try at least two jacks first. Then complain with evidence." · M2 pass: "You argued with your boss using physics and won. Rare." · Win: "Pascal would approve. Bernoulli is still blowing on a card."
**SVG (900x460).** Side section: hand lever (pivot visible), small cylinder, oil pipe, big cylinder under the wreck; force gauge needle; rise ruler with a 15/30 cm mark; timer ring. The fluid fills blue, the piston areas drawn to scale (circle sizes at the side).
**Hook.** `window.PW_JACK={choose(L,N), pump()->{ok,reason,rise,t}, request(seconds)->bool, card(disc,v)->{holds,dp,tooHard}}`.
**Drummer's tie-in.** *A bass-drum pedal with a long beater trades force for speed; a short beater the other way. Same deal as the jack: you can't get more work out than your foot puts in.*

### III.4 FIELD TEST: "Dive Dart" (BUDGET BUILD) · optional
**Scenario.** *Rescue divers need a marker dart that sticks at a set depth in the soft silt of a flooded tunnel. Fired fast enough, it stops when it has pushed aside its own weight of water. You have rods of aluminium, steel and lead, each 0.2, 0.3 or 0.5 m long, all 1 cm thick.*
**One level up.** The story gave the rule in words. Here you choose material and length against a depth window and a mass limit, and the third round changes the water itself.
**Rule.** `depth = length × (rod density ÷ water density)`; densities aluminium 2.7, steel 7.8, lead 11.3 g/cm³ (BONUS DATA); fresh water 1.00, sea water 1.03. Rod mass `ρ × 0.785 cm² × length`.
Table (depth in fresh water / mass): Al 0.54/42 g, 0.81/64 g, 1.35/106 g; steel 1.56/123 g, 2.34/184 g, 3.90/306 g; lead 2.26/177 g, 3.39/266 g, 5.65/444 g.
- Round 1: target 2.2–2.6 m, mass limit 500 g → steel 0.3 or lead 0.2.
- Round 2: target 3.3–3.6 m, mass limit 300 g → lead 0.3 only.
- Round 3: SEA WATER, target 5.3–5.6 m → lead 0.5 gives 5.49 (its fresh-water depth 5.65 would overshoot).
**Inputs.** Pick material and length (tap tiles; mass and length shown, depth NOT shown), `FIRE`. One shot per round for the star; retries allowed.
**Stars.** One per round on the first shot. Save `best(3,'ft',4,s)`.
**Text.** `Stuck at {d} m. Window {a}–{b}.` + `Marker set.` / `Too shallow: denser or longer.` / `Too deep: it's past the silt.` / `Over the mass limit: the launcher won't take it.` Round 3 intro: `Sea water is a little denser. The same dart stops a little sooner.`
**Vera.** "Speed doesn't matter here, as long as it's fast. Length and density do." · 3 stars: "Newton's rule, three darts, zero guesswork."

### III.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.4 · Pressure Points <span class="chip warn">STRETCH</span></h2>
<div class="patch">
 <div class="pn"><h3>v3.5 — NEWTON: HOW DEEP</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A fast object stops when it has pushed aside its own weight of the stuff it's moving through. Depth ≈ its length × (its density ÷ the medium's density), whatever the speed.</li>
  <li><span class="tag note">LORE</span>Iron through air: thousands of lengths. A five-foot naval shell: about ten miles. Divers use long metal arrows. The army asked; the Principia had already answered.</li></ul></div>
 <div class="pn"><h3>v3.6 — PASCAL: PRESSURE EVERYWHERE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Push on a trapped liquid and the pressure spreads equally everywhere. Small piston, big piston, big force.</li>
  <li><span class="tag fix">CALLBACK</span>Work in = work out. The lever from Chapter I, now in oil.</li></ul></div>
 <div class="pn"><h3>v3.7 — BERNOULLI: FAST FLOW, LOW PRESSURE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Where flow speeds up, pressure drops. Blow on a card and it sticks. Wings: lift shipped (the full lift story has more parts).</li>
  <li><span class="tag note">LEDGER</span>Avram 5. Vera 0. (He was wrong about speed and depth, but it was a question, not a claim. Vera allowed it.)</li>
  <li><span class="tag new">INSTALLED</span>HYDRAULIC BOOSTERS + WINGS Mk I. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>III.5: a prism, a rainbow and a telescope with no lens.</li></ul></div>
</div>
```
Part card: `HYDRAULIC BOOSTERS + WINGS Mk I` · online `Boosters and wings installed. The suit lifts a car (slowly) and glides (briefly).` · offline `Lift the wreck and beat the impossible order to bring this part online.`

### III.4 LAB ARCHIVE record (unlock `subs[4]`; if STRETCH is cut, unlock with `subs[3]`)
```js
 armour:{type:'HOLO-RECORD',title:'The armour lab',sub:'Chapter III · why speed stops mattering',panels:[
  {img:'../assets/art/ch3/p27.jpg',alt:'A warship fires; a long glowing trail shows a shell’s path far across the sea',lines:[
   ['n','HOLO-RECORD. NEWTON’S PENETRATION RULE.'],
   ['v','Gamow tells a story: the army noticed that bombs dropped from very different heights dug into the ground to about the same depth, and wondered why.'],
   ['a','Because once it’s fast, it stops when it has shoved aside its own weight of dirt.'],
   ['v','Exactly. More speed just means it gets to that depth faster. Newton had worked it out more than two centuries earlier.'],
   ['a','So the answer was in a library the whole time.'],
   ['v','Most answers are. NOTE: the rule is for fast objects; slow ones stop sooner. The notes also have a water example with a small bullet whose number looks garbled, so we left it out.']]}]},
```
`R`: `[3,'HOLO-RECORD','The armour lab','Why bombs from any height stop at the same depth.','armour',4],`

### III.4 BUILD PROMPT
1. `chapters/ch3/f4/` with `CH3_F4_STORY`, STRETCH chip in header and picker; hooks `PW_JACK` and `PW_FT34={pick(mat,len),fire()->{depth,ok},stars:()=>s}`.
2. Art `p26..p32.jpg`. 3. Store `sub(3,4)` etc.
4. iPad test: hold-to-pump works with a long press (prevent the iOS callout/selection: `-webkit-touch-callout:none; user-select:none`); timer accurate; M2 form; Blow Card slider; Field Test tiles; reload; offline.
5. If cutting STRETCH: remove the f4 card from the picker, remove 4 from `REQ[3]`, change `armour`'s unlock to 3, keep the files in the repo (unlinked).

---
## III.5 "White Light, Hidden Palette" (f5) · CORE · Part: PRISM FILTERS Mk I · patches v3.8 to v3.9
Header `HOLO-FILE III.5 · COLOUR`. Story `<h2>`: **White light is a mix. And lenses are not the villain.** Picker hook: *A 23-year-old buys a prism, splits the Sun, explains the rainbow, blames lenses (wrongly) and builds a telescope out of a mirror.*
Sources: notes "Optics" (Figs. III-9 to III-12, the eye aside, the 1692 fire). Smile: no (tell: she looks away, at the rainbow). **If III.6 is cut, this becomes the chapter finale: use the alternate p40 lines and prompt given below.**

### III.5 STORY (`chapters/ch3/f5/story.js`)
```js
/* Holo-file III.5 "White Light, Hidden Palette": STORY. Facts: ch3 notes, optics (paraphrased; the Opticks passages are NOT quoted). Art: assets/art/ch3/p33..p40.jpg */
window.CH3_F5_STORY=[
 {img:'../../../assets/art/ch3/p33.jpg',alt:'Bright sunlight through the lab window floods the suit’s visor display with white glare; Avram squints and shields his eyes; Vera holds up a small glass prism',lines:[
  ['n','LAB STATUS: VISOR: WHITE-OUT. COLOUR CHANNELS: NONE.'],
  ['a','I can’t see anything. It’s just white.'],
  ['v','Your visor treats light as one thing. It isn’t. Newton showed that at twenty-three, with this.'],
  ['a','A triangle of glass.'],
  ['v','A prism. He bought one at a fair. Watch.']]},
 {img:'../../../assets/art/ch3/p34.jpg',alt:'A darkened 1660s room: sunlight through a small hole in the window shutter passes through a glass prism held by young Newton and spreads into a long band of colours on the far wall',lines:[
  ['n','CAMBRIDGE, 1660s. A HOLE IN THE SHUTTER.'],
  ['v','He darkened his room, let a thin beam of sunlight in through a small hole, and put the prism in its path. On the wall: not a white spot, but a long smear, reddish at one end, bluish at the other.'],
  ['a','So the prism paints the colours onto the light.'],
  ['v','That’s what everyone thought. Ledger: six.'],
  ['a','Come on!'],
  ['v','The colours were in the sunlight all along. The prism just bends each colour by a different amount, so they spread out. Add a lens and you get a clean band: red, orange, yellow, green, blue, violet.']]},
 {img:'../../../assets/art/ch3/p35.jpg',alt:'By candlelight Newton studies a card painted half red and half blue through a lens; on a paper screen the red half is sharp while the blue half is blurred',lines:[
  ['v','Another test: a card, half red, half blue. Through a prism the blue half jumps further. Blue bends more.'],
  ['a','And through a lens?'],
  ['v','He focused the card on a screen. When the red half was sharp, the blue half was blurry, and the other way round. Blue focuses closer than red.'],
  ['a','So a lens can’t focus everything at once.'],
  ['v','That’s what he concluded. Hold that thought. It’s half right.']]},
 {img:'../../../assets/art/ch3/p36.jpg',alt:'A huge cyan hologram raindrop: a white sunbeam enters, reflects once inside the back, and leaves split into colours at slightly different angles; a small rainbow arc in the background; Avram walks around it',lines:[
  ['n','THE RAINBOW. SOLVED.'],
  ['v','Sunlight goes into a raindrop, bounces once off the back, and comes out. Each colour comes out at a slightly different angle. Millions of drops, and your eye picks up red from some and violet from others.'],
  ['a','So the rainbow isn’t in one place. It’s just the angle.'],
  ['v','Exactly. Two bounces inside: the fainter second rainbow, colours flipped. Rings around the Sun or Moon: tiny ice crystals in thin high clouds.'],
  ['a','Every rainbow I’ve seen was physics doing a flex.']]},
 {img:'../../../assets/art/ch3/p37.jpg',alt:'Newton, in his thirties with long brown hair, holds up a small stubby reflecting telescope with a curved mirror at the bottom and a side eyepiece, presenting it to interested gentlemen',lines:[
  ['n','1672. THE MIRROR TELESCOPE.'],
  ['v','Newton decided lenses were simply defective, because every glass must spread colours the same way. So he built a telescope with a curved mirror instead. Mirrors reflect every colour the same.'],
  ['a','Problem solved.'],
  ['v','His telescope worked. His reason was wrong. After he died, others made a lens out of two different kinds of glass whose colour errors cancel.'],
  ['a','So both answers ship.'],
  ['v','Both. And the biggest telescopes are still mirrors.']]},
 {img:'../../../assets/art/ch3/p38.jpg',alt:'An empty study at night: a candle has fallen over on a desk and papers are burning; a doorway shows the dark chapel corridor; no people',lines:[
  ['n','FEBRUARY 1692. A CANDLE.'],
  ['v','The notes say that while Newton was away at chapel, a candle or fire destroyed his papers, reportedly including about twenty years of work on light.'],
  ['a','Twenty years.'],
  ['v','His optics book came out only in 1704, and Gamow says part of the delay was Newton not wanting a fight with Hooke, who had died the year before.'],
  ['a','He waited for his rival to die to publish. That’s… a strategy.']]},
 {img:'../../../assets/art/ch3/p39.jpg',alt:'A cyan hologram of a human eye with three small coloured channels glowing red, green and blue at the back; Avram compares it with a game settings screen showing three colour sliders (no text)',lines:[
  ['v','One more fact. Your eyes have three kinds of colour cells, roughly red, green and blue. Every colour you see is a mix of three signals.'],
  ['a','Three channels. Like a screen.'],
  ['v','And “white” is just the mix of colours in sunlight, because that’s the light we grew up under as a species.'],
  ['a','So white isn’t pure. White is everything.'],
  ['v','Correct.']]},
 {img:'../../../assets/art/ch3/p40.jpg',alt:'The suit’s visor now shows a clean split view in colour bands, with the glare gone; Avram looks out at a rainbow over the city through the lab window; Vera looks at the rainbow too, not at him',lines:[
  ['n','PRISM FILTERS Mk I: READY TO INSTALL.'],
  ['a','Visor can split the light now. No more white-out.'],
  ['v','Colour channels, glare filters, and it knows blue bends more than red.'],
  ['a','You’re looking at the rainbow.'],
  ['v','I’m checking the angle. Forty-two degrees. Fine. Toy.']]}
];
```
Alternate p40 if III.6 is cut (chapter finale; then p40 shows the full Chapter III suit and Vera's rare small half-smile, see prompt alt): lines `['n','PRISM FILTERS Mk I: READY TO INSTALL. CHAPTER III: ONE PART AWAY.'],['a','Thrusters, guidance, gyro, filters. The suit can fly, orbit, balance and see colour.'],['v','Newton did enough. Gamow says so too.'],['a','Is that a smile?'],['v','It’s the rainbow. Reflected. Next: heat.']`.
Image map: p33 L5-q3, p34 H5-q1 (Newton 23), p35 H5-q2, p36 L5-q4, p37 H5-q3 (Newton ~30), p38 H5-q4, p39 L6-q1, p40 L6-q2.
Per-panel prompts:
- **p33** (lab): bright sunlight through the big lab window floods the suit's helmet visor display with white glare; Avram squinting with a hand up; Vera holding up a small triangular glass prism between two fingers.
- **p34** (historical): a darkened 1660s college room; a thin sunbeam through a small round hole in a wooden window shutter; NEWTON at about 23 (long brown hair, no wig, white shirt) holds a glass prism in the beam; on the far wall a long band of rainbow colours, red at one end, violet at the other.
- **p35** (historical): a 1660s room at night lit by a candle; NEWTON examines a card painted half red and half blue through a glass lens on a stand; on a paper screen behind the lens the red half appears sharp and the blue half blurred; black threads wound across the card.
- **p36** (lab): a huge cyan hologram raindrop floating in the lab: a white sunbeam enters the top, reflects once off the inside back, and leaves split into a fan of colours at slightly different angles; a small rainbow arc glowing behind; Avram walking around it in awe.
- **p37** (historical): 1672; NEWTON at about 30 (long brown hair, dark coat) holding up a small stubby reflecting telescope (a short tube with a side eyepiece, curved mirror at the bottom), presenting it to three gentlemen in wigs who lean in with interest.
- **p38** (historical): an empty college study at night: a candle has tipped over on a desk crowded with papers and a small fire is burning the pages; the door is open to a dark corridor; NO people in the scene; calm, not frightening.
- **p39** (lab): a large cyan hologram of a human eye in cross-section with three small colour channels glowing red, green and blue at the back; beside it a floating game-settings panel with three coloured sliders (no text, no numbers); Avram comparing them.
- **p40** (lab): the suit's helmet visor showing a clean view split into soft colour bands, the glare gone; Avram looking out of the lab window at a rainbow over a city skyline; Vera also looking at the rainbow, not at him, no smile.
- **p40 alt (only if III.6 is cut):** the full suit in its bay with back thrusters, gyro ring, fold-out fins and a colour-band visor, plain chest; Avram admiring it; Vera with a rare small half-smile.

### III.5 TOY: "Rebuild the Rainbow" (`toys.js`, root `#prism-root`)
Toy `<h2>`: **Toy: Rebuild the Rainbow**. Lead: *White light in, a band of six colours out. Put masks on bands, then a lens gathers what's left back into one spot. Match the colour on the target card. Three checks per card. Then make a rainbow appear exactly over a tower.*
**Colour model (toy model; the band weights are ours).** Each band adds a fixed linear RGB amount so that all six sum to white: R (0.40, 0, 0), O (0.35, 0.15, 0), Y (0.25, 0.30, 0), G (0, 0.45, 0.05), B (0, 0.10, 0.55), V (0, 0, 0.40). Mixed colour = sum of unmasked bands, displayed normalised by its brightest channel (convert to sRGB with gamma for display). Match if every channel of the normalised mix is within 0.06 of the target.
- **M1 "Three Cards".** Card 1 "pinkish white" = all minus G → (1, 0.55, 0.95). Card 2 "warm yellow" = minus B and V → (1, 0.90, 0.05). Card 3 "ice cyan" = minus R and O → (0.25, 0.85, 1.0). Up to 3 masks on the band; tap a band to mask/unmask; `CHECK` (3 per card for the star; unlimited to pass). The lens can also be slid out: then the band stays spread and the mix spot shows nothing (teaches that recombining needs the lens).
- **M2 "Bow over the Tower".** Side view: the Sun low behind the player (at the horizon), a 100 m tower at x = 0, the camera drone on the ground at distance D (slider 20–300 m, 1 m). Primary bow red at 42°, violet at 40°; secondary red at 50°, violet at 53° (BONUS DATA). Goal A: the RED edge of the primary bow touches the tower top: `D = 100/tan 42° = 111 m` (±4 m). Goal B: the RED edge of the secondary bow touches the top: `D = 100/tan 50° = 84 m` (±4 m). The drone view renders the bow arcs at those angles above the antisolar point.
**Win** (sets `subs[5]`) = M1 (all 3 cards) + M2 (A and B). Stars: 1 + (each card matched within 2 checks) + (M2 both on first try).
**Text.** Readout `CARD {n}/3 · CHECKS {c} · MASKS {m}/3`. Match `Match. That colour was white minus {bands}.` · miss `Close in {channel}. Which band carries the most {channel}?` · no lens `No lens, no mix. The colours are still spread out.` · M2 pass A `Red edge on the tower top: 42°.` B `Second bow at about 50°, colours in reverse order.` · Win `PRISM FILTERS Mk I ONLINE.`
**Vera.** Card 1 first miss: "Pink is white with something missing. What's the most green band?" · M2: "The bow is an angle, not a place. Move yourself, not the tower." · Win: "You took light apart and put it back. Newton charged admission for less."
**SVG (900x480).** Left: shutter hole, beam, prism (triangle), the spread band on a mask rail (6 tap zones ≥ 60 px wide), lens slider, mix spot; right: target card swatch and the mix swatch side by side. M2: ground, tower, drone, bows drawn as arcs.
**Hook.** `window.PW_PRISM={card(n), mask([bands]), lens(bool), check()->{match,mix}, drone(D)->{primary,secondary}}`.
**Drummer's tie-in.** *A drum kit is a prism for rhythm: kick, snare and hats are separate "colours" that your ear blends into one groove. Mute one and the groove changes colour, like masking a band.*

### III.5 FIELD TEST: "Telescope Triage" (DEBUG) · optional
**Scenario.** *The suit's long-range scope shows a bright star with blue and orange fringes. The repair kit has a 10-credit budget. Parts: curved mirror (5), small flat mirror (2), eyepiece (2), crown-glass lens (3), flint-glass lens (3), tube (1).*
**One level up.** The story said lenses spread colours and Newton switched to mirrors. Here you fix it both ways: Newton's mirror route, and the "later patch" two-glass lens that Newton thought impossible, by tuning two lens strengths so their colour errors cancel.
**Model (numbers are BONUS DATA; the two-glass idea is in the book).** Lens power in diopters P = 1/f (m). Colour spread of a lens: `ΔP = P/V`, crown V = 60, flint V = 30. Focus difference red-to-blue `Δf (mm) = 1000·|P1/60 + P2/30| / (P1 + P2)²`. Requirements: total power 1.00 ± 0.05 D (focal length about 1 m) and Δf < 0.5 mm. Solution: crown +2.0 D with flint −1.0 D. Single crown lens of +1.0 D gives Δf ≈ 16.7 mm (the current fringes).
- Route A (mirror): place curved mirror + flat mirror + eyepiece + tube (10 credits): no colour error at all (`Δf = 0`).
- Route B (lens): crown + flint + eyepiece + tube (9 credits); sliders crown 0.5–3.0 D, flint −2.0–0.0 D (0.1 steps).
**Inputs.** Drag parts into the scope bay (budget meter); sliders appear for lenses; `TEST ON STAR` shows the star with fringes scaled to Δf.
**Stars.** ★ fringes gone by either route within budget · ★ route B solved (the "later patch") · ★ both routes, each on its first test. Save `best(3,'ft',5,s)`.
**Text.** `Fringe spread {Δf} mm · focal length {f} mm · {credits}/10 credits.` `Clean star.` / `Still fringed: the flint must cancel the crown's colours, not its power.` / `Over budget.` Route B success: `Two glasses, colour errors cancelled. Newton said impossible. Patch shipped after his death.`
**Vera.** "The flint spreads colours twice as hard. You only need half as much of it." · 3 stars: "Mirror or two lenses. Newton was right about one."

### III.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.5 · White Light, Hidden Palette</h2>
<div class="patch">
 <div class="pn"><h3>v3.8 — OPTICKS: WHITE IS A MIX</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A prism doesn't add colour. Sunlight already contains red to violet; each colour bends by a different amount. Blue bends more than red.</li>
  <li><span class="tag new">NEW FEATURE</span>Rainbow: one bounce inside raindrops, each colour at its own angle. Two bounces: the second bow, reversed. Halos: ice crystals in thin clouds.</li>
  <li><span class="tag note">LORE</span>Your eye has three kinds of colour cells. "White" is the mix of sunlight because that's what we evolved under.</li>
  <li><span class="tag dep">KNOWN BUG</span>"Lenses are defective, every glass spreads colours the same." Wrong. Fixed after the author's death with two kinds of glass.</li></ul></div>
 <div class="pn"><h3>v3.9 — MIRROR TELESCOPE (1672)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A telescope with a curved mirror: no colour fringes. The biggest telescopes are still mirrors.</li>
  <li><span class="tag dep">DATA LOSS</span>1692: a candle or fire reportedly destroys years of optics papers. The book on light ships only in 1704, after Hooke's death.</li>
  <li><span class="tag note">LEDGER</span>Avram 6 (the prism paints colours). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>PRISM FILTERS Mk I in the visor. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>III.6 (STRETCH): coloured rings, a wave war and a crystal that sees double.</li></ul></div>
</div>
```
Part card: `PRISM FILTERS Mk I` · online `Prism Filters Mk I installed. The visor splits light into colours and kills the glare.` · offline `Rebuild three colours and place two rainbows to bring this part online.`

### III.5 LAB ARCHIVE record (unlock `subs[5]`)
```js
 candle:{type:'DELETED SCENE',title:'The candle',sub:'Chapter III · February 1692',panels:[
  {img:'../assets/art/ch3/p38.jpg',alt:'An empty study at night where a tipped candle is burning papers on a desk',lines:[
   ['n','DELETED SCENE. CAMBRIDGE, FEBRUARY 1692.'],
   ['v','The notes say Newton went to chapel and, while he was out, a candle or fire burned papers on his desk, reportedly including about twenty years of work on light.'],
   ['a','No backup?'],
   ['v','No backup. No cloud. Some of it he had to rebuild from memory.'],
   ['a','This is why you told me to push to GitHub.'],
   ['v','This is exactly why. NOTE: the book gives the story briefly; the details vary between biographers, so we say “reportedly”.']]}]},
```
`R`: `[3,'DELETED SCENE','The candle','Twenty years of notes, one candle, no backup.','candle',5],`

### III.5 BUILD PROMPT
1. `chapters/ch3/f5/` with `CH3_F5_STORY`, hooks `PW_PRISM` and `PW_FT35={add(part),lens(crown,flint),test()->{df,f,credits},stars:()=>s}`.
2. Art `p33..p40.jpg` (and `p40-alt.jpg` only if III.6 is cut).
3. iPad test: band taps don't misfire between adjacent bands; colours render correctly in Safari's colour management (use sRGB hex, not CSS `color()`); drone slider; parts drag into the bay with touch; reload; offline.

---
## III.6 "Wave vs Bullet" (f6) · **STRETCH** · Part: ANTI-GLARE COAT + POLARIZER Mk I · patches v3.10 to v3.14 · CHAPTER FINALE
Header `HOLO-FILE III.6 · WAVES` + `STRETCH` chip. Story `<h2>`: **Rings, ripples, two tiny holes and a crystal that sees double**. Picker hook: *Is light a stream of tiny bullets or a wave? Newton bet bullets. A doctor with two pinholes called the bet a century later.*
Sources: notes on Newton's rings (Fig. III-13), the wave explanation (III-14), Huygens (III-15, III-16), Young (III-17), the Iceland crystal (III-18), "Newton's eclipse". **Vera smile: YES (p48, chapter finale).**
**Stretch audit v2 (2026-12-11):** complete and challenging (three rounds with a locked control each, coupled knobs, readability rule). **Bug fixed in the Field Test numbers:** the blue-glint table at 1,450 nm said 76% (true value 26%), and Part C's accepted range 1,145–1,175 nm let blue reach 15% at the low end. Corrected below (verified numerically).

### III.6 STORY (`chapters/ch3/f6/story.js`)
```js
/* Holo-file III.6 "Wave vs Bullet" (STRETCH, chapter finale): STORY. Facts: ch3 notes, rings, Huygens, Young, Iceland crystal, Newton's later life (paraphrased; Huygens and the Charterhouse letter are NOT quoted). Art: assets/art/ch3/p41..p48.jpg */
window.CH3_F6_STORY=[
 {img:'../../../assets/art/ch3/p41.jpg',alt:'Close-up of the suit’s visor where a thin layer under the glass shows rainbow-coloured rings around a bright glint; Avram peers at it cross-eyed; Vera leans in with a magnifier',lines:[
  ['n','LAB STATUS: VISOR: RAINBOW RINGS. CAUSE: UNKNOWN.'],
  ['a','There are rainbow rings on my visor. Like a soap bubble.'],
  ['v','A thin gap of air between two layers of glass. Newton saw exactly this, and measured it beautifully. Then explained it wrong.'],
  ['a','The mirror-telescope guy, wrong twice?'],
  ['v','Wrong in an interesting way. This one started a war about what light IS.']]},
 {img:'../../../assets/art/ch3/p42.jpg',alt:'Newton presses a slightly curved glass lens onto a flat glass plate by a window; concentric coloured rings with a dark centre spot glow between them',lines:[
  ['n','NEWTON’S RINGS.'],
  ['v','Press a gently curved lens onto flat glass. Rings appear around a dark centre. With light of one colour: bright and dark rings, getting closer together as they go out.'],
  ['a','Any pattern?'],
  ['v','A neat one. The bright rings’ sizes go like the square roots of 1, 3, 5, 7; the dark ones like 2, 4, 6. He even worked out the air gap at each ring: a tiny fraction of a thousandth of an inch.'],
  ['a','And his explanation?'],
  ['v','He thought light was made of tiny particles that have “fits”, moods where they’d rather bounce or pass through. He admitted he didn’t know why.']]},
 {img:'../../../assets/art/ch3/p43.jpg',alt:'Christiaan Huygens, a Dutch scientist with a long curly wig, watches ripples spread in perfect circles across a shallow basin of water from a dropped pebble',lines:[
  ['n','THE HAGUE. CHRISTIAAN HUYGENS.'],
  ['v','Huygens, thirteen years older than Newton, said light is a wave, like ripples on water or sound in air. Light beams cross through each other without crashing, which particles would struggle with.'],
  ['a','Waves can do that. Two ripples just pass through.'],
  ['v','And his waves explained bending: if light slows down in glass, the wave front swings round, just like the sine rule says. Particles would need light to go faster in glass. Much later, an experiment showed it’s slower.'],
  ['a','So Huygens wins.'],
  ['v','Not yet. Newton was more famous. The particle side ruled for about a hundred years.']]},
 {img:'../../../assets/art/ch3/p44.jpg',alt:'1800, a darkened room: Thomas Young shines light through two tiny holes in a card onto a screen, which shows a row of bright and dark bands',lines:[
  ['n','1800. THOMAS YOUNG. TWO HOLES.'],
  ['v','Young poked two tiny holes, about a millimetre apart, and let light through them onto a screen a metre away. Instead of two spots: a row of bands, each about half a millimetre wide.'],
  ['a','Bands. From two holes.'],
  ['v','Where the two waves arrive in step, they add: bright. Where one is half a wavelength behind, they cancel: dark. Light plus light can make darkness.'],
  ['a','That’s the rings! The air gap makes two reflections that cancel.'],
  ['v','Exactly. Young and Fresnel in France finished the case. The wave side won after Newton was long dead.']]},
 {img:'../../../assets/art/ch3/p45.jpg',alt:'A clear rhombus-shaped crystal of Iceland spar lies on a page of writing and shows every line doubled; a Danish scholar in a dark coat holds a candle beside it',lines:[
  ['n','1669. A CRYSTAL FROM ICELAND.'],
  ['v','A Danish scholar, Bartholin, found that a clear crystal from Iceland splits a ray in two. Put it on writing and you see every line twice. Turn the crystal and one image stays, the other moves round.'],
  ['a','A crystal that sees double.'],
  ['v','Huygens needed two kinds of waves to explain it. Newton said the light particles must have “sides”, like a rod with a flat edge instead of a round one.'],
  ['a','Sides. That sounds made up.'],
  ['v','It was close, though. In the end: light waves wiggle sideways, not back and forth like sound. Which way they wiggle is what the crystal sorts.']]},
 {img:'../../../assets/art/ch3/p46.jpg',alt:'An elderly Newton in a white wig and rich coat sits at a table in the Royal Mint with stacks of coins and ledgers; a sword of knighthood rests on a cushion nearby',lines:[
  ['n','LONDON. THE MINT.'],
  ['v','Around fifty, Newton left the university for a better income. He turned down a headmaster job in London (the Archive has why) and went to the Royal Mint, first as Warden, later as Master. Knighted in 1705: Sir Isaac.'],
  ['a','So he became rich and famous. And then?'],
  ['v','No big new discoveries in his last quarter century. Biographers argue whether he was too old or had simply used up every idea his era allowed.'],
  ['a','What does Gamow think?'],
  ['v','He did enough.']]},
 {img:'../../../assets/art/ch3/p47.jpg',alt:'In the lab a cyan hologram wave wiggles sideways through a grey translucent block shaped like solid jelly, with planets drifting through it; Avram frowns at it; Vera stands with her arms folded',lines:[
  ['v','One loose end. Waves need something to wave in. Sound needs air. A sideways wave needs something solid-ish to wiggle.'],
  ['a','So space is full of… jelly?'],
  ['v','Physicists called it the ether. Solid enough to carry sideways waves, thin enough that planets fly through it without slowing down.'],
  ['a','That’s impossible.'],
  ['v','It’s a headache. It stays a headache for a long time. Until someone throws it out of the window. Chapter VI.']]},
 {img:'../../../assets/art/ch3/p48.jpg',alt:'The full suit in its bay: thruster pack and fins on the back, a gyro ring glowing, hydraulic joints, and a visor with a faint anti-glare sheen; Avram stands next to it in the same pose; Vera beside him with a rare small half-smile',lines:[
  ['n','ANTI-GLARE COAT + POLARIZER Mk I: READY TO INSTALL. CHAPTER III: ONE PART AWAY.'],
  ['a','Thrusters, guidance, gyro, boosters, wings, filters, anti-glare. The suit flies, orbits, balances, lifts and sees.'],
  ['v','One man, one plague year, and a lot of arguing.'],
  ['a','Ledger check?'],
  ['v','Avram six. Vera zero.'],
  ['a','You’re smiling.'],
  ['v','He did enough. So did you. Next: heat. Bring a sweater.']]}
];
```
Image map: p41 L6-q3, p42 H6-q1 (Newton ~30s), p43 H6-q2 (Huygens), p44 H6-q3 (Young), p45 H6-q4, p46 H4-q4 (Newton ~70), p47 L6-q4, p48 L7-q1.
Per-panel prompts:
- **p41** (lab): close-up of the suit's helmet visor where a thin layer under the glass shows rainbow-coloured concentric rings around a bright glint; Avram peering at it with crossed eyes; Vera leaning in with a small magnifying lens.
- **p42** (historical): a 1660s–70s college room by a window; NEWTON (long brown hair) pressing a slightly curved glass lens onto a flat glass plate on the table; between them glowing concentric coloured rings around a dark central spot.
- **p43** (historical): 1690 The Hague; CHRISTIAAN HUYGENS, a Dutch gentleman with a long dark curly wig and lace collar, watching circular ripples spread across a shallow basin of water from a dropped pebble; drawings of wave circles on papers beside him.
- **p44** (historical): 1800 London; THOMAS YOUNG, a young man in a high-collared coat with short hair, in a darkened room shining a beam of sunlight through a card with two tiny pinholes onto a white screen that shows a row of bright and dark vertical bands.
- **p45** (historical): 1669 Copenhagen; a clear rhombus-shaped crystal of Iceland spar resting on a handwritten page, every line visible twice through it; a Danish scholar with a dark coat and a small beard holding a candle beside it, looking astonished.
- **p46** (historical): 1700s London, the Royal Mint; an elderly NEWTON, about seventy, in a long white wig and rich dark coat, seated at a table with stacks of gold coins, scales and ledgers; a ceremonial sword on a cushion nearby.
- **p47** (lab): a cyan hologram wave wiggling sideways through a large grey translucent block like solid jelly, small planets drifting through it; Avram frowning at it; Vera with arms folded.
- **p48** (lab): the full red-and-silver suit in its bay, plain chest: thruster pack and slim fins on the back, gyro ring glowing, hydraulic joints at knees and elbows, a visor with a faint anti-glare sheen; Avram standing next to it copying its pose; Vera beside him with her tablet and a rare small half-smile.

### III.6 TOY: "Two-Hole Screen" (`toys.js`, root `#young-root`)
Toy `<h2>`: **Toy: Two-Hole Screen**. Lead: *Light through two tiny holes makes bands on a screen. A sensor 3 mm from the centre must sit in darkness, in the middle of a dark band, while the centre stays bright. You control the hole gap, the screen distance and the colour, but each round one of them is locked.*
**Physics.** Intensity on the screen `I(y) = cos²(π·d·y/(λ·L))` (central bright band at y = 0). Band spacing `Δy = λL/d` (book example: λ ≈ 0.58 µm, d = 1 mm, L = 1 m → 0.58 mm). Sensor at y = 3.00 mm reads DARK if `I ≤ 0.05`.
Controls: gap d 0.20–2.00 mm (0.01 mm steps), distance L 0.50–3.00 m (0.01 m steps), colour λ ∈ {red 650, yellow 580, green 530, blue 470, violet 420} nm. Readability rule: the bands must be at least 0.3 mm apart (`Δy ≥ 0.3 mm`) or the screen shows "too fine to see".
- Round 1: colour locked (yellow). Example: d = 1.00 mm, L = 1.48 m (dark band m = 3).
- Round 2: distance locked (1.00 m). Example: yellow with d = 1.06 mm (m = 5), or red with d = 0.98 mm (m = 4).
- Round 3: gap locked (1.00 mm). Examples: blue with L = 1.82 m (m = 3), violet with L = 1.59 m (m = 4), red with L = 1.32 m (m = 3). Any combination with I ≤ 0.05 and Δy ≥ 0.3 mm passes (checked in code, not from a list).
Checks: 3 per round for the star; unlimited to pass. The screen and an intensity graph update live (this toy's challenge is hitting a narrow target with two coupled knobs, not hiding the result), but the sensor reading only updates on `MEASURE`.
**Win** (sets `subs[6]`) = 3 rounds. Stars: 1 + (each round within 2 measures) + (round 3 on the first measure).
**Text.** Readout `ROUND {r} · LOCKED: {thing} · BAND SPACING {Δy} mm · SENSOR {I}%`. Pass `Dark. Two lights, one darkness. Young, 1800.` · bright `Sensor is in a bright band. Shift the pattern by half a band.` · too fine `Bands closer than 0.3 mm: nobody can see that. Bigger distance, smaller gap, or redder light.` · Win `ANTI-GLARE COAT + POLARIZER Mk I ONLINE. Chapter III complete when every file is done.`
**Vera.** Round 1 first bright: "Farther screen, wider bands. Count how many fit in 3 mm." · Round 3: "Gap locked. Colour is now a dial." · Win: "Light cancelled light. Newton would have hated this. Rightly impressed, too."
**SVG (900x480).** Left: lamp, colour filter wheel, card with two holes (gap drawn exaggerated), distance ruler; right: a vertical screen strip with live bands, a sensor bracket at +3 mm, and an intensity curve beside it.
**Hook.** `window.PW_YOUNG={round:()=>r, set({d,L,lambda}), measure()->{I,spacing,ok}}`.
**Drummer's tie-in.** *Two kick drums slightly out of step can cancel in one spot of a room and boom in another. Sound engineers walk around to find the dead spots. That's Young's experiment with your ears.*

### III.6 FIELD TEST: "Null the Glint" (DEBUG) · optional
**Scenario.** *The suit's visor has a thin air gap between two glass layers, and it throws a glint into your eye. You can set the gap thickness (0–1,500 nanometres). Kill the yellow glint. Then predict what blue light does at the same gap. Then find one gap that kills both.*
**One level up.** The toy placed a dark band on a screen. Here the same cancellation happens inside a gap you design, and two colours fight over one setting.
**Model.** Reflected glint for colour λ at gap t: `G = sin²(2π·t/λ)` (dark when the gap is a whole number of half-wavelengths, as in the book's ring explanation).
- Part A: yellow (580 nm) glint ≤ 5%: t = 290, 580, 870, 1160, 1450 nm (±15 nm).
- Part B: at the player's Part A gap, predict the blue (470 nm) glint on a 0–100% dial BEFORE testing. Truth (from the formula at their gap): at 290 nm 45%; at 580 nm 99%; at 870 nm 65%; at 1,160 nm 4%; at 1,450 nm 26%. Pass within ±15 points.
- Part C: one gap where yellow AND blue are both ≤ 10%: around **1,160 nm** (yellow 0%, blue 4%). Accept any gap of 100 nm or more where both glints are ≤ 10%: **1,151–1,189 nm** (best: about 1,165–1,175, both under 3%) or **1,421–1,434 nm** (a gap near 0 nm trivially passes and is excluded).
**Stars.** One per part. Save `best(3,'ft',6,s)`.
**Text.** `Yellow glint {g}% · Blue glint {b}%.` + `Yellow dead.` / `You predicted {p}%, blue shows {b}%.` / `Both dead at {t} nm. Two wavelengths, one gap.`
**Vera.** Part B: "Blue waves are shorter. Same gap, different count of half-waves." · 3 stars: "That's how anti-glare coatings work in real life. BONUS: real coatings use thin solid films, not air."

### III.6 PATCH NOTES
```html
<h2 class="hd">Patch notes · III.6 · Wave vs Bullet <span class="chip warn">STRETCH</span></h2>
<div class="patch">
 <div class="pn"><h3>v3.10 — HUYGENS: LIGHT IS A WAVE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Light spreads as waves; beams cross without crashing; bending happens because light is slower in glass (confirmed much later).</li></ul></div>
 <div class="pn"><h3>v3.11 — NEWTON: LIGHT IS PARTICLES</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Newton's rings measured beautifully: bright ring sizes like √1, √3, √5, √7.</li>
  <li><span class="tag dep">KNOWN BUG</span>Explained by particle "fits". Author admits he isn't sure. Particles win for about a century on reputation.</li></ul></div>
 <div class="pn"><h3>v3.12 — YOUNG: INTERFERENCE (1800)</h3><ul>
  <li><span class="tag fix">FIX</span>Two holes 1 mm apart, a screen 1 m away: bands about half a millimetre wide. Light plus light can make dark. Waves win (with Fresnel), after Newton's death.</li></ul></div>
 <div class="pn"><h3>v3.13 — THE ICELAND CRYSTAL (1669)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A crystal that splits a ray in two. Answer: light waves wiggle sideways.</li>
  <li><span class="tag dep">WONTFIX</span>Sideways waves need a solid-ish medium: the "ether". Too solid for planets, too thin for physics. Deferred to Einstein (v6.x).</li></ul></div>
 <div class="pn"><h3>v3.14 — NEWTON: LATER LIFE</h3><ul>
  <li><span class="tag note">LORE</span>Leaves the university around 50. Turns down a headmaster job. Warden, later Master, of the Mint. Knighted 1705. No big discoveries in his last quarter century. Gamow: he did enough.</li>
  <li><span class="tag note">LEDGER</span>Chapter III final: Avram 6, Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>ANTI-GLARE COAT + POLARIZER Mk I on the visor. Win the toy to bring it online.</li>
  <li><span class="tag note">CHAPTER III</span>When all six files are done: THRUST &amp; FLIGHT, ORBITAL GUIDANCE, LIGHT FILTERS ONLINE.</li>
  <li><span class="tag note">NEXT</span>Chapter IV: heat. What is it, actually?</li></ul></div>
</div>
```
Part card: `ANTI-GLARE COAT + POLARIZER Mk I` · online `Anti-glare coat and polarizer installed. The visor cancels light with light.` · offline `Put the sensor in the dark three times to bring this part online.`
Chapter-done box (when `chapterDone(3)`): **CHAPTER III COMPLETE ✓** — *THRUST & FLIGHT, ORBITAL GUIDANCE, LIGHT FILTERS ONLINE. The suit moves, orbits, balances, lifts and sees in colour. Next: what heat really is. Needs the next part of the book.*

### III.6 LAB ARCHIVE records (unlock `subs[6]`; if STRETCH is cut, unlock with `subs[5]`)
```js
 iceland:{type:'HOLO-RECORD',title:'The Iceland crystal',sub:'Chapter III · three tries at one double image',panels:[
  {img:'../assets/art/ch3/p45.jpg',alt:'An Iceland spar crystal doubling the lines of a handwritten page beside a candle',lines:[
   ['n','HOLO-RECORD. COPENHAGEN, 1669.'],
   ['v','Bartholin finds the double image. Turn the crystal: one image stays still, the other circles it.'],
   ['v','Try one: Huygens. Two kinds of wave inside the crystal, one spreading in spheres and one in squashed spheres. Good maths, but he thought light waves pushed back and forth like sound, so he couldn’t say why there were two.'],
   ['v','Try two: Newton. Light particles have sides, like a rod with a flat face versus a round rod. Turning matters for the flat one.'],
   ['a','Try three?'],
   ['v','Malus, in France, much later: light waves are sideways wiggles, and the crystal sorts them by which way they wiggle. Newton’s “sides” were a clumsy picture of the right idea.']]}]},
 laterlife:{type:'HOLO-RECORD',title:'Newton’s later life',sub:'Chapter III · the Mint years',panels:[
  {img:'../assets/art/ch3/p46.jpg',alt:'Elderly Newton at the Royal Mint among coins and ledgers',lines:[
   ['n','HOLO-RECORD. LONDON, 1690s–1727.'],
   ['v','Around fifty, Newton wanted a better income. He was offered the job of headmaster at a London school and turned it down in a letter. His reasons, roughly: the pay and perks weren’t worth it, and he didn’t love London’s air.'],
   ['a','He rejected a job over air quality.'],
   ['v','Then took a job in London anyway: the Royal Mint. Warden first, later Master. He got rich, was knighted in 1705 and collected honours.'],
   ['a','And physics?'],
   ['v','Nothing big for his last twenty-five years or so. Too old, or out of ideas his era could reach? Biographers disagree. Gamow’s verdict: he did enough.']]}]},
```
`R`: `[3,'HOLO-RECORD','The Iceland crystal','A rock that sees double, and three attempts to explain it.','iceland',6],` `[3,'HOLO-RECORD','Newton’s later life','The Mint, a knighthood and a letter about London air.','laterlife',6],`

### III.6 BUILD PROMPT
1. `chapters/ch3/f6/` with `CH3_F6_STORY`, STRETCH chip, `#chapter-done` box; hooks `PW_YOUNG` and `PW_FT36={gap(nm),predict(pct),test(colour)->g,stars:()=>s}`.
2. Art `p41..p48.jpg`.
3. If STRETCH is cut: hide the card, drop 6 from `REQ[3]`, move `#chapter-done` to f5 and use p40-alt, move `iceland` and `laterlife` to unlock with 5, keep the files unlinked.
4. iPad test: live band rendering stays smooth while dragging sliders (render the screen as a canvas or a 300-stop SVG gradient, not 1,000 rects); MEASURE reading; locked control shows a padlock and ignores input; Field Test dials; chapter-done box after all six; reload; offline.

---
## 6. CHAPTER-LEVEL BUILD PROMPT

### 6.0 Steps
1. **`assets/js/chapters.js`**, Chapter III row:
```js
 {n:3,roman:'III',part:'Thrust & Flight · Orbital Guidance · Light Filters',people:'Newton · Pascal · Huygens · Young',status:'open',icon:'rocket',zone:'boots',subs:6},
```
   (If the hub has no room for the long part name, show `Thrust, Orbits & Light` and keep the three system names on the chapter page.) Status `open` only when this chapter ships; Chapter IV stays locked.
2. **`store.js`**: the `REQ` map from 0.2. Re-run the Chapter I and Chapter II completion checks.
3. **`chapters/ch3/index.html`** (copy Chapter II's picker), title `File III — Newton`, three system badges at the top (Thrust & Flight · Orbital Guidance · Light Filters), SUBS:
```js
const SUBS=[
 {n:1,t:'Three Laws and a Bad Roommate',who:'Newton',q:'The universe’s rulebook, written during a lockdown by a man who cut a door for his cat. And then smaller doors for the kittens.',href:'f1/index.html',img:'../../assets/art/ch3/p5.jpg',state:'play'},
 {n:2,t:'The Apple Question',who:'Newton · Le Verrier · Adams',q:'An apple, maybe. The Moon, definitely. And a planet found with a pencil before anyone saw it.',href:'f2/index.html',img:'../../assets/art/ch3/p13.jpg',state:'play'},
 {n:3,t:'Gravity’s Receipts',who:'Newton · Maupertuis',q:'A cold case from Chapter I, a squashed planet, wolves in Lapland, and the sea doing gravity’s paperwork twice a day.',href:'f3/index.html',img:'../../assets/art/ch3/p20.jpg',state:'play'},
 {n:4,t:'Pressure Points',who:'Newton · Pascal · Bernoulli',q:'A dart that stops when it’s pushed aside its own weight, a jack that lifts a car with one hand, and a breath that sticks a card to a tube.',href:'f4/index.html',img:'../../assets/art/ch3/p28.jpg',state:'play',stretch:true},
 {n:5,t:'White Light, Hidden Palette',who:'Newton',q:'A 23-year-old buys a prism, splits the Sun, explains the rainbow, blames lenses (wrongly) and builds a telescope out of a mirror.',href:'f5/index.html',img:'../../assets/art/ch3/p34.jpg',state:'play'},
 {n:6,t:'Wave vs Bullet',who:'Huygens · Young · Newton',q:'Is light a stream of tiny bullets or a wave? Newton bet bullets. A doctor with two pinholes called the bet a century later.',href:'f6/index.html',img:'../../assets/art/ch3/p44.jpg',state:'play',stretch:true}];
```
   `stretch:true` renders a small amber `STRETCH` chip on the card.
4. **Hub**: check the boots/back zone lights when Chapter III completes; the segment bar counts it.
5. **Archive**: add 11 records to `records.js` (`newtonvs, units, apple, paperplanet, mercury, wobbleclosed, lapland, armour, candle, iceland, laterlife`; the Chapter I `wobble` card gets the `CLOSED IN III.3 ›` link). Replace the old Chapter III placeholder rows in `archive/index.html` ("Newton vs Hooke", "Newton vs Leibniz", "Wave vs particle: Huygens vs Newton") with the 11 rows given per file (their content is folded into `newtonvs` and `iceland`). The unlock rule from Chapter II (6th field) already covers them. **Count: 11 records.**
6. **`sw.js`**: add `chapters/ch3/index.html`, 36 file assets (6 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch3/p1..p48.jpg`, `a1..a3.jpg`; bump `CACHE`.
7. **Headless tests**: one per file via hooks `PW_ICE, PW_MOUNT, PW_TIDE, PW_JACK, PW_PRISM, PW_YOUNG, PW_FT31..36`; assert `chapterDone(3)` after all six, and again with `REQ[3]=[1,2,3,5]`.
8. **Save string**: round-trip test with `ch["3"]` data (nested `toy`/`ft` merge, larger wins).
9. **Commits**: one per file plus one for the shell; push after each file's iPad test.

### 6.1 iPad Safari full-chapter test
T1 hub tile open → File III with 6 cards, STRETCH chips on 4 and 6. T2 four tabs per file, hash restore. T3 no page scroll/zoom during drags; long-press pump (III.4) shows no iOS callout. T4 portrait and landscape at 1024x768 and 834x1194. T5 sounds only after a tap and only if sound is on. T6 finish all six → Chapter III COMPLETE box in f6, hub lit. T7 Archive: 11 Chapter III records open by file; the Chapter I wobble card shows `CLOSED IN III.3 ›`. T8 offline reload of every page. T9 save string round trip. T10 reset clears Chapter III. T11 STRETCH-cut dry run: set `REQ[3]=[1,2,3,5]`, confirm the chapter completes without f4/f6 and the finale box appears in f5 (then revert).

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH3.md` when used)

**Counts: 51 shipped images (48 story panels p1–p48 + 3 archive panels a1–a3), 14 generation calls (7 lab sheets + 7 historical sheets, of which H0 is a Newton model sheet used only as a reference). 10 story images are reused in the Archive (p5, p11, p15, p19, p20, p24, p27, p38, p45, p46), plus Chapter I's `a6`. Optional 52nd image: `p40-alt` (only if the STRETCH files are cut; it uses L7's spare slot). Spare slots: L7-q4 and H0's four (not shipped).**

**LAB HEADER** and **HISTORICAL HEADER**: exactly as Chapter II section 7, with one change to the historical header's setting sentence: "set in 17th- and 18th-century England, France, the Netherlands, Switzerland and Lapland, and 1800 London", and the character sentence: "NEWTON always matches the Newton model reference at the stated age: long brown hair (no wig) when young, a long white wig when old." Lab references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`. Historical references: `docs/style/ref-hist-pythagoras.jpg` (+ `tools/sheets/ch3-H0/newton-model.jpg` from H1 on). Never pass the Avram references to an H sheet. The suit's chest stays plain in every lab prompt; new parts go on the back, boots, joints and visor.

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **H0** (reference only) | Isaac Newton at about 12: thin farm boy, straight brown hair, plain clothes, three-quarter view, neutral background | Newton at about 23: long straight brown hair to the shoulders, no wig, white shirt, dark waistcoat | Newton at about 45: long brown hair beginning to grey, dark coat, serious | Newton at about 70: long white wig, rich dark coat, stern |
| **L1** | p1 | p6 | p8 | p9 |
| **H1** | p2 | p3 | p4 | p5 |
| **H2** | p7 | p11 | p13 | p15 |
| **L2** | p10 | p12 | p14 | p17 (Vera's rare small half-smile) |
| **H3** | p16 | p20 | p22 (exactly one mallard duck) | a1: "three late-17th-century scientists side by side, each frowning toward a fourth figure in shadow at the edge: a thin, sharp-featured Englishman with his own dark hair (Hooke), a German in a huge dark curly wig (Leibniz), and a Dutchman with a long curly wig holding a lens (Huygens); dramatic side light" |
| **L3** | p18 | p19 | p21 | p23 |
| **L4** | p24 | p25 | p26 | p30 |
| **H4** | p27 | p28 | p29 | p46 |
| **L5** | p31 | p32 | p33 | p36 |
| **H5** | p34 | p35 | p37 | p38 (no people; calm) |
| **L6** | p39 | p40 (Vera looking at the rainbow, no smile) | p41 | p47 |
| **H6** | p42 | p43 | p44 | p45 |
| **L7** | p48 (Vera's rare small half-smile) | a2: "Vera at a lab desk arranging glowing cyan blocks like a price list: a tiny feather-light block, a stack of blocks, a lightning-shaped block; Avram holding a small brass gram weight in his palm, curious" | a3: "a cold-case board in the lab: a hologram of a small planet's elliptical orbit that slowly turns around a bright Sun, drawn as several faint rotated copies like petals; one red string leads from it to an empty glowing frame; Avram studying it like a detective" | spare, or p40-alt if III.6 is cut |

Each named panel uses that panel's per-panel prompt from its file section verbatim after "panel one (upper left):" etc. Teen-safety: p27 add "no people hurt, no ships hit, no blood"; p38 add "NO people, calm, not frightening"; p3 add "no blood, no injuries, the scuffle is over". Crops: `python3 tools/crop_sheet.py tools/sheets/ch3-L1/sheet.jpg assets/art/ch3 p1 p6 p8 p9 --w 576`, and so on in table order.

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY CHECKS
- **Paraphrase only.** The Principia definitions and laws, the satellite passage, the apple verse, Flamsteed's description, the Opticks ring passage, Huygens's preface, Voltaire's couplet and the Charterhouse letter are all summarised in our words. No quoted sentence from the book.
- **Corrections applied from SUIT-PLAN 5.1:** Christmas 1642 "old calendar"; tide rhythm "a bit under 25 hours" (BONUS correction, in p23 and v3.4); the Mint as "Warden, later Master" (no age); Opticks "1704" with no age; horsepower given as "a bit under 750 W" with the notes' figure left out; the garbled ½-inch bullet example dropped; Pluto given only as a BONUS correction in v3.3; Newton's age at death left out (notes say 85; he died at 84).
- **BONUS, NOT IN THE BOOK (labelled in the UI):** the rocket equation (III.1 M3); the 50-minute daily tide shift and the toy tide model; the rainbow angles 42°/40°/50°/53°; metal densities; G and the mass in Ghost Mass; the lens dispersion numbers (V = 60/30) in Telescope Triage; "real coatings use solid films"; the mosquito comparison; "later rockets drop empty stages".
- **Simplifications stated in code comments:** M3 "Paper Planet" uses a one-term drift model; Harbour Master uses two cosines; the colour mixer uses our band weights; Two-Hole Screen ignores the single-hole envelope.
- **Editorial link flagged:** the Mercury cold case ties Chapter III's Neptune to Chapter VI's Mercury; the book tells them separately (stated in the record).
- **Teen-safety:** p3 fight shown after the fact; p27 warship shows no harm; p38 fire with no people; "bombs" appear only in the Archive's armour record as Gamow's army example, no detail.
- **Brand check:** no third-party brands or franchise words; Gamow's garage sign, the book's smoking-accessory tube, the foam-material brand and the named observatories are left out; "a small boxy lab buggy (no brand, no logo)" in p32.
- **Ledger:** enters at Avram 3 / Vera 0 → III.1 4 → III.3 5 → III.5 6. Ends Chapter III at **Avram 6, Vera 0** (printed in v3.1, v3.4, v3.7, v3.9, v3.14 and p48).
- **Duck:** p22 (and the harbour toy's easter egg).
- **Vera's smile budget:** II.4, III.2, III.6 → 3 smiles in 10 files. With STRETCH cut: II.4, III.2, III.5-alt → 3 in 8.

## 9. OPEN QUESTIONS (defaults used)
1. Chapter III has 6 files and 3 systems. Show them on the hub as one chapter slot with 6 pips (default), or as 3 separate system tiles?
2. STRETCH III.4 and III.6 are written in full and built by default. Cut them (with the `REQ` switch, the p40-alt finale and moving the Archive unlocks)?
3. The rocket mission (III.1 M3) uses the real rocket equation, labelled BONUS. OK, or keep it qualitative?
4. The Mercury cold case connects two chapters (our editorial link, labelled). OK?
5. Vera's "first visible excitement" is a stamp thump (p24) she denies. Is that the right size for Chapter III, or should it be smaller?
6. Newton's cat-door story is told as Gamow tells it, as a joke. Keep it in the main story (default) or move it to the Archive?

---
END OF CHAPTER III SCRIPT.
