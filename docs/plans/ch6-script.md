# CHAPTER VI FULL CONTENT SCRIPT: "Relativistic Revolution" (system 11 Clocks & Navigation)

Project: Build the Suit (Physics Workshop). Source: Gamow, Chapter VI, via `/workspace/book-notes/ch6-gamow-notes.md` (paraphrase only; Newton's definitions, Galileo's cabin passage, the Fiske limerick and Einstein's 1919 reaction are summarised, never quoted; the limerick is described, not reproduced). Plan: `SUIT-PLAN.md` section 2, Chapter VI (5 sub-lessons; VI.4 is STRETCH). Structure, rules and conventions are identical to `ch3-script.md` to `ch5-script.md`. **Every number in this file was recomputed; where the notes disagree with the physics, section 8 says so.**
Written 2026-12-11. No images were made, the app was not touched, nothing was pushed.

---
## 0. CHAPTER-WIDE DECISIONS (edit here, not in the files)

| Setting | Value | Note |
|---|---|---|
| System | 11 **Clocks & Navigation**: VI.1 Light Ranger, VI.2 Chrono-Sync, VI.3 Mass-Energy Meter, VI.4 Spacetime Map (STRETCH), VI.5 Gravity-Aware Nav | hub: one chapter slot, 5 pips |
| STRETCH | VI.4 written in full and built by default. If cut: `REQ[6]=[1,2,3,5]`, its Archive record unlocks with `subs[3]`, and v6.10–6.11 fold into VI.5's patch notes as one line. | |
| Patch numbering | v6.0 to v6.15 | |
| Field Test | optional stars 0–3 | |
| Vera's smile | **1 of 5 files: VI.5 (finale, p44), with the gentle closing line the plan asks for.** Running total: II.4, III.2, III.6, IV.5, V.5, VI.5 = **6 smiles in 25 files**. | |
| Vera's arc (SUIT-PLAN) | Time jokes ("From where I'm standing, you're late."). **Avram is right for the first time and she says "…Huh." (VI.1, p9)**, then admits it in four words: "Your way is better." | |
| The Ledger | Enters at **Avram 11, Vera 0**. **Vera's first entry (the reserved one): VI.1, she loses the overboard puzzle to Avram's raft idea → Vera 1.** Avram +1 VI.2 (someone must be "really" moving: 12), +1 VI.3 (stack enough boosts and you pass light: 13). Ends at **Avram 13, Vera 1**. | |
| The duck | **Once**: Gamow's bottle-overboard puzzle is re-skinned with the duck (VI.1, p9; the Field Test reuses it). Teen-friendlier than a whisky bottle, and the duck finally gets a starring role. The UI notes "in Gamow's version it's a bottle". | |
| Payoffs | **Chapter V radio delay** → VI.1 opening (light/radio has a speed) and VI.2 (syncing clocks by radio). **Mercury cold case** (Ch III) → `CASE CLOSED` in VI.5. **Faraday's gravity-electricity cold case** (Ch V) → status update in VI.5: still cold. **Galileo's cabin** (II.3) → `CASE CLOSED (partial)` in VI.2. **Fizeau's 44%** (VI.1) → solved in VI.3. | |
| Hand-off | VI.5 ends on Einstein's photoelectric paper: "the other 1905 paper" → Chapter VII. | |

### 0.1 File map
```
chapters/ch6/index.html                 picker (5 cards, STRETCH chip on 4)
chapters/ch6/f1..f5/ index.html fN.css fN.js story.js toys.js field.js
assets/art/ch6/p1..p44.jpg  a1..a5.jpg  576 px crops
tools/sheets/ch6-H0 (Einstein model sheet, reference only), ch6-L1..L9, ch6-H1..H4      tools/PROMPTS_CH6.md = section 7
```
### 0.2 Storage: `ch["6"].subs["1".."5"]`, `ch["6"].toy[k]`, `ch["6"].ft[k]` (0–3, Math.max). `store.js` `REQ` gets `6:[1,2,3,4,5]` (STRETCH cut: `6:[1,2,3,5]`).
### 0.3 Page shell: as Chapter III (STRETCH chip on f4) and Chapter V (`#chapter-done` on f5).
### 0.4 Art rules: as Chapter V. Lab sheets pass both canonical Avram images + swatch + Vera sheet + Avram lab sheet. Historical sheets pass `docs/style/ref-hist-pythagoras.jpg`, plus `tools/sheets/ch6-H0/einstein-model.jpg` for every sheet with Einstein (H2, H3, H4), plus `tools/sheets/ch2-H0/galileo-model.jpg` for H1 (p3). H0 itself also passes `tools/sheets/ch4-H5/einstein-young-ref.jpg` and a crop of `assets/art/ch4/p34.jpg` (left half) so Chapter IV's young Einstein and this chapter's match. Relativity is mostly abstract, so most panels are lab holograms (32 lab vs 12 historical). No text in images, no legible equations; plain chest on the suit. Clocks & Navigation parts: wrist chronometer bands, a visor range-finder, a back-mounted gyro-nav unit; never the chest.

---
## VI.1 "The Ether Wind" (f1) · CORE · Part: LIGHT RANGER Mk I · patches v6.0 to v6.2
Header small line: `HOLO-FILE VI.1 · THE SPEED OF LIGHT`. Story `<h2>`: **The wind that wasn't there**. Picker hook: *Your radio is late. Light has a speed, so what is it moving through? Two Americans built the most sensitive experiment of the century to feel the "ether wind", and felt nothing.*
Sources: notes "Opening (crisis of the ether)", "The Velocity of Light", "Velocity of Light in a Moving Medium", "The Velocity of Light on the Moving Earth", "An Intermezzo". Smile: no. **Avram right, Vera: "…Huh." Vera's first Ledger entry (Vera 1).** **The duck appears here (p9).**

### VI.1 STORY (`chapters/ch6/f1/story.js`)
```js
/* Holo-file VI.1 "The Ether Wind": STORY. Facts: ch6 notes, ether + light speed + Fizeau + Michelson-Morley + intermezzo (paraphrased; the bottle is re-skinned as the duck). Art: assets/art/ch6/p1..p10.jpg */
window.CH6_F1_STORY=[
 {img:'../../../assets/art/ch6/p1.jpg',alt:'In the hangar, Avram in the suit with the helmet’s new antenna fin glowing holds up a finger while Vera at the far console watches a cyan readout showing two tiny pulses a hair apart; a stopwatch hologram floats between them showing an absurdly small fraction of a second',lines:[
  ['n','LAB STATUS: RADIO LINK ONLINE. DELAY ACROSS HANGAR: 0.0000001 s.'],
  ['a','(on the radio) You said my voice gets to you late. How late?'],
  ['v','About a ten-millionth of a second across the hangar. Radio is light, and light has a speed.'],
  ['a','Then the suit can measure distance with it. Ping, wait, divide.'],
  ['v','That’s the Light Ranger. But first: light is a wave. A wave of WHAT? Sound waves move through air. What does light wave through, in empty space?']]},
 {img:'../../../assets/art/ch6/p2.jpg',alt:'A cyan hologram fills the lab: the planets orbit through a shimmering transparent jelly-like substance labelled only by its glow; one corner shows a hand slowly sinking into a block of sealing wax while a hammer bounces off the same block; Avram pokes the jelly; Vera stands back',lines:[
  ['v','The 1800s answer: the ether. An invisible something filling all space. Light ripples through it.'],
  ['v','Problem one: light vibrates sideways, and sideways waves only travel through solids. Problem two: the planets have been sailing through it for billions of years without slowing down.'],
  ['a','So it’s a solid you can walk through. Sure.'],
  ['v','Lord Kelvin’s patch: it’s like sealing wax. Hit it fast and it’s hard as glass. Push it slowly and it flows. Light jiggles a million billion times a second; planets push gently.'],
  ['a','That’s not physics, that’s a patch note written at 3 a.m.'],
  ['v','Gamow more or less agrees.']]},
 {img:'../../../assets/art/ch6/p3.jpg',alt:'Night on two Italian hilltops: Galileo on one with a shuttered lantern and an assistant on the far hill with another; tiny beams of light between them across the dark valley; Galileo squints at the distant light with a frown',lines:[
  ['n','1600s. TWO HILLS. GALILEO, ONE LAST TIME.'],
  ['v','First try at light’s speed: Galileo and an assistant on two hilltops with covered lanterns. Uncover yours; when your partner sees it, he uncovers his. Time the round trip.'],
  ['a','And?'],
  ['v','Nothing measurable. Their reaction times swamped it. Light was too fast for lanterns. Then a Danish astronomer, Roemer, got a first number from the timing of Jupiter’s moons.']]},
 {img:'../../../assets/art/ch6/p4.jpg',alt:'A Paris apartment in 1849: Armand Fizeau, a neat Frenchman with side-whiskers, peers through an eyepiece past a spinning toothed wheel on a long shaft; a beam from a lamp passes through the gaps toward a distant mirror visible through an open window on a far hill',lines:[
  ['n','1849. PARIS.'],
  ['v','Armand Fizeau does it on the ground. Light goes through the gaps of a spinning toothed wheel, travels far away, and has to come through again. Gamow describes a version with two wheels on one long shaft, their teeth offset by half a tooth.'],
  ['v','Slow wheel: the light hits a tooth. Spin it fast enough, and while the light travels, the wheel turns just enough to put a gap in its way. At a few thousand revolutions per minute: light gets through.'],
  ['a','So from the spin speed and the distance…'],
  ['v','About three times ten to the ten centimetres a second. Three hundred thousand kilometres a second. Seven and a half trips around the Earth in one second.']]},
 {img:'../../../assets/art/ch6/p5.jpg',alt:'Léon Foucault, a slender Frenchman with a beard, in a darkened workshop beside a small rapidly spinning mirror on a turbine; a narrow beam bounces from it to a fixed mirror at the end of a long tube filled with water and back, landing on a scale slightly shifted',lines:[
  ['v','Foucault uses a spinning mirror instead, over just a few metres. Short enough to send the light through a tube of water.'],
  ['v','Light in water: slower than in air. Huygens wins that round against Newton, again.'],
  ['v','Then Fizeau asks: if water is FLOWING, does light get carried along, like sound in wind? He sends light both ways through moving water. It gets carried, but only about 44 percent of the water’s speed for water. Other liquids, other fractions.'],
  ['a','Forty-four percent? Why?'],
  ['v','Nobody knew for fifty years. Open case. It closes in file three.']]},
 {img:'../../../assets/art/ch6/p6.jpg',alt:'An 1887 basement laboratory in Cleveland: a large square stone slab floats in a circular trough of mercury, carrying mirrors, a lamp and a small telescope at its corners; Albert Michelson, a neat man with a moustache, peers into the telescope while Edward Morley, older with a long beard, slowly pushes the slab to rotate it',lines:[
  ['n','1887. CLEVELAND, OHIO.'],
  ['v','If there’s an ether, the Earth is flying through it at about 30 kilometres a second. There should be an ether wind, like sitting in an open car on a still day.'],
  ['v','Albert Michelson and Edward Morley build the most sensitive light experiment yet: a stone slab floating on a pool of mercury so they can turn it without shaking it. They split a beam: one half goes along the supposed wind and back, the other across it and back.'],
  ['a','And compare which one is late.'],
  ['v','Using the fringes from Chapter III. Gamow’s rounded numbers: turning the slab should shift the fringes by about 5 percent of a fringe. Easily visible.']]},
 {img:'../../../assets/art/ch6/p7.jpg',alt:'A cyan hologram river in the lab with two identical small motor launches: one heading upstream from a dock to a buoy and back, the other heading across the river to the far bank and back, angled into the current; Avram holds two stopwatches; Vera holds a third',lines:[
  ['v','Why should one be late? Picture a river. Two identical launches, same speed in the water. One goes upstream to a buoy and back. One goes straight across the same distance and back.'],
  ['a','Upstream is slow, downstream is fast, it evens out?'],
  ['v','It doesn’t. You lose more time fighting the current than you gain riding it. The across-boat also loses time, but less.'],
  ['v','So: both late, the upstream boat later. If the river runs faster than the boat, the upstream boat never comes back at all.'],
  ['a','So the ether wind should make one light beam lose the race.']]},
 {img:'../../../assets/art/ch6/p8.jpg',alt:'A cyan hologram of the interference fringes sitting perfectly still while the stone slab rotates beneath them; beside it a cartoon fencer lunges so fast his rapier is squashed into a flat disc; Avram laughs; Vera looks at the still fringes with narrowed eyes',lines:[
  ['n','RESULT: NO SHIFT.'],
  ['v','The fringes don’t move. At all. They try again later, higher up, in case the Earth drags the ether along. Nothing.'],
  ['v','Emergency patch from George Fitzgerald: everything moving through the ether shrinks along the direction of motion, by just the right amount to hide the effect. All materials, the same amount.'],
  ['a','That’s cheating.'],
  ['v','There’s a limerick about it, about a fencer so fast that his sword shrank to a disc. Gamow says the shrinking is half the truth. The other half takes Einstein.']]},
 {img:'../../../assets/art/ch6/p9.jpg',alt:'A cyan hologram of a river under a stone bridge: a small rowing boat heads upstream while a small yellow rubber duck bobs in the water behind it, having just fallen off at the bridge; further down, the same boat picks it up; Avram stands at the hologram grinning and holding up one finger; Vera stares at her tablet, then at him',lines:[
  ['n','INTERMEZZO. THE DUCK OVERBOARD. (IN GAMOW’S VERSION, IT’S A BOTTLE.)'],
  ['v','Gamow’s puzzle. A man rows upstream. Passing under a bridge, his duck falls overboard. Twenty minutes later he notices, turns round, rows back at the same speed, and grabs it one mile below the bridge. How fast is the river?'],
  ['a','Easy. Pretend you’re on a raft floating with the water. Then the water’s still and the duck just sits there. He rows away for twenty minutes, so he rows back for twenty. Forty minutes. Meanwhile the bridge floated one mile. A mile in forty minutes: one and a half miles an hour.'],
  ['v','…Huh.'],
  ['v','LEDGER: VERA, ONE. I was setting up equations. Your way is better.'],
  ['a','Can you say that again? Slower?'],
  ['v','No. And notice what you did: you picked a different point of view and the problem got simple. Hold onto that. Einstein is about to do it to the whole universe.']]},
 {img:'../../../assets/art/ch6/p10.jpg',alt:'Close-up of the suit’s helmet: a slim silver range-finder now sits at the top edge of the visor, firing a thin cyan pulse at a distant hangar wall and receiving its echo; a distance readout hologram floats beside it; Avram inside, smug; Vera, beside the suit, typing',lines:[
  ['n','LIGHT RANGER Mk I: READY TO INSTALL.'],
  ['v','Fire a light pulse, time the echo, halve it, multiply by light speed. Distance to anything you can see.'],
  ['a','And I solved a Gamow puzzle faster than you. Write that in the patch notes.'],
  ['v','It’s in the Ledger. That’s worse. Toy: two boats, one river, then a spinning wheel that chops light.']]}
];
```
Image prompts (sheets L1, L2, H1; section 7):
- **p1** (lab): hangar; Avram in the suit with the glowing antenna fin holding up one finger; Vera at the far console watching a cyan readout of two tiny pulses a hair apart; a stopwatch hologram between them (no digits).
- **p2** (lab): cyan hologram of planets orbiting through a shimmering transparent jelly; in one corner a hand slowly sinking into a block of sealing wax while a hammer bounces off the same block; Avram poking the jelly; Vera standing back.
- **p3** (historical, Galileo model ref, old Galileo): night on two Italian hilltops; Galileo with a shuttered lantern, an assistant on the far hill with another; tiny beams across the dark valley; Galileo squinting, frowning.
- **p4** (historical): 1849 Paris; Armand Fizeau, neat, side-whiskers, peering through an eyepiece past a spinning toothed wheel on a long shaft; a lamp beam through the gaps toward a distant mirror on a far hill seen through an open window.
- **p5** (historical): Léon Foucault, slender, bearded, darkened workshop; a small fast-spinning mirror on a turbine, a narrow beam bouncing to a fixed mirror at the end of a long water-filled tube and back onto a scale.
- **p6** (historical): 1887 Cleveland basement lab; a large square stone slab floating in a circular trough of mercury, mirrors, lamp and small telescope at its corners; Albert Michelson (neat, moustache) at the telescope; Edward Morley (older, long beard) slowly turning the slab.
- **p7** (lab): cyan hologram river with two identical small motor launches, one going upstream to a buoy and back, one crossing to the far bank angled into the current; Avram holding two stopwatches; Vera a third.
- **p8** (lab): cyan hologram of interference fringes perfectly still above a rotating stone slab; beside it a cartoon fencer lunging so fast his rapier is squashed into a flat disc; Avram laughing; Vera narrow-eyed at the fringes.
- **p9** (lab, THE DUCK): cyan hologram river under a stone bridge; a small rowing boat heading upstream while exactly one small yellow rubber duck bobs behind it; further downstream the same boat picking it up; Avram grinning, one finger up; Vera looking from her tablet to him, slightly thrown. No smile.
- **p10** (lab): close-up of the helmet with a slim silver range-finder along the top edge of the visor firing a thin cyan pulse at a distant wall and receiving its echo; a distance hologram (no digits); Avram smug inside; Vera typing beside the suit.

### VI.1 TOY: "River Launch Race" (`toys.js`, root `#river-root`)
Toy `<h2>`: **Toy: River Launch Race**. Lead: *Two identical launches, one river. One goes upstream and back, one goes across and back. Predict the race, then run Michelson's question backwards: from the time difference, find the current. Then spin Fizeau's wheel until the light gets through.*
**Physics.** Leg length L = 100 m, boat speed in water V = 5 m/s, river speed v. Upstream-and-back `t_u = (2L/V)/(1 − v²/V²)`; across-and-back `t_c = (2L/V)/√(1 − v²/V²)`; still water 40 s. At v = 3: t_u = 62.5 s, t_c = 50.0 s. v ≥ V: the upstream boat never returns (`LOST`). Cogwheel: N = 500 teeth, wheels D = 10.0 km apart (two wheels on one shaft, offset half a tooth, Gamow's version); light passes when the wheel turns half a tooth pitch in time D/c → `f = c/(2·N·D)` = **30 rev/s = 1,800 rpm** (and its odd multiples 5,400, 9,000…).
- **M1 "Call the Race".** River 3 m/s (shown). Player types both return times; pass within ±2 s each. `RACE` animates it.
- **M2 "Feel the Current".** River speed hidden (drawn from 1.5–4.0 m/s). Player can run races (max 3) and sees only the TIME DIFFERENCE `t_u − t_c`. Player sets a river-speed dial; pass within ±0.1 m/s. (This is the Michelson-Morley question with boats.)
- **M3 "Point of No Return".** Find the lowest river speed at which the upstream boat never comes back. Answer 5.0 m/s (dial snaps at 0.1). A short card: `For light, the "river" would have to flow at light speed.`
- **M4 "Cogwheel Chopper".** rpm slider 0–10,000 (10 rpm, with a fine ring); a detector lights when light passes (brightness falls off within ±60 rpm of a pass point). Find the LOWEST pass speed (1,800 ± 30 rpm), then type the speed of light from N, D and the rpm (`c = 2·N·D·f`): pass within ±3% of 300,000 km/s.
**Win** (sets `subs[1]`): M1–M4. Stars: 1 + (M2 in ≤ 2 races) + (M4 first pass found at 1,800, not a higher odd multiple).
**On-screen text.** Readout `RIVER {v} m/s · UP {tu} s · ACROSS {tc} s`. M1 pass `Across wins by {d} s. Fighting the current costs more than riding it pays back.`. M2 `Difference {d} s` / pass `Current: {v} m/s. You felt the river with two stopwatches.`. M3 `LOST: the upstream boat is going backwards.`. M4 `{rpm} rpm · {state}` / pass `Light gets through at {rpm} rpm. That makes c ≈ {c} km/s.`. Win `LIGHT RANGER Mk I ONLINE. Ping, wait, halve, multiply.`
**Vera lines.** M1 wrong (equal times): "Upstream costs more than downstream gives. Check it." · M2 third race: "Michelson didn't get unlimited races either." · M4 at 5,400: "That works, but it's not the first one. Slow down." · Win: "You measured light with a toothed wheel. Fizeau did it with a hill and a lot of patience."
**Difficulty.** Easier: ±3 s, M2 range shown narrower. Harder: M2 with timing noise ±0.3 s per race.
**SVG (900x420).** Top-down river with flow arrows (speed-scaled), two boats with wakes, a dock, a buoy and the far bank; two race clocks. M4: side view of two toothed wheels on a long shaft (distance compressed with a break symbol), a lamp, a detector, an rpm dial.
**Hook.** `window.PW_RIVER={mission:()=>m, predict(tu,tc)->{pass}, race()->{tu,tc,diff}, setRiver(v)->{pass}, rpm(f)->{lit}, light(c)->{pass}}`.
**Drummer's tie-in.** *Play to a click track coming through a speaker across the room and you're a few milliseconds late: sound has a speed. Drummers on big stages use in-ear monitors for exactly this reason. Light has the same problem, just a million times smaller.* (BONUS, NOT IN THE BOOK.)

### VI.1 FIELD TEST: "The Duck Overboard" (FORECAST) · optional
**Scenario.** *Rescue drill on the river. Each run, the duck falls off the boat at the bridge (Gamow's original: a bottle). The rower notices after a random time, turns at once and rows back at the same water-speed. The duck is picked up a known distance below the bridge. Before the drone footage plays, forecast the river's speed. Three runs, three new sets of numbers.*
**One level up.** The story solved one case by switching viewpoint. Here the numbers change each run, the boat's own speed is never given (it doesn't matter, which is the trap), and run 3 adds a twist: the rower turns back at a slower speed.
**Physics.** In the water's frame the duck is still, so the return trip takes the same time T as the outward one (same water-speed): river `v = d/(2T)`. Runs 1–2: T ∈ {10, 15, 20, 25, 30} min, d ∈ {0.5, 0.75, 1.0, 1.5} mi. Run 3: returns at 2/3 of the outward water-speed → return time 1.5T → `v = d/(2.5T)`.
**Inputs.** River-speed dial (mph, 0.05) per run; a toggle `SWITCH TO RAFT VIEW` that replays the scene in the water's frame (free, encouraged); `FORECAST`.
**Stars.** ★ runs 1 and 2 within ±5% · ★ run 3 within ±5% · ★ all three without opening the ground view replay.
**Text.** `River: {v} mph. You said {g}. {verdict}` with `Spot on.` / `Off by {p}%. Try riding with the water.` / run 3 `The rower came back slower: in the raft view, how long was the return?`
**Vera.** Start: "The boat's speed isn't given. That's not a mistake." · Run 3 miss: "Same trick. Different return time." · 3 stars: "Three ducks, three rivers. The raft view wins every time. I'm still annoyed."

### VI.1 PATCH NOTES
```html
<h2 class="hd">Patch notes · VI.1 · The Ether Wind</h2>
<div class="patch">
 <div class="pn"><h3>v6.0 — ROEMER / FIZEAU / FOUCAULT: LIGHT HAS A SPEED</h3><ul>
  <li><span class="tag fix">FIX</span>Galileo's lanterns: too slow to catch light. Roemer: first estimate from Jupiter's moons.</li>
  <li><span class="tag new">NEW FEATURE</span>Fizeau's toothed wheel (1849): about 3×10¹⁰ cm/s. Foucault's spinning mirror: slower in water. Huygens 2, Newton 0 on this one.</li>
  <li><span class="tag dep">OPEN CASE</span>Light in flowing water is dragged by only ~44% of the flow for water. Nobody knows why. (Solved in VI.3.)</li>
  <li><span class="tag dep">KNOWN ISSUE</span>The ether: a solid you can walk through, "sealing wax" patch by Kelvin. A mess.</li></ul></div>
 <div class="pn"><h3>v6.1 — MICHELSON & MORLEY: NULL RESULT (1887)</h3><ul>
  <li><span class="tag new">TEST</span>Stone slab on mercury, light split along and across the expected ether wind. Expected fringe shift (Gamow's rounded numbers): about 5%.</li>
  <li><span class="tag dep">RESULT</span><b>NO SHIFT.</b> Not at ground level, not higher up.</li></ul></div>
 <div class="pn"><h3>v6.2 — FITZGERALD: EMERGENCY PATCH</h3><ul>
  <li><span class="tag fix">HOTFIX</span>Moving bodies shrink along their motion, by just enough to hide the wind. Half the truth. (See: the limerick, Archive.)</li>
  <li><span class="tag note">LEDGER</span>Avram 11. <b>Vera 1</b> (lost the overboard puzzle to the raft view). First entry. Logged without comment.</li>
  <li><span class="tag new">INSTALLED</span>LIGHT RANGER Mk I: visor range-finder. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VI.2: a patent clerk cuts the knot.</li></ul></div>
</div>
```
Part card: `LIGHT RANGER Mk I` · online `Light Ranger Mk I installed. Ping, wait, halve, multiply by light speed: distance to anything in sight.` · offline `Call the race, feel the current, find the point of no return and chop light with a wheel to bring this part online.`

### VI.1 LAB ARCHIVE records (unlock `ch[6].subs[1]`)
```js
 fiske:{type:'RIVALRY FILE',title:'Fitzgerald vs the shrinking rapier',sub:'Chapter VI · the stopgap that was half right',panels:[
  {img:'../assets/art/ch6/p8.jpg',alt:'The still fringes and the cartoon fencer with a disc-shaped sword',lines:[
   ['n','RIVALRY FILE. FITZGERALD VS THE ETHER WIND.'],
   ['v','Michelson and Morley found no wind. Fitzgerald’s fix: moving things shrink along their motion, by exactly the factor that hides it. The same for steel, wood and glass.'],
   ['a','Suspiciously convenient.'],
   ['v','Physicists thought so too. People tried to explain it with forces between atoms, and failed. Someone wrote a limerick: a young fencer named Fiske was so quick that the shrinking turned his rapier into a disc.'],
   ['a','Okay, that’s actually funny.'],
   ['v','Gamow’s verdict: half true. The shrinking is real in a sense, but not because of an ether squeezing things. Einstein’s version: it depends on who’s measuring. File three goes further: you can’t even SEE it.'],
   ['n','FILED. VERDICT: RIGHT NUMBER, WRONG REASON.']]}]},
```
`R` row: `[6,'RIVALRY FILE','Fitzgerald vs the shrinking rapier','The stopgap that was half right.','fiske',1],`

### VI.1 BUILD PROMPT
1. `chapters/ch6/index.html` (picker, 5 cards, STRETCH chip on 4; from `chapters/ch5/index.html`; title `File VI — Relativistic Revolution`). `chapters/ch6/f1/`: `index.html` (title `Holo-file VI.1 — The Ether Wind`, back link `◀ File VI`), `f1.css`, `f1.js` (`CH6_F1_STORY`, `subs[1]` of chapter 6), `story.js`, `toys.js` (hook `PW_RIVER`), `field.js` (hook `PW_FT61={run:()=>{T,d,slow},guess(v)->{pass},raft(),stars:()=>s}`).
2. Art `assets/art/ch6/p1..p10.jpg` (archive reuses `p8`).
3. Store: `sub(6,1)`, `best(6,'toy',1,s)`, `best(6,'ft',1,s)`; `store.js` `REQ` gains `6:[1,2,3,4,5]`.
4. iPad test: boats animate in real time (time-based); timing inputs numeric; rpm slider has a fine ring and ± steppers; the raft-view replay toggle swaps frames smoothly; stars; reload; offline.

---
## VI.2 "Clocks Disagree" (f2) · CORE · Part: CHRONO-SYNC Mk I · patches v6.3 to v6.5
Header small line: `HOLO-FILE VI.2 · RELATIVITY OF TIME`. Story `<h2>`: **There is no "now" that everyone agrees on**. Picker hook: *A 26-year-old patent clerk throws the ether out of the window. Two trains pass, both crews check their watches, and both are sure the other one is wrong.*
Sources: notes "Biographical Fragment", "Relativity of Motion", "The Union of Space and Time". Smile: no (Vera's line: "From where I'm standing, you're late."). Ledger +1 → **Avram 12**.

### VI.2 STORY (`chapters/ch6/f2/story.js`)
```js
/* Holo-file VI.2 "Clocks Disagree": STORY. Facts: ch6 notes, biography + relativity of motion + simultaneity + time dilation (paraphrased; Newton's definitions and Galileo's cabin summarised). Art: assets/art/ch6/p11..p19.jpg */
window.CH6_F2_STORY=[
 {img:'../../../assets/art/ch6/p11.jpg',alt:'Avram at one end of the hangar and Vera at the other, both holding up wrist displays; two cyan clock holograms over their heads show slightly different times; a radio pulse travels between them as a thin line of light',lines:[
  ['n','LAB STATUS: TWO CLOCKS. TWO OPINIONS.'],
  ['a','My clock says I’m on time.'],
  ['v','From where I’m standing, you’re late.'],
  ['a','We’re in the same hangar.'],
  ['v','And it takes the radio time to get here. To sync two clocks you send a signal, it bounces back, and you take the middle of the round trip as the real moment. Today we find out that even that isn’t the end of it.']]},
 {img:'../../../assets/art/ch6/p12.jpg',alt:'A young Albert Einstein, about 26, with dark wavy hair and a small moustache, sits at a tall desk in the Swiss patent office in Bern in 1905; patent drawings of machines are pushed aside and he writes rapidly on a separate sheet; sunlight through tall windows',lines:[
  ['n','1905. BERN. THE PATENT OFFICE.'],
  ['v','Albert Einstein: born 1879 in Ulm, grew up in Munich, studied in Zurich, paid his way tutoring weaker students. Now a quiet, not very well-paid patent examiner.'],
  ['v','In 1905, at 26, he publishes three papers. One explains the pollen jiggle from Chapter IV. One is about light coming in packets: next chapter. The third has a boring title, about the electrodynamics of moving bodies.'],
  ['a','And that’s the one.'],
  ['v','That’s relativity.']]},
 {img:'../../../assets/art/ch6/p13.jpg',alt:'Ancient Phrygia: a young Alexander the Great in armour raises a sword above an enormous tangled knot of rope binding a yoke to a chariot pole; onlookers gasp; dramatic light',lines:[
  ['n','A KNOT IN ANCIENT ASIA.'],
  ['v','Gamow’s image. An ancient king tied a knot so complicated that whoever undid it would rule Asia. Alexander the Great didn’t untie it. He cut it.'],
  ['v','The ether was physics’ knot: a solid you walk through, a wind nobody feels, rods that shrink on cue. Einstein cuts it: there is no ether. Throw it out of the window.'],
  ['a','Then what’s light waving in?'],
  ['v','Nothing. The field itself is the thing. And without an ether to measure against, there’s no such thing as absolute motion.']]},
 {img:'../../../assets/art/ch6/p14.jpg',alt:'A closed, windowless shipping container converted into a lab rides on a flatbed truck down a smooth highway; a cutaway shows Avram inside with lasers, mirrors and a compass, shrugging; Vera sits on a crate reading',lines:[
  ['v','Remember Galileo’s cabin? Below deck on a smooth ship, nothing you do tells you you’re moving. Einstein extends it: light experiments, magnets, everything. No experiment inside can tell.'],
  ['a','Fine, but somebody is REALLY moving. The truck is moving, the road isn’t.'],
  ['v','LEDGER: AVRAM, TWELVE. The road is on the Earth, which goes round the Sun, which goes round the galaxy. Pick any of them and call it “still”. Physics works the same.'],
  ['a','So nobody is really still.'],
  ['v','Or everybody is. Same thing. CASE CLOSED (PARTIAL): GALILEO’S CABIN, NOW WITH LIGHT.']]},
 {img:'../../../assets/art/ch6/p15.jpg',alt:'A cyan hologram of two long trains passing in opposite directions on parallel tracks; on each train a brakeman in the middle swings a lantern, the engineer at the front and the conductor at the back hold up shining pocket watches; where the trains overlap, crews lean out to compare watches across the gap; Avram watches with his head tilted',lines:[
  ['n','EINSTEIN’S THOUGHT EXPERIMENT. NO REAL TRAINS WERE USED.'],
  ['v','Two trains pass each other. On each one, a brakeman in the middle flashes a lantern so the engineer at the front and the conductor at the back can set their watches: the light reaches both ends at once, so they agree.'],
  ['v','Now, as the trains pass, the crews compare watches across the gap. Each crew finds the OTHER train’s front and back watches disagree.'],
  ['a','Who’s right?'],
  ['v','Both. Neither train has a better claim to being still. “At the same time” depends on who’s asking.']]},
 {img:'../../../assets/art/ch6/p16.jpg',alt:'A cyan hologram of a dining car: a passenger eats soup, then steak, then dessert at the same table; below, the view from the ground shows the three courses spread out at three different places along the track',lines:[
  ['v','Here’s why it’s not crazy. A passenger in the dining car has soup, steak and dessert. Same table, different times.'],
  ['v','From the ground, the soup was eaten in one town and the dessert in another. Same place for him, different places for the ground.'],
  ['a','Obviously.'],
  ['v','Einstein’s point: it also works the other way. Same time in one frame can be different times in another. Space and time trade a little. You just never noticed, because trains are slow.']]},
 {img:'../../../assets/art/ch6/p17.jpg',alt:'A cyan hologram of a light clock: a pulse bouncing between two mirrors, straight up and down when at rest, and on a long zigzag path when the clock moves sideways fast; Avram follows the zigzag with his finger; Vera holds two identical wrist chronometers',lines:[
  ['v','And the clocks themselves. Make a clock from light bouncing between two mirrors. Moving past you fast, its light has to travel a longer zigzag. Same light speed, longer path, slower tick.'],
  ['a','So moving clocks run slow.'],
  ['v','By a factor that’s one over the square root of one minus speed squared over light speed squared. Near zero for anything you’ve ridden. Huge near light speed.'],
  ['a','And the moving guy thinks MY clock is slow?'],
  ['v','Yes. Each side says the other is slow. No contradiction, as long as they never come back together to compare. That’s a whole other argument.']]},
 {img:'../../../assets/art/ch6/p18.jpg',alt:'A cyan hologram of the Earth with a small satellite carrying a glowing clock in orbit and a matching clock on the ground, linked by a radio beam; tiny cosmic-ray particles streak down through the atmosphere in the background',lines:[
  ['v','Can you test it? Gamow suggests putting an atomic clock on a satellite and comparing it by radio with one on the ground.'],
  ['v','BONUS, NOT IN THE BOOK: it’s been done many times. Navigation satellites correct their clocks for it every day, or your map would drift kilometres. And particles from cosmic rays live longer when they move fast. That one is in a later chapter.'],
  ['a','So my phone’s map uses relativity.'],
  ['v','Every time it finds you.']]},
 {img:'../../../assets/art/ch6/p19.jpg',alt:'The suit’s forearm with a slim silver chronometer band glowing cyan around the wrist; a small cyan display shows two clocks being corrected toward each other by a radio pulse; Avram looks at his wrist; Vera checks hers',lines:[
  ['n','CHRONO-SYNC Mk I: READY TO INSTALL.'],
  ['v','Wrist chronometers that sync by radio, correct for the signal delay, and for speed. The suit and the lab now agree what time it is.'],
  ['a','So I’m not late anymore.'],
  ['v','You’re still late. Now it’s measured. Toy: make the train crews disagree on purpose.']]}
];
```
Image prompts (sheets L2, L3, L4, H2; section 7):
- **p11** (lab): Avram at one end of the hangar, Vera at the other, both holding up wrist displays; two cyan clock holograms above showing slightly different times (no digits, just offset hands); a thin line of light between them.
- **p12** (historical, Einstein model ref, age 26): 1905 Bern patent office; young Einstein, dark wavy hair, small moustache, at a tall desk, patent drawings pushed aside, writing rapidly on a separate sheet; tall sunlit windows.
- **p13** (historical): ancient Phrygia; young Alexander the Great in armour raising a sword above an enormous tangled rope knot binding a yoke to a chariot pole; onlookers gasping. No violence to people.
- **p14** (lab): a closed windowless shipping-container lab on a flatbed truck on a smooth highway; cutaway: Avram inside with lasers, mirrors and a compass, shrugging; Vera on a crate reading.
- **p15** (lab): cyan hologram of two long trains passing on parallel tracks; on each a brakeman mid-train with a lantern, engineer and conductor holding shining pocket watches; crews leaning out to compare; Avram head tilted.
- **p16** (lab): cyan hologram of a dining car, one passenger with soup, steak, dessert at one table; below, the ground view with the three courses spread along the track.
- **p17** (lab): cyan hologram light clock: a pulse bouncing straight between two mirrors at rest and on a long zigzag when moving; Avram tracing the zigzag; Vera holding two identical wrist chronometers.
- **p18** (lab): cyan hologram Earth with a small satellite carrying a glowing clock and a matching ground clock linked by a radio beam; faint cosmic-ray streaks in the atmosphere.
- **p19** (lab): the suit's forearm with a slim silver chronometer band glowing cyan; a small display of two clocks nudged together by a radio pulse; Avram looking at his wrist; Vera checking hers.

### VI.2 TOY: "Train Sync" (`toys.js`, root `#train-root`)
Toy `<h2>`: **Toy: Train Sync**. Lead: *A 100 m car with a lantern at each end. Set the speed and choose whose clocks you trust. Make the train crew call two flashes simultaneous while the platform swears they weren't, then flip it. Then slow a clock to half speed.*
**Physics.** c = 299.8 m/µs; car rest length L = 100 m (L/c = 333.6 ns). β = v/c slider 0–0.95 (0.01). γ = 1/√(1−β²). **Car-simultaneous** flashes (fired by the car's midpoint light) are seen from the platform as `Δt_platform = γ·β·L/c` apart (rear first). **Platform-simultaneous** flashes (fired by two platform posts as the car's ends pass) are seen by the car as `Δt_car = β·L/c` apart (front first). Light clock rate on the platform's watch: 1/γ.
- **M1 "Crew Says Yes".** Choose "flashes fired by: CAR". Pass when the car crew reads 0 ns and the platform reads ≥ **200 ns** apart: needs γβ ≥ 0.600 → **β ≥ 0.515**. At 0.60c: 250 ns.
- **M2 "Platform Says Yes".** Choose "fired by: PLATFORM". Pass when the platform reads 0 and the car reads ≥ 200 ns: needs **β ≥ 0.600**. (Asymmetry lesson: in M2 the platform posts are a car-length apart in the platform frame only after contraction; the hint card explains, no maths required.)
- **M3 "Half-Speed Clock".** A light clock rides on the car. Set β so the platform sees it tick at half rate: **β = 0.866 ± 0.01** (γ = 2). Player then types what the CAR crew says about the platform's clock (answer: also half rate; a slider of 0.25–2.0, pass at 0.5).
**Win** (sets `subs[2]`): M1–M3. Stars: 1 + (M1 at the minimum speed, 0.52–0.53c) + (M3's "the other side" answer right first time).
**On-screen text.** Readout `SPEED {b}c · γ {g} · CAR SAYS {dc} ns · PLATFORM SAYS {dp} ns`. M1 pass `The crew says "together". The platform says "rear first, by {dp} ns". Both are right.`. M2 pass `Now the platform says "together" and the crew disagrees. Equal rights.`. M3 `Moving clock: ×{r}` / pass `Half speed, seen from the platform. And the crew sees YOUR clock at half speed too.`. Win `CHRONO-SYNC Mk I ONLINE. Your clock, my clock, and the correction between them.`
**Vera lines.** M1 under-speed: "At walking speed the difference is a billionth of a billionth. Go faster. Much faster." · M3 answer "2.0": "Each side says the OTHER is slow. Both." · Win: "There is no master clock for the universe. You just proved it with lanterns."
**Difficulty.** Easier: 150 ns targets. Harder: 300 ns targets and a 50 m car.
**SVG (900x420).** Side view: a long silver car on rails, lanterns at both ends, platform with posts, two timelines below (CAR / PLATFORM) with flash markers. A frame toggle (CAR / PLATFORM) redraws the scene with the other one moving and the car contracted. M3: a vertical light clock with a zigzag trace.
**Hook.** `window.PW_TRAIN={mission:()=>m, speed(b), firedBy('car'|'platform'), readout:()=>{dc,dp,g}, other(r)->{pass}}`.
**Drummer's tie-in.** *Two drummers on opposite sides of a huge stage both think they're on the beat; to the audience in the middle, one is late. "On the beat" depends on where you're listening from.*

### VI.2 FIELD TEST: "Prove It With a Satellite" (FORECAST) · optional
**Scenario.** *Gamow's proposed test, our mission. A satellite carries an atomic clock; a matching one stays in the lab. Design the flight so the orbiting clock falls behind by exactly 1 microsecond (±10%) from speed alone. Then forecast what a navigation satellite's clock loses per day.*
**One level up.** The toy showed the effect at big fractions of light speed. Here speeds are tiny (thousandths of a percent of c), so the player must use the small-speed form and long times, and design an experiment instead of watching one.
**Physics.** For v ≪ c, lag `Δ ≈ T·v²/(2c²)`. Orbit choices: LOW (7.7 km/s, 3.29×10⁻¹⁰) → T ≈ 3,040 s ≈ **51 min** for 1 µs; HIGH (3.9 km/s, 8.45×10⁻¹¹) → T ≈ 3.3 h. Navigation-satellite forecast: 3.87 km/s for 1 day → **≈ 7.2 µs/day** (BONUS, NOT IN THE BOOK: this is the speed part only; gravity makes the same clock run FASTER by about 45 µs/day, which file five explains; real satellites correct for both).
**Inputs.** Orbit picker (LOW / HIGH), mission length (minutes, 1-min steps), `PREDICT` (type the lag in µs), `FLY` (shows the radio comparison); then the per-day forecast box.
**Stars.** ★ lag 0.9–1.1 µs · ★ done with the shortest mission (LOW orbit, 46–56 min) · ★ per-day forecast within ±10% (6.5–7.9 µs).
**Text.** `Clock lag after {T}: {d} µs. {verdict}` with `Experiment approved.` / `Too small to detect cleanly.` / `Overkill: the mission costs too much.`
**Vera.** Start: "Tiny speed, squared, halved. Then multiply by a long time." · Per-day miss: "Seconds in a day: 86,400. Don't make me count them." · 3 stars: "You designed a relativity test. The funding committee is impressed. I'm cautiously less unimpressed."

### VI.2 PATCH NOTES
```html
<h2 class="hd">Patch notes · VI.2 · Clocks Disagree</h2>
<div class="patch">
 <div class="pn"><h3>v6.3 — EINSTEIN: NO ETHER (1905)</h3><ul>
  <li><span class="tag note">LORE</span>Born 1879, Ulm. Munich, Zurich, tutoring for money. Patent examiner in Bern. Three papers at 26: the jiggle (IV.4), light packets (Chapter VII), relativity.</li>
  <li><span class="tag dep">DEPRECATED</span>The ether. Cut, like the Gordian knot.</li>
  <li><span class="tag new">NEW FEATURE</span>Only relative motion exists. Galileo's cabin rule now covers light, magnets, everything.</li>
  <li><span class="tag dep">DEPRECATED</span>Newton's absolute time.</li></ul></div>
 <div class="pn"><h3>v6.4 — SIMULTANEITY IS LOCAL</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Clocks are synced by light signals (take the middle of the round trip). Clocks synced on one train disagree when seen from another.</li>
  <li><span class="tag new">NEW FEATURE</span>Same place, different times for one observer → different places for another. And the reverse.</li></ul></div>
 <div class="pn"><h3>v6.5 — TIME DILATION</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Moving clocks tick slow by 1/√(1 − v²/c²). Each side says the other is slow.</li>
  <li><span class="tag note">TEST</span>Proposed: an atomic clock on a satellite. (Navigation satellites now correct for it daily: BONUS.)</li>
  <li><span class="tag note">CASE</span>Galileo's cabin (II.3): CLOSED (partial). Extended to light.</li>
  <li><span class="tag note">LEDGER</span>Avram 12 (someone must be "really" moving). Vera 1.</li>
  <li><span class="tag new">INSTALLED</span>CHRONO-SYNC Mk I: radio-synced wrist chronometers. Win the toy to bring them online.</li>
  <li><span class="tag note">NEXT</span>VI.3: a speed limit, and the most famous equation ever.</li></ul></div>
</div>
```
Part card: `CHRONO-SYNC Mk I` · online `Chrono-Sync Mk I installed. Suit and lab clocks sync by radio, corrected for delay and speed.` · offline `Make the crew and the platform disagree, both ways, and halve a clock's rate to bring this part online.`

### VI.2 LAB ARCHIVE records (unlock `subs[2]`)
```js
 timeCo:{type:'HOLO-RECORD',title:'Universal Time Company',sub:'Chapter VI · setting the world’s clocks, by hand',panels:[
  {img:'../assets/art/ch6/a1.jpg',alt:'A cyan hologram of an old-fashioned clerk in a bowler hat carrying a large ship’s chronometer in a wooden box from town to town, setting each church clock; then the same towns with radio masts sending a single time signal; Avram laughs; Vera holds up her wrist',lines:[
   ['n','HOLO-RECORD. THE UNIVERSAL TIME COMPANY.'],
   ['v','Newton’s absolute time assumes all the clocks in the universe agree. Gamow imagines a company that makes it so: an employee travels around with a master chronometer, setting every local clock.'],
   ['a','That’s a terrible job.'],
   ['v','Old navigators really did carry chronometers to know the time at home. Then radio replaced the clerk: one signal, travelling at light speed, sets everybody.'],
   ['v','On Earth the delay is tiny. Between planets it’s minutes or hours. That’s where you need Einstein’s rules, not the company’s.'],
   ['n','FILED. THE COMPANY HAS BEEN DISSOLVED.']]}]},
 cabinClosed:{type:'COLD CASE',title:'CASE CLOSED (partial): the cabin',sub:'Opened Chapter II · extended Chapter VI',panels:[
  {img:'../assets/art/ch2/p25.jpg',alt:'Galileo’s calm cabin below deck: fish bowl, flies, a dripping bottle',lines:[
   ['n','COLD CASE. OPENED: CHAPTER II.'],
   ['v','Galileo: in a closed cabin on a smoothly moving ship, flies, fish and drips behave as if the ship stood still. Mechanics can’t tell you’re moving.'],
   ['a','But light could, maybe.']]},
  {img:'../assets/art/ch6/p14.jpg',alt:'The windowless container lab on the truck, Avram shrugging inside',lines:[
   ['v','Michelson and Morley tried. Nothing. Einstein made it a law: no experiment of any kind, inside a smoothly moving room, reveals the motion.'],
   ['a','So why only “partial”?'],
   ['v','Because Galileo’s rule is for smooth, steady motion. Speeding up, slowing down and gravity are still open. File five.'],
   ['n','STATUS: CLOSED FOR STEADY MOTION. ACCELERATION: SEE VI.5.']]}]},
```
`R` rows: `[6,'HOLO-RECORD','Universal Time Company','Setting the world’s clocks by hand, then by radio.','timeCo',2],` `[6,'COLD CASE','CASE CLOSED (partial): the cabin','Galileo’s ship, now with light.','cabinClosed',2],`
Image prompt **a1** (lab, sheet L9): cyan hologram of an old-fashioned clerk in a bowler hat carrying a ship's chronometer in a wooden box from town to town setting church clocks, then the same towns with radio masts sending one signal; Avram laughing; Vera holding up her wrist.

### VI.2 BUILD PROMPT
1. `chapters/ch6/f2/`: `index.html` (title `Holo-file VI.2 — Clocks Disagree`), `f2.css`, `f2.js` (`CH6_F2_STORY`, `subs[2]`), `story.js`, `toys.js` (hook `PW_TRAIN`), `field.js` (hook `PW_FT62={orbit(o),length(min),predict(us),fly()->{lag,ok},perDay(us)->{pass},stars:()=>s}`).
2. Art `assets/art/ch6/p11..p19.jpg`, archive `a1` (+ reuse `p14`, Chapter II `p25`).
3. Store: `sub(6,2)`, `best(6,'toy',2,s)`, `best(6,'ft',2,s)`.
4. iPad test: frame toggle redraws instantly (no flicker); readouts in ns update live with the slider; the contracted car is visibly shorter in the platform view only; numeric inputs; stars; reload; offline.

---
## VI.3 "Speed Limit and the Famous Equation" (f3) · CORE · Part: MASS-ENERGY METER · patches v6.6 to v6.9
Header small line: `HOLO-FILE VI.3 · MECHANICS OF RELATIVITY`. Story `<h2>`: **Nothing outruns light, and energy has weight**. Picker hook: *Avram tries to stack thruster boosts past the speed of light. The universe adds them up its own way. Then a flashlight turns out to lose weight.*
Sources: notes "Relativistic Mechanics", "Mass and Energy". Smile: no. Ledger +1 → **Avram 13**.

### VI.3 STORY (`chapters/ch6/f3/story.js`)
```js
/* Holo-file VI.3 "Speed Limit and the Famous Equation": STORY. Facts: ch6 notes, velocity addition, Fizeau explained, mass increase, light pressure, E=mc2 (paraphrased; all numbers recomputed, see section 8). Art: assets/art/ch6/p20..p28.jpg */
window.CH6_F3_STORY=[
 {img:'../../../assets/art/ch6/p20.jpg',alt:'Avram at a whiteboard covered with a stack of arrows labelled only by length, each arrow adding to the last, the total arrow poking far past a glowing vertical line; he looks triumphant; Vera stands beside him with arms folded',lines:[
  ['a','Easy. Boost to half light speed. From there, boost another half. Done: light speed. One more boost and I’m past it.'],
  ['v','LEDGER: AVRAM, THIRTEEN.'],
  ['a','I haven’t even tried it!'],
  ['v','You don’t need to. Speeds don’t add the way you think. Not up there.']]},
 {img:'../../../assets/art/ch6/p21.jpg',alt:'Hendrik Lorentz, an elderly Dutch physicist with a neat white beard and spectacles, sits in a study in Leiden among papers of equations; a warm lamp; around 1900',lines:[
  ['n','HENDRIK LORENTZ. LEIDEN.'],
  ['v','Lorentz worked out the right formulas for switching between moving frames before Einstein, as a patch for the ether. Einstein showed they come straight out of two rules: no absolute motion, and light speed the same for everyone.'],
  ['a','So the formulas carry his name.'],
  ['v','The Lorentz transformation. He got the maths; Einstein got the meaning.']]},
 {img:'../../../assets/art/ch6/p22.jpg',alt:'A cyan hologram of a motorcycle racing forward along the flight deck of a large aircraft carrier ploughing through the sea; two arrows for the ship and the bike add to a third longer arrow',lines:[
  ['v','Gamow’s example. A carrier does 35 knots, about 40 miles an hour. A motorcycle races along its deck at 60. Speed over the sea: 100. Normal addition works fine.'],
  ['v','The true rule divides by one plus the product of the two speeds over light speed squared. At 40 and 60 miles an hour that’s a nothing-correction.'],
  ['a','And at three-quarters of light speed plus three-quarters?'],
  ['v','Zero point nine six. Not one point five. Add light speed to anything and you get light speed. It’s the ceiling.']]},
 {img:'../../../assets/art/ch6/p23.jpg',alt:'A cyan hologram of the old water tube from Fizeau’s experiment with light running through flowing water; a dial labelled only with a needle points to a little under half; a stamp with no text glows over it; Vera nods',lines:[
  ['n','OPEN CASE FROM VI.1: FIZEAU’S 44%.'],
  ['v','Remember water dragging light only part of its speed along? Put the speed of light in water and the speed of the water into Einstein’s adding rule.'],
  ['v','Out comes a drag of one minus one over the refractive index squared. For water, about 0.44. Exactly what Fizeau measured fifty years earlier.'],
  ['a','So nobody had to invent a sticky ether.'],
  ['v','Just the correct way to add. CASE CLOSED.']]},
 {img:'../../../assets/art/ch6/p24.jpg',alt:'A cyan hologram of a particle being pushed by an arrow; as its speed approaches a glowing light-speed line the particle swells and glows heavier, a curve rising steeply toward the line; Avram leans in',lines:[
  ['v','Keep pushing something and it gains speed more and more slowly. Its inertia grows: mass goes up by the same factor clocks slow down.'],
  ['v','At nine-tenths of light speed, about 2.3 times heavier. At light speed, infinite. That’s the speed limit, enforced.'],
  ['a','Has anyone seen it?'],
  ['v','BONUS, NOT IN THE BOOK: yes. Fast electrons in early 1900s experiments, and every particle accelerator since, get heavier exactly as predicted.']]},
 {img:'../../../assets/art/ch6/p25.jpg',alt:'A Russian laboratory around 1900: Pyotr Lebedev, a bearded scientist, peers at a tiny vane suspended in an evacuated glass bulb while a bright beam of light strikes it; in a framed picture on the wall a comet’s tail streams away from the Sun',lines:[
  ['n','PYOTR LEBEDEV. MOSCOW.'],
  ['v','Light pushes. Maxwell predicted it; Lebedev measured it with tiny vanes in a vacuum. Small on Earth, but in space it pushes comet tails away from the Sun.'],
  ['a','If it pushes, it carries momentum.'],
  ['v','And momentum means mass. Keep going.']]},
 {img:'../../../assets/art/ch6/p26.jpg',alt:'A cyan hologram of a garden hose spraying water against a wall and, beside it, a flashlight beam hitting a mirror, both with equal push arrows; Avram points between them',lines:[
  ['v','Gamow’s comparison. A hose spraying a wall pushes it, because the water has mass. A light beam pushes a mirror the same way.'],
  ['v','So the beam carries mass: its energy divided by light speed squared. Turn it around: energy equals mass times light speed squared.'],
  ['a','THAT equation.'],
  ['v','That one. Light speed squared is enormous, so a tiny mass is a huge energy.']]},
 {img:'../../../assets/art/ch6/p27.jpg',alt:'Lab at night: Avram shines a small flashlight at the hangar wall; floating cyan readouts show tiny mass figures; behind, a hologram of the Sun blazing; Vera stands very still, serious, watching the Sun hologram',lines:[
  ['v','A ten-watt flashlight loses about seven trillionths of a gram every minute. The Sun loses hundreds of billions of tonnes a day, and has been doing it for billions of years.'],
  ['a','So nuclear energy is just…'],
  ['v','Mass, turned into energy. A bomb the size of the first ones converts less than a gram. And it goes the other way too: a burst of energy can make a pair of particles out of nothing.'],
  ['v','Einstein was a pacifist. He still signed a letter that helped start the bomb project, because he feared who else would build it. That’s in the archive. It’s not a joke.']]},
 {img:'../../../assets/art/ch6/p28.jpg',alt:'The suit’s visor with a small cyan gauge in the corner showing a mass reading next to an energy bar; Avram flexes his fingers in the gauntlet; Vera checks a readout',lines:[
  ['n','MASS-ENERGY METER: READY TO INSTALL.'],
  ['v','A gauge that shows the suit’s mass climbing as you push toward light speed, and how much energy weighs.'],
  ['a','So I can’t break the light barrier.'],
  ['v','Nobody can. You can get close and get very heavy. Toy: try anyway.']]}
];
```
Image prompts (sheets L4, L5, H2; section 7):
- **p20** (lab): Avram at a whiteboard of stacked arrows adding up, the total poking past a glowing vertical line; triumphant; Vera arms folded.
- **p21** (historical): Hendrik Lorentz, elderly Dutch physicist, neat white beard, spectacles, in a Leiden study with papers of equations, warm lamp, c. 1900.
- **p22** (lab): cyan hologram of a motorcycle racing along a carrier's flight deck at sea; three arrows (ship, bike, total).
- **p23** (lab): cyan hologram of Fizeau's water tube with light running through flowing water; a dial needle a little under half; a blank glowing stamp; Vera nodding.
- **p24** (lab): cyan hologram of a pushed particle swelling and glowing as it nears a light-speed line; a steeply rising curve; Avram leaning in.
- **p25** (historical): Moscow lab c. 1900; Pyotr Lebedev, bearded, peering at a tiny vane in an evacuated glass bulb struck by a bright beam; a framed comet picture with its tail away from the Sun.
- **p26** (lab): cyan hologram of a hose spraying a wall beside a flashlight beam hitting a mirror, equal push arrows; Avram pointing between them.
- **p27** (lab, night): Avram shining a small flashlight at the hangar wall; floating cyan readouts (no legible text); a blazing Sun hologram behind; Vera very still and serious.
- **p28** (lab): the suit's visor corner with a small cyan gauge (mass dial beside an energy bar); Avram flexing the gauntlet; Vera checking a readout.

### VI.3 TOY: "Speed Adder" (`toys.js`, root `#adder-root`)
Toy `<h2>`: **Toy: Speed Adder**. Lead: *Each thruster stage boosts you by 0.6c relative to where you just were. Stack as many as you like. Watch what the universe does with your arithmetic. Then weigh the suit at speed.*
**Physics.** `V = (v₁+v₂)/(1+v₁v₂/c²)`. Stacking 0.6c boosts: **0.6000 → 0.8824 → 0.9692 → 0.9923 → 0.9981 → 0.9995** (never 1). Mass `m = m₀γ`, suit m₀ = 200 kg: at 0.9c γ = 2.294 → **459 kg**; at 0.99c γ = 7.09 → 1,418 kg. Galilean "naive" total shown alongside in grey (0.6, 1.2, 1.8…).
- **M1 "Beat Light".** Fire stages until the naive total exceeds 3c (5 stages). Real speed stays below 1. Pass on 5 stages, with the prompt "What's your real speed?" (typed, ±0.001 → 0.9981).
- **M2 "Two Ships".** Two ships head toward each other at 0.75c each. Type their closing speed as one measures the other: **0.96c** (±0.005).
- **M3 "Weigh the Suit".** Set speed so the suit's mass reads 459 ± 5 kg; type the speed: **0.90c** (±0.005). Bonus: mass at 0.99c.
**Win** (sets `subs[3]`): M1–M3. Stars: 1 + (M1 typed right first time) + (M3 bonus within 2%: 1,390–1,450 kg).
**On-screen text.** Readout `STAGES {n} · NAIVE {nv}c · REAL {r}c · SUIT {m} kg`. M1 pass `You did the arithmetic for 3c. The universe gave you {r}c.`. M2 pass `0.75 + 0.75 = 0.96. In this universe.`. Win `MASS-ENERGY METER ONLINE. You're heavy and still slower than light.`
**Vera lines.** M1 typed "3": "That's the grey line. Look at the cyan one." · M2 first: "Divide by one plus the product. Light speed counts as 1." · Win: "Avram, thirteen. Physics, everything."
**Difficulty.** Easier: 0.5c stages, hints show the formula filled in. Harder: 0.8c stages, ±0.0005.
**SVG (900x420).** A horizontal speed track 0 to 1c with a hard glowing wall at 1; a grey ghost marker running off-screen with naive totals; the cyan marker creeping toward the wall. Right panel: a suit silhouette (red and silver, plain chest) on a scale with a rising number.
**Hook.** `window.PW_ADDER={mission:()=>m, stage(), reset(), speed(b), answer(x)->{pass}, readout:()=>{n,naive,real,mass}}`.
**Drummer's tie-in.** *Turning up an amp: each extra notch adds less and less volume as it nears the speaker's maximum. Speed works like that near light.*

### VI.3 FIELD TEST: "Scale or No Scale" (AUDIT) · optional
**Scenario.** *An inventor claims his balance can weigh energy. It resolves 1 microgram (a millionth of a gram). Audit five of his claimed experiments: for each, estimate how much mass changes, then rule DETECTABLE or NOT.*
**One level up.** Toy: the formula at fantastic speeds. Here the player uses E = mc² on everyday and nuclear energies, compares to a real-world limit and makes a call, not a calculation drill.
**Physics.** Δm = E/c² (c² = 9×10¹⁶ J/kg).
| Case | Energy | Δm | Ruling |
|---|---|---|---|
| Burn 1 kg of fuel | 4.5×10⁷ J | **0.5 µg** | NOT |
| Heat 1 L water by 80 °C | 3.35×10⁵ J | **3.7 ng** | NOT |
| Charge a phone battery | 5×10⁴ J | **0.56 ng** | NOT |
| An early atomic bomb (20 kt) | 8.4×10¹³ J | **0.93 g** | DETECTABLE |
| Fission of 1 kg of uranium | 8.2×10¹³ J | **0.91 g** | DETECTABLE |
**Inputs.** Per case a log slider for Δm (ng … g, with unit labels) and a DETECTABLE / NOT toggle; `FILE AUDIT`.
**Stars.** ★ all five rulings right · ★ ≥ 4 estimates within a factor of 2 · ★ all five within a factor of 2.
**Text.** `Case {k}: {dm}. Balance limit 1 µg. {ruling}`. Final `Audit filed: chemistry is real, but its mass change is unweighable. Only nuclear changes show on a scale.`
**Vera.** Start: "Divide by nine followed by sixteen zeros. Then decide." · Fuel case marked DETECTABLE: "Half a microgram. His balance can't. Neither can anyone's, really." · 3 stars: "Audit accepted. The inventor would like a word. I said no."

### VI.3 PATCH NOTES
```html
<h2 class="hd">Patch notes · VI.3 · Speed Limit and the Famous Equation</h2>
<div class="patch">
 <div class="pn"><h3>v6.6 — LORENTZ TRANSFORMATION, VELOCITY ADDITION</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Speeds add as (v₁+v₂)/(1+v₁v₂/c²). Carrier + motorcycle: 40 + 60 = 100 mph (correction invisible). 0.75c + 0.75c = 0.96c.</li>
  <li><span class="tag fix">FIX</span>Fizeau's 44% (VI.1) solved: drag = 1 − 1/n² ≈ 0.44 for water. No sticky ether needed.</li></ul></div>
 <div class="pn"><h3>v6.7 — LIGHT SPEED IS THE LIMIT</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Mass grows by 1/√(1 − v²/c²): ×2.3 at 0.9c, infinite at c. (Seen in fast electron beams: BONUS.)</li>
  <li><span class="tag note">LEDGER</span>Avram 13 (stack enough boosts and you pass light). Vera 1.</li></ul></div>
 <div class="pn"><h3>v6.8 — E = mc²</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Light pushes (Maxwell; Lebedev measured it; comet tails). So it carries momentum, so mass: m = E/c².</li>
  <li><span class="tag note">SCALE</span>Flashlight: ~7 trillionths of a gram a minute. The Sun: hundreds of billions of tonnes a day. An early atomic bomb: under a gram converted.</li>
  <li><span class="tag new">NEW FEATURE</span>Also in reverse: energy can become a particle pair.</li>
  <li><span class="tag new">INSTALLED</span>MASS-ENERGY METER. Win the toy to bring it online.</li></ul></div>
 <div class="pn"><h3>v6.9 — HOTFIX: YOU CAN'T SEE THE SHRINK</h3><ul>
  <li><span class="tag fix">FIX</span>BONUS, NOT IN THE BOOK: in 1959 it was worked out that a fast object photographed with a camera looks rotated, not squashed, because light from its far parts left earlier. Contraction is measured, not seen. See the MYTH BUSTED record.</li>
  <li><span class="tag note">NEXT</span>VI.4: time becomes a direction.</li></ul></div>
</div>
```
Part card: `MASS-ENERGY METER` · online `Mass-Energy Meter installed. Shows suit mass rising with speed, and what energy weighs.` · offline `Stack boosts, close on a ship and weigh the suit at speed to bring this part online.`

### VI.3 LAB ARCHIVE records (unlock `subs[3]`)
```js
 rodMyth:{type:'MYTH BUSTED',title:'The rod you could photograph shrinking',sub:'Chapter VI · Gamow’s airliners vs a 1959 hotfix',panels:[
  {img:'../assets/art/ch6/a2.jpg',alt:'A cyan hologram of two airliners passing each other at a ridiculous speed, one carrying a long measuring rod painted in stripes, a special high-speed camera on the other; the photo frame shows the rod looking turned at an angle rather than squashed; Avram squints at it; Vera holds a marker',lines:[
   ['n','MYTH BUSTED. CLAIM: A FAST ROD WOULD PHOTOGRAPH AS SHORTER.'],
   ['v','Gamow imagines two airliners passing at near light speed. Measure the other plane’s rod with clocks and signals, and it’s shorter. Agreed.'],
   ['a','So a photo would show it squished.'],
   ['v','That’s the myth. BONUS, NOT IN THE BOOK: in 1959 physicists noticed a camera catches light that left different parts of the rod at different times. The rod looks rotated, not squashed.'],
   ['v','The contraction is real. It just isn’t a picture. Measurement and seeing aren’t the same thing.'],
   ['n','VERDICT: SHRINK REAL, PHOTO MYTH. BUSTED.']]}]},
 letter1939:{type:'HOLO-RECORD',title:'The letter',sub:'Chapter VI · 1939',panels:[
  {img:'../assets/art/ch6/a3.jpg',alt:'Albert Einstein in his sixties, white hair, in a cardigan, sitting at a plain wooden table on a summer porch, pen in hand, looking down at a short typed letter with a grave, thoughtful expression; quiet afternoon light',lines:[
   ['n','HOLO-RECORD. 1939.'],
   ['v','Einstein hated war all his life. In 1939, worried that Germany might build a bomb from the mass-energy idea, he signed a letter to President Roosevelt urging the United States to look into it.'],
   ['v','BONUS, NOT IN THE BOOK: he did not work on the bomb itself, and he later said signing that letter was something he regretted.'],
   ['a','Because of what came after.'],
   ['v','Yes. The equation is just true. What people do with it is the hard part.'],
   ['n','FILED.']]}]},
 radPressure:{type:'HOLO-RECORD',title:'Light pushes',sub:'Chapter VI · Lebedev and the comets',panels:[
  {img:'../assets/art/ch6/p25.jpg',alt:'Lebedev with his vane in a glass bulb, a comet picture on the wall',lines:[
   ['n','HOLO-RECORD. LIGHT PRESSURE.'],
   ['v','Maxwell’s equations said light should press on what it hits. Lebedev, in Moscow, caught it with tiny vanes hung in a near-vacuum.'],
   ['a','Why a vacuum?'],
   ['v','Air heated by the light pushes harder than the light does. He had to get rid of it. And in space, with no air, sunlight pushes comet tails away from the Sun.'],
   ['n','FILED. LEADS TO E = mc².']]}]},
 fizeauMystery:{type:'COLD CASE',title:'CASE CLOSED: Fizeau’s 44%',sub:'Opened VI.1 · closed VI.3',panels:[
  {img:'../assets/art/ch6/p4.jpg',alt:'Fizeau’s cogwheel apparatus',lines:[
   ['n','COLD CASE. OPENED: VI.1.'],
   ['v','Fizeau timed light, then sent it through flowing water. The water dragged it along, but only by a bit under half of what you’d expect.'],
   ['a','Partial drag. Weird.']]},
  {img:'../assets/art/ch6/p23.jpg',alt:'The water-tube hologram with the dial a little under half',lines:[
   ['v','Einstein’s adding rule, applied to light in water plus the water’s speed, gives a drag of one minus one over n squared. For water, 0.44.'],
   ['n','STATUS: CASE CLOSED. 50 YEARS LATE, ON TIME.']]}]},
```
`R` rows: `[6,'MYTH BUSTED','The rod you could photograph shrinking','Shrink real, photo myth.','rodMyth',3],` `[6,'HOLO-RECORD','The letter','1939. Not a joke.','letter1939',3],` `[6,'HOLO-RECORD','Light pushes','Lebedev and the comets.','radPressure',3],` `[6,'COLD CASE','CASE CLOSED: Fizeau’s 44%','Solved by the adding rule.','fizeauMystery',3],`
Image prompts: **a2** (lab, sheet L9): cyan hologram of two airliners passing at absurd speed, one with a long striped measuring rod, the other with a special high-speed camera; a photo frame showing the rod looking turned, not squashed; Avram squinting; Vera with a marker. **a3** (historical, sheet H4, Einstein model ref, age ~60): Einstein, white hair, cardigan, at a plain wooden table on a summer porch, pen in hand, looking gravely at a short typed letter (no legible text); quiet afternoon light. Calm, no war imagery.

### VI.3 BUILD PROMPT
1. `chapters/ch6/f3/`: `index.html` (title `Holo-file VI.3 — Speed Limit and the Famous Equation`), `f3.css`, `f3.js` (`CH6_F3_STORY`, `subs[3]`), `story.js`, `toys.js` (hook `PW_ADDER`), `field.js` (hook `PW_FT63={estimate(k,g),rule(k,'yes'|'no'),file()->{right,within2},stars:()=>s}`).
2. Art `p20..p28`, archive `a2`, `a3` (+ reuse `p4`, `p23`, `p25`).
3. Store: `sub(6,3)`, `best(6,'toy',3,s)`, `best(6,'ft',3,s)`.
4. iPad test: STAGE button debounced (one stage per tap); the cyan marker never reaches the wall (display 4 decimals); log sliders snap to ½-decades with fine drag; stars; reload; offline.

---
## VI.4 "The World of Four Dimensions" (f4) · STRETCH · Part: SPACETIME MAP · patches v6.10 to v6.11
Header small line: `HOLO-FILE VI.4 · STRETCH · FOUR-DIMENSIONAL WORLD`. Story `<h2>`: **Every event needs four numbers**. Picker hook: *Meet me on the fifteenth floor at eight. That's four numbers, and the fourth one isn't like the others. A lunch on Mercury and a party on Pluto: which happened first? Depends who you ask.*
Sources: notes "The Four-Dimensional World". Smile: no. Ledger: no change.
**Stretch audit v2 (2026-12-11):** story, toy, notes and prompts were complete; three gaps fixed in place: (1) **M3 was a single button press** and is now a six-pair "Flip Hunt" (sweep, find the flip speed, spot the pairs that never flip); (2) the **Field Test used a 3-way SEND / TOO LATE / ALREADY DONE toggle, which is multiple choice**: it now asks for two clock times per card and the stamp is derived; (3) **no Archive record**: added `sizeOfNow` (reuses `p34`, zero new images).

### VI.4 STORY (`chapters/ch6/f4/story.js`)
```js
/* Holo-file VI.4 "The World of Four Dimensions" (STRETCH): STORY. Facts: ch6 notes, Minkowski, events and world-lines, the light cone, Mercury/Pluto (paraphrased). Art: assets/art/ch6/p29..p34.jpg */
window.CH6_F4_STORY=[
 {img:'../../../assets/art/ch6/p29.jpg',alt:'A cyan hologram of a tall city block with a grid laid over it; one window on a high floor glows; a clock face floats beside it; Avram counts on his fingers; Vera leans on the hologram table',lines:[
  ['v','To meet someone you need four numbers. The street, the cross street, the floor, and the time.'],
  ['a','Fifteenth floor, eight o’clock.'],
  ['v','Three numbers say where, one says when. Physicists call that whole thing an event. Before Einstein, time was a separate list. After him, it’s part of the map.'],
  ['a','A map with time on it.']]},
 {img:'../../../assets/art/ch6/p30.jpg',alt:'Hermann Minkowski, a German mathematician in his forties with a dark moustache, wire-rimmed glasses and a high collar, stands before a large audience in a lecture hall in 1908, gesturing at a chalkboard covered with crossed diagonal lines',lines:[
  ['n','1908. HERMANN MINKOWSKI.'],
  ['v','Minkowski, a German mathematician who followed Einstein’s papers closely, said: treat time as a fourth direction, alongside the three of space. One four-dimensional world.'],
  ['v','BONUS, NOT IN THE BOOK: he had once been Einstein’s maths teacher in Zurich, and he announced that space and time by themselves would fade into shadows.'],
  ['a','Dramatic.'],
  ['v','And right. His four-dimensional picture is how physicists draw relativity to this day. Einstein needed it later for gravity.']]},
 {img:'../../../assets/art/ch6/p31.jpg',alt:'A cyan hologram of a spacetime diagram: a vertical time axis, a horizontal space axis, a glowing double cone opening up and down from a point where Avram’s figure stands; a wiggly world-line rises through the point',lines:[
  ['v','Draw time going up and space going sideways. You, sitting still, are a vertical line. Walking, a tilted line. Your whole life: a world-line.'],
  ['v','Light from this moment spreads out as a cone. Inside the upper cone: everything you can still reach or change. Inside the lower: everything that could have reached you.'],
  ['a','And outside the cone?'],
  ['v','Elsewhere. Too far away, too soon. Nothing you do now can touch it, and nothing there can touch you now.']]},
 {img:'../../../assets/art/ch6/p32.jpg',alt:'A cyan hologram of the solar system stretched across the hangar: a tiny scorched Mercury with a little lunch table glowing on its night side, and far away a small icy Pluto with party lights; a long thin line of light crawling between them',lines:[
  ['v','Gamow’s favourite. A lunch on Mercury. A party on Pluto, a few hours later by our clocks. Light takes over five hours to cross between them.'],
  ['a','So which came first?'],
  ['v','For us, the lunch. For a fast enough traveller going the right way, the party. They’re outside each other’s cones: neither can affect the other, so there’s no fixed order.'],
  ['a','And if the party came first, the lunch guy couldn’t have been invited.'],
  ['v','Exactly. Order only flips when it can’t matter. No paradoxes allowed.']]},
 {img:'../../../assets/art/ch6/p33.jpg',alt:'Avram holds up a single coin with a puzzled look; a cyan hologram above shows two arrows at right angles and a bank vault door; Vera stands with a straight face',lines:[
  ['v','In Minkowski’s maths, time enters with a strange number: the square root of minus one, called i.'],
  ['a','Which doesn’t exist.'],
  ['v','It exists in maths. Gamow jokes about it: a bank that paid you i dollars, twice over in this sense, would leave you owing a dollar. i times i is minus one.'],
  ['a','That’s the worst bank.'],
  ['v','It’s the best way to say time is not just another space direction. It counts with the opposite sign. That’s why the light cone exists.']]},
 {img:'../../../assets/art/ch6/p34.jpg',alt:'The suit’s visor showing a faint cyan cone projected over a star map of the solar system, planets inside and outside the cone; Avram studies it; Vera taps a planet',lines:[
  ['n','SPACETIME MAP: READY TO INSTALL.'],
  ['v','A visor overlay that shows your light cone: what you can still reach, and what’s out of reach no matter how fast you go.'],
  ['a','A map of what’s possible.'],
  ['v','Of what’s allowed. Toy: dispatch some signals.']]}
];
```
Image prompts (sheets L6, L7, H3; section 7):
- **p29** (lab): cyan hologram of a tall city block with a grid laid over it, one high window glowing, a floating clock face (no numerals needed); Avram counting on fingers; Vera leaning on the table.
- **p30** (historical): 1908 lecture hall; Hermann Minkowski, forties, dark moustache, wire-rimmed glasses, high collar, before a large audience, gesturing at a chalkboard of crossed diagonal lines (no text).
- **p31** (lab): cyan spacetime diagram: vertical time axis, horizontal space axis, a glowing double cone from a point where Avram's figure stands, a wiggly world-line through it.
- **p32** (lab): cyan hologram of the solar system across the hangar: tiny scorched Mercury with a little lunch table glowing on its night side; far away small icy Pluto with party lights; a thin line of light crawling between.
- **p33** (lab): Avram holding up one coin, puzzled; cyan hologram above of two right-angled arrows and a bank vault door; Vera straight-faced.
- **p34** (lab): the suit's visor with a faint cyan cone projected over a solar-system star map; Avram studying it; Vera tapping a planet.

### VI.4 TOY: "Cone Dispatcher" (`toys.js`, root `#cone-root`)
Toy `<h2>`: **Toy: Cone Dispatcher**. Lead: *Events dot a spacetime map (time up, distance sideways, in light-hours). Sort them: can a signal from HERE-NOW reach them, or could they have reached you? Then speed up an observer and watch which pairs flip order, and which never do.*
**Physics.** Units: hours and light-hours (c = 1). Pair (Δt, Δx): **timelike/lightlike** if |Δt| ≥ |Δx| (order fixed), **spacelike** if |Δt| < |Δx| (order frame-dependent). Moving observer: `Δt' = γ(Δt − βΔx)`. Lunch on Mercury → party on Pluto: Δt = 3.0 h, Δx = 5.33 light-h (Gamow's ~5 h 20 min) → spacelike; order flips for **β > 3/5.33 = 0.563**.
- **M1 "Sort the Map".** 8 events; drag each into FUTURE / PAST / ELSEWHERE. Pass on 8/8.
- **M2 "Flip the Party".** Slide observer speed until the Pluto party comes first. Pass at Δt' < 0 (β ≥ 0.57); type the flip speed (±0.02 → 0.56).
- **M3 "Flip Hunt".** Six event pairs (Δt, Δx in hours and light-hours), each shown on the map. For each pair the player drags the observer-speed slider (0 to 0.99c) and must do one of two things: set the speed where the order reverses and type it (±0.02), or press `IT NEVER FLIPS` after sweeping to at least 0.95c. Pressing `IT NEVER FLIPS` on a pair that does flip is wrong. Flip speed is `Δt/Δx`.
  | Pair | Δt | Δx | Relation | Answer |
  |---|---|---|---|---|
  | A | 2 | 9 | elsewhere | flips at **0.22c** |
  | B | 4 | 5 | elsewhere | flips at **0.80c** |
  | C | 5 | 4 | inside the cone | never flips |
  | D | 3 | 3 | on the cone (a light signal) | never flips (`Δt' = γ·3(1−β)` stays positive) |
  | E | 5.5 | 5.33 | the Mercury to Pluto radio message | never flips |
  | F | 7 | 8 | elsewhere, barely | flips at **0.875c** (slider needs 0.88 or more) |
  Pass at 5 of 6; D and E are the traps (a ray of light is the one thing everyone agrees on).
**Win** (sets `subs[4]`): M1–M3. Stars: 1 + (M1 with ≤ 1 wrong drop) + (M2 flip speed typed right first time and M3 6/6).
**On-screen text.** Readout `OBSERVER {b}c · LUNCH→PARTY {dt} h · {status}` with `lunch first` / `same moment` / `party first`. M3 `Pair {j}: Δt {dt} h, Δx {dx} light-h. {flips at {b}c / never flips}.` and for the radio pair `Signal sent → received: {dt} h. Still positive.`. Win `SPACETIME MAP ONLINE. Cause always comes before effect. Everything else is negotiable.`
**Vera lines.** M1 wrong drop into FUTURE: "Further than light could get by then. Elsewhere." · M3 at 0.99c on pair D or E: "Causes stay first. The universe is strict about that one." · pair A flips early: "Far apart and close in time. That's where order gets negotiable." · Win: "You can now argue about 'when' with physics on your side."
**Difficulty.** Easier: 6 events, cone shaded. Harder: 10 events, cone hidden until checked.
**SVG (900x420).** Spacetime diagram: axes, 45° cone lines from HERE-NOW, events as dots; when the observer slider moves, the grid tilts (Minkowski axes) and dots relabel their times. Right: a strip with Mercury and Pluto and a crawling light-pulse.
**Hook.** `window.PW_CONE={mission:()=>m, drop(id,'future'|'past'|'elsewhere'), speed(b), flip(x)->{pass}, pair(j), neverFlips()->{pass}}`.
**Drummer's tie-in.** *Two bands playing in two cities at "the same time": fans in each city hear their band first. But a drummer can't react to a beat that hasn't reached him yet.*

### VI.4 FIELD TEST: "Mission Control Calendar" (TRIAGE) · optional
**Scenario.** *You run mission control on Earth. It's 12:00. Six requests land at once, each tied to a scheduled event at a distant probe (all clocks synced, delays corrected). For each, triage: SEND (an order sent now arrives in time), TOO LATE (it can't arrive before the event), or ALREADY DONE (the event is in your past cone; you just haven't heard yet), and say when you'll first hear the result.*
**One level up.** Toy: abstract dots. Here the cone is real light-travel time in the Solar System, and each call has a consequence (and a "when will we know" time).
**Physics.** Light time L (one-way, fixed for the exercise): Moon 1.3 s, Mars 12.5 min, Jupiter 43 min, Saturn 80 min, Pluto 5.3 h. For an event at probe time T: SEND if T − now ≥ L; TOO LATE if 0 < T − now < L (in your elsewhere: not yet happened, but out of reach); ALREADY DONE if T ≤ now (happened, news arrives at T + L). First news at T + L.
| Request | Probe, event time | Call | First news |
|---|---|---|---|
| A | Mars rover drives at 12:20 | SEND (20 ≥ 12.5 min) | 12:32.5 |
| B | Jupiter orbiter burn at 12:30 | TOO LATE (30 < 43 min) | 13:13 |
| C | Moon lander hop at 12:00:05 | SEND (5 s ≥ 1.3 s) | 12:00:06.3 |
| D | Saturn probe photo at 11:30 | ALREADY DONE | 12:50 |
| E | Pluto flyby at 15:00 | TOO LATE (3 h < 5.3 h) | 20:18 |
| F | Mars sample seal at 11:55 | ALREADY DONE | 12:07.5 |
**Inputs (v2, no multiple choice).** Six request cards; per card two clock dials (hour:minute, seconds for C): **LATEST SEND TIME** (event time minus the delay) and **FIRST NEWS TIME** (event time plus the delay); `FILE CALENDAR`. The toy stamps each card itself, derived from the player's own dial and `now = 12:00:00`: event already past → ALREADY DONE; latest send at or after now → SEND; otherwise TOO LATE. A wrong dial gives a wrong stamp, which is the feedback. Latest send times: A 12:07:30, B 11:47:00, C 12:00:03.7, D 10:10:00, E 09:42:00, F 11:42:30.
**Stars.** ★ all six stamps right · ★ ≥ 4 "first news" times within 1 min (C within 1 s) · ★ all six within that and all six latest-send times within 1 min (C within 1 s).
**Text.** `Request {k}: {call}. First news {t}. {verdict}`. Final `Calendar filed. You can only change what's in your future cone.`
**Vera.** Start: "Distance in light-minutes is a deadline, not a distance." · B stamped SEND: "It needs 43 minutes. You have 30. The orbiter does what it was told yesterday." · 3 stars: "Mission control would hire you. They'd still make you wait for the news."

### VI.4 PATCH NOTES
```html
<h2 class="hd">Patch notes · VI.4 · The World of Four Dimensions</h2>
<div class="patch">
 <div class="pn"><h3>v6.10 — SPACETIME (MINKOWSKI, 1908)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Events: three space numbers plus one time number. Lives are world-lines.</li>
  <li><span class="tag dep">DEPRECATED</span>Space and time as separate things. One four-dimensional world.</li>
  <li><span class="tag note">MATH</span>Time enters with i (√−1): it counts with the opposite sign. The i-dollar bank leaves you owing a dollar.</li></ul></div>
 <div class="pn"><h3>v6.11 — THE LIGHT CONE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Future cone (reachable), past cone (could have reached you), elsewhere (neither).</li>
  <li><span class="tag new">NEW FEATURE</span>Events in each other's elsewhere have no fixed order (Mercury lunch, Pluto party). Cause and effect never flip.</li>
  <li><span class="tag new">INSTALLED</span>SPACETIME MAP: visor light-cone overlay. Win the toy to bring it online.</li>
  <li><span class="tag note">NEXT</span>VI.5: Einstein bends the map. Gravity.</li></ul></div>
</div>
```
Part card: `SPACETIME MAP` · online `Spacetime Map installed. Your light cone, on the visor.` · offline `Sort the map, flip the party and fail to flip a signal to bring this part online.`

### VI.4 LAB ARCHIVE record (unlock `subs[4]`; if STRETCH is cut, drop it with the file)
New in the stretch audit; reuses `p34` so no new image. Uses the light-delay figures from the Field Test (Moon 1.3 s, Mars 12.5 min, Jupiter 43 min, Saturn 80 min, Pluto 5.3 h are modern round values, BONUS, NOT IN THE BOOK; Gamow's Mercury to Pluto figure is about 5 h 20 min).
```js
 sizeOfNow:{type:'HOLO-RECORD',title:'The size of "now"',sub:'Chapter VI · how far away is this moment?',panels:[
  {img:'../assets/art/ch6/p34.jpg',alt:'The visor cone over the solar-system star map, each planet labelled only by a glowing delay bar',lines:[
   ['n','HOLO-RECORD. ONE SENTENCE, SIX DISTANCES.'],
   ['v','Your "now" has a size. For the Moon it’s about a second. For Mars, about twelve minutes. For Pluto, more than five hours.'],
   ['a','So when I look at Pluto, I’m looking at this afternoon’s news from this morning.'],
   ['v','And anything on Pluto that happens in the next five hours is, for you, in the elsewhere. You can’t tell it anything and it can’t tell you.'],
   ['a','So mission control isn’t late. It’s just in a very large "now".'],
   ['v','Yes. Plan with delays, not with distances.'],
   ['n','FILED.']]}]},
```
`R`: `[6,'HOLO-RECORD','The size of "now"','Why a distance in light-minutes is a deadline.','sizeOfNow',4],`

### VI.4 BUILD PROMPT
1. `chapters/ch6/f4/`: `index.html` (title `Holo-file VI.4 — The World of Four Dimensions`, STRETCH chip), `f4.css`, `f4.js` (`CH6_F4_STORY`, `subs[4]`), `story.js`, `toys.js` (hook `PW_CONE`), `field.js` (hook `PW_FT64={latest(k,'HH:MM[:SS]'),news(k,'HH:MM[:SS]'),stamp(k)->'send'|'late'|'done',file()->{right,timesOk},stars:()=>s}`).
2. Art `p29..p34`.
3. Store: `sub(6,4)`, `best(6,'toy',4,s)`, `best(6,'ft',4,s)`.
4. iPad test: drag-and-drop with touch (pointer events, 44 px targets); grid tilt animates smoothly at 60 fps; time pickers use native inputs; stars; reload; offline.

---
## VI.5 "Gravity Is Geometry" (f5) · CORE · FINALE · Part: GRAVITY-AWARE NAV · patches v6.12 to v6.15
Header small line: `HOLO-FILE VI.5 · CURVED SPACE`. Story `<h2>`: **Mass bends the map, and the map steers the planets**. Picker hook: *A falling elevator, a bent beam of starlight, an eclipse in Africa and a planet that finally behaves. Two cold cases come up for review. One closes.*
Sources: notes "Gravitation and the Curvature of Space", "The Unified Field Theory". **Smile: YES (p44, 6 in 25).** Ledger: no change (ends Avram 13, Vera 1). `#chapter-done` on this page.

### VI.5 STORY (`chapters/ch6/f5/story.js`)
```js
/* Holo-file VI.5 "Gravity Is Geometry": STORY. Facts: ch6 notes, equivalence, light bending, 1919 eclipse, curvature, rotating platform, Mercury, unified field theory (paraphrased; Einstein's 1919 reaction summarised, not quoted). Art: assets/art/ch6/p35..p44.jpg */
window.CH6_F5_STORY=[
 {img:'../../../assets/art/ch6/p35.jpg',alt:'Avram floating mid-air inside a padded drop-test capsule in the hangar, a wrench and an apple floating beside him at the same height; Vera outside the open hatch with a stopwatch, unimpressed',lines:[
  ['n','LAB STATUS: DROP TEST, CAPSULE 2.'],
  ['a','I’m weightless! The wrench too! The apple too!'],
  ['v','You’re all falling together, so nothing falls relative to you. Galileo’s rule: everything falls at the same rate. Einstein took it seriously.'],
  ['a','Seriously how?'],
  ['v','If falling cancels gravity perfectly, maybe gravity isn’t a force at all.']]},
 {img:'../../../assets/art/ch6/p36.jpg',alt:'A cyan hologram of a closed cabin in deep space pushed upward by a rocket engine below; inside, a light and a heavy ball hit the floor together, and a flashlight beam crossing the cabin sideways curves gently downward',lines:[
  ['v','Flip it. A closed cabin far out in space, a rocket pushing it up. Let go of two balls: the floor rushes up and meets both at once. Inside, it feels exactly like gravity.'],
  ['v','Now shine a flashlight across. While the light crosses, the floor speeds up toward it. Inside, the beam curves down.'],
  ['a','So if acceleration bends light, gravity bends light.'],
  ['v','Same thing, says Einstein. That’s the equivalence principle. And it means the Sun should bend starlight.']]},
 {img:'../../../assets/art/ch6/p37.jpg',alt:'A total solar eclipse over a tropical island off Africa in 1919: astronomers in white shirts and pith helmets beside a large telescope under a canvas shelter, photographic plates in wooden frames; the blackened Sun with a pale corona and faint stars nearby',lines:[
  ['n','1919. A TOTAL ECLIPSE, OFF AFRICA.'],
  ['v','You can only see stars beside the Sun when the Moon blocks it. Einstein predicted starlight grazing the Sun would bend by 1.75 seconds of arc: about the width of a coin seen from two kilometres.'],
  ['v','An expedition photographed the stars during the eclipse and compared their positions with a night-time photo months earlier.'],
  ['a','And?'],
  ['v','Shifted. By Einstein’s amount. (BONUS, NOT IN THE BOOK: a Newton-style calculation gives only half.)']]},
 {img:'../../../assets/art/ch6/p38.jpg',alt:'Albert Einstein, about 40, with bushy dark-greying hair, in a study in Berlin, holding an opened telegram and smiling calmly; a student beside him looks thrilled',lines:[
  ['n','BERLIN. THE NEWS ARRIVES.'],
  ['v','When Einstein was told, he just smiled. Gamow says he would have been more surprised if it had come out wrong.'],
  ['a','Overnight famous, and he just smiles.'],
  ['v','Newspapers everywhere. He went back to work.']]},
 {img:'../../../assets/art/ch6/p39.jpg',alt:'A cyan hologram of three surfaces, flat, a sphere and a horse-saddle, each with small flat two-dimensional creatures drawing a triangle; the flat triangle looks normal, the sphere triangle bulges, the saddle triangle pinches inward',lines:[
  ['v','How do you know a space is curved from inside? Imagine flat creatures who can’t look up. They draw triangles.'],
  ['v','On a flat sheet the angles add to 180 degrees. On a sphere, more: positive curvature. On a saddle, less: negative curvature.'],
  ['a','So you measure angles, not look from outside.'],
  ['v','Gamow’s version: astronomers on Earth, Venus and Mars sight a triangle around the Sun. Light bends near the Sun, so the angles add to a bit more than 180. Space near the Sun is curved.']]},
 {img:'../../../assets/art/ch6/p40.jpg',alt:'Avram leaning over a billiard table whose cloth sags in a smooth dip around a heavy steel ball in the centre; a cue ball rolling past curves around the dip; Vera chalks a cue',lines:[
  ['v','Light takes the shortest path. In curved space the shortest path looks bent to us. Mathematicians call it a geodesic. Airplanes fly them: great circles on the globe.'],
  ['a','So the Sun dents space, and planets roll around the dent.'],
  ['v','Like a billiard ball around a sag in the cloth. Not pulled. Just following the straightest line there is.'],
  ['a','That’s… actually simpler.'],
  ['v','It took Riemann’s geometry to write down. But yes.']]},
 {img:'../../../assets/art/ch6/p41.jpg',alt:'A cyan hologram of a large spinning carousel platform; small figures lay yardsticks along the rim and along the radius; the rim sticks look slightly compressed while the radial sticks look normal; Avram stands near the edge holding a rail',lines:[
  ['v','Gamow’s strangest example: a huge spinning platform. On it, things are thrown outward, a fake gravity.'],
  ['v','Measure with yardsticks. The sticks along the rim are moving, so they shrink and you need more of them. The sticks along the radius move sideways to their length, so they don’t.'],
  ['a','So the rim divided by the diameter comes out bigger than pi.'],
  ['v','Negative curvature. Like the saddle. Fake gravity, curved geometry. Same story.']]},
 {img:'../../../assets/art/ch6/p42.jpg',alt:'The hangar evidence board: a cyan hologram of Mercury’s elongated orbit slowly turning like a rosette, a red string pinned from it to an old Chapter III case card; a large glowing stamp shape over the card; Avram with arms raised; Vera looking at the board',lines:[
  ['n','COLD CASE REVIEW. OPENED: CHAPTER III.'],
  ['v','Mercury’s orbit slowly turns. The other planets’ pulls explain most of it. Not all. A leftover of 43 seconds of arc per century, unexplained since the 1800s.'],
  ['v','Einstein’s curved spacetime gives exactly that extra turn. Newton was the first approximation. This is the correction.'],
  ['a','We said Einstein would close it. Chapter III!'],
  ['v','CASE CLOSED. Assigned to Einstein, delivered by Einstein.']]},
 {img:'../../../assets/art/ch6/p43.jpg',alt:'An elderly Albert Einstein with wild white hair and a baggy sweater in a cluttered study in Princeton, papers piled on every surface and the floor, writing equations under a lamp late at night',lines:[
  ['n','PRINCETON. THE LAST FORTY YEARS.'],
  ['v','Gravity became geometry. Einstein wanted electricity and magnetism to become geometry too: a unified field theory. He worked on it until he died, in 1955.'],
  ['v','It never worked. Maxwell’s field refused to be bent into shape. Gamow visited him during the war: kind, papers everywhere, and he never talked about it.'],
  ['a','Faraday wanted the same thing. Gravity and electricity, linked.'],
  ['v','COLD CASE UPDATE: STILL COLD. Two of the greatest minds in this archive. Some cases outlive their detectives.']]},
 {img:'../../../assets/art/ch6/p44.jpg',alt:'The suit standing in the hangar with a new compact silver gyro-navigation unit on its upper back glowing cyan, slim chronometer bands at both wrists and a faint cone overlay on the visor; Avram beside it looking up; Vera next to him with a rare small smile; the open hangar door shows a starry evening sky',lines:[
  ['n','GRAVITY-AWARE NAV: READY TO INSTALL. CLOCKS & NAVIGATION: COMPLETE.'],
  ['v','A back-mounted nav unit that plots paths through curved space, not flat. With the clocks and the light cone, the suit can find its way anywhere.'],
  ['a','We finished Einstein.'],
  ['v','You finished one of his three 1905 papers. Well, two. The jiggle was Chapter IV.'],
  ['a','And the third?'],
  ['v','Light, arriving in packets. It made physics strange in a completely different way. Next chapter.'],
  ['v','You were right once this chapter, Avram. Get used to the feeling. It’s about to stop.']]}
];
```
Image prompts (sheets L7, L8, H3; section 7):
- **p35** (lab): Avram floating inside a padded drop-test capsule, a wrench and an apple floating at the same height; Vera outside the open hatch with a stopwatch, unimpressed.
- **p36** (lab): cyan hologram of a closed cabin in deep space with a rocket engine below; inside, a light and a heavy ball hitting the floor together; a flashlight beam crossing sideways and curving gently down.
- **p37** (historical): 1919 total eclipse over a tropical island off Africa; astronomers in white shirts and pith helmets beside a large telescope under a canvas shelter, plates in wooden frames; blackened Sun, pale corona, faint stars.
- **p38** (historical, Einstein model ref, age ~40): Berlin study; Einstein with bushy dark-greying hair holding an opened telegram (no legible text), smiling calmly; a thrilled student beside him.
- **p39** (lab): cyan hologram of three surfaces (flat, sphere, saddle), each with small flat creatures drawing a triangle.
- **p40** (lab): Avram over a billiard table whose cloth sags around a heavy steel ball; a cue ball curving around the dip; Vera chalking a cue.
- **p41** (lab): cyan hologram of a large spinning carousel platform, small figures laying yardsticks on the rim (slightly compressed) and along a radius (normal); Avram holding a rail near the edge.
- **p42** (lab): the evidence board: cyan hologram of Mercury's elongated orbit turning like a rosette, red string to an old case card, a large glowing stamp shape (no text); Avram arms raised; Vera looking at the board.
- **p43** (historical, Einstein model ref, age ~70): elderly Einstein, wild white hair, baggy sweater, cluttered Princeton study, papers everywhere including the floor, writing under a lamp at night.
- **p44** (lab, FINALE): the suit (red and silver, plain chest, no emblem) with a new compact silver gyro-nav unit on its upper back glowing cyan, chronometer bands at both wrists, a faint cone overlay on the visor; Avram beside it looking up; Vera with a rare small smile; open hangar door, starry evening sky.

### VI.5 TOY: "Billiard Geodesics" (`toys.js`, root `#geo-root`)
Toy `<h2>`: **Toy: Billiard Geodesics**. Lead: *The table's cloth sags where the mass is. Roll balls past the dip and watch them bend. Slow balls bend more; light, the fastest thing there is, bends least. Then find a hidden dip with nothing but a protractor.*
**Physics.** Toy deflection `α = K/(b·v²)` (b = miss distance, v = ball speed; K fixed per dip). Starlight: `α = 1.75″·(R☉/b)`. Triangles: angle sum 180° on flat cloth; > 180° when the triangle encloses a dip (positive curvature, toy convention).
- **M1 "Bank Around the Dip".** Roll a ball to hit a pocket hidden behind the dip (no straight path). Choose b and v; pass on a hit. Typical solution: b = 3 units, v = 2 (α ≈ 0.42 rad with K = 5).
- **M2 "Find the Hidden Dip".** The dip is invisible. Lay down 3 triangles (tap three pegs each); the game reports each angle sum. Mark the dip's location; pass if within 1 grid cell. The triangle containing the dip shows 186°–200°; others 180°.
- **M3 "Starlight".** Grazing the Sun: 1.75″. Type the deflection for a star whose light passes at 2 solar radii: **0.875″** (±0.05); answering 1.75 (the limb value) or 0.44 (Newton's half) triggers a hint.
**Win** (sets `subs[5]`): M1–M3. Stars: 1 + (M2 with ≤ 3 triangles) + (M1 on the first roll).
**On-screen text.** Readout `MISS {b} · SPEED {v} · BEND {a}°` / `TRIANGLE {k}: {s}°`. M2 pass `Found it. Nobody saw the dip; the angles did.`. M3 pass `Twice as far, half the bend.`. Win `GRAVITY-AWARE NAV ONLINE. The suit now flies the straightest lines in a curved world.`
**Vera lines.** M1 miss: "Slower bends more. Closer bends more. Pick one." · M2 all sums 180: "Flat there. Try enclosing somewhere else." · M3 answers 1.75: "That's at the edge. You're twice as far out."
**Difficulty.** Easier: dip visible faintly; 5 triangles allowed. Harder: two hidden dips.
**SVG (900x420).** Top-down green table with a subtle contour shading for the dip (hidden in M2); ball trails; pegs as tappable dots; triangle sides as cyan lines with angle readouts at vertices. M3 inset: the eclipsed Sun with a star and its shifted image.
**Hook.** `window.PW_GEO={mission:()=>m, roll(b,v)->{hit}, peg(x,y), mark(x,y)->{pass}, star(a)->{pass}}`.
**Drummer's tie-in.** *A drum skin pressed in the middle: tap near the dip and the stick rolls toward it. Nothing pulled it. The skin's shape did.*

### VI.5 FIELD TEST: "Rover Survey" (CASE FILE) · optional
**Scenario.** *A rover can't see the shape of the world it's on. At each survey site it drives out a distance r in every direction, then drives the full circle and logs the circumference C. File each site: FLAT, POSITIVE (sphere-like) or NEGATIVE (saddle-like), and where it's positive, estimate the world's radius.*
**One level up.** Toy: triangles on a table. Here the player uses Gamow's other test (circumference over diameter vs π) with real-looking numbers and works backwards to a hidden size, like Einstein's flat creatures.
**Physics.** Ratio `C/(2r)`: = π flat, < π positive, > π negative. On a sphere of radius R: `C = 2πR·sin(r/R)`. Small-angle hint: `C/(2πr) ≈ 1 − x²/6`, x = r/R.
| Site | r | C logged | C/(2r) | File | R |
|---|---|---|---|---|---|
| A, salt flat | 100 km | 628.3 km | 3.142 | FLAT | — |
| B, small moon | 500 km | 3,012 km | 3.012 | POSITIVE | **≈ 1,000 km** |
| C, spinning station rim test | 500 km | 3,300 km | 3.300 | NEGATIVE | — |
| D, larger moon | 500 km | 3,109 km | 3.109 | POSITIVE | **≈ 2,000 km** |
**Inputs.** Per site a 3-way toggle and (for POSITIVE) an R input in km; `FILE CASE`.
**Stars.** ★ all four classified right · ★ one R within 10% · ★ both R within 10%.
**Text.** `Site {k}: ratio {q}. Filed {f}. {verdict}`. Final `Case filed: the rover proved the shape of worlds it never saw from outside.`
**Vera.** Start: "Divide circumference by twice r. Compare to pi. That's the whole trick." · Site C filed POSITIVE: "More than pi. That's a saddle, like the spinning platform." · 3 stars: "Riemann would sign this. So will I."

### VI.5 PATCH NOTES
```html
<h2 class="hd">Patch notes · VI.5 · Gravity Is Geometry</h2>
<div class="patch">
 <div class="pn"><h3>v6.12 — EQUIVALENCE PRINCIPLE</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>A rocket-pushed cabin feels exactly like gravity; free fall cancels it. Acceleration bends light, so gravity does.</li></ul></div>
 <div class="pn"><h3>v6.13 — STARLIGHT BENDS (1919)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Light grazing the Sun bends 1.75″ (BONUS: Newton-style reasoning gets half). Confirmed by the 1919 eclipse expedition off Africa. Einstein smiled.</li></ul></div>
 <div class="pn"><h3>v6.14 — CURVED SPACETIME (RIEMANN'S GEOMETRY)</h3><ul>
  <li><span class="tag new">NEW FEATURE</span>Mass curves spacetime; bodies follow geodesics (straightest paths). Triangles: 180° flat, more on a sphere, less on a saddle.</li>
  <li><span class="tag new">NEW FEATURE</span>Spinning platform: rim/diameter > π. Negative curvature.</li>
  <li><span class="tag fix">FIX</span>Newton's gravity = first approximation. Mercury's extra 43″/century explained.</li>
  <li><span class="tag note">CASE</span>Mercury (Chapter III): CLOSED. Cabin (II.3): now fully CLOSED, acceleration included.</li></ul></div>
 <div class="pn"><h3>v6.15 — UNIFIED FIELD THEORY: NOT SHIPPED</h3><ul>
  <li><span class="tag note">OPEN</span>Einstein worked ~40 years to make electromagnetism geometry too, until 1955. No success.</li>
  <li><span class="tag note">CASE</span>Faraday's gravity–electricity link (Chapter V): STILL COLD.</li>
  <li><span class="tag new">INSTALLED</span>GRAVITY-AWARE NAV. Win the toy to bring it online.</li>
  <li><span class="tag note">SYSTEM</span>CLOCKS & NAVIGATION ONLINE. Ledger: Avram 13, Vera 1.</li>
  <li><span class="tag note">NEXT</span>Chapter VII: the other 1905 paper. Light comes in packets.</li></ul></div>
</div>
```
Part card: `GRAVITY-AWARE NAV` · online `Gravity-Aware Nav installed. Paths plotted through curved spacetime. CLOCKS & NAVIGATION ONLINE.` · offline `Bank around the dip, find the hidden one and bend some starlight to bring this part online.`

### VI.5 LAB ARCHIVE records (unlock `subs[5]`)
```js
 mercuryClosed:{type:'COLD CASE',title:'CASE CLOSED: Mercury’s extra turn',sub:'Opened Chapter III · closed Chapter VI',panels:[
  {img:'../assets/art/ch3/a3.jpg',alt:'The Chapter III Mercury case card',lines:[
   ['n','COLD CASE. OPENED: CHAPTER III. ASSIGNED: EINSTEIN.'],
   ['v','Newton’s gravity, with all the other planets’ tugs added in, almost explains how Mercury’s orbit slowly turns. A tiny leftover refused to go away.'],
   ['a','Forty-three seconds of arc a century.']]},
  {img:'../assets/art/ch6/p42.jpg',alt:'The evidence board with the turning orbit and the glowing stamp',lines:[
   ['v','Curved spacetime adds exactly that. Mercury is closest to the Sun, where the dent is deepest, so it shows most.'],
   ['n','STATUS: CASE CLOSED. DETECTIVE: EINSTEIN.']]}]},
 blackboard:{type:'HOLO-RECORD',title:'The blackboard they kept',sub:'Chapter VI · Einstein’s unfinished theory',panels:[
  {img:'../assets/art/ch6/a4.jpg',alt:'Early 1930s: Albert Einstein, greying hair, lecturing in a school hall in northern England to rows of attentive schoolgirls in uniforms, a blackboard behind him densely covered with chalk formulas',lines:[
   ['n','HOLO-RECORD. EARLY 1930s. NORTHERN ENGLAND.'],
   ['v','Einstein turned down a lecture at a famous university, then gave one on his unified field theory at a girls’ school.'],
   ['v','The school kept the blackboard with his formulas on it, untouched.'],
   ['a','Did they understand it?'],
   ['v','Almost nobody did. Including, it turned out, the theory itself. It never worked.']]},
  {img:'../assets/art/ch6/p43.jpg',alt:'Old Einstein in his cluttered Princeton study',lines:[
   ['v','He kept at it for decades. Gamow joked that by now Einstein must know whether he was right.'],
   ['n','FILED. THEORY STATUS: UNFINISHED.']]}]},
 closedUniverse:{type:'OPEN CASE',title:'Is the universe closed?',sub:'Chapter VI · curvature on the biggest scale',panels:[
  {img:'../assets/art/ch6/a5.jpg',alt:'Edwin Hubble, a tall man with a pipe, at the eyepiece end of the huge telescope at Mount Wilson Observatory at night, the dome slit open to the stars; photographic plates of galaxies on a table',lines:[
   ['n','OPEN CASE. THE SHAPE OF EVERYTHING.'],
   ['v','On a sphere, area grows slower than on a flat sheet as you go outward. In curved space, the same is true of volume.'],
   ['v','So count galaxies at greater and greater distances. Too few: space is closed, like a sphere. Too many: open, like a saddle. Edwin Hubble tried at Mount Wilson.'],
   ['a','And?'],
   ['v','In Gamow’s day the counts weren’t good enough. BONUS, NOT IN THE BOOK: modern measurements say very close to flat. The case is still being argued.'],
   ['n','STATUS: OPEN.']]}]},
 gravityCold6:{type:'COLD CASE',title:'UPDATE: Faraday’s gravity link',sub:'Opened Chapter V · reviewed Chapter VI',panels:[
  {img:'../assets/art/ch6/p43.jpg',alt:'Old Einstein in his cluttered Princeton study, late at night',lines:[
   ['n','COLD CASE REVIEW. OPENED: CHAPTER V. ASSIGNED: EINSTEIN.'],
   ['v','Faraday tried to find a link between gravity and electricity, and failed. Einstein made gravity into geometry and spent forty years trying to do the same to electromagnetism.'],
   ['a','So even Einstein couldn’t close it.'],
   ['v','No. It’s the oldest open file in the lab now.'],
   ['n','STATUS: STILL COLD.']]}]},
```
`R` rows: `[6,'COLD CASE','CASE CLOSED: Mercury’s extra turn','Assigned Chapter III. Delivered.','mercuryClosed',5],` `[6,'HOLO-RECORD','The blackboard they kept','Einstein’s unfinished theory.','blackboard',5],` `[6,'OPEN CASE','Is the universe closed?','Count the galaxies.','closedUniverse',5],` `[6,'COLD CASE','UPDATE: Faraday’s gravity link','Still cold.','gravityCold6',5],`
(`OPEN CASE` is a new record type: add a chip colour in `archive.css`, amber like COLD CASE but outlined. If the app's type list is fixed, use `COLD CASE`; see Q4.)
Image prompts: **a4** (historical, sheet H4, Einstein model ref, age ~52): early 1930s school hall in northern England; Einstein, greying hair, lecturing to rows of attentive schoolgirls in period uniforms; a blackboard behind densely covered with chalk formulas (abstract scribbles, no legible text). **a5** (historical, sheet H4): Edwin Hubble, tall, with a pipe, at the eyepiece end of the huge Mount Wilson telescope at night, dome slit open to stars; plates of galaxies on a table.

### VI.5 BUILD PROMPT
1. `chapters/ch6/f5/`: `index.html` (title `Holo-file VI.5 — Gravity Is Geometry`, with `#chapter-done`), `f5.css`, `f5.js` (`CH6_F5_STORY`, `subs[5]`; on chapter complete show `CLOCKS & NAVIGATION ONLINE` and link to the hub), `story.js`, `toys.js` (hook `PW_GEO`), `field.js` (hook `PW_FT65={file(k,'flat'|'pos'|'neg'),radius(k,km),submit()->{right,rOk},stars:()=>s}`).
2. Art `p35..p44`, archive `a4`, `a5` (+ reuse `p42`, `p43`, Chapter III `a3`).
3. Store: `sub(6,5)`, `best(6,'toy',5,s)`, `best(6,'ft',5,s)`.
4. iPad test: rolls animate with time-based steps; peg taps have 44 px targets; protractor readouts don't overlap at small sizes; `#chapter-done` appears only when REQ[6] is met; stars; reload; offline.

---
## 6. CHAPTER-LEVEL BUILD PROMPT

### 6.0 Steps
1. **`assets/js/chapters.js`**, Chapter VI row:
```js
 {n:6,roman:'VI',part:'Clocks & Navigation',people:'Michelson · Einstein · Minkowski',status:'open',icon:'clock',zone:'wrist',subs:5},
```
   Add a `clock` icon if the hub's icon set lacks one (a plain clock face, two hands); otherwise reuse the nearest and log it. Zone `wrist` (chronometer bands); the back gyro-nav lights with it on completion. Status `open` only when this chapter ships; Chapter VII stays locked.
2. **`store.js`**: `REQ` gains `6:[1,2,3,4,5]` (STRETCH cut: `6:[1,2,3,5]`). Re-run the Chapter I–V completion checks.
3. **`chapters/ch6/index.html`** (copy Chapter V's picker), title `File VI — Relativistic Revolution`, one system badge (Clocks & Navigation), STRETCH chip on card 4, SUBS:
```js
const SUBS=[
 {n:1,t:'The Ether Wind',who:'Galileo · Fizeau · Foucault · Michelson · Morley',q:'Last chapter’s radio took a ten-millionth of a second to cross the hangar. Now: what is light moving through, and why can’t anyone feel the wind?',href:'f1/index.html',img:'../../assets/art/ch6/p6.jpg',state:'play'},
 {n:2,t:'Clocks Disagree',who:'Einstein',q:'A 26-year-old patent clerk throws the ether out of the window. Two trains pass, both crews check their watches, and both are sure the other one is wrong.',href:'f2/index.html',img:'../../assets/art/ch6/p12.jpg',state:'play'},
 {n:3,t:'Speed Limit and the Famous Equation',who:'Lorentz · Einstein · Lebedev',q:'Avram tries to stack thruster boosts past the speed of light. The universe adds them up its own way. Then a flashlight turns out to lose weight.',href:'f3/index.html',img:'../../assets/art/ch6/p22.jpg',state:'play'},
 {n:4,t:'The World of Four Dimensions',who:'Minkowski',q:'Meet me on the fifteenth floor at eight: four numbers. A lunch on Mercury and a party on Pluto: which came first? Depends who you ask.',href:'f4/index.html',img:'../../assets/art/ch6/p32.jpg',state:'play',stretch:true},
 {n:5,t:'Gravity Is Geometry',who:'Einstein · Riemann',q:'A falling capsule, bent starlight, an eclipse off Africa and a planet that finally behaves. Two cold cases come up for review. One closes.',href:'f5/index.html',img:'../../assets/art/ch6/p37.jpg',state:'play'}];
```
   (The VI.1 hook on its card is the f1 picker hook from the VI.1 header; keep them identical.)
4. **Hub**: wrist zone lights when Chapter VI completes; the segment bar counts it.
5. **Archive**: add **12 records** (11 below plus `sizeOfNow` from VI.4) to `records.js` (`fiske, timeCo, cabinClosed, rodMyth, letter1939, radPressure, fizeauMystery, mercuryClosed, blackboard, closedUniverse, gravityCold6`) and the 12 `R` rows given per file. Add a `REOPENED IN VI.5 ›` link on Chapter V's `gravityCold` pointing to `gravityCold6`, and a `CLOSED IN VI.5 ›` link on Chapter III's `mercury`. New record type `OPEN CASE` (chip style in `archive.css`; fallback in Q4). Key renamed from `letter` to `letter1939` because Chapter II already has a `letter` key.
6. **`sw.js`**: add `chapters/ch6/index.html`, 30 file assets (5 × index.html, fN.css, fN.js, story.js, toys.js, field.js), `assets/art/ch6/p1..p44.jpg`, `a1..a5.jpg`; bump `CACHE`.
7. **Headless tests**: hooks `PW_RIVER, PW_TRAIN, PW_ADDER, PW_CONE, PW_GEO, PW_FT61..65`. Asserts: `chapterDone(6)` after all five; `PW_RIVER` at v=3 gives 62.5 s / 50 s; `PW_TRAIN` at β=0.6 reports 250 ns ±1; `PW_ADDER` after 6 stages reports < 1 (0.9995); `PW_CONE` at β=0.99 keeps the signal pair positive; FT65 site B accepts R 900–1,100 km.
8. **Save string**: round-trip test with `ch["6"]`.
9. **Commits**: one per file plus one for the shell; push after each file's iPad test.

### 6.1 iPad Safari full-chapter test
T1 hub tile open (clock icon) → File VI with 5 cards, STRETCH chip on 4. T2 four tabs per file, hash restore. T3 no page scroll/zoom during drags (VI.4 drag-and-drop, VI.5 pegs). T4 portrait and landscape at 1024x768 and 834x1194. T5 sounds only after a tap and only if sound is on; every sound has a visual twin. T6 no flashing above 3 Hz (cogwheel strobe in VI.1 M4 is drawn as a blur, not a flicker). T7 finish all five → Chapter VI COMPLETE box in f5 with `CLOCKS & NAVIGATION ONLINE`, hub wrist lit. T8 Archive: 11 Chapter VI records open by file; the Chapter III and V cross-links work. T9 offline reload of every page. T10 save string round trip. T11 reset clears Chapter VI.

---
## 7. IMAGE SHEETS (exact prompts; copy to `tools/PROMPTS_CH6.md` when used)

**Counts: 49 shipped images (44 story panels p1–p44 + 5 archive panels a1–a5), 14 generation calls (9 lab sheets + 4 historical sheets + H0, an Einstein model sheet used only as a reference). Lab 34 images (32 story + a1, a2) on 36 slots; historical 15 (12 story + a3, a4, a5) on 16 slots. Images reused in the Archive: p4, p8, p14, p23, p25, p42, p43 (7) plus Chapter II `p25` and Chapter III `a3`. Spare slots: L9-q3, L9-q4, H4-q4 (not shipped).**

**LAB HEADER** and **HISTORICAL HEADER**: exactly as Chapter II section 7, with the historical setting sentence "set in 1600–1950 Italy, France, the United States, Switzerland, Germany, the Netherlands, Russia, England, an island off West Africa and ancient Phrygia", and the character sentence "EINSTEIN always matches the Einstein model reference at the stated age; GALILEO matches the Galileo model reference." Lab references: `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, `docs/style/holo-lab-swatch-v2-approved.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `docs/style/characters/avram-lab-model-sheet.jpg`. Historical references: `docs/style/ref-hist-pythagoras.jpg` (+ `tools/sheets/ch6-H0/einstein-model.jpg` for H2, H3, H4; + `tools/sheets/ch2-H0/galileo-model.jpg` for H1). H0 passes `tools/sheets/ch4-H5/einstein-young-ref.jpg` and a crop of `assets/art/ch4/p34.jpg` (left half). Never pass the Avram references to an H sheet. The suit's chest stays plain in every lab prompt; Chapter VI parts are wrist bands, visor range-finder/overlay and the back gyro-nav unit.

| Sheet | Panel one (upper left) | Panel two (upper right) | Panel three (lower left) | Panel four (lower right) |
|---|---|---|---|---|
| **H0** (reference only) | Albert Einstein at about 26: dark wavy hair, small dark moustache, high collar and plain jacket, three-quarter view, neutral background | Einstein at about 40: bushy dark-greying hair, fuller moustache, dark suit | Einstein at about 55–60: greying-to-white hair, cardigan, kindly lined face | Einstein at about 70: wild white hair, white moustache, baggy sweater |
| **L1** | p1 | p2 | p7 | p8 |
| **L2** | p9 (exactly one small yellow rubber duck) | p10 | p11 | p14 |
| **H1** | p3 | p4 | p5 | p6 |
| **L3** | p15 | p16 | p17 | p18 |
| **H2** | p12 | p13 (no violence to people; the sword is above the rope) | p21 | p25 |
| **L4** | p19 | p20 | p22 | p23 |
| **L5** | p24 | p26 | p27 | p28 |
| **L6** | p29 | p31 | p32 | p33 |
| **H3** | p30 | p37 | p38 | p43 |
| **L7** | p34 | p35 | p36 | p39 |
| **L8** | p40 | p41 | p42 | p44 (Vera's rare small smile) |
| **H4** | a3 (calm, no war imagery) | a4 | a5 | spare |
| **L9** | a1 | a2 | spare | spare |

Each named panel uses that panel's per-panel prompt from its file section verbatim after "panel one (upper left):" etc. Every other Vera panel adds "Vera: neutral or dry expression, no smile". p38's smile is Einstein's (historical), not Vera's. Teen-safety: p13 add "nobody is hurt"; p35 add "a padded test capsule, safe"; a3 add "no bomb or explosion imagery". Holograms: no legible text, digits or equations (dials, arrows and shapes only). Crops: `python3 tools/crop_sheet.py tools/sheets/ch6-L1/sheet.jpg assets/art/ch6 p1 p2 p7 p8 --w 576`, and so on in table order.

---
## 8. FLAGS, BONUS ITEMS AND CONTINUITY CHECKS
- **Paraphrase only.** Newton's definitions of absolute space and time, Galileo's cabin passage, the Fiske limerick (described, not reproduced), Einstein's 1919 reaction, the Gordian knot and Gamow's Princeton visit are summarised in our words. No quoted sentence from the book.
- **Notes numbers checked and corrected (the notes are off here; none of the wrong figures is printed):**
  - Hot water: the notes' mass gain (~10⁻²⁰ g) is wrong. Heating 1 L from 0 to 100 °C adds ~4.7×10⁻⁹ g (4.2×10⁵ J ÷ c² = 4.7×10⁻¹² kg). The FT uses 80 °C: 3.35×10⁵ J → 3.7 ng.
  - Charged sphere's field mass (2×10⁻²² g): couldn't reproduce (my estimate ~10⁻¹⁹ g for 1 kV, 1 m); omitted.
  - Fission "1 g uranium → ~1 g less" is garbled; the real loss is ~0.9 mg per gram (~0.09%). The FT uses 0.91 g per kg.
  - Fizeau water-flow speed in the notes' derivation is muddled; no flow speed is printed. The 0.44 drag (1 − 1/n²) is recomputed.
  - Sun's loss: notes 4×10¹¹ t/day; recomputed 3.6×10¹¹. Printed as "hundreds of billions of tonnes a day".
  - Flashlight 10 W: 6.7×10⁻¹² g/min (notes: 7×10⁻¹²). ✓
  - 20 kt: 0.93 g. Velocity addition 0.75c ⊕ 0.75c = 0.96c. γ(0.9c) = 2.294. Satellite 7.7 km/s: 1 µs in ~51 min; 3.87 km/s: 7.2 µs/day (SR only).
  - Curvature sign: the notes contradict themselves in places. Used consistently: triangle sum > 180° / circumference ratio < π = positive (sphere); < 180° / > π = negative (saddle, spinning platform, as Gamow's platform).
  - Equivalence-principle date: kept out of captions. Michelson–Morley numbers in VI.1 are Gamow's simplified ones.
- **1919 eclipse:** Gamow says "Africa" and mentions German astronomers blocked by the war. The confirming expeditions were British, to Príncipe (an island off West Africa) and Sobral, Brazil. Story says "an expedition… off Africa", no nationality; nothing false printed.
- **Rotating-platform sign:** Gamow's platform gives ratio > π (negative). Kept.
- **BONUS, NOT IN THE BOOK (labelled in the UI):** navigation satellites correcting clocks (VI.2 p18, FT); the gravity part (+45 µs/day) in the VI.2 FT; Minkowski as Einstein's teacher and his "shadows" line; fast-electron mass increase observed; Newton-style "half" deflection; Einstein not working on the bomb and his regret; the 1959 "you can't see the shrink" hotfix (Terrell/Penrose; names not printed); modern "close to flat" universe; drummer tie-ins; the 200 kg suit mass; FT probe distances and the rover planets.
- **Callbacks checked:** radio delay "ten-millionth of a second across this hangar" (V.5 finale) → VI.1 p1 and VI.2 p11. Mercury cold case (Ch III, assigned Einstein) → closed VI.5 (p42, `mercuryClosed`). Faraday's gravity link (Ch V `gravityCold`) → still cold (`gravityCold6`). Galileo's cabin (Ch II p25) → CLOSED (partial) VI.2, completed by acceleration in VI.5 patch v6.14. Fizeau's 44% (VI.1) → closed VI.3. Brownian paper = Chapter IV. Photoelectric paper → Chapter VII hand-off. Mesons "later chapter".
- **Teen-safety:** the bomb is mentioned once in the story (p27, Vera serious) and once in the archive (`letter1939`, calm, no explosion imagery). The whisky bottle became the duck. No "cocktail party" wording (just "a party"). Gordian knot: no violence.
- **Brand check:** no brands, no airline names ("two airliners"). Plain chest in every lab prompt. No banned words (Iron Man, Stark, Marvel, Pepper, Jarvis, arc reactor, repulsor): grep-checked.
- **Ledger:** enters at Avram 11 / Vera 0 → VI.1 **Vera 1** (her first; the duck puzzle) → VI.2 Avram 12 → VI.3 Avram 13. Ends Chapter VI at **Avram 13, Vera 1** (printed in v6.2, v6.5, v6.7, v6.15).
- **Duck:** once, p9 (and the VI.1 Field Test reuses that scene; the UI notes Gamow's version is a bottle).
- **Vera's smile budget:** II.4, III.2, III.6, IV.5, V.5, VI.5 → **6 smiles in 25 files** (under one in four). VI.1's "…Huh." and "Your way is better." come with no smile.

## 9. OPEN QUESTIONS (defaults used)
1. VI.4 is STRETCH. Build it (default), or cut it (`REQ[6]=[1,2,3,5]`; nothing in the Archive depends on it)?
2. Vera's first Ledger entry is the duck puzzle in VI.1 with "…Huh." then "Your way is better." Is four words enough for her first admission (default), or should it be even shorter?
3. The atomic-bomb letter: kept as a calm archive record plus one serious line in p27 (default). Too heavy for the tone, or keep?
4. `OPEN CASE` is a new archive record type (for "Is the universe closed?"). Add the chip style (default), or file it as `COLD CASE`?
5. VI.2's Field Test mentions the gravity correction for satellite clocks (+45 µs/day) as BONUS before VI.5 explains gravity. Keep the teaser (default) or move it to VI.5?
6. Hub icon for Chapter VI: new `clock` icon (default) or reuse an existing one?

---
END OF CHAPTER VI SCRIPT.
