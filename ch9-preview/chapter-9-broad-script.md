# CHAPTER IX · INTEGRATION: THE WHOLE MACHINE
### Broad script / blueprint for Gerry's review (high-to-medium level)

Project: Build the Suit (Physics Workshop). Draft written Sat 2026-12-12 (ET) while Gerry is offline. Nothing in the app repo was touched; this file and three art swatches live in /workspace/ch9-preview/.
Grounded in: docs/plans/ch8-script.md (Chapter VIII closing beats), docs/plans/GEO.md, docs/plans/SOURCE-CODE.md and assets/js/sourcecode-data.js (135 cards), docs/authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md, docs/VERA-ASKS-AUTHORING.md, docs/plans/VERA-ASKS-ch5-plan.md (checkride format and math-flag style), assets/js/chapters.js (8 chapter slots).
Rules honoured: paraphrase only; no brands; suit chest is a smooth blank red plate (the Core glows on the spine only); anything beyond Gamow is tagged BONUS; heavier math is tagged [MATH FLAG]; Vera is dry, never romantic.

---
## 0. AT A GLANCE

| | |
|---|---|
| **Title** | Chapter IX · INTEGRATION: THE WHOLE MACHINE |
| **Checkride** | ALL-UP TEST (Vera's examiner format, same engine family as VERA ASKS) |
| **Opening beat** | All 8 suit systems are online in Spaceport Ferrum. Now we stop testing parts and test the whole machine as one living system. |
| **Five files** | IX.1 8 Minutes to Orbit (timeline plus Kill One Law toy) · IX.2 Nature Is the Ultimate Referee (Patch Notes equivalent, rulings v9.1 to v9.8) · IX.3 Kill One System: the Missing Century at the Censor's Desk (sits beside Kill One Law; Fen's vibe pitch inside) · IX.4 ALL-UP TEST (checkride) · IX.5 The Unfinished Blueprints (Future Lab Archive equivalent) plus the Double Sign-Off (Geo, then Avram's own UNDECRYPTED card, titled with the frontier problem he picks) |
| **Version tag** | Patch numbering continues "chapter = major version": v9.0 and up. Chapter VIII ended on v9.0 "SUIT COMPLETE" as a build line, so Chapter IX starts its own notes at v9.1 (see open question 9) |
| **New Source Code cards** | None in the main path. The deck stays at 135. Slot 136 is Avram's own UNDECRYPTED card; its title is the problem he picks (for example QUANTUM GRAVITY), never a bare number |
| **Tone** | Victory lap with teeth. Everything he built finally has to work at the same time. Vera is the flight director, Fen is the intern who touches the wrong switch, Geo is the showman with the big picture |

**The one-line promise to Avram:** you built eight parts. Now find out what happens when one of them (or one law of nature, or one pillar of human history) is taken away.

**Why "8 systems" here:** the hub shows 8 chapter slots (head, left arm, boots, back, right arm, wrist, helmet, spine). Internally those carry 14 parts (see SUIT-PLAN section 1). The story line says "all 8 systems"; the flight beats below name the parts they exercise.

---
## 1. OPENING BEAT (IX.0 hub screen, about 45 seconds)

Spaceport Ferrum at dusk. The suit stands on its stand: red and silver, chest smooth and plain, a cyan line glowing down the spine. The hub's suit diagram lights all 8 zones, one by one, like a drummer checking every pad.
- **Vera:** "Eight systems online. Every one passed its own test. Do you know what that proves?" **Avram:** "That I'm a genius?" **Vera:** "That each part works alone. The whole machine is a different problem. Parts that pass alone fail together all the time."
- **Fen** (from behind a crate, holding a sticky note): "I labelled the main switch. It says 'main'. Is that the main one?" **Vera:** "Intern. Step away from the switch."
- Title card: INTEGRATION: THE WHOLE MACHINE. Subtitle: ALL-UP TEST at the end of the chapter.
- Hub picker: five tiles (IX.1 to IX.5). IX.4 is locked until IX.1 to IX.3 are done. IX.5 opens after IX.4 is passed (the closer must be earned).

---
## 2. SECTION A · 8 MINUTES TO ORBIT  (file IX.1)
**Content:** a continuous 6-stage flight timeline (all six stages kept, none cut) plus the playable toy KILL ONE LAW.

### 2.1 Format
- **The timeline bar** is labelled "8 MINUTES TO ORBIT" and runs about 8:30 of flight time (real ascents take about this long; the in-app replay of it is much longer than 90 seconds because Avram can pause, scrub and tap every event).
- **How it plays:** a scrubbable flight clock T+0:00 to T+8:30. A holo-suit profile climbs along a curved arc. Six lanes sit under the arc, like tracks in a drum sequencer (Avram is a drummer, so lanes feel natural). Each stage is a lane that lights when its law is the star of the moment. Real physics runs all at once, so lane windows overlap on purpose: that overlap IS the theme of the chapter (see design note 2.3).
- **Guided mode:** a "Fly it" button plays the six stages in order, each as a 60 to 90 second story segment (3 to 5 painted panels, Vera and Geo-free except where flagged) that jumps the clock to that stage's key moment. **Free mode:** scrub anywhere, tap any gauge.
- Every stage ends with a "SYSTEM CHECK" card showing which Source Code cards were in play (tap to open the card), so the chapter doubles as a revision map of Chapters I to VIII.

### 2.2 The six stages (all kept)
Clock times are typical-ascent figures and are marked BONUS where they go beyond Gamow's chapters. Suit-game parts are named in capitals.

**Stage 1 · MECHANICS & MATERIALS** (liftoff, thrust-to-weight, structural loads, Newton's laws). Window about T+0:00 to T+1:30.
- Beats: ignition and hold-down; the number that decides everything, thrust divided by weight, has to be above 1.0 (typical 1.3 to 1.5); acceleration builds as propellant burns and the vehicle gets lighter; the structure feels thrust, weight and vibration at once.
- Cards in play: newton1, newton2, newton3, recoil, lever (the suit's servo arms), density, buoyancy (ballast), pascal (hydraulic boosters).
- Avram moment: he finally has to make a thing that is both strong and light, the same trade the lever and pulley taught him in Chapter I.
- Vera: "Thrust to weight below one is not a rocket. It is a very expensive statue."

**Stage 2 · ROCKET EQUATION & PROPULSION** (staging, momentum conservation, delta-v). Window about T+0:20 to T+2:45, ending at engine cut-off and separation near T+2:30 (BONUS clock).
- Beats: why throwing mass backwards is the only way to speed up (recoil, rocket cards); why a rocket is mostly propellant; why we drop empty tanks (staging); separation springs shove the two stages apart with equal and opposite momentum; the delta-v budget (about 9 to 9.5 km/s of "change in speed" to reach a low orbit when losses are counted; BONUS data).
- Cards in play: rocket, recoil, newton3, orbitv.
- [MATH FLAG] The full rocket equation (exhaust speed times the natural logarithm of the mass ratio) needs logarithms. See section 6, flag F1.

**Stage 3 · THERMODYNAMICS & MAX-Q** (aerodynamic heating, Carnot and heat rejection, the suit's thermal loop). Window about T+0:45 to T+3:15; Max-Q peaks near T+1:10 around 12 km up (BONUS clock and altitude).
- Beats: the air pushes back hardest where the vehicle is fast but the air is still thick (that crossover is Max-Q); the nose and leading edges heat by compressing the air they plough into; heat has to go somewhere, so HEAT MANAGEMENT's cooling loop dumps it; Carnot says you can never dump it for free (the temperature difference sets the limit).
- Cards in play: bernoulli, firstlaw, carnot, secondlaw, heatmotion, kelvin-scale, stefan (radiators glow and shed heat), entropy.
- Avram moment: the "perpetual-motion reactor that always fails" from Chapter IV returns as a real cooling loop that nearly cannot fail but costs him power every second.
- [MATH FLAG] Aerodynamic heating as temperature rise = speed squared divided by twice the specific heat, with large numbers. See F2.

**Stage 4 · ELECTROMAGNETISM & RELATIVISTIC GUIDANCE** (telemetry, communications and plasma, relativistic clock corrections). Window about T+1:30 to T+6:00 (BONUS clock).
- Beats: the RADIO LINK carries telemetry (the field-becomes-a-wave chapter); the hot exhaust plume is partly ionised gas and can fade the signal for a moment (BONUS nuance; the dramatic plasma blackout is really a re-entry effect, so keep it a brief fade here and use the full blackout as a callback later); the CLOCKS & NAVIGATION part keeps time with the ground (speed makes clocks run slow, higher up gravity makes them run fast, and at orbital speed the net effect is tens of microseconds a day, enough to wreck a navigation fix in under a day; BONUS data).
- Cards in play: field, maxwell, emwave, oscillator, hertz, induction, lightspeed, timedilation, equivalence, emc2 (as the bridge to Stage 6).
- Vera: "At orbital speed, relativity is a small effect. A small effect times a very big clock is a very big problem."
- [MATH FLAG] The clock correction uses a tiny fraction (about one part in ten billion). See F3.

**Stage 5 · QUANTUM SILICON & AVIONICS** (transistors, sensors, flight computer). Window: runs T+0:00 to T+8:30 as a background lane; spotlight about T+3:15 to T+5:30 (BONUS clock).
- Beats: the flight computer is a pile of switches that exist only because electrons sit on energy levels; the PHOTOCELL SKIN and sensors feed it; the computer closes the loop (steer, throttle, stage) hundreds of times a second; radiation and heat flip bits, so the suit votes between redundant units.
- Cards in play: planck, photoelectric, bohr, pauli, debroglie, uncertainty, tunneling, antimatter (detector side).
- Avram moment: his Chapter VII Level Logic chip is the same logic that is steering him now. He built part of his own autopilot.
- Fen: "I put a sticky note on the flight computer that says 'do not reboot'." **Vera:** "It reboots by itself. Thanks for the sticky note."

**Stage 6 · NUCLEAR CORE & ORBITAL INSERTION** (sustained core power, orbital velocity, SECO). Window about T+3:00 to T+8:30, ending at second-stage engine cut-off, SECO (BONUS clock).
- Beats: the CORE (spine-mounted, never the chest) holds a steady chain reaction (keep the multiplication factor at exactly 1) and powers everything for the whole flight; mass-energy (E equals mc squared) is where the Core's power comes from; the last minutes are not about going up but about going sideways fast enough to keep missing the Earth (Newton's cannon, but real): about 7.8 km/s near 200 km up; when the speed hits the number, engines cut (SECO) and the suit is in orbit.
- Cards in play: newton1, orbitv, escape, gravity, massdefect, chain, ironpeak, emc2, halflife, strongforce.
- Note for accuracy: real launch vehicles use chemical engines, not a nuclear core. In the game the Core is Avram's suit power plant (it feeds avionics, thermal loop and the suit's own thrusters); tag it BONUS in the stage's SYSTEM CHECK card.
- Final beat: the clock stops, the stars come on, Vera: "Orbit. You did not climb. You fell sideways and missed the planet. Congratulations on missing it."

### 2.3 Design note and decision for Gerry (stage order vs clock order)
Gerry asked to keep all six stages in the order above. In a real ascent Max-Q (Stage 3, about T+1:10) happens before staging (Stage 2, about T+2:30). Options:
- **A (recommended, what is drafted above):** keep the six-lane layout with overlapping windows. Guided mode visits stages 1 to 6 in the learning order; the clock jumps back and forth if needed and says so ("Rewinding to T+1:10 for the heat story"). The overlap shows that the whole machine runs at once.
- **B:** strict clock order, so the guided tour becomes 1, 3 (Max-Q), 2 (staging), 4, 5, 6 with the stage numbers left as they are. Cleaner timeline, but the tour order stops matching the numbers.
All six stages are kept in both options.

### 2.4 THE PLAYABLE TOY · KILL ONE LAW
**Pitch:** fly the 8-minute profile, then pull one law out of the universe mid-ascent and watch the exact failure.
- **Controls:** a "LAW SWITCHBOARD" of 9 toggle breakers. Avram flips one OFF at a time he chooses (default prompt: "Pick a law. Pick a moment. Don't tell Vera.") The clock keeps running; the flight profile (altitude, speed, temperature, power, link, nav error) shows the consequence in real time, with a short Vera caption naming the failure mode.
- **Hidden-quantity rule (house toy rule):** before he flips, he must commit a one-line PREDICTION from three options (a goal he can fail). Scoring: stars for a correct prediction, a patch-note style "post-mortem" either way (a failure that teaches, never game over).
- **Law list and exact failure mode (each ties to a Source Code card):**
  1. **Action and reaction (newton3 / recoil)** OFF: the engines still push gas out, but nothing pushes back. The vehicle sits on the pad with a roaring flame and zero acceleration; staging springs do nothing either.
  2. **F = ma (newton2)** OFF: force and acceleration decouple. Mass stops mattering; burning propellant no longer makes the vehicle lighter in effect, so the "gets faster as it burns" curve goes flat; staging gains nothing.
  3. **Universal gravity (gravity / orbitv)** OFF: nothing pulls you back. You do not reach orbit, because there is no orbit: you go straight along your path forever (escape). Failure mode "flew off the map". (Funniest failure; also a lesson that orbit needs gravity to bend the path.)
  4. **Heat flows hot to cold (secondlaw / carnot)** OFF: the cooling loop cannot dump heat. Skin and avionics temperatures climb through Max-Q until the thermal gauge pins; Vera calls it "the suit is now a very small oven".
  5. **Energy conservation (firstlaw)** OFF: the Core and engines can make or lose energy arbitrarily. The power curve goes erratic, the engine overshoots, then drops; Vera: "A flight where the numbers do not add up is a flight you cannot plan."
  6. **Induction and radio waves (induction / emwave)** OFF: generators and the RADIO LINK die. The suit still flies, but telemetry falls silent and the alternator-driven systems fade; the mission controller says nothing.
  7. **Relativistic time (timedilation / equivalence)** OFF: nothing breaks during the 8 minutes (the effect is tiny). The nav error stays zero until the clock reaches day-scale, and then the toy fast-forwards one day to show the nav fix drifting by kilometres. The lesson: some laws fail slowly. (Intentionally the least dramatic switch.)
  8. **Quantum rules: energy levels and Pauli (bohr / pauli / planck)** OFF: transistors stop being transistors. The flight computer goes dark, so the suit flies a straight ballistic path with no steering.
  9. **Mass-energy (emc2 / massdefect)** OFF: the Core has nothing to convert; the chain reaction produces no power. The suit's power bus collapses at Stage 6 and the thrusters go dead right before SECO.
- **Failure visuals (approved direction):** every suit failure (pinned on the pad, flying off on a tangent, the thermal oven, the blind unguided arc, the Core power drop, the nav drift) is drawn grounded and cinematic, like a real flight-test film still, never cartoonish or caricature: no comic smoke puffs, no dizzy stars, no exploding-suit gags. Each failure gets one painted 16:9 still sized for the toy's display panel (1280×720 source, shown about 640 px wide on iPad) plus at most 2 to 3 overlay frames (gauge pin, HUD flicker, warning glow) animated in CSS, so the art budget stays tight. Four of them are already made as building blocks: art/fail-no-recoil.png, art/fail-no-gravity.png, art/fail-thermal-oven.png, art/fail-quantum-blackout.png. Still to make at build time: F=ma flatline, energy-conservation erratic, radio silence, Core drop, nav drift.
- **Easter egg:** a tenth breaker marked "ARISTOTLE" (deprecated). Flipping it reveals that nothing different happens, because the real laws were already running. (Callback to the deprecated cards.)
- **Output:** a "FAILURE LOG" card per switch, filed in the Lab Archive (type FIELD NOTE). Flip all nine and the toy awards a Vera stamp: "You have personally broken physics nine ways. It still works. Please stop."

---
## 3. SECTION B · NATURE IS THE ULTIMATE REFEREE  (file IX.2, the Patch Notes equivalent)
**Theme:** "Nature is the only referee that does not care about your title."
**Approved rules (Gerry t78u, t79u):** (1) no retelling: every dispute below was already told in Chapters I to VIII, so IX.2 does not repeat any story panel; each ruling is a short meta-ruling (authority vs measurement). (2) Each ruling names only the **hidden assumption or scope limit** that had to be challenged to settle the dispute; it does not restate the theory. (3) The modern and quantum disputes are written at a 14-year-old level and flagged **[ACCESSIBILITY FLAG]** in the narration script for Gerry's review.
**Format:** the patch-note changelog (tags HIDDEN ASSUMPTION, SCOPE LIMIT, RULING, LEDGER, NEXT). One hero image (art/referee-hero.png) and the existing chapter art as tap-back thumbnails ("see VI.1"), no new story panels.

**Cross-check against Chapters I to VIII (repo grep of story.js, patch notes in each file's index.html, and archive/records.js):**
| Ruling | Already told in story panels? | Patch notes | Lab Archive |
|---|---|---|---|
| v9.1 Aristotle vs Galileo (falling bodies) | YES, II.2 | II.2 | legends (the tower legend) |
| v9.2 Caloric vs Rumford | YES, IV.2 (plus III.2/III.4 mentions) | III.1, III.2, IV.1, IV.2 | rumford |
| v9.3 Ether vs Michelson–Morley | YES, VI.1 | VI.1 | cabinClosed, fiske |
| v9.4 Newton's particles vs Young | YES, III.6 (callbacks in III.1, IV.5, VII.2) | III.6 | legends, maxwellSchool and others |
| v9.5 Smooth atom vs Rutherford's foil | YES, VII.3 (callback VII.1) | VII.3 | caseBoard |
| v9.6 Eddington's 137 | YES, VIII.6 and VIII.7 | not in patch notes | prank137 |
| v9.7 Mirror symmetry vs the cobalt test | YES, VIII.7 only | not in patch notes | none |
| v9.8 Flat space vs the 1919 eclipse | YES, VI.5 (mentions VII.3, VIII.4) | VI.5, VII.3, VIII.4 | none |
**Result:** all 8 are already in story panels, so IX.2 stays a meta-lens only. v9.6 and v9.7 are the two that never had a patch-note line, so IX.2 is their first changelog entry.

**The 8 rulings (assumption-only; full copy in the narration script):**
- v9.1 HIDDEN ASSUMPTION: what you see in air is the rule. SCOPE LIMIT: everyday falling includes air drag. RULING: remove the drag and the "rule" disappears.
- v9.2 HIDDEN ASSUMPTION: heat is a fixed amount of stuff that can only be moved. RULING: a measurement where the heat never runs out.
- v9.3 HIDDEN ASSUMPTION: a wave must wave in something, so light has a medium to move against. RULING: the predicted difference measured as zero.
- v9.4 HIDDEN ASSUMPTION: the biggest name settles it. SCOPE LIMIT: nobody had tested light at slit-sized gaps. RULING: the stripes. (Later patched again in Chapter VII.)
- v9.5 HIDDEN ASSUMPTION: the mass inside an atom is spread out evenly. RULING: the few bullets that bounced back. [ACCESSIBILITY FLAG light]
- v9.6 HIDDEN ASSUMPTION: a beautiful number must come from pure thinking. RULING: the measured number does not care how beautiful your derivation is. [ACCESSIBILITY FLAG]
- v9.7 HIDDEN ASSUMPTION: nature cannot tell left from right. SCOPE LIMIT: it had been checked for gravity and electricity, never for the weak force. RULING: the cobalt count. [ACCESSIBILITY FLAG]
- v9.8 HIDDEN ASSUMPTION: space is a fixed flat stage that things move on. RULING: starlight bent by the measured amount.
- LEDGER, NEXT and the suit part card (FULL-STACK DIAGNOSTICS Mk I) as before.

## 4. SECTION C · KILL ONE SYSTEM: THE MISSING CENTURY AT THE CENSOR'S DESK  (file IX.3, played right beside KILL ONE LAW)
**Approved merge:** "The Missing Century" and "The Censor's Desk" are now one beat and one toy. In the hub and in IX.1 it sits as the second switchboard right next to KILL ONE LAW, under one banner: **KILL ONE LAW · KILL ONE SYSTEM**.
**Framing: the biggest law of all.** KILL ONE LAW removes a law of nature. KILL ONE SYSTEM removes the thing that let people find the laws in the first place: free inquiry. Vera's intro line: "Every card in your vault has a hidden dependency. Not gravity. Not heat. People who were allowed to ask, argue, print and leave. Pull that, and the laws are still out there. You just never find them."
**The missing century (default, open question 4):** roughly 1543 (Copernicus's book) to 1687 (Newton's Principia), when most of Chapters II and III was found, extended forward to the later giants who needed the same freedoms.

### 4.1 The toy · KILL ONE SYSTEM (the Censor's Desk)
- **Set-up:** Vera sits at a heavy desk under a single lamp with a big rubber stamp marked DENIED. The four institutional levers are breakers on the desk. Behind her floats the TECH TREE: the Source Code cards from Chapters I to VIII as a glowing skill tree, with the suit diagram and Spaceport Ferrum's skyline beside it.
- **Play:** Avram picks a breaker; Vera slams DENIED on it. The toy then plays a **3-step domino chain** in about 20 seconds of punchy cards: (1) which giants and laws vanish from the tree (they gray out and crumble), (2) what breaks on the suit (the zone goes dark on the suit diagram), (3) the big, funny, relatable hit, once in the modern world and once inside the workshop.
- **Goal he can fail (toy rule):** before each stamp he predicts which suit zone goes dark (stars if he is right). Final challenge: he gets 3 "UNDO" tokens and must restore the levers in the order that saves the most of the tree, then defend the order in one sentence.
- **Teaching point:** free thinking is infrastructure. No single lever replaces the others.

### 4.2 The four breakers and their domino chains
Dates and people are from Chapters II to VIII unless tagged BONUS. Every hit is meant to be shown as a split-world card (left: the world we have; right: the world after the breaker) plus one workshop gag.

**Breaker 1 · PRINTING PRESS & OPEN PUBLISHING**
1. *Vanishes:* Copernicus's book never spreads, Tycho's tables stay in a drawer, so Kepler never gets the Mars data: Kepler's three laws, Galileo's telescope reports (Moon mountains, Jupiter's moons) and the whole chain to Newton's gravity go gray.
2. *Suit:* TARGETING & TRAJECTORY (left arm) and ORBITAL GUIDANCE go dark. The suit can lift off but cannot aim or orbit.
3. *Modern hit:* no orbital mechanics, so no satellites, no satellite maps, no weather pictures. Your phone's map app is now an old man at a crossroads pointing with a lantern. *Workshop hit:* the holo-panels go blank; Vera reads the flight plan off a handwritten scroll. **Vera:** "Page one of one. It says 'up'."

**Breaker 2 · RIVAL PATRONS & COMPETING CITIES** (Fen's vibe pitch plays here, see 4.3)
1. *Vanishes:* Tycho's island observatory (a king paid for it), Kepler's imperial post in Prague, Galileo's move to a court that would pay him: with one boss and no competitors, there is nobody to fund the person who disagrees. Galileo's inertia and falling-body work go gray, so Newton's three laws lose their foundation.
2. *Suit:* THRUST & FLIGHT (boots) goes dark. No laws of motion, no rocket.
3. *Modern hit:* the busy airport at dusk becomes a foggy cobblestone road with horse-drawn carriages and oil lanterns. "Your flight to the volleyball tournament now leaves Tuesday and arrives in early spring." *Workshop hit:* the overhead crane is gone; Fen and Avram hoist the suit's leg with a rope, a pulley and a borrowed ox. **Fen:** "I named the ox Thrust." **Vera:** "The ox has more lift than your pitch."

**Breaker 3 · INDEPENDENT SOCIETIES & LETTER NETWORKS**
1. *Vanishes:* the Royal Society era and the letters that let people check each other: Halley never pushes Newton to publish the Principia; Boyle's gas law, and later Joule's exchange rate between work and heat, never get presented and tested; Davy never hires a bookbinder named Faraday at the Royal Institution, so induction, the dynamo and the field picture go gray. The gas laws that sum up into **PV = nRT** (Boyle, Gay-Lussac, then the ideal gas law; BONUS for the combined form) vanish with them.
2. *Suit:* HEAT MANAGEMENT (back) and POWER, COILS & RADIO (right arm) go dark. No cooling loop, no generator, no radio link.
3. *Modern hit:* no power grid, no fridge, no air-conditioning. The lively night city goes cold and dark at a flick. *Workshop hit (the hero gag):* the A/C dies. The bay shimmers with heat; Avram and Fen wipe sweat beside a steaming dead cooling unit, while Vera leans on the workbench in heat-wave gear, totally unbothered, deadpan. **Avram:** "How are you not melting?" **Vera:** "I read Chapter IV." (Art note: Vera is a teen character, so her heat-wave look stays modest and sporty: loose athletic tee, shorts, cooling towel, a little fan. See open question 12.)

**Breaker 4 · FREEDOM TO CROSS BORDERS / DEFECT**
1. *Vanishes:* the open institute in Copenhagen where young physicists from many countries (Geo among them) built quantum theory; Einstein leaving Germany, Fermi reaching Chicago, Meitner's exile and the fission explanation; and, echoing Geo's own kayak entrance (VII.3), anyone who is told to be quiet has nowhere to go. Galileo's last book was printed abroad in the Dutch Republic (BONUS, verify). Quantum levels, the transistor's physics, the chain reaction and the Core go gray.
2. *Suit:* QUANTUM CHIPS (helmet) and the CORE (spine) go dark. No flight computer, no power plant.
3. *Modern hit:* no chips, no fast shipping navigation, no game consoles. **Avram:** "What, six months for a tea clipper to deliver my new game console?" **Vera:** "Hehe. What console? You can have an abacus." (Split card: neon logistics and electronics vs an 18th-century tea clipper in a misty harbour beside a wooden abacus.) *Workshop hit:* Fen proudly presents the new flight computer: an abacus with a sticky note that says "CPU". **Fen:** "It never crashes." **Vera:** "It never starts."

**All four stamped (the full Missing Century):** the tree is down to a few Chapter I cards. Spaceport Ferrum's skyline dims to candles. Geo flickers in: "This was not science fiction, my friend. For a thousand years after Alexandria it was the forecast." Vera: "Undo tokens. Use them wisely."

### 4.3 FEN'S VIBE PITCH (inside the toy, when Breaker 2 is stamped)
Fen hijacks the screen with a slide deck made of sticky notes. He is about 19, lab coat two sizes too big, goggles on his forehead, apologises to the equipment. The pitch is kindly confident and wrong, which is his running gag.
- **Fen:** "Okay, hear me out. Vibes-based science. One building. One big brain trust. Everyone agrees. No arguments. No peer review. Just vibes."
- **Fen:** "I call it Consensus Labs. Slide one: we do not publish. Slide two: we do not check. Slide three: we never, ever leave the building. I'm sorry to the door."
- (The tree behind him freezes, one branch at a time.)
- **Fen** (peeling a sticky note off a card): "Huh. This note says 'gravity: probably'. I wrote that. Who checks my sticky notes?"
- **Vera** (flat): "Nobody. That is the whole problem with your pitch."
- **Fen:** "...Oh no. I am the weakest link in my own system."
- **Vera** (rare concession, the running-gag rule): "That is correct. Mark it, Intern: that is the first right thing you have said all week."
- **Geo** (hologram flickers in, glitch-laughs): "A man who invents a locked room and then notices he has no key. That, my friend, is science."
- **Teaching point:** a system that cannot catch Fen's mistakes cannot catch anybody's. Teen-safe, never cruel to Fen.

### 4.4 Art for this beat (built as independent blocks in /workspace/ch9-preview/art/)
split-airport-carriages.png (Breaker 2), split-clipper-abacus.png (Breaker 4), workshop-ac-dead.png (Breaker 3 workshop gag). Still to make at build time: Breaker 1 split card (satellite map vs lantern), the ox-and-pulley gag, the abacus-CPU gag, the Censor's Desk itself.

## 5. SECTION D · ALL-UP TEST  (file IX.4, the Checkride)
**Concept:** the real name for a test where you fly the whole stack together for the first time. Vera is the examiner (same look as VERA ASKS). The pre-flight briefing, hint cost (25 fuel), turbulence feedback, one-hint-caps-credit-at-0.5 and pass rules are reused from the existing engine; the planet tiers carry over, but every question is a multi-system synthesis that pulls from at least two chapters, and the scenarios sit inside one imagined flight from Spaceport Ferrum.
- **Deck:** all 135 Source Code cards (Chapters I to VIII). The PICK YOUR TOOLS deck at 135 cards is a haystack, so group cards by chapter and topic (existing open question about deck size; see open question 8).
- **Tiers (proposed; same pass rates as the earlier checkrides, but items synthesise):** Moon 0.17 g (pool 8, draw 5, pass 4) · Mars 0.38 g (pool 6, draw 4, pass 3) · Earth 1.00 g (pool 8, draw 3, pass 2) · Jupiter 2.53 g (cloaked until a perfect Earth run; pool 4, draw 3, pass 2). Gravity always in decimals of g.
- **Target level (house rule):** the difficulty is the same as Chapter V's checkride, not lowered. The new element is crossing chapters (an Earth item uses 3 or more chapters; a Jupiter item uses 4 or more).
- **Ending:** clearing Jupiter keeps the earlier line ("There isn't a heavier planet"); Vera adds one more line for the whole-machine finish.

### 5.1 Scenario outline (draft items, answer forms are dials, drags, builds, orderings, numbers; no multiple choice)
**MOON (one hidden ingredient across two systems)**
- **M1 · LIFTOFF NUMBERS.** Test rocket: given mass and thrust, compute thrust-to-weight and the initial acceleration, then say how many seconds until it clears a 60 m tower. Chapters I to III. Math: light plus a note (one-step algebra).
- **M2 · THE SEPARATION SPRING.** Two stages and a spring; given masses and the lighter stage's speed, find the heavier stage's recoil speed. Chapters III. Math: light (ratios).
- **M3 · HOW MUCH COOLANT?** The cooling loop must dump a given heat load; a Carnot-style efficiency cap decides how much work is needed. Chapters IV. Math: light (Kelvin conversion and a ratio).
- **M4 · RANGING ECHO.** A radio echo returns after a given time; find the distance to the ground station (speed of light given). Chapters V and VI. Math: light.
- **M5 · KEEP THE CORE AT ONE.** A multiplication factor trace; spot when the core goes subcritical and say which rod move fixes it. Chapter VIII. Math: light.

**MARS (two chapters chained)**
- **R1 · THE DELTA-V BUDGET.** A table of mass ratios and exhaust speeds; fill a 3-step delta-v budget and say if the vehicle makes orbit. Chapters III and VIII. **[MATH FLAG F1]**
- **R2 · MAX-Q HUNT.** Dynamic pressure q = half times air density times speed squared (BONUS formula, derived in the worked solution) at three altitudes; pick the one with the highest q. Chapters III and IV. Math: light plus a note (squaring, decimals).
- **R3 · NEWTON'S CANNON, REAL SIZE.** Orbit speed scales as one over the square root of radius; from one reference orbit, find the speed at 4 times the radius (answer: half). Chapters II and III. Math: light (perfect squares).
- **R4 · WHAT FAILED, AND IN WHICH SYSTEM?** A mini failure log; identify which "law breaker" caused it. Chapters I to VIII. Math: none. (Directly echoes the KILL ONE LAW toy.)

**EARTH (three or more systems at once)**
- **E1 · THE ORBIT CLOCK.** A satellite at a given orbit radius and speed; find the orbital period in minutes. Chapters II, III. **[MATH FLAG F4]**: mild (circumference with pi and a big number; one calculator-free simplification offered).
- **E2 · THE NAV DRIFT.** The clock-correction item: given the daily clock offset from speed and gravity, find the daily position error in km (speed of light given). Chapters V and VI. **[MATH FLAG F3]**.
- **E3 · POWER, HEAT AND CORE.** The Core delivers a given power; the avionics need a given power; the rest becomes heat that the loop must reject at a given efficiency cap. Find the radiator load. Chapters IV, V, VIII. Math: light plus a note (P = V times I, BONUS derived in the solution).
- **E4 · FIND THE BUG (with Fen).** Fen's all-up telemetry log has one wrong line; the lines before it are right. Cross-chapter bug (for example he treats mass-energy as if it were a heat source). Chapters III to VIII. Math: light.
- **E5 · PLAN THE FLIGHT.** Order the six stages by what must happen first; each step in the plan must be justified with a law. Chapters I to VIII. Math: none. (Also functions as the Stage-order decision for Gerry.)
- **E6 · THE HEAVY HIT.** (alternate Earth item) Stagnation heating at a given speed from a given table. **[MATH FLAG F2]**.

**JUPITER (the capstone, 2.53 g; cloaked until a perfect Earth run)**
- **J1 · CAN IT EVEN LIFT?** Same rocket, heavier planet: thrust-to-weight falls below 1. Find the minimum added thrust, or the propellant to dump, to leave the pad. Chapters I and III. Math: light plus a note.
- **J2 · COAST, APOGEE, FALL.** A short burn, then a coast; find the top height and the total time before it comes back. Chapters II and III. **[MATH FLAG F5]**: quadratic or square root (gentler variant offered).
- **J3 · THE WHOLE-MACHINE CALL.** Given four gauges (heat, power, signal, speed) and one failure, say which system to save first so the mission still reaches orbit (TRIAGE format). Chapters III to VIII. Math: light.
- **J4 · THE LAST QUESTION.** Vera asks Avram to explain one law to Fen without using a single number. Free-text, scored on a checklist of the three key words. Chapters I to VIII. Math: none. (Echoes Avram's "I get it" moments.)

### 5.2 [MATH FLAG] REGISTER (for Gerry to review; nothing here is dumbed down, and the primary version stays at the agreed target)
House rule: no calculus anywhere; every flagged item states its gentler variant for you to accept or reject. Heavier math that is not flagged is arithmetic, ratios, perfect squares, one-step algebra.

| Flag | Item | Heavier math needed | Gentler variant (optional) |
|---|---|---|---|
| **[MATH FLAG F1]** | R1 delta-v budget (Stage 2 story) | Logarithm: delta-v equals exhaust speed times ln(mass ratio) | Give a small table of ln values (ratio 2 gives 0.69, 3 gives 1.10, 4 gives 1.39) so the player reads, adds and compares; or keep the idea as "each doubling adds the same slice of delta-v" |
| **[MATH FLAG F2]** | E6 and Stage 3 story: aerodynamic heating | Multi-step algebra with big numbers: temperature rise equals speed squared divided by twice the specific heat (about 500 K at 1 km/s) | Give the formula plus a table of temperature rise at 1, 2 and 3 km/s and ask the player to pick the right row; or drop to a ratio ("twice the speed, four times the rise") |
| **[MATH FLAG F3]** | E2 nav drift, Stage 4 story | Scientific notation and tiny ratios: speed squared over twice c squared is about 3 in 10 billion; times 86,400 seconds per day is tens of microseconds; times c gives kilometres | Give the daily microsecond figure and ask only for microseconds times c (one multiplication) |
| **[MATH FLAG F4]** | E1 orbit period | Circumference with pi and a big number | Give circumference; ask only for time = distance over speed |
| **[MATH FLAG F5]** | J2 coast, apogee, fall | Quadratic or square root: time from height needs the square root of a non-perfect number | Pick heights that make the root a whole number, or give the symmetric up-and-down time |
| **[MATH FLAG F6]** | Core item (optional, Stage 6 story) | Scientific notation: 1 g of mass-energy is about 9 times 10 to the 13 joules | Say "nearly a hundred trillion joules" and drop the arithmetic |
All other items are light. Asking per the standing rule: please confirm each flagged item (keep, soften, or move to Jupiter only).

---
## 6. SECTION E · THE UNFINISHED BLUEPRINTS  (file IX.5, the Future Lab Archive equivalent)
**Format:** Chapter VIII's OPEN CASE records, grown up: four "future lab" files, each a half-drawn blueprint that nobody has finished. Each file is 2 to 3 panels with Vera, Fen and Avram banter and one Geo cameo line, no toy of its own, plus a status stamp OPEN. Every one is labelled BONUS, since modern frontier physics is beyond Gamow's book. Each has a "Who might crack it" line and a plain-English "why it matters".
Records unlock on completing IX.4 (ALL-UP TEST), matching the "records open when the lesson is done" rule.

**Blueprint 1 · QUANTUM GRAVITY ("The two rulebooks that will not shake hands").** BONUS.
- The crack: gravity (the smooth bending-sheet story from Chapter VI) and the quantum world (fuzzy, in packets, from Chapter VII) both work, but nobody has a version where both are true at once.
- Hook: Chapter VIII's "Faraday's gravity: final review" (gravityColdFinal) is still stamped OPEN. That is where this file picks up. It is Faraday's open case, 150 years later.
- Fen's line: "So gravity does not do the packets thing? Is there a packet of gravity? ... Do I need to apologise to it?"
- Vera: "You owe nothing to a physicist's dream. You owe a measurement."

**Blueprint 2 · DARK MATTER AND DARK ENERGY ("Neptune, but for the whole sky").** BONUS.
- The crack: galaxies spin too fast for the matter we can see; the universe's expansion is speeding up; the visible stuff is only a small slice of the total (about 5 percent ordinary matter, BONUS data, rounded).
- Hook: Chapter III's Neptune story. Gravity once misbehaved and the answer was an unseen planet. Mercury's gravity also misbehaved and the answer was a new law (Chapter VI). Dark matter is the same question again: unseen stuff, or a patched law? Nobody knows.
- Geo cameo: "I worked on the early universe, my friend. We found the sky has more homework than we can see."

**Blueprint 3 · THE ARROW OF TIME / THE MEASUREMENT PROBLEM ("Why does the movie only play one way?").** BONUS.
- The crack: the basic laws work just as well backwards as forwards, yet we never see broken eggs reassemble. Chapter IV's entropy says "more arrangements, so that way". And in the quantum world (Chapter VII), what actually happens at the instant we measure?
- Hook: Boltzmann's counting from Chapter IV plus Heisenberg's uncertainty from Chapter VII. One blueprint, two cards, both loose ends.
- Vera: "The equations do not mind. You do."

**Blueprint 4 · COLD FUSION / ROOM-TEMPERATURE SUPERCONDUCTORS ("The Core that fits in a lunchbox").** BONUS.
- The crack: Chapter VIII's Sun needs about fifteen million degrees to fuse hydrogen. Can fusion ever happen on a lab bench? A famous 1989 claim said yes and nobody could reproduce it, so the referee ruled against it (a perfect callback to IX.2). The neighbouring dream: a wire with zero resistance at room temperature (Ohm's law from Chapter V with the resistance set to zero), which would make lossless power lines and floating trains. Several loud claims, none confirmed so far.
- Hook: Tunnelling (Geo's own theory, VIII.2) is exactly why fusion needs heat: nuclei must get close enough to tunnel. Any cold route has to cheat that barrier somehow.
- Fen's line: "I tried cold fusion in the break-room freezer. Now we have a cold sandwich."
- Vera: "Big claims are welcome. Bring a second lab that gets the same answer."
- Selectable on Avram's closer card (see 7.2).

**Alternates if Gerry prefers (kept out of the main four):** the matter-antimatter imbalance (Chapter VIII's otherHalf record already seeds it) and "what happened before the big bang" (BONUS).
**Selection reason:** the four picked are the ones a 14-year-old inventor can see in the sky, in a black hole, in a clock and on a lab bench.

---
## 7. THE DOUBLE SIGN-OFF CLOSER  (end of IX.5)

### 7.1 Sign-off 1 · GEO'S BIG PICTURE
- **Staging:** the lab at night. The cosmic cracks from the previous section shimmer in the bay window. Geo's hologram steps out, the camera pulls up and back (the lab, the Spaceport, the planet) until the screen shows the whole 2,000-year chain as a ribbon of lamps, each one passed hand to hand: Pythagoras, Archimedes, Galileo, Kepler, Newton, Rumford, Joule, Faraday, Maxwell, Einstein, Bohr, Curie, Fermi, and on out to the people the book never met. (The roll call must tally with the teaser's 26 giants; see open question 2.)
- **Geo:** "Two thousand years. Not one genius. Hundreds of ordinary people who were willing to be wrong in public." **Geo:** "Each one stood on the last one's shoulders and said, 'Hold still, I want to see further.'" (Paraphrase of Newton's famous line; no long quotes.)
- **Geo** (glitch laugh): "I even stood on a few shoulders myself. Mostly Rutherford's. He did not hold still."
- **Vera:** "Dramatic. Accurate. Mostly." **Avram:** "Who is on the last lamp?" **Geo:** "That is up to you. The ribbon has no end. I checked."
- **Beat:** the final lamp on the ribbon is blank and unlit. The camera tilts down to Avram.

### 7.2 Sign-off 2 · AVRAM'S OWN CARD: [THE PROBLEM HE PICKS] · UNDECRYPTED
- **The slot:** the Source Code vault's last tile is a scrambled slot labelled UNDECRYPTED. Internally it is slot 136 (135 cards decoded), but on screen it never shows a number: once Avram picks, the card's title becomes the frontier problem itself, in big letters: **QUANTUM GRAVITY**, **DARK MATTER**, **ARROW OF TIME** or **COLD FUSION**, with the amber UNDECRYPTED stamp.
- **The play:** Avram picks one of the four Unfinished Blueprints, then takes a "first swing" in a small playable closer:
  - **Dark matter pick:** a galaxy-spin tuner. Stars far from the centre should slow down; the real ones do not. He adds an invisible halo of hidden mass until the observed curve matches, then tries the other way (bend the law instead) and finds both fit. Which is right? Needs an experiment. Math: light (orbit speed goes as the square root of mass over radius; ratios only).
  - **Arrow-of-time pick:** a box of particles with a "reverse the movie" button; two particles look fine either way, a thousand give it away. His swing: find the smallest crowd where reversal looks silly. Math: none.
  - **Quantum gravity pick:** a zoom ladder down the scales (from a planet to an atom to a nucleus to "a scale where both rulebooks fight"). His swing: mark the rung where he thinks the two rulebooks disagree. Math: light plus a note: powers of ten (a light scientific-notation note; add it to the flag register if you want it reviewed). Answer is open-ended.
  - **Cold fusion pick:** a tunnelling-barrier bench toy. Two nuclei, a barrier, a temperature dial and a "trick" slot (squeeze, screen, catalyst). Hot works, cold does not; his swing: propose a trick and see which barrier it changes. The referee panel then asks for a second lab to repeat it. Math: none.
  - **Stamp mechanic:** Avram writes his guess in his own words from word tiles ("I think the hidden mass is ___ because ___"), pastes one equation fragment from a card he has decoded, and presses a big physical STAMP. The card flips from scrambled to a glowing blueprint, titled with his pick (for example QUANTUM GRAVITY) and signed "AVRAM". Its fields reuse the Source Code format: plain sentence (his), equation slot (blank or his fragment), who and when (AVRAM and the real date), limits (UNDECRYPTED: nobody knows yet).
  - **No grading** (it is a first swing, not an exam). Vera files it: "FILED. OPEN. Bring data." (She is allowed no smile here; see open question 5.)
- **Save and share:** the card is written into the save code (a new optional field, ch9.card136 holding his pick and his words), shows up as the vault's last tile under its problem title, and can be re-opened to rewrite his hypothesis any time.
- **Last frame:** the camera on Avram holding up his card (titled with his pick) beside the suit, Geo's hologram fading out with a wave, the cosmic cracks still shimmering, text "NEXT: you." echoing Chapter VIII's last line (if "NEXT: you." is already the end card of the game, use "STILL OPEN." here and keep "NEXT: you." on the very last frame).

---
## 8. HOOKS TO EXISTING CONTENT (so Chapter IX feels like part of the same game)
- The suit remains red and silver, chest smooth and plain, the Core glowing on the spine.
- Callbacks: Newton's cannon (Chapter III), the perpetual-motion reactor (IV), the Level Logic chip (VII), the Chain-Reaction Control toy (VIII), the Ledger, the Avram Effect log, Mister Slick, Torque and The Glare as one-line cameos (their gadgets are the examiner's "traps" in ALL-UP TEST items).
- Payoffs: Ch VIII "gravity still open" gets its own file; the deprecated cards (aristotle-motion, aristotle-fall, caloric, perpetual, demon) get the Aristotle breaker Easter egg.
- Ledger and Avram Effect log: see open questions 6 and 7.

---
## 9. BUILD AND ART OUTLINE (high level; for planning only)
- **Files:** chapters/ch9/index.html (picker, 5 tiles), f1 to f5 each with index.html, story.js, toys.js, plus a vera.html for ALL-UP TEST. A finale screen for IX.5.
- **New art estimates:** about 30 painted panels (IX.1 timeline stages 5 panels each as a 6-up sheet is possible), about 8 for IX.3, about 6 for IX.5, plus the Fen pitch deck props and the 3 swatches below as the style anchors.
- **Art rules:** lab sheets pass BOTH canonical Avram refs (avram-arena-drums.png and avram-bunk-stretch.png) plus the Holo Lab swatch, the Vera and Avram model sheets, and the Geo model sheet when Geo is in the panel; historical-only panels use only the historical style crop. Suit prompts: "smooth blank red chest plate, no badge, no circle, no chest glow; Core is a cyan column along the spine".
- **Effort:** about 5 files of story/toy/patch-note content, one checkride with about 20 items, one special card flow. Roughly one larger milestone, split in two if the usage budget is tight (IX.1 to IX.3 first, IX.4 and IX.5 second).

---
## 10. ART: SWATCHES AND INDEPENDENT BUILDING BLOCKS
**Full art set:** see /workspace/ch9-preview/art-manifest.md (35 new images plus the reused ascent swatch, all in /workspace/ch9-preview/art/, with contact sheets). **Earlier building-block list (all still included):** ch9-intro-card.png (hub card); fail-no-recoil.png, fail-no-gravity.png, fail-thermal-oven.png, fail-quantum-blackout.png (Kill One Law failures); split-airport-carriages.png, split-clipper-abacus.png, workshop-ac-dead.png (Kill One System dominoes); blueprint-cold-fusion.png, blueprint-quantum-gravity.png (closer cards); contact sheets sheet-1-kill-one-law.png and sheet-2-kill-one-system-and-blueprints.png.

**The three original swatches (style anchors)**
All three are in /workspace/ch9-preview/:
1. **swatch-1-eight-minutes-to-orbit.png** (hero of IX.1): the suit streaking from Spaceport Ferrum's gantry through a Max-Q glow toward orbital twilight; six stage markers 1 to 6 on a glowing arc. Chest smooth and blank.
2. **swatch-2-missing-century-kill-system.png** (IX.3): split world. Left, radiant: printing presses, brass telescope, chalkboards, a growing glowing tech tree and a lone kayak crossing dark water toward warm light. Right, gray and locked down: padlocked gates, frozen dead tree of discoveries, empty chalkboards.
3. **swatch-3-card-136-unfinished-blueprints.png** (IX.5 closer; made before the rename, so its card still reads CARD #136 and will be regenerated with a problem title at build time): Avram (both canonical refs used) holding the UNDECRYPTED card, Geo's warm hologram beside him, the suit with a smooth blank chest behind, and three cosmic cracks outside the bay window.

---
## 11. OPEN QUESTIONS FOR GERRY (defaults will be used if no answer)
1. **Stage order vs clock order** (2.3): A (overlapping lanes, recommended) or B (strict clock order)?
2. **Giant roll call:** which 26 giants of physics does the teaser name? Geo's zoom should show exactly those (default: reuse the teaser's list).
3. **Core on the real flight:** keep the "nuclear Core powers the suit" idea as a game-universe element (default, with a BONUS tag), or make Stage 6 purely chemical for realism?
4. **"The Missing Century":** the Scientific Revolution century (1543 to 1687; default) or the thousand-year pause after Alexandria?
5. **Vera's smile:** she already used her single full smile in Chapter VIII (p53). Keep Chapter IX smile-free (default; Geo gets the glitch laugh) or allow one tell?
6. **The Ledger:** Chapter VIII closes at Avram 15, Vera 2. Add Chapter IX scoring (default: Avram +1 for the Kill One Law "which law?" prediction, Vera +1 for correctly predicting the Fen pitch fails, Referees gives no point) or leave final at 15 to 2?
7. **Avram Effect log:** it is at 3 (closed as "open, permanently" in VIII). Add an entry in the flight toy (default: entry 4, a stray sticky note on the avionics) or leave closed?
8. **PICK YOUR TOOLS deck:** group 135 cards by chapter and topic in the ALL-UP TEST? (default yes)
9. **Version numbers:** Chapter VIII ended on the "v9.0 SUIT COMPLETE" build line. Start Chapter IX patch notes at v9.1 (default) or rename the finish line?
10. **[MATH FLAG] items F1 to F6** in section 5.2: keep, soften or move to Jupiter only?
11. **Closer card stamp:** free text from word tiles only (default, safe on iPad) or a free-typed hypothesis?
12. **Vera's heat-wave look (workshop A/C gag):** Vera is canonically a teen and the project rule is that she is never sexualised, so the art keeps her outfit modest and sporty (athletic tee, shorts, cooling towel, little fan) and the joke rests on her deadpan expression. A sports-bra or "eye candy" version was not made. Keep it this way (default)?
13. **Brands:** the tea-clipper joke uses "a tea clipper" with no store brand, under the soft no-brands rule. OK?
