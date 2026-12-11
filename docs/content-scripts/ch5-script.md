# CHAPTER V FULL CONTENT SCRIPT: "The Age of Electricity" (systems 8 Power Systems, 9 Coil Drive, 10 Radio Link)

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter V, via `/workspace/book-notes/ch5-gamow-notes.md` (paraphrase only; Volta's letter, Faraday's letters and Diary entries, the journal editors' note and the "wash bottles" reply are summarised, never quoted). Plan: `SUIT-PLAN.md` section 2, Chapter V (5 sub-lessons). Structure, rules and conventions are identical to `ch3-script.md` and `ch4-script.md`; where this file says "as Chapter III/IV", that text is the spec.
Written 2026-12-11. No images were made, the app was not touched, nothing was pushed.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value | Note |
|---|---|---|
| Systems | 8 **Power Systems** (V.1 Static Buffer, V.2 Power Cell, V.4 Regen Charger), 9 **Coil Drive** (V.3), 10 **Radio Link** (V.5) | hub: one chapter slot, 5 pips |
| STRETCH | None: all five files are CORE. | `REQ[5]=[1,2,3,4,5]` |
| Patch numbering | v5.0 to v5.16 | |
| Field Test | optional stars 0–3 | |
| Vera's smile | **1 of 5 files: V.5 (finale, p43)**. Running total: II.4, III.2, III.6, IV.5, V.5 = **5 smiles in 20 files**. Elsewhere tells only. | |
| Vera's arc (SUIT-PLAN) | The resistor gag: "I'm the resistance. You're welcome." (V.2). Faraday's underdog story gets her serious: her **first personal line**, "Nobody gave him a lab. He washed bottles." (V.4, p31, no smile; she looks away). | |
| The Ledger | Enters at **Avram 9, Vera 0**. +1 V.1 (a neutral scrap can't be pulled: 10), +1 V.4 (a magnet sitting in a coil makes current: 11). Ends at **Avram 11, Vera 0** (Vera's first entry still reserved for Chapter VI). | |
| The duck | **Once**: a small rubber duck floats in Avram's tray of salt water while he builds the coin pile (p15, V.2). | |
| "Overreach" thread | Pythagoras's lyre (Ch I) was overreach #1; Gilbert's magnetic planets #2; Guericke's electric planets #3 (V.1 + archive). | |
| Hand-off | V.5 ends on a radio message that arrives "late": the setup for light's speed and Chapter VI. | |

### 0.1 File map
```
chapters/ch5/index.html                 picker (5 cards)
chapters/ch5/f1..f5/ index.html fN.css fN.js story.js toys.js field.js
assets/art/ch5/p1..p43.jpg  a1..a6.jpg  576 px crops
tools/sheets/ch5-H0 (Faraday model sheet, reference only), ch5-L1..L6, ch5-H1..H7      tools/PROMPTS_CH5.md = section 7
```
### 0.2 Storage: `ch["5"].subs["1".."5"]`, `ch["5"].toy[k]`, `ch["5"].ft[k]` (0–3, Math.max). `store.js` `REQ` gets `5:[1,2,3,4,5]`.
### 0.3 Page shell: as Chapter IV (four tabs, `stamp`, Drummer's tie-in, part card, `#chapter-done` on f5).
### 0.4 Art rules: as Chapter IV. Lab sheets pass both canonical Avram images + swatch + Vera sheet + Avram lab sheet. Historical sheets pass `docs/style/ref-hist-pythagoras.jpg` only, plus `tools/sheets/ch5-H0/faraday-model.jpg` for every sheet with Faraday in it (H5, H6). **H0 = Faraday model sheet** (he appears in 7 panels across 20 years and 3 ages). Maxwell appears twice (p38 as a boy, p39 adult) and was drawn in Chapter IV p32 as an adult: pass a crop of `assets/art/ch4/p32.jpg` as a reference for p39. No text in images (no legible equations, letters or labels); plain chest on the suit. Coil Drive parts sit in the elbow and knee joints and the gloves' grippers; Radio Link in the helmet; Power Cell on the back pack; never on the chest.

---
## V.1 "Sparks & Fluids" (f1) · CORE · Part: STATIC BUFFER Mk I · patches v5.0 to v5.3
Header small line: `HOLO-FILE V.1 · CHARGE`. Story `<h2>`: **Two kinds of spark, one backwards arrow, and the same maths as gravity**. Picker hook: *A static zap reboots the suit. A queen's doctor turns a rock into a tiny Earth, and a man flies a kite into a storm (do not do this).*
Sources: notes "Early Discoveries", "The Law of Electric and Magnetic Forces". Smile: no (tell: she wears rubber-soled boots and points at them). Ledger +1 → **Avram 10**.

### V.1 STORY (`chapters/ch5/f1/story.js`)
```js
/* Holo-file V.1 "Sparks & Fluids": STORY. Facts: ch5 notes, early discoveries + Coulomb (paraphrased). Art: assets/art/ch5/p1..p9.jpg */
window.CH5_F1_STORY=[
 {img:'../../../assets/art/ch5/p1.jpg',alt:'In the lab Avram in socks on a fluffy rug touches the suit’s glove; a small bright spark jumps between his finger and the metal; the suit’s visor lights flicker off; Vera stands nearby in thick rubber-soled boots',lines:[
  ['n','LAB STATUS: SUIT REBOOTING. CAUSE: AVRAM.'],
  ['a','OW. It bit me. And it… turned off?'],
  ['v','You shuffled across a rug in socks and handed the suit a spark. Everything in there runs on electricity, and you just reminded it who’s boss.'],
  ['a','Why don’t YOU get zapped?'],
  ['n','VERA POINTS AT HER BOOTS.'],
  ['v','Chapter V: The Age of Electricity. Three systems: power, motors, radio. Today we learn what that spark was.']]},
 {img:'../../../assets/art/ch5/p2.jpg',alt:'William Gilbert, an Elizabethan physician in a black gown and white ruff, holds a small polished sphere of dark lodestone and moves a tiny compass needle over its surface; candles, globes and books around him',lines:[
  ['n','1600. LONDON. THE QUEEN’S DOCTOR.'],
  ['v','Remember Chapter I: amber rubbed on wool grabs feathers, and Magnes’s rock grabs iron. Two thousand years later, William Gilbert, Queen Elizabeth’s doctor, finally studies it properly.'],
  ['v','He carves a ball out of magnetic rock and walks a tiny compass over it. The needle lines up with the ball’s poles exactly the way real compasses line up on Earth.'],
  ['a','So the Earth is a giant magnet.'],
  ['v','Correct. Then he overreaches: maybe magnetism also steers the planets. It doesn’t. Newton retires that idea fifty years later. Pythagoras’s lyre has company.']]},
 {img:'../../../assets/art/ch5/p3.jpg',alt:'Otto von Guericke, a 17th-century German burgher with a moustache, holds a long wet string stretched across his workshop; at its far end a feather lifts toward it; a pair of large metal hemispheres sits on the floor behind him',lines:[
  ['n','1600s. GERMANY.'],
  ['v','Otto von Guericke, famous for two empty metal half-spheres that two teams of horses couldn’t pull apart, tries to explain the planets with electricity instead. Also wrong. Overreach number three.'],
  ['v','But he finds real things on the way. Two light objects touched by the same rubbed amber push each other away. And the charge can travel along a wet string to a distant spot.'],
  ['a','So electricity moves. Through stuff.'],
  ['v','Through some stuff. Keep that.']]},
 {img:'../../../assets/art/ch5/p4.jpg',alt:'Charles du Fay, an elegant 18th-century French gentleman in a powdered wig, holds a glass rod in one hand and a stick of dark amber in the other; between them two tiny gold-leaf balls on threads, one pulled toward the glass, one pushed away from the amber',lines:[
  ['n','EARLY 1700s. PARIS.'],
  ['v','Du Fay sorts it out: there are two kinds. Rub amber or resin and you get one kind; rub glass and you get the other. He calls them resinous and vitreous.'],
  ['v','Same kinds push apart. Opposite kinds pull together. A normal object holds equal amounts of both, so it’s neutral.']]},
 {img:'../../../assets/art/ch5/p5.jpg',alt:'On a lab bench Avram holds a rubbed plastic rod above scattered scraps of paper, which leap up and cling to it; his mouth is open in surprise; a small cyan hologram beside the rod shows plus and minus signs separating inside one scrap; Vera watches, arms folded',lines:[
  ['a','Okay, so a charged rod pulls on charged stuff. But paper isn’t charged. It shouldn’t move.'],
  ['n','THE PAPER JUMPS.'],
  ['v','LEDGER: AVRAM, TEN. Bring a charged rod near, and inside the paper the opposite kind slides closer and the same kind gets pushed to the far side.'],
  ['v','The near side pulls harder than the far side pushes, because it’s closer. Net result: attraction. That’s induction.'],
  ['a','Double digits. Great.']]},
 {img:'../../../assets/art/ch5/p6.jpg',alt:'A cyan hologram of two old devices floats over the bench: a glass flask with two thin gold leaves hanging from a metal rod, spread apart; and a glass jar wrapped inside and outside in silver foil with a chain coming from its lid; Vera touches the jar’s top and outside with an insulated discharge tool and a fat spark leaps between the prongs; Avram flinches backwards',lines:[
  ['v','Two gadgets of the age. The electroscope: two light leaves hanging from a metal rod. Charge the rod and the leaves get the same kind, so they fly apart. The first one used straws, in 1705.'],
  ['v','And the Leyden jar, from the university in Holland: a glass jar with foil inside and out. Charge piles up on the inside, can’t get through the glass, and waits.'],
  ['n','CRACK.'],
  ['a','Why did you do that?!'],
  ['v','Demonstration. Today’s version is called a capacitor, and the suit is full of them. One of them is your Static Buffer.']]},
 {img:'../../../assets/art/ch5/p7.jpg',alt:'Benjamin Franklin, a stout middle-aged man with long thin grey hair, stands sheltered in a doorway as a dark storm rolls in, holding the dry silk end of a long kite string; the kite flies high in black clouds; a metal key hangs on the string and a glass jar sits at his feet',lines:[
  ['n','1750s. PHILADELPHIA. DO NOT TRY THIS.'],
  ['v','Benjamin Franklin gets into physics at forty. Tiny sparks from rubbed glass bore him. He wants the big ones from the clouds. So he flies a kite into a thunderstorm and charges a Leyden jar with it.'],
  ['a','That is the most dangerous thing in this whole book so far.'],
  ['v','People have died copying it. Lightning carries a gigantic charge. We study it from a distance. That’s an order.'],
  ['v','He also decides there’s only one fluid: too much is positive, too little is negative, and it flows from plus to minus. That’s why circuit arrows go plus to minus today, even though the moving bits in a wire go the other way. Gamow thinks it’s funny. Open case in the Archive.']]},
 {img:'../../../assets/art/ch5/p8.jpg',alt:'Charles-Augustin de Coulomb, a French officer-engineer in an 18th-century coat, peers at a tall glass cylinder containing a light horizontal bar hanging from a fine thread, a small ball at each end; a charged ball on a rod is lowered toward one end; a dial scale rings the top of the case',lines:[
  ['n','1780s. PARIS.'],
  ['v','Coulomb measures the force properly. A light bar hangs on a very thin thread. Bring a charged ball near one end and the bar twists until the thread’s springiness balances the push. Thinner thread, more twist, finer measurements.'],
  ['v','His law: the force is the two charges multiplied, divided by the distance squared. Twice as far, a quarter of the force. Three times as far, a ninth.'],
  ['a','That’s Newton’s gravity.'],
  ['v','Same maths. New force.']]},
 {img:'../../../assets/art/ch5/p9.jpg',alt:'The suit stands in its bay with thin silver grounding strips running down the legs to the boot soles and a small cyan capacitor module glowing on the back pack; Avram, now in rubber-soled sneakers, touches the glove carefully with no spark; Vera nods once',lines:[
  ['n','STATIC BUFFER Mk I: READY TO INSTALL.'],
  ['v','Grounding strips to the boots and a capacitor bank to soak up stray charge. You can shuffle on carpets again.'],
  ['a','And it won’t reboot when I high-five it.'],
  ['v','Toy. Find the force law yourself with a twisting bar and a noisy dial. Then charge an electroscope without touching it.']]}
];
```
Image prompts (sheets L1, H1, H2; section 7):
- **p1** (lab): Avram in socks on a fluffy rug touching the suit's glove; a small bright spark between finger and metal; the visor lights flicker off; Vera nearby in thick rubber-soled boots.
- **p2** (historical): William Gilbert, Elizabethan physician, black gown, white ruff, holding a small polished dark lodestone sphere and moving a tiny compass needle over it; candles, globes, books.
- **p3** (historical): Otto von Guericke, 17th-century German burgher with a moustache, a long wet string stretched across his workshop, a feather lifting toward its far end; large metal hemispheres on the floor behind.
- **p4** (historical): Charles du Fay, elegant 1730s French gentleman in a powdered wig, a glass rod in one hand and a dark amber stick in the other; two tiny gold-leaf balls on threads between, one drawn to the glass, one pushed from the amber.
- **p5** (lab): Avram holding a plastic rod over paper scraps that leap up and cling; mouth open; small cyan hologram of plus and minus signs separating inside a scrap; Vera arms folded.
- **p6** (lab): cyan hologram of a gold-leaf electroscope (leaves spread) and a foil-wrapped Leyden jar with a chain; Vera discharging a real jar with an insulated two-pronged tool, a fat spark between the prongs; Avram flinching backwards.
- **p7** (historical): Benjamin Franklin, stout, long thin grey hair, sheltered in a doorway as a storm rolls in, holding the dry silk end of a kite string; kite high in black clouds, a metal key on the string, a glass jar at his feet. No lightning strike on any person.
- **p8** (historical): Coulomb, French officer-engineer in an 18th-century coat, peering into a tall glass cylinder with a light bar hanging on a fine thread, small balls at its ends; a charged ball on a rod lowered toward one end; a dial scale at the top.
- **p9** (lab): the suit with thin silver grounding strips down the legs to the boot soles and a small cyan capacitor module on the back pack; Avram in rubber-soled sneakers touching the glove carefully, no spark; Vera nodding once.

### V.1 TOY: "Coulomb's Balance" (`toys.js`, root `#coulomb-root`)
Toy `<h2>`: **Toy: Coulomb's Balance**. Lead: *A bar on a hair-thin thread and a charged ball you can move. Three measurements, a twitchy dial and one question: how does the force fall off with distance? Find the law, then predict two twists you never measured. Then charge an electroscope without touching it.*
**Physics.** Twist `θ(d) = 40°·(5/d)^n`, hidden `n = 2`, `d` in cm. Dial noise `N(0, 0.5°)`, shown to 0.1°. Induction state machine for M2: leaves' charge = induced + stored.
**Measurements.** `READINGS LEFT 3`; `RECHARGE` gives 3 more and costs a star condition.
- **M1 "Find the Law".** Distance slider 3–15 cm (0.5). `MEASURE` logs a point (d, θ). Then an exponent slider `n` 0.5–4.0 (0.1) draws the curve `θ = θ₅·(5/d)^n` through the log (θ₅ is fitted automatically). Pass when `n` is within **1.8–2.2**. Lesson: readings close together (e.g. 6, 6.5, 7) can't pin down n; spread ones (3, 7, 15) can, but at 15 cm the twist is only ~4.4° and noise matters.
- **M2 "Predict".** Two blind distances: **4 cm** (answer 62.5°) and **12 cm** (answer 6.9°). Player types predictions; pass within ±10% each. Then the ball moves there and the real twist (with noise) is shown.
- **M3 "Hands-Off Charge".** An electroscope, a charged rod (resinous, −) and a ground tap (your finger). Actions: `ROD NEAR`, `ROD AWAY`, `FINGER ON`, `FINGER OFF`. Goal: leaves stay spread after the rod has gone, with no touching. Correct order: rod near → finger on → finger off → rod away (leaves end up +, i.e. vitreous). Max 6 actions. Removing the rod before the finger lets the charge flow back: leaves collapse; the readout explains why.
**Win** (sets `subs[1]`): M1 + M2 + M3. Stars: 1 + (M1 without RECHARGE) + (both M2 predictions within ±5%).
**On-screen text.** Readout `READINGS LEFT {r} · TWIST {θ}°`. M1 pass `n = {n}. Inverse square: twice as far, a quarter of the force. Same as gravity.`; M1 miss `Your curve misses the points. Try a different n.`. M2 `Predicted {p}° · measured {m}°` / pass `Called it before you measured it. That's a law.`. M3 `Leaves: {state}` / pass `Charged without a touch. The leaves are now the OPPOSITE kind to the rod.` / collapse `Rod gone while you were still grounded: the charge you pulled in walked back out.`. Win `STATIC BUFFER Mk I ONLINE. Sparks have somewhere to go.`
**Vera lines.** M1 bunched readings: "Three points in a huddle can fit any curve. Spread out." · M2 miss: "If it's inverse square, a third of the distance is nine times the force. Not three." · M3 collapse: "Finger off first. Then the rod. Order matters." · Win: "Same maths as gravity, a billion billion times stronger per particle. Respect the spark."
**Difficulty.** Easier: noise 0.25°, M2 ±15%. Harder: noise 1°, distances limited to 6–15 cm.
**SVG (900x420).** Left: tall glass cylinder, a bar on a thread seen from above as it rotates, a dial ring with a needle; a ball on a rod slides along a ruler. Right: log of points and the fitted curve. M3: a glass flask electroscope with two leaves, a rod icon, a finger icon over a ground symbol.
**Hook.** `window.PW_COULOMB={mission:()=>m, measure(d)->θ, setN(n)->{pass}, predict(d,θ)->{pass}, act(name)->{leaves}, readings:()=>r}`.
**Drummer's tie-in.** *Halve the distance between your mic and the snare and the hit gets about four times stronger at the mic. Sound spreading out obeys the same inverse-square rule.* (BONUS, NOT IN THE BOOK.)

### V.1 FIELD TEST: "Levitation Contract" (BUDGET BUILD) · optional
**Scenario.** *A museum wants a floating-ball display: a charged ball fixed in the base, and a charged ball hovering above it, held up by the push alone (inside a clear tube so it can't drift sideways). The test ball weighs 0.020 N and floats at exactly 4.0 cm. The client wants three more balls floating. Set each one's height before you load it, because a wrong height means a smashed ball.*
**One level up.** The toy measured the law. Here the player runs it backwards: from a force they need (the weight) to the distance that gives it, for new loads, with no measuring allowed.
**Physics.** Push `F(d) = 0.020·(4/d)²` N. Hover where `F = W`: `d = 4·√(0.020/W)`. Balls: **0.080 N → 2.0 cm**, **0.005 N → 8.0 cm**, **0.045 N → 2.67 cm**. Tolerance ±0.1 cm (the tube has a soft stop).
**Inputs.** Height slider 1.0–12.0 cm (0.01) per ball; `LOAD`. Then a sandbox (no score): a neutral paper scrap and a "charge separation" slider inside it; at zero separation nothing happens, above a threshold the scrap jumps up (induction, ties to the story).
**Stars.** One ★ per ball hovering on the first load.
**Text.** `Ball {n} ({W} N): set {d} cm. {verdict}` with `Floating. Contract met.` / `Too high: the push is too weak there and it falls.` / `Too low: it's shoved up into the stop.`
**Vera.** Start: "Four times heavier doesn't mean four times closer." · Miss on the 0.005 N ball: "Lighter ball, weaker push needed, further away. How much further?" · 3 stars: "Three floating balls. The museum will charge admission. You won't see any of it."

### V.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · V.1 · Sparks & Fluids</h2>
<div class="patch">
 <div class="pn"><h3>v5.0 — GILBERT: EARTH IS A MAGNET (1600)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A lodestone ball makes compasses behave just like on Earth. Earth = a giant magnet.</li>
  <li><span class="tag dep">ROLLED BACK</span>"Magnetism steers the planets." Gravity does (Newton). Overreach #2, after Pythagoras's lyre. Guericke's electric version: overreach #3.</li></ul></div>
 <div class="pn"><h3>v5.1 — GUERICKE / DU FAY: TWO KINDS</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Charge travels along a wet string. Things charged alike push apart.</li>
  <li><span class="tag new">NEW FEATURE</span>Two kinds: resinous (amber) and vitreous (glass). Like repels, unlike attracts. Neutral = equal amounts.</li>
  <li><span class="tag new">NEW FEATURE</span>Induction: a charged rod pulls even neutral paper by separating its charges.</li>
  <li><span class="tag new">HARDWARE</span>Electroscope (straws, 1705; later gold leaf). Leyden jar: charge stored on foil, blocked by glass. Today: the capacitor.</li></ul></div>
 <div class="pn"><h3>v5.2 — FRANKLIN: ONE FLUID (1750s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Kite in a thunderstorm charges a Leyden jar: lightning is electricity. <b>Never try this.</b></li>
  <li><span class="tag dep">WONTFIX</span>Current drawn flowing plus → minus. The particles that actually move in wires go the other way. Too late to change.</li></ul></div>
 <div class="pn"><h3>v5.3 — COULOMB: INVERSE SQUARE, AGAIN (1780s)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Torsion balance. Force ∝ charge × charge ÷ distance². Magnets follow the same rule.</li>
  <li><span class="tag note">LEDGER</span>Avram 10 (neutral paper can't move). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>STATIC BUFFER Mk I: grounding strips and a capacitor bank. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>V.2: frog legs, a fish that bites with electricity, and the first battery.</li></ul></div>
</div>
```
Part card: `STATIC BUFFER Mk I` · online `Static Buffer Mk I installed. Stray charge goes to ground or into the capacitor bank. Carpets are safe again.` · offline `Find the force law, predict two twists and charge an electroscope hands-off to bring this part online.`

### V.1 LAB ARCHIVE records (unlock `ch[5].subs[1]`)
```js
 cavendish:{type:'DELETED SCENE',title:'The man who weighed the Earth',sub:'Chapter V · the quietest genius in London',panels:[
  {img:'../assets/art/ch5/a1.jpg',alt:'A huge quiet Georgian mansion room at night: a shy, plainly dressed older gentleman in an old-fashioned tricorn hat peers through a small telescope at a large wooden case holding two big lead balls and two small ones on a hanging rod',lines:[
   ['n','DELETED SCENE. CLAPHAM, NEAR LONDON. LATE 1700s.'],
   ['v','Henry Cavendish: son of a lord, very rich, and extremely shy. He barely spoke to anyone, had no interest in music or art, and spent his days running experiments in his own mansion. His outings: walks, and the occasional Royal Society dinner to hear what everyone else was up to.'],
   ['v','He found the electric force law at the same time as Coulomb. He did chemistry as good as the best in France. And he published almost none of it.'],
   ['a','So how do we know?'],
   ['v','After he died, people found about twenty bundles of notes. They were published around a century later. Surprise: one of the greatest experimenters ever.']]},
  {img:'../assets/art/ch5/a1.jpg',alt:'The same room; the small balls on the rod have swung slightly toward the big lead balls',lines:[
   ['v','His most famous trick: Coulomb’s balance, used on gravity. Big lead balls pull very slightly on small ones hanging from a thin thread. Measure the tiny twist and you know how strong gravity is between ordinary objects.'],
   ['a','And then?'],
   ['v','Then you know how heavy the Earth must be to pull you down as hard as it does. He weighed the planet from his living room.'],
   ['v','No unit is named after him. But the most famous physics lab in Cambridge is. You’ll see it again: Maxwell runs it in this chapter, and it keeps turning up. THE CAVENDISH CHAIN starts here.'],
   ['n','FILED.']]}]},
 backwards:{type:'OPEN CASE',title:'Why is current drawn backwards?',sub:'Chapter V · Franklin’s arrow vs the electron',panels:[
  {img:'../assets/art/ch5/a4.jpg',alt:'A cyan hologram of a wire in the lab: a big bright arrow drawn along it from plus to minus, while tiny dots inside the wire drift the opposite way; Avram points from the arrow to the dots, outraged; Vera shrugs',lines:[
   ['n','OPEN CASE. THE ARROW.'],
   ['v','Franklin guessed one fluid, and called “too much” positive. Circuit arrows have pointed from plus to minus ever since.'],
   ['v','In metal wires, the only things that actually move are electrons, and they carry the other kind of charge. So they drift from minus to plus. The arrow is backwards for wires.'],
   ['a','So flip it!'],
   ['v','Gamow’s jokes about why not: the people running particle accelerators would find their protons coming out of the wrong end of the machine, on paper. And in salty water both kinds of charge move, in opposite directions, so no choice is right for everyone.'],
   ['v','Also, Du Fay’s two-fluid idea turned out closer to the truth: there really are positive and negative particles.'],
   ['n','STATUS: WONTFIX. THE ARROW STAYS. KNOW WHICH WAY THE ELECTRONS GO.']]}]},
 overreach:{type:'HOLO-RECORD',title:'A second theory too far',sub:'Chapter V · magnets and sparks try to run the planets',panels:[
  {img:'../assets/art/ch5/p2.jpg',alt:'Gilbert with his lodestone sphere and compass',lines:[
   ['n','HOLO-RECORD. THE OVERREACH FILE.'],
   ['v','Overreach number one, Chapter I: Pythagoras finds that music runs on simple ratios, and decides the whole universe must be a lyre.'],
   ['v','Number two: Gilbert discovers Earth is a magnet, and hopes magnetism moves the planets.'],
   ['a','Number three?']]},
  {img:'../assets/art/ch5/p3.jpg',alt:'Guericke with his wet string and feather',lines:[
   ['v','Guericke tries electricity for the same job. Both lose to Newton’s gravity, which has nothing to do with either.'],
   ['a','So the pattern is: find something cool, then try to make it explain everything.'],
   ['v','It’s the most human mistake in science. It also sometimes works, which is the annoying part. Watch for number four.'],
   ['n','FILED.']]}]},
```
`R` rows: `[5,'DELETED SCENE','The man who weighed the Earth','Cavendish: shy, rich, and a century ahead of his own publications.','cavendish',1],` `[5,'OPEN CASE','Why is current drawn backwards?','Franklin’s arrow vs the electron. Status: WONTFIX.','backwards',1],` `[5,'HOLO-RECORD','A second theory too far','Magnets and sparks try to run the planets.','overreach',1],`
Image prompts: **a1** (historical, sheet H7): a huge quiet Georgian mansion room at night; a shy, plainly dressed older gentleman in an old-fashioned tricorn hat peering through a small telescope at a large wooden case with two big lead balls and two small balls on a hanging rod; candlelight. **a4** (lab, sheet L5): cyan hologram wire with a big bright arrow from a plus end to a minus end while tiny dots inside drift the opposite way; Avram pointing from arrow to dots, outraged; Vera shrugging.

### V.1 BUILD PROMPT
1. `chapters/ch5/index.html` (picker, 5 cards, from `chapters/ch4/index.html`; title `File V — The Age of Electricity`). `chapters/ch5/f1/`: `index.html` (title `Holo-file V.1 — Sparks & Fluids`, back link `◀ File V`), `f1.css`, `f1.js` (`CH5_F1_STORY`, `subs[1]` of chapter 5), `story.js`, `toys.js` (hook `PW_COULOMB`), `field.js` (hook `PW_FT51={set(ball,cm),load(ball)->{ok,state},stars:()=>s}`).
2. Art `assets/art/ch5/p1..p9.jpg`, archive `a1, a4` (+ reuse `p2, p3`).
3. Store: `sub(5,1)`, `best(5,'toy',1,s)`, `best(5,'ft',1,s)`; `store.js` `REQ` gains `5:[1,2,3,4,5]`.
4. iPad test: the bar's rotation animates smoothly; dial readable; exponent slider live-redraws the curve; prediction boxes use `inputmode="decimal"`; M3 action buttons ≥ 44 px with a visible action log; FT slider 0.01 cm precision via ± steppers; stars; reload; offline.

---
## V.2 "Frog Legs & the Pile" (f2) · CORE · Part: POWER CELL Mk I · patches v5.4 to v5.7
Header small line: `HOLO-FILE V.2 · CURRENT`. Story `<h2>`: **A shocking fish, twitching dinner and the first battery ever stacked**. Picker hook: *The suit's battery dies mid-test. To fix it: a fish that zaps, frog legs on a balcony rail, a stack of coins and salty cloth, and two men who tried to steal the credit.*
Sources: notes "A Shock from an Electric Eel", "The Laws of Electric Circuit". Smile: no. Vera's resistor gag lands here. **The duck appears here (p15), its only appearance in Chapter V.** Ledger unchanged (10).

### V.2 STORY (`chapters/ch5/f2/story.js`)
```js
/* Holo-file V.2 "Frog Legs & the Pile": STORY. Facts: ch5 notes, eel + Galvani + Volta + potential + Ohm (paraphrased). Art: assets/art/ch5/p10..p18.jpg */
window.CH5_F2_STORY=[
 {img:'../../../assets/art/ch5/p10.jpg',alt:'Mid-test in the lab, the suit freezes in a half-step with its visor lights dying one by one; Avram inside, helmet open, presses buttons with no effect; Vera at the console reads a flat-line power graph',lines:[
  ['n','LAB STATUS: POWER 0%. SUIT: STATUE MODE.'],
  ['a','It just… stopped. Mid-step. I’m stuck in a lunge.'],
  ['v','The Static Buffer stores sparks. Sparks are one big jolt, then nothing. A suit needs a steady flow: a current. For that, you need a battery.'],
  ['a','So we buy one.'],
  ['v','We build one. The first one ever started with a fish and a frog.']]},
 {img:'../../../assets/art/ch5/p11.jpg',alt:'An 18th-century London laboratory: two bewigged naturalists study a long dark eel-like fish in a shallow wooden tank; one gingerly touches the top of its head with one hand while the other hand is under its belly, and recoils with hair standing up; the other holds a Leyden jar wired to the tank',lines:[
  ['n','MID-1700s. LONDON.'],
  ['v','People in Africa and South America knew a river fish that zaps you. A British ship brings some to London. Scientists find you only get shocked if one hand touches the top of its head and the other touches its underside.'],
  ['a','Like the two foils of a Leyden jar.'],
  ['v','Exactly what they thought. Then the fish charges a Leyden jar. Electric. Official.']]},
 {img:'../../../assets/art/ch5/p12.jpg',alt:'A balcony in 1780s Bologna: a row of small frog legs prepared for cooking hang from copper hooks on an iron balcony railing; one pair twitches as it brushes the iron; Luigi Galvani, a gentle Italian professor in a dark coat, leans over in astonishment',lines:[
  ['n','1780s. BOLOGNA.'],
  ['v','Luigi Galvani studies muscles in frog legs, a local restaurant dish. The story: legs prepared for dinner hang on copper hooks from his iron balcony rail. When they touch the iron, they twitch, as if alive.'],
  ['a','That’s the creepiest dinner in history.'],
  ['v','He tests it properly. His notebook, September 1786: a fork with one iron prong and one copper prong. Touch nerve and muscle, the leg kicks, every time. He decides animals make their own electricity, like the fish.'],
  ['a','Makes sense.'],
  ['v','It’s wrong.']]},
 {img:'../../../assets/art/ch5/p13.jpg',alt:'Alessandro Volta, a tall Italian physicist with curly dark hair in an elegant late-1700s coat, demonstrates a tall column of alternating copper and zinc discs separated by brown cloth pads in a glass stand; wires from top and bottom lead to a small brass instrument; a letter and quill lie on his desk',lines:[
  ['n','1800. COMO, ITALY.'],
  ['v','His friend Alessandro Volta shows the frog is just a detector. The electricity comes from two different metals with salty liquid between them. No animal needed.'],
  ['v','So he stacks it: copper, zinc, salty cloth, copper, zinc, salty cloth. Thirty, forty, sixty layers. Touch the ends and you get a shock, again and again, and it never needs recharging from outside.'],
  ['a','A battery.'],
  ['v','The first one. March 1800, he writes it up and sends it to the Royal Society in London.']]},
 {img:'../../../assets/art/ch5/p14.jpg',alt:'Two London gentlemen in a candlelit office lean together over Volta’s open letter, one sliding it into a desk drawer while the other copies a drawing of the disc stack; their faces are sly',lines:[
  ['n','LONDON. THE LETTER ARRIVES.'],
  ['v','Two men in charge of the Society’s publications, Carlisle and Nicholson, sit on the letter, repeat the experiment and publish it under their own names.'],
  ['a','No way.'],
  ['v','It doesn’t work. Word of Volta’s discovery spreads anyway. They’re remembered as plagiarists, if at all. Volta gets the pile and the unit: the volt.'],
  ['a','Speedrunners who cheated and got banned.']]},
 {img:'../../../assets/art/ch5/p15.jpg',alt:'At a lab bench Avram builds a short stack of coins interleaved with small paper discs, dipping each paper in a tray of salt water in which a small yellow rubber duck floats; a tiny cyan bulb wired to the stack glows faintly; Vera holds a multimeter probe to the stack',lines:[
  ['n','THE BENCH. A TRAY OF SALT WATER. THE DUCK.'],
  ['a','Two kinds of coin, salty paper. Copper, zinc, paper. Done. It’s glowing!'],
  ['v','Barely. Each layer adds a small push. The volt measures that push: the work it takes to move a unit of charge from one end to the other.'],
  ['a','So more layers, more volts, brighter bulb.'],
  ['v','More push, yes. But how much current actually flows depends on what it’s flowing through. That’s Ohm.'],
  ['a','Why is the duck here?'],
  ['v','It’s yours. You tell me.']]},
 {img:'../../../assets/art/ch5/p16.jpg',alt:'A cyan hologram of a pump pushing water through a long pipe packed with glass fibre; beside it a shorter, wider pipe with less fibre gushes far more water; Avram squints at both; Vera stands in front of the long fibre-stuffed pipe with her arms folded',lines:[
  ['v','Picture a pump pushing water through a pipe stuffed with glass fibre. Harder pump, more flow. Wider pipe, more flow. Longer pipe, less flow. More fibre, less flow.'],
  ['a','So the fibre is the enemy.'],
  ['v','The fibre is resistance. It limits the flow so things don’t burn out.'],
  ['v','I’m the resistance. You’re welcome.']]},
 {img:'../../../assets/art/ch5/p17.jpg',alt:'Georg Simon Ohm, a modest German schoolteacher in an 1820s frock coat, works at a classroom bench after hours with several coin-and-disc piles, coils of wire of different thicknesses and a compass-needle galvanometer; a blackboard behind him shows only chalk diagrams of wires',lines:[
  ['n','1820s. COLOGNE. A SCHOOLTEACHER.'],
  ['v','Georg Ohm, a schoolteacher, measures it. He stacks piles in series for different pushes, swaps wires of different metal, length and thickness, and measures current with a needle that the current deflects.'],
  ['v','1827, his law: current equals push divided by resistance. And a wire’s resistance grows with its length and falls with its thickness, depending on the metal.'],
  ['a','So I equals V over R.'],
  ['v','One ohm: one volt pushes one amp. And the opposite of resistance, conductance, got the unit “mho”. Ohm, backwards.'],
  ['a','Physicists made a pun.'],
  ['v','They do that. Don’t encourage them.']]},
 {img:'../../../assets/art/ch5/p18.jpg',alt:'The suit in its bay with a slim silver battery pack of stacked cyan-edged plates now fitted into its back pack, a short thick cable running to the hips; the visor glows steadily; Avram gives a thumbs-up from the console; Vera checks a gauge',lines:[
  ['n','POWER CELL Mk I: READY TO INSTALL.'],
  ['v','Stacked cells on the back pack, short thick cables. More push from more cells, less loss from better wires.'],
  ['a','And no fish.'],
  ['v','No fish. Toy: light a lamp in a current window with limited copper and a limited stack of cells. Then find a mystery coil’s resistance.']]}
];
```
Image prompts (sheets L2, H2, H3; section 7):
- **p10** (lab): the suit frozen mid-step, visor lights dying; Avram inside with the helmet open pressing buttons; Vera at the console reading a flat-line power graph.
- **p11** (historical): 18th-century London lab; two bewigged naturalists with a long dark eel-like fish in a shallow wooden tank; one touching its head and belly and recoiling, hair standing up (comic, unhurt); the other holding a Leyden jar wired to the tank.
- **p12** (historical): 1780s Bologna balcony; small frog legs prepared for cooking on copper hooks on an iron railing, one pair twitching; Luigi Galvani, gentle Italian professor, dark coat, leaning over in astonishment. Not gory: they look like a kitchen ingredient.
- **p13** (historical): Alessandro Volta, tall, curly dark hair, elegant coat, beside a tall column of alternating copper and zinc discs with brown cloth pads in a glass stand; wires to a brass instrument; a letter and quill on the desk.
- **p14** (historical): two London gentlemen in a candlelit office leaning over an open letter, one sliding it into a drawer, the other copying a drawing of a disc stack; sly faces.
- **p15** (lab, THE DUCK): Avram building a short stack of coins and paper discs, dipping paper in a tray of salt water where exactly one small yellow rubber duck floats; a tiny cyan bulb glowing faintly; Vera holding a multimeter probe.
- **p16** (lab): cyan hologram: a pump pushing water through a long pipe packed with glass fibre vs a short wide pipe gushing; Avram squinting; Vera standing in front of the long pipe, arms folded.
- **p17** (historical): Georg Ohm, modest German schoolteacher, 1820s frock coat, at a classroom bench after hours with several disc piles, coils of wire of different thicknesses and a compass-needle galvanometer; blackboard with chalk wire diagrams only.
- **p18** (lab): the suit with a slim silver battery pack of stacked cyan-edged plates in its back pack, short thick cable to the hips; visor glowing steadily; Avram thumbs-up at the console; Vera checking a gauge.

### V.2 TOY: "Build the Pile" (`toys.js`, root `#pile-root`)
Toy `<h2>`: **Toy: Build the Pile**. Lead: *A lamp 5 m away needs between 0.30 and 0.35 A. You have 12 cells and a small spool of copper. Thick wire wastes copper, thin wire wastes push. Then: find a mystery coil's resistance with three readings.*
**Physics.** Each cell 0.75 V with 0.2 Ω inside (BONUS DATA: a copper-zinc-brine cell, typical values; label the chip). Lamp 10 Ω. Wire runs there and back: 10 m. Copper `R = 0.017·L/A` Ω (L in m, A in mm²; BONUS DATA). `I = 0.75n / (0.2n + 10 + R_wire)`. Spool: 5 m·mm² of copper; wire options 0.10, 0.25, 0.50 mm² use 1.0, 2.5, 5.0.
- **M1 "Light the Lamp".** Drag cells onto the stack (1–12) and pick a wire gauge; `CONNECT`. Lamp brightness and an ammeter. Outcomes: 0.10 mm² + 6 cells → 0.349 A ✓ (least copper), 0.25 + 5 → 0.321 ✓, 0.50 + 5 → 0.331 ✓; 0.25 + 6 → 0.379 (`BURNOUT`, lamp blown; replaced, costs nothing but counts). Below 0.30: `DIM`. Pass: any combination in the window. The meter shows copper used.
- **M2 "Ohm's Bench".** A mystery coil (hidden 6.0 Ω) on a big-plate bench pile with negligible internal resistance, 1–12 V in 1 V steps. `READ` gives the current with ±2% noise; **3 readings**. Player sets a resistance dial (0.5–20 Ω, 0.1). Pass within ±5%. Then one prediction: "Rewind the coil with wire twice as long AND twice as thick. New current at 6 V?" Answer unchanged, 1.0 A (±5%).
**Win** (sets `subs[2]`): M1 + M2. Stars: 1 + (M1 with the 0.10 mm² wire) + (M1 with no BURNOUT and M2 resistance within ±2%).
**On-screen text.** Readout `CELLS {n} · {V} V · WIRE {A} mm² · {I} A · COPPER {c}/5`. M1 `DIM: {I} A. More push, or less resistance.` / `BURNOUT: {I} A. The lamp wanted less.` / pass `Lit. {I} A with {c} of 5 copper.`. M2 `{V} V → {I} A` / pass `Resistance {R} Ω. Push over flow. Ohm says hi.` / prediction pass `Twice as long doubles it, twice as thick halves it. Same current.`. Win `POWER CELL Mk I ONLINE. Steady current, no fish.`
**Vera lines.** First BURNOUT: "More isn't better. More is more." · Thick wire win: "Works. Also used the whole spool. Could you do it with a fifth?" · M2 prediction wrong: "Long hurts, thick helps. Both doubled. What's left?" · Win: "You built a power supply out of coins and saltwater rules. Volta would hire you. Carlisle would steal it."
**Difficulty.** Easier: window 0.28–0.36 A. Harder: lamp 5 m further (20 m of wire), spool 4 m·mm².
**SVG (900x420).** Left: a glass stand where cells stack (copper / zinc / brown cloth layers), a counter beside it. Middle: a wire reel with three gauges and a copper gauge bar. Right: a lamp on a post 5 m away (a dashed ruler), an ammeter with a needle. M2: a bench pile dial, coil, galvanometer with a light-spot scale.
**Hook.** `window.PW_PILE={mission:()=>m, cells(n), gauge(A), connect()->{I,state,copper}, bench(V)->I, setR(r)->{pass}, predict(I)->{pass}}`.
**Drummer's tie-in.** *A long, thin cable from your electronic kit's pad to the module loses signal. Short, thick cables lose less. Same Ohm, quieter stakes.* (BONUS, NOT IN THE BOOK.)

### V.2 FIELD TEST: "Brown-Out Triage" (TRIAGE) · optional
**Scenario.** *The suit's harness runs three limbs off one 12 V battery: left arm, right arm and legs. Each limb's motors act like a 4 Ω load and need at least 2.85 A to hold a heavy object. Right now the left-arm wire is cooking (thin wire, lots of heat in the wire) and the legs are dim. The right arm is fine but greedy. You have the same total copper (3.6 m·mm²) and must redistribute it.*
**One level up.** The toy picked from three gauges for one lamp. Here three circuits share one copper budget, wire lengths differ, and the player has to compute the minimum thickness for each, then check it fits.
**Physics.** Wire length there and back: arms 3 m each, legs 5 m. `I = 12 / (4 + 0.017·L/A)`. Requirement `R_wire ≤ 0.2105 Ω` → `A_arm ≥ 0.242 mm²`, `A_legs ≥ 0.404 mm²`; copper needed `3·0.242·2 + 5·0.404 = 3.47 m·mm²` (budget 3.6, slack 0.13). Starting state: left arm 0.10 mm² (2.66 A, 3.6 W in the wire: `HOT`), right arm 0.70 (2.94 A), legs 0.24 (2.76 A: `DIM`). Wire heat flag `HOT` if `I²·R_wire > 2 W`.
**Inputs.** Three thickness sliders (0.01 mm²) linked to a copper budget bar (can't exceed 3.6). A FORECAST box: before testing, type the legs' current for your chosen setting. `TEST` (3 tests per run).
**Stars.** ★ all three limbs ≥ 2.85 A within budget · ★ legs forecast within ±0.03 A · ★ solved within 2 tests.
**Text.** `Left {I1} A · Right {I2} A · Legs {I3} A · copper {c}/3.6 · {verdict}` with `All limbs holding.` / `{limb} DIM.` / `{limb} wire HOT.` / `Over budget.`
**Vera.** Start: "The right arm is hoarding copper. Redistribute the wealth." · Legs still dim: "Longer wire, needs to be thicker. Work out how much thicker." · 3 stars: "Three limbs, one budget, no fires. That's triage."

### V.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · V.2 · Frog Legs & the Pile</h2>
<div class="patch">
 <div class="pn"><h3>v5.4 — GALVANI: ANIMAL ELECTRICITY (1786)</h3><ul>
  <li><span class="tag note">LORE</span>An electric fish shocks you only from head to underside, and charges a Leyden jar.</li>
  <li><span class="tag new">NEW FEATURE</span>Frog legs on copper hooks twitch on an iron rail. Iron-and-copper fork test: twitch every time.</li>
  <li><span class="tag dep">DEPRECATED</span>"Animals make the electricity." The frog was the detector, not the source.</li></ul></div>
 <div class="pn"><h3>v5.5 — VOLTA: THE PILE (March 1800)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Two metals + salty liquid = electricity. Stack copper, zinc, salty cloth, repeat: the first battery. Needs no outside charging.</li>
  <li><span class="tag new">NEW UNIT</span>Volt: work per unit of charge moved. The "push".</li></ul></div>
 <div class="pn"><h3>v5.6 — OHM: I = V ÷ R (1827)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Current = push ÷ resistance. Resistance grows with length, falls with thickness, depends on the metal.</li>
  <li><span class="tag new">NEW UNIT</span>Ohm: 1 volt drives 1 amp. Conductance unit: "mho". Yes, that's ohm backwards.</li></ul></div>
 <div class="pn"><h3>v5.7 — SECURITY ADVISORY</h3><ul>
  <li><span class="tag dep">BUG</span>Two editors published Volta's letter as their own. Patched by history: they're forgotten, he's a unit.</li>
  <li><span class="tag note">LEDGER</span>Avram 10. Vera 0. (Vera is the resistance. She says you're welcome.)</li>
  <li><span class="tag new">INSTALLED</span>POWER CELL Mk I: stacked cells in the back pack. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>V.3: a compass twitches in a bored classroom, and the suit gets motors.</li></ul></div>
</div>
```
Part card: `POWER CELL Mk I` · online `Power Cell Mk I installed. Stacked cells, short thick cables, steady current. Statue mode disabled.` · offline `Light the lamp inside its window and find the mystery coil's resistance to bring this part online.`

### V.2 LAB ARCHIVE records (unlock `subs[2]`)
```js
 stolen:{type:'RIVALRY FILE',title:'The stolen manuscript',sub:'Chapter V · Volta vs the editors',panels:[
  {img:'../assets/art/ch5/p13.jpg',alt:'Volta beside his pile of copper and zinc discs, a letter and quill on his desk',lines:[
   ['n','RIVALRY FILE. COMO TO LONDON, 1800.'],
   ['v','Volta writes to the Royal Society: in our words, a stack of thirty, forty, sixty pairs of copper or silver on zinc or tin, with soaked cloth or cardboard between. It acts like a weak Leyden jar or an electric fish that never needs charging, and it shocks you whenever you touch it.'],
   ['a','A perfect patch note.']]},
  {img:'../assets/art/ch5/p14.jpg',alt:'Two London gentlemen hiding the letter and copying the drawing',lines:[
   ['v','In 1800, London is where science gets announced. The two men handling the Society’s papers, Carlisle and Nicholson, shelve the letter, repeat the work, and publish first.'],
   ['a','And they got away with it?'],
   ['v','No. Volta’s results reached people through other routes, and the two were branded plagiarists. Gamow says they slipped into obscurity. Volta got the battery and a unit.'],
   ['v','BONUS, NOT IN THE BOOK: in fairness, Carlisle and Nicholson did discover something real with their copy: the pile could split water into two gases. History remembers that too, just with an asterisk.'],
   ['n','FILED. LESSON: PUBLISHING SOMEONE ELSE’S WORK IS STILL STEALING, EVEN IF YOU REDO IT.']]}]},
```
`R` row: `[5,'RIVALRY FILE','The stolen manuscript','Volta’s letter, and the two men who printed it as theirs.','stolen',2],`

### V.2 BUILD PROMPT
1. `chapters/ch5/f2/`: `index.html` (title `Holo-file V.2 — Frog Legs & the Pile`), `f2.css`, `f2.js` (`CH5_F2_STORY`, `subs[2]`), `story.js`, `toys.js` (hook `PW_PILE`), `field.js` (hook `PW_FT52={set(limb,A),forecast(I),test()->{I:[..],hot:[..],ok},stars:()=>s}`).
2. Art `assets/art/ch5/p10..p18.jpg` (archive reuses `p13, p14`).
3. Store: `sub(5,2)`, `best(5,'toy',2,s)`, `best(5,'ft',2,s)`.
4. iPad test: cell drag-and-stack works with touch, with a tap-to-add fallback; BURNOUT animation brief (no flashing above 3 Hz); copper bar caps sliders in the FT; numeric inputs; stars; reload; offline.

---
## V.3 "The Compass Twitch" (f3) · CORE · Part: COIL DRIVE Mk I (system 9) · patches v5.8 to v5.9
Header small line: `HOLO-FILE V.3 · ELECTROMAGNETISM`. Story `<h2>`: **A bored class, a twitching needle and the birth of the motor**. Picker hook: *A professor shows the most important experiment of the century to students who couldn't care less. Weeks later a man in Paris is writing equations on the back of a cab.*
Sources: notes "Electromagnetism", "The Laws of Electric Circuit" (Fig. V-8 gadgets). Smile: no (tell: she taps a rhythm on the console to show him the motor timing, then stops as soon as he notices). Ledger unchanged (10).

### V.3 STORY (`chapters/ch5/f3/story.js`)
```js
/* Holo-file V.3 "The Compass Twitch": STORY. Facts: ch5 notes, Oersted + Ampere + motor (paraphrased). Art: assets/art/ch5/p19..p26.jpg */
window.CH5_F3_STORY=[
 {img:'../../../assets/art/ch5/p19.jpg',alt:'Avram holds a small hiking compass next to the suit’s thick power cable running to its arm; the needle has swung sideways; he shakes the compass, annoyed; the suit’s glove hangs limp; Vera watches from a stool',lines:[
  ['n','LAB STATUS: POWER ONLINE. ARMS: NO MOTORS.'],
  ['a','The suit has power, but the arms just hang there. And my compass is broken. It points at the cable.'],
  ['v','Your compass is fine. That cable carries current, and current makes a magnet. That’s how we get motors.'],
  ['a','Wait, electricity makes magnetism?'],
  ['v','Nobody knew that until 1820. For two hundred years people suspected the two were related and couldn’t catch them interacting.']]},
 {img:'../../../assets/art/ch5/p20.jpg',alt:'An 1820 Copenhagen lecture room: Hans Christian Oersted, a round-faced Danish professor, stands at a bench where a thin wire runs from a disc pile over a compass; the needle has swung sideways; rows of students in the benches yawn, chat and look out the window',lines:[
  ['n','1820. COPENHAGEN. A LECTURE.'],
  ['v','Hans Christian Oersted has built a Volta pile. On his walk to class he gets an idea: what if MOVING electricity affects a magnet?'],
  ['v','In front of a full room he runs a wire from the pile past a compass. The needle swings to stand across the wire.'],
  ['a','And the class goes wild.'],
  ['v','The class doesn’t care at all.']]},
 {img:'../../../assets/art/ch5/p21.jpg',alt:'The same lecture room, now empty: Oersted alone slides a piece of cardboard between the wire and the compass, then turns the disc pile around; the compass needle has flipped to point the opposite way',lines:[
  ['v','He stays after class and checks. Maybe the hot wire stirs the air? He slides cardboard between them. Still swings.'],
  ['v','He turns the pile around so the current runs the other way. The needle flips to the other side.'],
  ['a','So the current decides the direction. It’s real.'],
  ['v','Electricity and magnetism, caught together. He calls it electromagnetism.']]},
 {img:'../../../assets/art/ch5/p22.jpg',alt:'In a Paris journal office in 1820, three editors in high collars read a printed article together, looking awkward and embarrassed; one is writing a note at the bottom of the page',lines:[
  ['n','PARIS. A JOURNAL OFFICE.'],
  ['v','He sends it to a famous French physics journal. The editors add a note, roughly: we don’t usually believe announcements of extraordinary discoveries, and we’ve been rather proud of that policy. This time, congratulations to Oersted. His details leave no room for doubt.'],
  ['a','They had to eat their words in print.'],
  ['v','Being careful is good. Being proud of it in public is risky.']]},
 {img:'../../../assets/art/ch5/p23.jpg',alt:'André-Marie Ampère, a distracted French scholar with untidy hair, stands between two long parallel wires hung from a wooden frame; with current running the same way they bow toward each other; a coil of copper wire hangs on a pivot nearby, lined up like a compass',lines:[
  ['n','A FEW WEEKS LATER. PARIS.'],
  ['v','André-Marie Ampère hears the news and in weeks goes further. Two wires with current running the same way pull together. Opposite ways, they push apart. Current on current, no magnet needed.'],
  ['v','A coil of wire on a pivot lines up north-south like a compass needle. Coils behave like bar magnets.'],
  ['a','So a magnet is…'],
  ['v','His guess: a natural magnet is full of tiny circular currents, all lined up. Modern physics agrees: electrons circling and spinning inside atoms. The unit of current is his: one ampere is one coulomb of charge per second.']]},
 {img:'../../../assets/art/ch5/p24.jpg',alt:'A Paris street in the 1820s: Ampère has been chalking equations on the black back of a parked horse-drawn cab; the cab is pulling away and he trots after it, chalk raised; the driver looks back in confusion',lines:[
  ['n','THE PROFESSOR’S BLACKBOARD.'],
  ['v','He was famously absent-minded. Walking in Paris, he mistook the back of a parked cab for a blackboard and started writing equations on it.'],
  ['a','And then the cab left.'],
  ['v','And he followed it down the street to finish his calculation.'],
  ['a','That’s the most relatable thing anyone has done in this book.']]},
 {img:'../../../assets/art/ch5/p25.jpg',alt:'A cyan hologram of a simple electric motor: a rotating coil between two curved magnets, with a split ring on its axle flipping the current every half-turn; Avram drums the beat on the bench with two pens; Vera taps the same rhythm on her console with one finger',lines:[
  ['v','Now build it. A coil that can spin, near a fixed magnet. Current in, the coil turns to line up. Then it stops.'],
  ['a','Unless you flip the current at the right moment.'],
  ['v','Every half-turn, exactly. Then it keeps chasing and never catches up. That’s the electric motor.'],
  ['n','VERA TAPS THE TIMING ON THE CONSOLE. SHE STOPS AS SOON AS AVRAM NOTICES.'],
  ['a','It’s a beat. Motors are drummers.'],
  ['v','Off the beat and it stalls. Like your fills.']]},
 {img:'../../../assets/art/ch5/p26.jpg',alt:'Close-up of the suit’s elbow and knee joints opened up to show neat copper coils around silver axles glowing cyan, and the glove’s fingertips with small electromagnet pads; the arm lifts a heavy steel toolbox; Avram grins; Vera checks a readout',lines:[
  ['n','COIL DRIVE Mk I: READY TO INSTALL.'],
  ['v','Coil motors in the elbows and knees, electromagnet pads in the gloves. The arms finally move on their own power.'],
  ['a','So the suit is basically a drum kit with motors.'],
  ['v','Toy first. Keep the rotor spinning: flip the current on the beat. Three tempos. The last one, I hide the marker.']]}
];
```
Image prompts (sheets L3, H3, H4; section 7):
- **p19** (lab): Avram holding a small hiking compass by the suit's thick power cable, needle swung sideways; shaking it, annoyed; the glove hanging limp; Vera on a stool.
- **p20** (historical): 1820 Copenhagen lecture room; Hans Christian Oersted, round-faced Danish professor, at a bench with a thin wire from a disc pile over a compass, needle swung sideways; students yawning, chatting, looking out the window.
- **p21** (historical): the same room, empty; Oersted alone slipping cardboard between wire and compass and turning the pile around; needle flipped the other way.
- **p22** (historical): 1820 Paris journal office; three editors in high collars reading a printed article together, awkward and embarrassed; one writing a note at the bottom of the page (no legible text).
- **p23** (historical): André-Marie Ampère, distracted, untidy hair, between two long parallel wires hung from a wooden frame, bowing toward each other; a copper coil on a pivot nearby, lined up like a compass.
- **p24** (historical): 1820s Paris street; Ampère has chalked marks on the black back of a parked horse-drawn cab, which is pulling away; he trots after it, chalk raised; the driver looks back, confused. Light comedy.
- **p25** (lab): cyan hologram motor: rotating coil between two curved magnets, a split ring on the axle; Avram drumming on the bench with two pens; Vera tapping the same rhythm with one finger.
- **p26** (lab): close-up of the suit's elbow and knee joints opened to show copper coils around silver axles glowing cyan, glove fingertips with small electromagnet pads; the arm lifting a heavy steel toolbox; Avram grinning; Vera checking a readout.

### V.3 TOY: "Motor Rhythm" (`toys.js`, root `#motor-root`)
Toy `<h2>`: **Toy: Motor Rhythm**. Lead: *You are the motor's switch. The coil turns toward the magnet, and you flip the current every half-turn so it never arrives. On the beat, it speeds up. Off the beat, it brakes. Three tempos; the last one hides the marker.*
**Physics.** Rotor angle φ; torque `τ = k·s·sin(φ − φ_field)`, where s = ±1 is the current direction set by the player's taps. Ideal flip points: φ = 90° and 270° (coil aligned with the field). A tap within ±60 ms of the flip point gives full torque for the next half-turn; ±60–150 ms, half torque; later or a missing flip, the torque reverses after the flip point and brakes. Friction proportional to speed. Speed rises toward the level's target rpm with good taps.
- **L1 "60 rpm"** (2 flips/s): the flip marker (a glowing notch) is shown on the dial. Hold at ≥ 55 rpm for 15 s.
- **L2 "120 rpm"** (4 flips/s): marker shown. Hold at ≥ 110 rpm for 15 s.
- **L3 "180 rpm, dark"** (6 flips/s): marker hidden; the hidden quantity is the flip phase, which the player must infer from the rotor's position and a soft click from the brushes. Hold at ≥ 165 rpm for 10 s.
- **Stall rule.** Three missed flips in a row stall the rotor (`STALL`); restart is free and the level timer resets.
**Win** (sets `subs[3]`): L1 + L2 + L3. Stars: 1 + (L3 with no stall) + (accuracy ≥ 85% "on beat" across all levels).
**On-screen text.** Readout `{rpm} rpm · ON BEAT {p}% · HOLD {t}s`. `EARLY` / `LATE` flashes per tap. `STALL: three flips missed. The coil caught the magnet.` Level pass `Tempo held. That's a motor.`. Win `COIL DRIVE Mk I ONLINE. Joints powered. Every motor in the suit is keeping time.`
**Vera lines.** L1 first stall: "Flip when the coil lines up. Not when you feel like it." · Many EARLY taps: "You're rushing. Classic drummer." · L3 start: "No marker. Listen to it." · Win: "One hundred eighty rpm, in the dark. Fine. You can keep time."
**Difficulty.** Easier: ±100 ms full-torque window, L3 marker faintly visible. Harder: ±40 ms, L3 at 240 rpm.
**Audio.** Brush click per half-turn (soft), on-beat tap = rim click; off by default until sound is on; never required (visual flash mirrors every sound).
**SVG (900x420).** A big rotor seen end-on between two curved magnets (red and silver), a split ring on the axle with two brushes, a speed arc gauge, and a large TAP zone across the bottom half of the screen (thumb-friendly).
**Hook.** `window.PW_MOTOR={level:()=>l, tap()->{dt,grade}, rpm:()=>r, stalled:()=>b, accuracy:()=>p}`.
**Drummer's tie-in.** *A motor is a drummer with one job: hit exactly on the beat, forever. Rush it and it brakes; drag it and it brakes. A click track for magnets.*

### V.3 FIELD TEST: "Hidden Cable" (CASE FILE) · optional
**Scenario.** *Somebody ran a live cable under the hangar floor and didn't log it. Before the floor is drilled for the suit's bay, find it. You have a compass and at most four readings. The cable runs straight north-south, about half a metre down, somewhere across a 10 m strip. Mark its position and the way its current flows.*
**One level up.** The story showed a needle swinging beside a visible wire. Here the wire is invisible, the needle swing must be read both for size (distance) and side (direction), and readings are scarce.
**Physics.** Field around a long wire `B = 2×10⁻⁷·I/r` tesla (BONUS DATA: SI form of Ampère's rule), I = 50 A (hidden), depth 0.5 m, cable at hidden x₀ in 1–9 m. Horizontal part at the surface `B_h = 2×10⁻⁷·I·h/(h² + x²)`; Earth's field 5×10⁻⁵ T (BONUS DATA); needle deflection `θ = atan(B_h / B_E)`: 21.8° directly above, 11.3° at 0.5 m off, 4.6° at 1 m off, about 1° at 2 m off. The deflection is to the SAME side on both sides of the cable (so one reading can't tell left from right). Current flowing north → needle swings east (right-hand grip rule; hint card).
**Inputs.** Tap a spot on the floor strip to place the compass (max 4); each reading shows the needle's swing (°, east/west). Then drag a cable marker and toggle the current direction; `MARK`.
**Stars.** ★ cable marked within ±0.25 m · ★ current direction right · ★ done in 3 readings or fewer.
**Text.** `Reading {n} at {x} m: needle {θ}° {E/W}.` / result `Cable found at {x0} m. You marked {x}. {verdict}` with `Drill safely.` / `You'd have hit it.` / `Right spot, wrong direction: the needle's side tells you which way it flows.`
**Vera.** Start: "The needle swings most right above it. Small swing: far away, but which side?" · After one reading: "One reading, two possible spots. Get another." · 3 stars: "Found a live cable with a hiking compass. The building inspector would cry."

### V.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · V.3 · The Compass Twitch</h2>
<div class="patch">
 <div class="pn"><h3>v5.8 — OERSTED: CURRENT MOVES MAGNETS (1820)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A wire with current swings a compass needle across it. Reverse the current, the needle flips.</li>
  <li><span class="tag fix">FIX</span>Not air currents: cardboard in between changes nothing.</li>
  <li><span class="tag note">LORE</span>Live demo to a bored class. The journal editors, proud of doubting extraordinary claims, congratulated him anyway.</li></ul></div>
 <div class="pn"><h3>v5.9 — AMPÈRE: CURRENTS PUSH AND PULL</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Parallel currents attract; opposite currents repel. A coil acts like a bar magnet.</li>
  <li><span class="tag new">NEW FEATURE</span>Magnets are tiny circulating currents, lined up. (Electrons inside atoms, it turns out.)</li>
  <li><span class="tag new">NEW UNIT</span>Ampere: one coulomb per second.</li>
  <li><span class="tag new">HARDWARE</span>The age's gadget shelf: motor, galvanometer, electromagnet, transformer, potentiometer. See the Archive.</li>
  <li><span class="tag dep">KNOWN QUIRK</span>Wrote on a moving cab. Forgot dinner with an emperor.</li>
  <li><span class="tag note">LEDGER</span>Avram 10. Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>COIL DRIVE Mk I: coil motors in the joints, electromagnet pads in the gloves. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>V.4: a bookbinder's apprentice who washed bottles and changed the world.</li></ul></div>
</div>
```
Part card: `COIL DRIVE Mk I` · online `Coil Drive Mk I installed. Elbow and knee motors, gripper pads in the gloves. The arms move on their own.` · offline `Keep the rotor turning at three tempos, the last in the dark, to bring this part online.`

### V.3 LAB ARCHIVE records (unlock `subs[3]`)
```js
 boredLecture:{type:'DELETED SCENE',title:'The lecture nobody cared about',sub:'Chapter V · Oersted’s audience and the sheepish editors',panels:[
  {img:'../assets/art/ch5/p20.jpg',alt:'Oersted’s yawning class as the needle swings',lines:[
   ['n','DELETED SCENE. COPENHAGEN, 1820.'],
   ['v','The most important experiment of the decade happened live, in a lecture, in front of students. Gamow says they were unimpressed.'],
   ['a','To be fair, it’s a needle moving a bit.'],
   ['v','That’s the lesson. Big discoveries often look like a needle moving a bit.']]},
  {img:'../assets/art/ch5/p22.jpg',alt:'The Paris editors looking embarrassed over the article',lines:[
   ['v','Then the editors in Paris, whose policy was to distrust extraordinary claims, printed his report with a note admitting this one had convinced them.'],
   ['a','Respect, honestly. They admitted it.'],
   ['v','Agreed. Doubting is the job. Changing your mind when the evidence is good is the other half of the job.'],
   ['n','FILED.']]}]},
 absent1:{type:'HOLO-RECORD',title:'Absent-minded professor, vol. 1',sub:'Chapter V · Ampère, a cab and an emperor',panels:[
  {img:'../assets/art/ch5/p24.jpg',alt:'Ampère chasing the cab he wrote equations on',lines:[
   ['n','HOLO-RECORD. THE AMPÈRE FILES.'],
   ['v','Exhibit one: the cab. You saw it. He chased a blackboard down a Paris street.']]},
  {img:'../assets/art/ch5/a2.jpg',alt:'An 1800s palace dining hall: a long table set with silver and candles, guests in formal dress seated, and one conspicuously empty chair; a short man in a military coat at the head of the table glances at the empty seat with a wry look',lines:[
   ['v','Exhibit two. Napoleon visits the Paris Academy. Ampère doesn’t recognise him. Napoleon jokes that he knows how to make Ampère come and say hello, and invites him to dinner at the palace.'],
   ['a','And?'],
   ['v','Next evening, Ampère’s chair at the emperor’s table is empty. He forgot.'],
   ['a','He ghosted Napoleon.'],
   ['v','The only person in Europe who managed it without an army.'],
   ['n','FILED. VOLUME 2 TO FOLLOW, IF THE BOOK PROVIDES.']]}]},
 gadgets:{type:'HOLO-RECORD',title:'The gadget shelf',sub:'Chapter V · five machines from one discovery',panels:[
  {img:'../assets/art/ch5/a6.jpg',alt:'A lab shelf lit in cyan holds five old brass-and-copper devices: a motor with two wire loops, a coil with a tiny mirror on a thread, a horseshoe-shaped electromagnet, two coils on one iron core, and a coil with a sliding contact; Avram reads them like a menu; Vera dusts one with a cloth',lines:[
   ['n','HOLO-RECORD. THE GADGET SHELF.'],
   ['v','Electromotor: two wire loops, one fixed, one free. Opposite currents repel, the free one turns; flip the current every half-turn and it keeps going.'],
   ['v','Galvanometer: current in a coil twists a tiny magnet on a thread. A small mirror on it bounces a light beam across a scale, so tiny currents become big movements.'],
   ['v','Electromagnet: a coil around iron. Switch it on and it grabs. Switch it off and it lets go.'],
   ['v','Transformer: changing current in a coil with few turns makes a much higher voltage in a coil with many turns on the same core.'],
   ['v','Potentiometer: a sliding contact along a resistance wire, for picking any voltage you like.'],
   ['a','Every one of these is in the suit.'],
   ['v','That’s why it’s called the Coil Drive.']]}]},
```
`R` rows: `[5,'DELETED SCENE','The lecture nobody cared about','Oersted’s bored class and the editors who changed their minds.','boredLecture',3],` `[5,'HOLO-RECORD','Absent-minded professor, vol. 1','Ampère, a moving blackboard, and a missed dinner with an emperor.','absent1',3],` `[5,'HOLO-RECORD','The gadget shelf','Motor, galvanometer, electromagnet, transformer, potentiometer.','gadgets',3],`
Image prompts: **a2** (historical, sheet H7): 1800s palace dining hall, long candlelit table set with silver, guests in formal dress, one conspicuously empty chair; a short man in a military coat at the head glancing at it wryly (no recognisable insignia beyond period uniform). **a6** (lab, sheet L6): a lab shelf lit in cyan with five old brass-and-copper devices (two-loop motor, coil with a tiny mirror on a thread, horseshoe electromagnet, two coils on one iron core, coil with a sliding contact); Avram reading them like a menu; Vera dusting one with a cloth.

### V.3 BUILD PROMPT
1. `chapters/ch5/f3/`: `index.html` (title `Holo-file V.3 — The Compass Twitch`), `f3.css`, `f3.js` (`CH5_F3_STORY`, `subs[3]`), `story.js`, `toys.js` (hook `PW_MOTOR`), `field.js` (hook `PW_FT53={read(x)->{deg,side},mark(x,dir)->{ok},stars:()=>s}`).
2. Art `assets/art/ch5/p19..p26.jpg`, archive `a2, a6` (+ reuse `p20, p22, p24`).
3. Store: `sub(5,3)`, `best(5,'toy',3,s)`, `best(5,'ft',3,s)`.
4. iPad test: **tap latency** is the critical test: use `pointerdown` (not click), measure tap-to-flash under 50 ms on the test iPad, and timestamp taps with `performance.now()`; the rotor runs on requestAnimationFrame with time-based physics (not frame-based); L3 is still playable at 60 Hz and 120 Hz screens; FT taps on the floor strip are precise (show a crosshair); stars; reload; offline.

---
## V.4 "The Bookbinder" (f4) · CORE · Part: REGEN CHARGER Mk I · patches v5.10 to v5.13
Header small line: `HOLO-FILE V.4 · INDUCTION`. Story `<h2>`: **No school, no money, no lab, and the most important discovery of the century**. Picker hook: *A blacksmith's kid binds books for seven years and reads every one. Then he washes bottles for a famous chemist, and stays forty-five years.*
Sources: notes "Discoveries of Faraday" (biography, coin battery, electrolysis laws, the Davy job, the Diary, the ring and the magnet, light and magnetism, gravity 1849). Smile: no. **Vera's first personal line (p31): "Nobody gave him a lab. He washed bottles."** Ledger +1 → **Avram 11**.

### V.4 STORY (`chapters/ch5/f4/story.js`)
```js
/* Holo-file V.4 "The Bookbinder": STORY. Facts: ch5 notes, Faraday (paraphrased; letters and Diary entries summarised). Art: assets/art/ch5/p27..p35.jpg */
window.CH5_F4_STORY=[
 {img:'../../../assets/art/ch5/p27.jpg',alt:'Avram slumps at his cluttered bench surrounded by cheap parts, a cracked multimeter and a battered soldering iron, scrolling a tablet full of expensive lab equipment; Vera stands behind him holding an old, worn leather-bound book',lines:[
  ['n','LAB STATUS: POWER CELL DRAINS IN 40 MINUTES.'],
  ['a','The battery runs out too fast. If I had a real lab, with real gear, I could fix it.'],
  ['v','Your lab has a suit in it.'],
  ['a','A REAL lab. Like a university.'],
  ['v','Let me tell you about someone who had less than you. Much less.']]},
 {img:'../../../assets/art/ch5/p28.jpg',alt:'A small London bookbinder’s workshop around 1805: a skinny teenage apprentice in a leather apron sits at a bench with a half-bound book open in his lap, reading it intently instead of stitching; stacks of books and presses around him; his older master peers at him over spectacles',lines:[
  ['n','1800s. LONDON. A BOOKSHOP.'],
  ['v','Michael Faraday. Born in 1791 near London, a blacksmith’s family, too poor for much school. At thirteen he’s an errand boy at a bookshop. A year later, an apprentice bookbinder, for seven years.'],
  ['v','He doesn’t just bind the books. He reads them, cover to cover. Chemistry. The electricity articles in an encyclopaedia.'],
  ['a','So he’s doing the reading for free while getting paid to fold paper.'],
  ['v','Best side quest in history.']]},
 {img:'../../../assets/art/ch5/p29.jpg',alt:'A young Faraday, about twenty, in a tiny attic room at night, beams at a short stack of copper coins and paper discs on a saucer; two wires from it dip into a small glass of clear liquid where bubbles rise and a cloudy haze is forming; a candle and an open notebook',lines:[
  ['n','ABOUT 1812. AN ATTIC. A FEW PENCE A WEEK.'],
  ['v','He spends a few pence a week on experiments. In a letter to a friend he describes his battery: seven halfpenny coins, seven discs of zinc, and paper soaked in salt water, stacked. He says, roughly, you may laugh, but it worked.'],
  ['v','He dips the wires into a solution of Epsom salt. Bubbles rise from the wires, and after a couple of hours the clear liquid turns cloudy. He’s split a chemical with electricity.'],
  ['a','With pocket change.'],
  ['v','Later he names it electrolysis and finds its laws. The amount of stuff deposited depends on the total electricity sent through. And each kind of atom carries a fixed number of charges, set by its chemistry.'],
  ['a','So charge comes in fixed chunks.'],
  ['v','That’s the first hint of the electron. From a coin battery in an attic.']]},
 {img:'../../../assets/art/ch5/p30.jpg',alt:'In the hall of a grand London institution, a nervous young Faraday hands a beautifully bound volume of handwritten lecture notes with fine drawings to a famous chemist in an elegant coat; the chemist leafs through it, impressed; a governor in a dark coat stands beside them',lines:[
  ['n','1812–1813. THE ROYAL INSTITUTION.'],
  ['v','His apprenticeship is ending. He needs a job. He’s been to lectures by Humphry Davy, the most famous chemist in London. So he writes up Davy’s lectures in beautiful handwriting, adds expert drawings, binds them, and sends them in with a job application.'],
  ['a','A portfolio. That’s smart.'],
  ['v','Davy asks one of the governors whether to hire a young bookbinder. The answer, roughly: let him wash bottles. If he agrees, he’s good. If he refuses, he’s no good.']]},
 {img:'../../../assets/art/ch5/p31.jpg',alt:'A cellar laboratory in the Royal Institution: young Faraday, sleeves rolled up, washes glass bottles at a stone sink with a long row of clean flasks drying beside him; he smiles quietly; an older chemist walks past with a candle',lines:[
  ['v','He washes the bottles.'],
  ['v','He stays forty-five years. Davy’s assistant, then his collaborator, then his successor.'],
  ['a','That’s a crazy story.'],
  ['v','Nobody gave him a lab. He washed bottles.'],
  ['n','VERA LOOKS AWAY FOR A SECOND.'],
  ['a','…You okay?'],
  ['v','Fine. Your lab has a suit in it. Moving on.']]},
 {img:'../../../assets/art/ch5/p32.jpg',alt:'Faraday in his forties at a lab bench in 1831 with a thick soft-iron ring wound with two separate coils of wire on opposite sides; one coil is wired to a large battery of plates, the other runs a long wire to a compass needle a metre away; he watches the needle intently as he connects the battery',lines:[
  ['n','AUGUST 29, 1831.'],
  ['v','Everyone knows current makes magnetism. So magnets should make current, right? People wind wire around magnets and wait. Nothing.'],
  ['v','Faraday winds two coils on an iron ring, one on each side. Battery on coil A, a needle on coil B. He connects the battery: the needle jumps, wobbles and settles back. He disconnects: it jumps again.'],
  ['a','Only when he switches it.'],
  ['v','Only when the current is CHANGING. Not while it’s steady. That’s the secret everyone missed.']]},
 {img:'../../../assets/art/ch5/p33.jpg',alt:'Avram holds a bar magnet perfectly still inside a coil of copper wire wired to a needle meter, which reads zero; he stares at it; a second inset moment shows him yanking the magnet out and the needle swinging hard; Vera watches with arms folded',lines:[
  ['a','So I put a magnet in a coil and leave it there, and the coil fills with electricity.'],
  ['n','THE NEEDLE READS ZERO.'],
  ['v','LEDGER: AVRAM, ELEVEN. A magnet sitting still makes nothing. Pull it out.'],
  ['n','HE PULLS. THE NEEDLE SWINGS.'],
  ['v','October 1831, Faraday does exactly that: a bar magnet thrust into a paper tube of coils. In, the needle swings one way. Out, the other way. Every motion, a pulse. Still, nothing.'],
  ['v','He even found eight separate coils joined at the ends worked much better than the same wire as one long coil.'],
  ['a','So motion makes current. Walking could charge the suit.'],
  ['v','Now you’re thinking.']]},
 {img:'../../../assets/art/ch5/p34.jpg',alt:'Faraday, older with greying hair, in 1845 sets a block of heavy glass between the poles of a large electromagnet; a beam of light passes through the glass along the magnet’s axis into a small eyepiece he looks through; the room is dim',lines:[
  ['n','1845. LIGHT AND MAGNETS.'],
  ['v','Fourteen years later, he sends polarised light through a slab of heavy lead glass between the poles of a big electromagnet. Air: nothing. Other materials: nothing. The heavy glass, with opposite poles on opposite sides: the light’s polarisation turns.'],
  ['a','Magnets bend light?'],
  ['v','They twist it. Proof that light and magnetism are connected. He predicted it would be fertile. He was right: it’s the next file.'],
  ['v','And all of this with very little maths. He thought in pictures: lines of force. Hold that thought too.']]},
 {img:'../../../assets/art/ch5/p35.jpg',alt:'The suit walks across the lab with small cyan coil rings glowing around its knees and ankles, a charge bar climbing on a holographic readout beside it; Avram inside, helmet open, takes exaggerated big steps; Vera holds a tablet with the readout',lines:[
  ['n','REGEN CHARGER Mk I: READY TO INSTALL.'],
  ['v','Magnets in the moving joints, coils around them. Every step pushes a magnet through a coil. Every step tops up the battery.'],
  ['a','The suit charges by walking. That’s so much better.'],
  ['v','A little. Not free: it makes walking a bit harder. Energy Ledger, remember?'],
  ['a','Still. Faraday would be proud.'],
  ['v','Faraday would ask why you haven’t washed your bottles. Toy.']]}
];
```
Image prompts (sheets L3, L4, H5, H6; Faraday model ref; section 7):
- **p27** (lab): Avram slumped at a cluttered bench of cheap parts, a cracked multimeter, a battered soldering iron, scrolling a tablet of expensive gear; Vera behind him holding an old worn leather-bound book.
- **p28** (historical, Faraday model ref, age ~14): small London bookbinder's workshop c.1805; skinny teenage apprentice in a leather apron reading a half-bound book in his lap; book stacks and presses; his master peering over spectacles.
- **p29** (historical, Faraday ~20): tiny attic at night; young Faraday beaming at a short stack of coins and paper discs on a saucer, two wires into a glass of clear liquid with rising bubbles and a cloudy haze; candle, open notebook.
- **p30** (historical, Faraday ~21): grand hall of a London institution; nervous Faraday handing a beautifully bound volume of handwritten notes with fine drawings to a famous chemist in an elegant coat who leafs through it, impressed; a governor in a dark coat beside them. (No legible text in the book.)
- **p31** (historical, Faraday ~22): cellar lab; Faraday with sleeves rolled up washing glass bottles at a stone sink, a long row of clean flasks drying; quiet smile; an older chemist walking past with a candle. Historical only: no Avram, no Vera.
- **p32** (historical, Faraday ~40): 1831 lab bench; a thick soft-iron ring wound with two separate coils; one coil to a battery of plates, the other wired to a compass needle a metre away; Faraday watching the needle intently.
- **p33** (lab): Avram holding a bar magnet still inside a copper coil wired to a needle meter reading zero, staring at it; a small inset of him yanking it out with the needle swinging hard; Vera arms folded.
- **p34** (historical, Faraday ~54, greying): 1845 dim lab; a heavy glass block between the poles of a large electromagnet; a light beam through it along the axis into an eyepiece he looks through.
- **p35** (lab): the suit walking across the lab with cyan coil rings glowing around knees and ankles; a holographic charge bar climbing; Avram inside, helmet open, exaggerated big steps; Vera with a tablet.

### V.4 TOY: "Shake the Magnet" (`toys.js`, root `#induct-root`)
Toy `<h2>`: **Toy: Shake the Magnet**. Lead: *Drag a magnet in and out of a coil to charge a battery. In-strokes push current one way, out-strokes the other: just shaking it does nothing useful. Hold FLIP with your other thumb on the out-strokes and every stroke counts. Fill the bar in 20 seconds. Then rewire Faraday's eight coils for more.*
**Physics.** Induced push ∝ magnet speed: `EMF = k·v` (v in cm/s, sign by direction). Charge rate into the battery `dQ/dt = 0.25·g·s·v` units/s, where `s = +1` if the coupling is right (IN with FLIP released, OUT with FLIP held) and `−1` if wrong, and `g` is the winding factor. Magnet held still → 0. Stroke length 8 cm (track); finger speed capped at 60 cm/s. Full battery = 100 units. At a steady 30 cm/s with perfect coupling (g = 1): 7.5 units/s → about 13 s.
- **M1 "Twenty Seconds".** Standard coil (g = 1). Fill to 100 within 20 s. Pure shaking without FLIP nets ≈ 0 (in-strokes charge, out-strokes drain); a big `NET` arrow shows it. Holding still shows a flat line and the Ledger callback. Pass: full within 20 s.
- **M2 "Faraday's Rewire".** Same 220 ft of wire, three windings (from his October 1831 notes): `ONE LONG COIL` (8 helices in series, g = 0.35), `EIGHT JOINED AT THE ENDS` (parallel, g = 1.5), `ONE HELIX ONLY` (g = 0.3). The player tries windings (each try is a 5 s test with a live rate meter) and then must fill to 100 within **12 s**: only the parallel winding makes it (at 30 cm/s, 11.25 units/s → 8.9 s). Model note in code: rates from a coil-into-low-resistance-load model (BONUS simplification); the ordering matches Faraday's own finding.
**Win** (sets `subs[4]`): M1 + M2. Stars: 1 + (M1 in ≤ 15 s) + (M2 picked on the first test, or ≤ 2 tests).
**On-screen text.** Readout `CHARGE {q}% · {t} s · RATE {r}/s`. Still magnet: `Magnet still. Field not changing. Nothing.`. Wrong coupling: `Draining: out-stroke without FLIP.`. M1 pass `Full in {t} s. Motion in, current out.`; fail `Time. {q}%. Are your out-strokes helping or hurting?`. M2 test `{winding}: rate ×{g}` / pass `Eight coils side by side. Faraday was right, and so are you.`. Win `REGEN CHARGER Mk I ONLINE. Every step tops up the cell.`
**Vera lines.** M1 still magnet: "You've done this one already. Ledger eleven." · Shaking with no FLIP: "In charges, out drains. You're running in place." · M2 picks one long coil: "Longer isn't stronger. Ask Faraday's notebook." · Win: "Two thumbs, one coil, full battery. You just built a generator. It's a motor running backwards."
**Difficulty.** Easier: 25 s, finger cap 80 cm/s. Harder: 15 s, the FLIP needs to switch within ±80 ms of the turnaround or the stroke is wasted.
**SVG (900x420).** A clear tube coil (copper windings) across the middle; a red-and-silver bar magnet on a track the player drags; a big FLIP pad on the opposite side for the other thumb; battery bar top-right; a galvanometer needle showing the pulse direction each stroke. M2: three winding diagrams to choose from.
**Hook.** `window.PW_INDUCT={mission:()=>m, drag(x,t), flip(bool), charge:()=>q, wind(type), test()->{g,rate}}` (sim time-based).
**Drummer's tie-in.** *Two hands, opposite jobs, one rhythm: that's every drum roll. Left hand charges the out-stroke, right hand charges the in-stroke.*

### V.4 FIELD TEST: "Plating Shop" (CASE FILE) · optional
**Scenario.** *The suit's joints need a hard metal plating. The plating shop runs three baths in series from one current: silver, copper and aluminium salts. Its logbook says: a steady 1 A for 26.8 hours plates 108 g of silver, 31.7 g of copper and 9 g of aluminium. Two new baths arrive with unknown metals. Work out each metal's charge per ion, then set the timer for a part.*
**One level up.** The story stated Faraday's two laws. Here the player uses them as a detective tool on metals they've never seen, then runs the first law forwards to set a production time.
**Physics.** For the same charge, mass plated = atomic weight ÷ charge per ion (Faraday's laws; the book's silver/copper/aluminium numbers). Silver 108/1, copper 63.5/2 = 31.7, aluminium 27/3 = 9. The 26.8 A·h line (= 96,500 coulombs) is BONUS DATA. Metal X: atomic weight 58.7, plated 29.35 g in the same run → **charge 2**. Metal Y: atomic weight 52.0, plated 17.3 g → **charge 3**. Part: 2.0 g of metal X at 2 A → `t = (2.0/29.35)·26.8 h / 2 = 0.913 h ≈ 54.8 min`.
**Inputs.** Charge-per-ion dials for X and Y (1–4); a timer dial (minutes, 1-minute steps); `PLATE` runs the job and weighs the part.
**Stars.** ★ X's charge · ★ Y's charge · ★ timer within ±5% (52–58 min).
**Text.** `Bath {X}: charge per ion {n}. {verdict}` with `Matches the scale.` / `The scale disagrees: check the atomic weight against the mass plated.`; part `Plated {m} g. Spec 2.0 g. {verdict}` with `In spec.` / `Too thin.` / `Too thick: wasted metal and time.`
**Vera.** Start: "Same current, same time, different metals. The masses tell you the charges." · Timer wrong by 2×: "Two amps, not one. Half the time." · 3 stars: "You identified two metals with a scale and a clock. Faraday did it with less. So did you, technically."

### V.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · V.4 · The Bookbinder</h2>
<div class="patch">
 <div class="pn"><h3>v5.10 — FARADAY: ELECTROLYSIS</h3><ul>
  <li><span class="tag note">LORE</span>Blacksmith's family. Errand boy at 13. Bookbinder's apprentice for 7 years; read the books he bound.</li>
  <li><span class="tag new">NEW FEATURE</span>Coin battery (halfpennies, zinc, salty paper) splits a chemical. Electrolysis.</li>
  <li><span class="tag new">NEW FEATURE</span>Law 1: material deposited ∝ total electricity. Law 2: each ion carries a fixed number of charges set by its chemistry. First hint of the electron.</li>
  <li><span class="tag note">HIRING</span>Application: hand-bound lecture notes. Interview: wash bottles. Accepted. Tenure: 45 years.</li></ul></div>
 <div class="pn"><h3>v5.11 — INDUCTION (1831)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A CHANGING current in one coil makes a current in another. Steady current: nothing.</li>
  <li><span class="tag new">NEW FEATURE</span>A moving magnet makes current. In: one way. Out: the other. Still: nothing.</li>
  <li><span class="tag note">NOTE</span>Joseph Henry in America had the same idea and waited too long to publish.</li></ul></div>
 <div class="pn"><h3>v5.12 — LIGHT AND MAGNETISM (1845)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A magnetic field twists the polarisation of light in heavy glass. Light and magnetism are related.</li></ul></div>
 <div class="pn"><h3>v5.13 — LINES OF FORCE (preview)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Faraday thinks in pictures: invisible lines between charges and magnets. The idea that matters most. Full patch in V.5.</li>
  <li><span class="tag dep">KNOWN LIMITATION</span>Very little maths. Somebody else will have to write the equations.</li>
  <li><span class="tag note">LEDGER</span>Avram 11 (a still magnet makes current). Vera 0.</li>
  <li><span class="tag new">INSTALLED</span>REGEN CHARGER Mk I: magnets and coils in the knees and ankles. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>V.5: the lines become a wave, and the wave is light.</li></ul></div>
</div>
```
Part card: `REGEN CHARGER Mk I` · online `Regen Charger Mk I installed. Every step pushes a magnet through a coil and tops up the cell. Not free; just smart.` · offline `Fill the battery by hand in 20 seconds and rewire Faraday's coils to bring this part online.`

### V.4 LAB ARCHIVE records (unlock `subs[4]`)
```js
 diary:{type:'HOLO-RECORD',title:'Faraday’s Diary',sub:'Chapter V · forty-two years of lab notes',panels:[
  {img:'../assets/art/ch5/p32.jpg',alt:'Faraday at the iron ring experiment',lines:[
   ['n','HOLO-RECORD. THE DIARY.'],
   ['v','Faraday kept a lab diary from 1820 to 1862, without a break. It was published in 1932: seven thick volumes, 3,236 pages, thousands of drawings.'],
   ['a','That’s longer than every school notebook I’ve ever owned put together.'],
   ['v','It’s how we know exactly what he did on August 29, 1831: an iron ring about six inches across, coils of wire on each half, a battery of ten plate pairs, a needle three feet away. Connect: the needle swings. Disconnect: it swings again.']]},
  {img:'../assets/art/ch5/p29.jpg',alt:'Young Faraday with his coin battery in the attic',lines:[
   ['v','The habits started early. His letter about the coin battery is the same voice as the Diary: what he did, what he saw, what surprised him.'],
   ['a','So the secret is writing everything down.'],
   ['v','The secret is doing an absurd number of experiments AND writing everything down. Gamow suggests that may be how he beat everyone to induction: sheer volume.'],
   ['n','FILED. ALSO RECOMMENDED: A LAB NOTEBOOK. YOURS. TODAY.']]}]},
 gravityCold:{type:'COLD CASE',title:'Gravity and electricity',sub:'Chapter V · Faraday’s last hunch · assigned: Einstein, due VI.5',panels:[
  {img:'../assets/art/ch5/a3.jpg',alt:'An old Faraday with white hair, in 1849, drops a heavy metal weight down through a tall coil of wire on a stand, while watching a galvanometer needle that does not move; his expression is calm but disappointed',lines:[
   ['n','COLD CASE. LONDON, 1849.'],
   ['v','Electricity, magnetism and light turned out to be connected. Faraday thought gravity must be too. In his Diary he writes, in our words, that it surely must be possible to test.'],
   ['v','He tries for months: dropping weights through coils, hunting for any current. Nothing.'],
   ['a','So he gave up.'],
   ['v','His closing note, roughly: the results are negative, but they don’t shake his strong feeling that a connection exists.'],
   ['v','A century later, Einstein spent decades on the same dream, a single theory joining gravity and electromagnetism. He also died without finding it.'],
   ['n','STATUS: COLD. ASSIGNED: EINSTEIN, CHAPTER VI. EXPECTED OUTCOME: STILL COLD.']]}]},
 coinBattery:{type:'MYTH BUSTED',title:'The coin battery',sub:'Chapter V · “you need a real lab to do real science”',panels:[
  {img:'../assets/art/ch5/p29.jpg',alt:'Young Faraday beaming at his coin battery',lines:[
   ['n','MYTH BUSTED: “YOU NEED A REAL LAB TO DO REAL SCIENCE.”'],
   ['v','Faraday’s first battery: seven halfpenny coins, seven discs of zinc, paper soaked in salt water. Pocket money.'],
   ['v','It split a chemical in a glass. That’s electrolysis, which he later turned into two laws of nature.'],
   ['a','So I could build one.'],
   ['v','You already did, in V.2, with a duck watching. This record is a mention, not a recipe: real experiments with chemicals and electricity get an adult and the right safety gear.'],
   ['n','MYTH: BUSTED. THE LAB IS THE PERSON, NOT THE ROOM.']]}]},
```
`R` rows: `[5,'HOLO-RECORD','Faraday’s Diary','1820 to 1862: seven volumes, 3,236 pages.','diary',4],` `[5,'COLD CASE','Gravity and electricity','Faraday’s 1849 hunch. Assigned: Einstein.','gravityCold',4],` `[5,'MYTH BUSTED','The coin battery','You don’t need a real lab to do real science.','coinBattery',4],`
Image prompt **a3** (historical, sheet H6, Faraday model ref, age ~58, white hair): 1849 lab; an old Faraday dropping a heavy metal weight down through a tall coil of wire on a stand while watching a galvanometer needle that doesn't move; calm but disappointed.

### V.4 BUILD PROMPT
1. `chapters/ch5/f4/`: `index.html` (title `Holo-file V.4 — The Bookbinder`), `f4.css`, `f4.js` (`CH5_F4_STORY`, `subs[4]`), `story.js`, `toys.js` (hook `PW_INDUCT`), `field.js` (hook `PW_FT54={valence(metal,n),timer(min),plate()->{g,ok},stars:()=>s}`).
2. Art `assets/art/ch5/p27..p35.jpg`, archive `a3` (+ reuse `p29, p32`).
3. Store: `sub(5,4)`, `best(5,'toy',4,s)`, `best(5,'ft',4,s)`.
4. iPad test: two-thumb control (magnet drag on one side, FLIP pad on the other) works with multi-touch (`pointerId` tracking); no iOS gesture conflicts (`touch-action:none` on the toy root); landscape strongly recommended (show a rotate hint in portrait); time-based sim; FT dials; stars; reload; offline.

---
## V.5 "The Field Becomes a Wave" (f5) · CORE · Part: RADIO LINK Mk I (system 10) · patches v5.14 to v5.16 · CHAPTER FINALE
Header small line: `HOLO-FILE V.5 · FIELDS AND WAVES`. Story `<h2>`: **Invisible rubber bands, a boy with a pin and thread, and the moment light turned out to be electric**. Picker hook: *Faraday pictured lines in empty space. A maths kid from Edinburgh turned them into equations, the equations made waves, and the waves had the exact speed of light.*
Sources: notes "Electromagnetic Field" (Faraday's lines, Maxwell's life, oscillating spheres, waves, Hertz, the units digression). Smile: **YES (p43), the chapter's only one.** Ledger unchanged (Avram 11, Vera 0).

### V.5 STORY (`chapters/ch5/f5/story.js`)
```js
/* Holo-file V.5 "The Field Becomes a Wave": STORY. Facts: ch5 notes, fields + Maxwell + waves + Hertz + units (paraphrased). Art: assets/art/ch5/p36..p43.jpg */
window.CH5_F5_STORY=[
 {img:'../../../assets/art/ch5/p36.jpg',alt:'In the big hangar, the suit stands far away at one end with Avram inside, helmet closed, waving his arms; at the other end Vera stands at a console cupping a hand to her ear; a long empty floor between them',lines:[
  ['n','LAB STATUS: SUIT ONLINE. COMMUNICATION: SHOUTING.'],
  ['a','(muffled) CAN YOU HEAR ME? I SAID THE LEFT GLOVE IS STICKY.'],
  ['v','I can hear that you’re saying something. The suit has power, motors and a charger. It has no way to talk.'],
  ['a','(muffled) WHAT?'],
  ['v','Last system in the chapter: Radio Link. For that we need to know what a field is.']]},
 {img:'../../../assets/art/ch5/p37.jpg',alt:'On the lab bench iron filings on a sheet of glass have arranged themselves into curved lines looping from one pole of a bar magnet underneath to the other; a cyan hologram above shows the same lines as stretchy rubber bands between a red and a blue sphere; Avram sprinkles more filings',lines:[
  ['v','Before Faraday, people said forces act across empty space, instantly, with nothing in between. He thought that was nonsense: a load only moves if a rope pulls it or a stick pushes it.'],
  ['v','So he imagines space full of lines, like rubber bands. Between opposite charges or opposite poles they pull them together. Between like ones they push apart.'],
  ['a','And the iron filings show the lines.'],
  ['v','For magnets, yes. A current in a wire has circular lines around it: that’s what pulled your compass. Move a wire across lines and you get a current: that’s induction.'],
  ['a','So the space around the magnet is doing the work.'],
  ['v','The field. That’s the big idea. Somebody just had to do the maths.']]},
 {img:'../../../assets/art/ch5/p38.jpg',alt:'An 1840s Edinburgh school: a ten-year-old boy in a round jacket proudly shows a table of paper polyhedra he has folded; in a second moment on the same page, a fourteen-year-old version of him draws a perfect oval on a board using two pins and a loop of thread',lines:[
  ['n','1840s. EDINBURGH.'],
  ['v','James Clerk Maxwell. You met him in Chapter IV with the demon. At school he’s forced through Greek verbs but loves geometry. His first success, he said: some solid shapes whose names he didn’t know.'],
  ['v','At fourteen he wins the school maths medal for drawing perfect ovals with pins and thread. Soon he has papers presented at the Royal Society of Edinburgh, read out by an adult, because a boy in a school jacket wasn’t supposed to stand at the podium.'],
  ['a','He was published before he could drive.'],
  ['v','Before cars existed, technically.']]},
 {img:'../../../assets/art/ch5/p39.jpg',alt:'An adult James Clerk Maxwell with a full dark beard sits at a desk by a window in the 1860s, sketching diagrams of looping field lines and wavy lines; papers are spread everywhere; a small bar magnet and a coil sit on the desk',lines:[
  ['n','1860s. MAXWELL’S EQUATIONS.'],
  ['v','Grown up, he writes Faraday’s pictures as equations. A changing magnetic field makes an electric push. A changing electric field, or a current, makes a magnetic field. Each field’s change is tied to the shape of the other.'],
  ['a','So they feed each other.'],
  ['v','Exactly. Which means a field doesn’t have to stay attached to a magnet or a charge. It can detach and travel.'],
  ['v','Later he becomes the first director of a new lab in Cambridge named after Cavendish. Remember the chain.']]},
 {img:'../../../assets/art/ch5/p40.jpg',alt:'A cyan hologram of two metal spheres, one red-glowing and one blue-glowing, joined by a wire; beside it a pendulum swinging; arrows show energy passing from the spheres’ electric glow into rings of magnetic field around the wire and back; Avram swings a key on a string in time with it',lines:[
  ['v','His example. Two spheres, one charged plus, one minus. The electric field between them stores energy, like a wound-up spring.'],
  ['v','Join them with a wire. Current flows, the charge drains, and the current makes a magnetic field. When the spheres are empty, all the energy is in the magnetic field.'],
  ['a','And then it stops.'],
  ['v','No. The current keeps going and charges the spheres the other way round. Then back again. Back and forth, until the wire’s heat eats it.'],
  ['a','It’s a pendulum. Swinging between electric and magnetic.'],
  ['v','And every swing throws off a wave into space: electric and magnetic fields at right angles to each other and to the direction it travels.']]},
 {img:'../../../assets/art/ch5/p41.jpg',alt:'A cyan hologram of two mismatched rulers side by side, one marked with a small spark symbol and one with a magnet symbol, and a glowing number between them that turns into a beam of light; Avram’s mouth falls open; Vera points at the beam',lines:[
  ['v','Now the best part. Electric charge can be measured in two systems of units: one built from Coulomb’s law, one built from Oersted’s magnetic effect. They don’t match. The conversion factor is about three times ten to the ten.'],
  ['a','Random number.'],
  ['v','It’s in centimetres per second. It comes out of Maxwell’s equations as the speed of his waves. And it is exactly the speed of light, which people had measured long before he was born.'],
  ['a','Wait. So light is…'],
  ['v','An electromagnetic wave. Very short ones. Electricity, magnetism and light: one subject.'],
  ['v','Gamow’s point: when two numbers that shouldn’t be related turn out equal, pay attention. That’s often a discovery waiting.']]},
 {img:'../../../assets/art/ch5/p42.jpg',alt:'Heinrich Hertz, a young German physicist with a dark beard in an 1880s lab, peers at a tiny spark leaping across a small gap in a wire loop on the far side of the room, while a larger spark gap apparatus on his bench crackles with a bright spark',lines:[
  ['n','1888. GERMANY.'],
  ['v','Maxwell dies before anyone catches his waves. Heinrich Hertz does it: a big spark on one side of his lab, and a tiny answering spark in a separate loop of wire across the room. Nothing connects them but the field.'],
  ['a','Wireless.'],
  ['v','Radio. Within a lifetime it was a whole industry. And your suit is about to get it.']]},
 {img:'../../../assets/art/ch5/p43.jpg',alt:'The suit in the hangar with a slim silver antenna fin along the back of the helmet glowing cyan; a holographic waveform flows from the helmet across the hangar to Vera’s headset; Avram inside, helmet closed, speaking normally; Vera at the far console, headset on, with a rare small half-smile',lines:[
  ['n','RADIO LINK Mk I: READY TO INSTALL. CHAPTER V: COMPLETE ON WIN.'],
  ['a','(on the radio, clear) Testing. Can you hear me now?'],
  ['v','Clearly. Unfortunately.'],
  ['a','The left glove is sticky.'],
  ['n','VERA SMILES. BRIEFLY. IT IS LOGGED.'],
  ['v','Noted. Power, motors, a charger and a radio. That’s the electrical age, installed.'],
  ['a','Hang on. If radio is light, and light has a speed… then your voice reaches me a tiny bit late.'],
  ['v','About a ten-millionth of a second across this hangar. Hold that thought. Next chapter, that tiny delay breaks physics.']]}
];
```
Image prompts (sheets L4, L5, H4, H6, H7; section 7):
- **p36** (lab): the big hangar; the suit far away at one end with Avram inside, helmet closed, waving; Vera at a console at the other end cupping a hand to her ear; long empty floor between.
- **p37** (lab): iron filings on glass over a bar magnet in curved looping lines; cyan hologram above of the same lines as stretchy rubber bands between a red and a blue sphere; Avram sprinkling more filings.
- **p38** (historical): 1840s Edinburgh school; a ten-year-old boy in a round jacket proudly showing paper polyhedra; in a second moment the same boy at fourteen drawing a perfect oval on a board with two pins and a loop of thread.
- **p39** (historical, ref crop of Ch IV p32 for Maxwell's adult face): adult James Clerk Maxwell with a full dark beard at a desk by a window, 1860s, sketching looping field lines and wavy lines (no legible equations); papers everywhere; a bar magnet and a coil on the desk.
- **p40** (lab): cyan hologram of two metal spheres (red glow, blue glow) joined by a wire, a pendulum beside them, arrows of energy passing into rings around the wire and back; Avram swinging a key on a string in time.
- **p41** (lab): cyan hologram of two mismatched rulers (a spark symbol, a magnet symbol) and a glowing figure between them becoming a beam of light (no digits); Avram mouth open; Vera pointing at the beam.
- **p42** (historical): Heinrich Hertz, young, dark beard, 1880s lab; a bright spark crackling across a gap on his bench and a tiny answering spark in a separate wire loop across the room that he peers at.
- **p43** (lab, FINALE): the suit in the hangar with a slim silver antenna fin along the back of the helmet glowing cyan; a holographic waveform flowing to Vera's headset; Avram inside, helmet closed; **Vera at the far console, headset on, with a rare small half-smile**. Plain chest.

### V.5 TOY: "Tune the Station" (`toys.js`, root `#tune-root`)
Toy `<h2>`: **Toy: Tune the Station**. Lead: *Three transmitters crowd one dial, and only one carries the message. The receiver only answers at an exact match, like a swing pushed in rhythm. The receiver's battery is running out. Then build a two-sphere oscillator that swings at a target period.*
**Physics.** Receiver response `A(f) = 1/√((1 − (f/f₀)²)² + (f/(f₀·Q))²)`, Q = 60. Stations at 0.920, 1.000, 1.070 MHz (dial 0.800–1.200, coarse 0.01 and fine 0.001 rings); one of them (random each run, hidden) carries a voice message, the others carry a carrier hum. Noise floor rises near the wrong stations. Oscillator `T = 2π√(LC)` (BONUS DATA, the standard formula; the book gives the picture, not the formula).
- **M1 "Find the Voice".** Receiver battery 60 s. Lock = within ±0.004 MHz of a station for 2 s; locking a hum station costs nothing but time. Pass: lock the voice station and hold 2 s, the message plays (text + optional audio): `SUIT TO LAB. LEFT GLOVE STICKY. OVER.`
- **M2 "Two Spheres".** Pick sphere pair C ∈ {10, 20, 40, 80 pF} and coil L ∈ {1.25, 2.5, 5, 10 mH}. Target period **2.0 µs ± 3%**. An energy bar sloshes between ELECTRIC and MAGNETIC at the chosen period beside a target ghost. Valid pairs: (10 mH, 10 pF), (5, 20), (2.5, 40), (1.25, 80). Coil heat grows with coil size (more wire): the slosh decays faster with big coils; the best pair is (1.25 mH, 80 pF).
**Win** (sets `subs[5]`; f5 also shows `#chapter-done`): M1 + M2. Stars: 1 + (M1 with ≥ 30 s battery left) + (M2 with the lowest-loss pair).
**On-screen text.** Readout `{f} MHz · SIGNAL {bar} · BATTERY {t} s`. Near a station `Station at {f}: carrier only.` / lock `LOCKED. Message: …`. M2 `Period {T} µs · target 2.0` / pass `Sloshing on time. Every swing throws a wave.` / big-coil note `On time, but the coil's heat is eating the swing.`. Win `RADIO LINK Mk I ONLINE. POWER SYSTEMS + COIL DRIVE + RADIO LINK: CHAPTER V COMPLETE.`
**Vera lines.** M1 sweeping fast: "Resonance is picky. Slow down near a peak." · Battery < 15 s: "The battery is not a suggestion." · M2 big coil: "Right rhythm, leaky swing. Less wire." · Win: "You tuned a radio by feel. Hertz did it with sparks. Same physics, better posture."
**Difficulty.** Easier: Q = 30, battery 90 s. Harder: Q = 120, stations 0.990/1.000/1.010.
**SVG (900x420).** A big vintage-style dial with coarse and fine rings, a signal meter, a battery strip; a waveform trace that cleans up at resonance. M2: two spheres and a coil with selectors, an ELECTRIC↔MAGNETIC energy bar, a pendulum ghost at the target period.
**Hook.** `window.PW_TUNE={mission:()=>m, dial(f)->{amp,station}, locked:()=>b, battery:()=>t, pick(C,L)->{T,decay}}`.
**Drummer's tie-in.** *A snare's wires buzz when the bass guitar hits one particular note: resonance. Radio tuning is the same trick: answer one frequency, ignore the rest.*

### V.5 FIELD TEST: "Moon Ping" (FORECAST) · optional
**Scenario.** *The Radio Link's first range test: bounce a pulse off the Moon. The echo will be buried in noise, so you have to know WHEN to listen. Then the lab's sensors pick up three mystery pulses: identify what each one is by its speed.*
**One level up.** The toy found a station by frequency. Here the player uses the speed Maxwell predicted, the Moon's distance (60 Earth radii, from Chapter III) and timing to forecast an echo, then runs it backwards to identify unknown waves.
**Physics.** Moon about 60 Earth radii away (Chapter III) = 384,400 km (BONUS DATA: average distance); c = 299,792 km/s (the book's 3×10¹⁰ cm/s, refined; BONUS DATA). Echo `t = 2·384,400/299,792 = 2.564 s`. Mystery pulses (distance one way, round-trip time): (a) radar off a mountain 15 km away, 100.0 µs → 300,000 km/s: **radio / light**; (b) a pulse 15 km away, 88.0 s → 341 m/s: **sound** (Chapter IV); (c) a pulse down a 15 km cable and back, 150 µs → 200,000 km/s: **an electromagnetic wave slowed by the cable** (BONUS, NOT IN THE BOOK).
**Inputs.** Step 1: type the echo forecast (s). Step 2: set a listening gate (start time and width, 0.01 s) on a noisy trace; `PING` shows whether the echo lands inside. Step 3: type each mystery pulse's speed (km/s); the lab labels it from the player's number.
**Stars.** ★ forecast within ±0.03 s · ★ the echo caught with a gate no wider than 0.10 s · ★ all three speeds within ±3%.
**Text.** `Echo at {t} s. Gate {a}–{b} s. {verdict}` with `Caught it. Hello, Moon.` / `Missed: you were listening at the wrong time.` / `Caught, but your gate is so wide you heard everything.`; mystery `Pulse {x}: {v} km/s → {label}`.
**Vera.** Start: "There and back. Don't forget the back." · Speed (b): "That one's slow. You've met it before, in a hot hangar." · 3 stars: "You pinged the Moon and caught the reply. Two and a half seconds. Light's quick, but space is big."

### V.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · V.5 · The Field Becomes a Wave</h2>
<div class="patch">
 <div class="pn"><h3>v5.14 — FARADAY / MAXWELL: THE FIELD</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>No more "action at a distance": space around charges and magnets is full of lines of force. Iron filings show them.</li>
  <li><span class="tag new">NEW FEATURE</span>Maxwell's equations: a changing magnetic field makes an electric push; a changing electric field or a current makes a magnetic field.</li>
  <li><span class="tag new">NEW FEATURE</span>Fields can detach and travel as waves. Two charged spheres on a wire slosh energy like a pendulum and radiate.</li>
  <li><span class="tag note">LORE</span>Maxwell: geometry kid, oval-drawing medal at 14, first director of Cambridge's Cavendish Laboratory.</li></ul></div>
 <div class="pn"><h3>v5.15 — LIGHT IS AN ELECTROMAGNETIC WAVE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>The ratio between electric and magnetic units = 3×10¹⁰ cm/s = the speed of light. Light is a very short electromagnetic wave.</li>
  <li><span class="tag fix">MERGE</span>Electricity + magnetism + light: one subject.</li></ul></div>
 <div class="pn"><h3>v5.16 — HERTZ: WAVES CAUGHT (1888)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A spark here makes a spark over there, with nothing between. Radio shipped; an industry followed.</li>
  <li><span class="tag note">LEDGER</span>Avram 11. Vera 0. Vera smiled (logged).</li>
  <li><span class="tag new">INSTALLED</span>RADIO LINK Mk I: antenna fin on the helmet. Win the toy to bring it online.</li>
  <li><span class="tag new">ONLINE</span><b>POWER SYSTEMS + COIL DRIVE + RADIO LINK. CHAPTER V COMPLETE.</b></li>
  <li><span class="tag note">NEXT</span>Chapter VI: light has a speed, and it is the same for everyone. That shouldn't be possible.</li></ul></div>
</div>
```
Part card: `RADIO LINK Mk I` · online `Radio Link Mk I installed. Antenna fin on the helmet, tuned to the lab. No more shouting across the hangar.` · offline `Tune in the voice station and build a two-sphere oscillator on time to bring this part online.`
`#chapter-done` box (f5, after win): `CHAPTER V COMPLETE · POWER SYSTEMS + COIL DRIVE + RADIO LINK ONLINE · ◀ Back to the suit`.

### V.5 LAB ARCHIVE records (unlock `subs[5]`)
```js
 maxwellSchool:{type:'DELETED SCENE',title:'Maxwell’s schooldays',sub:'Chapter V · the geometry boy',panels:[
  {img:'../assets/art/ch5/p38.jpg',alt:'Young Maxwell with his paper polyhedra and his pin-and-thread oval',lines:[
   ['n','DELETED SCENE. EDINBURGH, 1840s.'],
   ['v','Maxwell went to the Edinburgh Academy at ten, where most of the time went on Greek and Latin. He liked maths far more.'],
   ['v','In a letter he listed his first achievement as making a tetrahedron, a dodecahedron and two more shapes he didn’t know the names of.'],
   ['a','Relatable. I don’t know what they’re called either.'],
   ['v','At fourteen: the school maths medal, for a way of drawing perfect ovals with pins and thread. A few years later, two papers to the Royal Society of Edinburgh, on rolling curves and on elastic solids, read out by someone else because a boy in a school jacket wasn’t allowed at the podium.'],
   ['v','Then Cambridge at nineteen, a professor in Aberdeen at twenty-five, and in 1874 the first director of the Cavendish Laboratory.'],
   ['n','FILED. THE CAVENDISH CHAIN: LINK 2.']]}]},
 smasherTeaser:{type:'HOLO-RECORD',title:'The first atom smasher (teaser)',sub:'Chapter V · Leyden jars, grown up',panels:[
  {img:'../assets/art/ch5/a5.jpg',alt:'A cyan hologram in the lab of a tall stack of capacitor plates beside a glass tube, a bright beam inside the tube striking a small target that splits into two glowing fragments; Avram leans in; Vera holds up a hand like a stop sign',lines:[
   ['n','HOLO-RECORD. TEASER.'],
   ['v','Leyden jars grew up into capacitors: metal plates separated by air, glass or mica. They’re in every circuit you own.'],
   ['v','In Cambridge in the early 1930s, two physicists, Cockcroft and Walton, charge a bank of them to hundreds of thousands of volts and fire hydrogen nuclei down a glass tube. The fast particles split lithium atoms in two.'],
   ['a','They split an atom with a giant Leyden jar.'],
   ['v','Basically. The full story is in Chapter VIII. This is a trailer.'],
   ['n','FILED. DATE AND VOLTAGE IN OUR NOTES (“1930, 1 MILLION VOLTS”) DISAGREE WITH THE USUAL RECORD (1932, ABOUT 700,000 VOLTS). CHECK BEFORE CHAPTER VIII. BONUS, NOT IN THE BOOK.']]}]},
 units5:{type:'HOLO-RECORD',title:'Units confusion',sub:'Chapter V · esu, emu, and a factor of 3×10¹⁰',panels:[
  {img:'../assets/art/ch5/p41.jpg',alt:'The hologram of two mismatched rulers whose ratio becomes a beam of light',lines:[
   ['n','HOLO-RECORD. THE UNITS DESK, PART 2.'],
   ['v','Electric unit, Coulomb style: a charge that pushes an equal one 1 cm away with 1 dyne. Call it the esu.'],
   ['v','Magnetic style: define current by its magnetic push on a unit magnet pole 1 cm away. Charge flowing in that system is the emu.'],
   ['a','And they’re not the same size.'],
   ['v','Not even close. One emu is about 3×10¹⁰ esu. Like heat in calories versus ergs, with a conversion factor of about 4.2×10⁷. Physicists kept both and carried the factor around.'],
   ['v','Maxwell mixed the two in his equations, and the factor came out as a speed: the speed of light. The most productive bookkeeping accident in physics.'],
   ['a','And the mho is still ohm backwards.'],
   ['v','Unfortunately.']]}]},
```
`R` rows: `[5,'DELETED SCENE','Maxwell’s schooldays','Polyhedra, a pin-and-thread oval, and a paper read for him.','maxwellSchool',5],` `[5,'HOLO-RECORD','The first atom smasher (teaser)','Leyden jars, grown up, split an atom.','smasherTeaser',5],` `[5,'HOLO-RECORD','Units confusion','esu, emu and the factor that turned out to be light.','units5',5],`
(Key note: the Chapter III record already uses `units`, so this one is `units5`.)
Image prompt **a5** (lab, sheet L6): cyan hologram of a tall stack of capacitor plates beside a glass tube, a bright beam inside striking a small target that splits into two glowing fragments; Avram leaning in; Vera holding up a hand like a stop sign.

### V.5 BUILD PROMPT
1. `chapters/ch5/f5/`: `index.html` (title `Holo-file V.5 — The Field Becomes a Wave`), `f5.css`, `f5.js` (`CH5_F5_STORY`, `subs[5]`, `#chapter-done`), `story.js`, `toys.js` (hook `PW_TUNE`), `field.js` (hook `PW_FT55={forecast(s),gate(a,w),ping()->{t,caught},speed(x,v)->{label,ok},stars:()=>s}`).
2. Art `assets/art/ch5/p36..p43.jpg`, archive `a5` (+ reuse `p38, p41`).
3. Store: `sub(5,5)`, `best(5,'toy',5,s)`, `best(5,'ft',5,s)`; after the win `chapterDone(5)` is true if subs 1–4 are done.
4. iPad test: dial rotates with a one-finger circular drag and has a fine ring; audio only after a tap and only if sound is on (the message is also shown as text); the slosh animation is time-based; FT gate handles draggable; chapter-done box only when all five subs are done; stars; reload; offline.

---
## 6. CHAPTER-LEVEL BUILD PROMPT

### 6.0 Steps
1. **`assets/js/chapters.js`**, Chapter V row (currently `part:'Repulsors', people:'Faraday · Maxwell', icon:'repulsor', zone:'armR'`):
```js
 {n:5,roman:'V',part:'Power Systems · Coil Drive · Radio Link',people:'Franklin · Volta · Ohm · Faraday · Maxwell',status:'open',icon:'coil',zone:'armR',subs:5},
```
   The `repulsor` icon and name are retired (SUIT-PLAN rename 1). Add a `coil` icon to the hub's icon set (a simple wound coil, 3 loops); if the icon set can't be changed in this build, reuse `sound` temporarily and log it. Short hub label if needed: `Power, Coils & Radio`. Zone `armR` stays (Coil Drive lives in the joints and gloves). Status `open` only when this chapter ships; Chapter VI stays locked.
2. **`store.js`**: `REQ` gains `5:[1,2,3,4,5]`. Re-run the Chapter I–IV completion checks.
3. **`chapters/ch5/index.html`** (copy Chapter IV's picker), title `File V — The Age of Electricity`, three system badges (Power Systems · Coil Drive · Radio Link), SUBS:
```js
const SUBS=[
 {n:1,t:'Sparks & Fluids',who:'Gilbert · Du Fay · Franklin · Coulomb',q:'A static zap reboots the suit. A queen’s doctor turns a rock into a tiny Earth, and a man flies a kite into a storm (do not do this).',href:'f1/index.html',img:'../../assets/art/ch5/p7.jpg',state:'play'},
 {n:2,t:'Frog Legs & the Pile',who:'Galvani · Volta · Ohm',q:'The suit’s battery dies mid-test. To fix it: a fish that zaps, frog legs on a balcony rail, a stack of coins and salty cloth, and two men who tried to steal the credit.',href:'f2/index.html',img:'../../assets/art/ch5/p13.jpg',state:'play'},
 {n:3,t:'The Compass Twitch',who:'Oersted · Ampère',q:'A professor shows the most important experiment of the century to students who couldn’t care less. Weeks later a man in Paris is writing equations on the back of a cab.',href:'f3/index.html',img:'../../assets/art/ch5/p20.jpg',state:'play'},
 {n:4,t:'The Bookbinder',who:'Faraday',q:'A blacksmith’s kid binds books for seven years and reads every one. Then he washes bottles for a famous chemist, and stays forty-five years.',href:'f4/index.html',img:'../../assets/art/ch5/p31.jpg',state:'play'},
 {n:5,t:'The Field Becomes a Wave',who:'Faraday · Maxwell · Hertz',q:'Faraday pictured lines in empty space. A maths kid from Edinburgh turned them into equations, the equations made waves, and the waves had the exact speed of light.',href:'f5/index.html',img:'../../assets/art/ch5/p41.jpg',state:'play'}];
```
4. **Hub**: the right-arm zone lights when Chapter V completes; the segment bar counts it.
5. **Archive**: add 13 records to `records.js` (`cavendish, backwards, overreach, stolen, boredLecture, absent1, gadgets, diary, gravityCold, coinBattery, maxwellSchool, smasherTeaser, units5`). Replace old Chapter V placeholder rows in `archive/index.html` with the 13 rows given per file. `gravityCold` gets a `REOPENED IN VI.5 ›` link later (Chapter VI script). **Count: 13 records** (SUIT-PLAN listed 12; "overreach" and "backwards" are both kept; nothing dropped).
6. **`sw.js`**: add `chapters/ch5/index.html`, 30 file assets (5 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch5/p1..p43.jpg`, `a1..a6.jpg`; bump `CACHE`.
7. **Headless tests**: hooks `PW_COULOMB, PW_PILE, PW_MOTOR, PW_INDUCT, PW_TUNE, PW_FT51..55`; assert `chapterDone(5)` after all five; assert `PW_INDUCT` gives zero net charge for symmetric strokes without FLIP; assert `PW_MOTOR` timing uses `performance.now()`.
8. **Save string**: round-trip test with `ch["5"]`.
9. **Commits**: one per file plus one for the shell; push after each file's iPad test.

### 6.1 iPad Safari full-chapter test
T1 hub tile open (new coil icon) → File V with 5 cards. T2 four tabs per file, hash restore. T3 no page scroll/zoom during drags; two-thumb play in V.4 (multi-touch) and tap latency in V.3 (< 50 ms tap-to-flash). T4 portrait and landscape at 1024x768 and 834x1194 (V.4 shows a rotate hint in portrait). T5 sounds only after a tap and only if sound is on; every sound has a visual twin. T6 no flashing above 3 Hz (BURNOUT, sparks). T7 finish all five → Chapter V COMPLETE box in f5, hub right arm lit. T8 Archive: 13 Chapter V records open by file. T9 offline reload of every page. T10 save string round trip. T11 reset clears Chapter V.

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH5.md` when used)

**Counts: 49 shipped images (43 story panels p1–p43 + 6 archive panels a1–a6), 14 generation calls (6 lab sheets + 7 historical sheets + H0, a Faraday model sheet used only as a reference). Story images reused in the Archive: p2, p3, p13, p14, p20, p22, p24, p29, p32, p38, p41 (11); a1 is used for both panels of `cavendish`. Spare slots: L5-q4 (none: a4), L6-q3, L6-q4, H7-q4 (not shipped).**

**LAB HEADER** and **HISTORICAL HEADER**: exactly as Chapter II section 7, with one change to the historical header's setting sentence: "set in 1600–1890 England, Scotland, Germany, France, the Netherlands, Italy, Denmark and colonial Philadelphia", and the character sentence: "FARADAY always matches the Faraday model reference at the stated age." Lab references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`. Historical references: `docs/style/ref-hist-pythagoras.jpg` (+ `tools/sheets/ch5-H0/faraday-model.jpg` for H5 and H6; + a crop of `assets/art/ch4/p32.jpg` for H7's Maxwell). Never pass the Avram references to an H sheet. The suit's chest stays plain in every lab prompt; new parts go on the back pack, joints, gloves, boots and helmet.

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **H0** (reference only) | Michael Faraday at about 14: skinny London apprentice, plain shirt, leather apron, curly brown hair, bright eyes, three-quarter view, neutral background | Faraday at about 21: slim young man, curly brown hair, dark coat and white neckcloth | Faraday at about 40: curly hair receding slightly, side-whiskers, dark coat, alert | Faraday at about 55–58: greying-to-white curly hair, side-whiskers, kindly lined face |
| **L1** | p1 | p5 | p6 | p9 |
| **H1** | p2 | p3 | p4 | p7 (no lightning striking anyone) |
| **H2** | p8 | p11 (comic recoil, no injury) | p12 (frog legs look like a kitchen ingredient, no gore) | p13 |
| **L2** | p10 | p15 (exactly one small yellow rubber duck) | p16 | p18 |
| **H3** | p14 | p17 | p20 | p21 |
| **L3** | p19 | p25 | p26 | p27 |
| **H4** | p22 | p23 | p24 | p38 |
| **H5** | p28 | p29 | p30 | p31 |
| **L4** | p33 | p35 | p36 | p37 |
| **H6** | p32 | p34 | a3 | p42 |
| **L5** | p40 | p41 | p43 (Vera's rare small half-smile) | a4 |
| **H7** | p39 | a1 | a2 | spare |
| **L6** | a5 | a6 | spare | spare |

Each named panel uses that panel's per-panel prompt from its file section verbatim after "panel one (upper left):" etc. Every other Vera panel adds "Vera: neutral or dry expression, no smile". Teen-safety: p7 add "the storm is distant, nobody is struck"; p11 add "the fish and people are unharmed"; p12 add "no blood, no gore"; p6 add "the spark is between the tool's prongs, not on a person". Crops: `python3 tools/crop_sheet.py tools/sheets/ch5-L1/sheet.jpg assets/art/ch5 p1 p5 p6 p9 --w 576`, and so on in table order.

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY CHECKS
- **Paraphrase only.** Volta's letter, Faraday's letter about the coin battery, his Diary entries (1831 ring, 1831 magnet, 1845 glass, 1849 gravity), the "wash bottles" reply, the French editors' note and Maxwell's "hedrons" line are all summarised in our words. No quoted sentence from the book.
- **Corrections applied from SUIT-PLAN:** Franklin's book title is not printed. Cavendish's fortune is "very rich", not a figure; the line about women is omitted. Cockcroft–Walton "1930, 1 million volts" is not used in the story; the teaser record says "early 1930s, hundreds of thousands of volts" and flags the mismatch (usual record: 1932, about 700 kV). Hertz is one panel.
- **Left out on purpose:** Ampère's third anecdote in the notes (truncated, about a lecture-room habit) is not used.
- **Notes ambiguity:** the coin battery: our notes say seven halfpence with zinc discs cut from a zinc piece and six or seven salted-paper discs. The story says "seven halfpenny coins, seven discs of zinc, and paper soaked in salt water". Verify the count against the book.
- **BONUS, NOT IN THE BOOK (labelled in the UI):** cell voltage 0.75 V and 0.2 Ω; copper resistivity 0.017; the lamp and harness numbers; Ampère's rule in SI (2×10⁻⁷ I/r) and Earth's field 5×10⁻⁵ T; the right-hand grip rule; the winding factors in V.4 M2 (ordering from Faraday's own notes); 26.8 A·h = 96,500 C; atomic weights 58.7 and 52.0; `T = 2π√(LC)`; c = 299,792 km/s and the Moon at 384,400 km; the cable-slowed pulse; Carlisle and Nicholson's water-splitting; the drummer tie-ins for V.1 and V.2; dates for Davy's hiring (1812–13) and Coulomb (1780s).
- **Callbacks checked:** amber and Magnes are from Chapter I (f1). Maxwell's demon is Chapter IV (p32). The Moon's 60 Earth radii is Chapter III. Sound speed is Chapter IV.
- **Teen-safety:** Franklin's kite comes with an explicit "never try this" (story and patch notes). The eel and frog panels are comic and not gory. The coin battery record is a mention, not a recipe, and says "an adult and safety gear". No lightning on people.
- **Brand check:** no brands. "Repulsors" is not used anywhere; Coil Drive is in the joints and gloves (no glowing palms). Plain chest in every lab prompt. Napoleon appears unnamed in art (period uniform only) and named in text, as in the book.
- **Ledger:** enters at Avram 9 / Vera 0 → V.1 10 → V.4 11. Ends Chapter V at **Avram 11, Vera 0** (printed in v5.3, v5.7, v5.9, v5.13, v5.16).
- **Duck:** once, p15 (a rubber duck in the brine tray).
- **Vera's smile budget:** II.4, III.2, III.6, IV.5, V.5 → **5 smiles in 20 files** (one in four). Her first personal line is in V.4 (p31), with no smile; she looks away.

## 9. OPEN QUESTIONS (defaults used)
1. Chapter V's hub icon: the old `repulsor` icon is retired. Add a new `coil` icon (default), or reuse an existing one?
2. Vera's first personal line ("Nobody gave him a lab. He washed bottles.") followed by "You okay?" / "Fine." Is that the right size for her first crack, or should it be even smaller (no "You okay?")?
3. V.4's toy is a two-thumb game (drag plus hold). Fine on iPad in landscape (default), or simplify to one thumb with an auto-flip "rectifier" upgrade?
4. Ampère's "ghosted Napoleon" line: keep the joke (default)?
5. The Moon Ping Field Test adds a cable-slowed pulse (2/3 of light speed) as a BONUS third mystery. Keep it, or limit it to light and sound?
6. Two Chapter-VI setups are planted: the radio delay in the finale and the gravity cold case assigned to Einstein. OK to keep both?

---
END OF CHAPTER V SCRIPT.
