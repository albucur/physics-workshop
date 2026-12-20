# Build the Suit: Chapter 5.5 (*Wires, Waves & Lenses*, Comms & Optics) — Script Pack v1

**FULL SCRIPT PACK FOR REVIEW BEFORE BUILD · FUTURE BUILD, NOT SCHEDULED · LOCAL ONLY**

Sun Dec 20, 2026, evening ET. Prepared for Alex after “then draft Chapter 5.5 too” (t92u), from the approved framing proposal v1, work plan v4, and Alex’s decisions of Dec 20 (no outside-the-book tags; learner called Avi). Same standard and format as the Chapter 3.5 script pack v1. Checked against the live v32 working copy (read only). Nothing in the app has been built, changed or published.

Internal ID 11, folder `chapters/ch11`, lessons `f1`–`f5`, displayed as Chapter **5.5**. Suit system **COMMS & OPTICS**. Five lessons, each with a STORY, a TOY, SOURCE CODE cards, a FIELD TEST, PATCH NOTES and Lab Archive records. Section 6 holds the VERA ASKS per-tier question **plan** for Alex’s approval; no checkride content is written yet (standing rule: plan first, approval, then content).

## 0. Chapter-wide decisions and conventions

| Setting | Value | Note |
|---|---|---|
| Lessons | 5.5.1 Stored lightning · 5.5.2 Loops and junctions · 5.5.3 The pitch that shifts · 5.5.4 Images from glass · 5.5.5 Sound you can see | Approved framing v1. All CORE and required; lessons open in any order. |
| Suit sub-parts | 5.5.1 PULSE BANK Mk I · 5.5.2 POWER BUS Mk I · 5.5.3 MOTION LISTENER Mk I · 5.5.4 ZOOM VISOR Mk II · 5.5.5 RESONANCE MAPPER Mk I | They add up to COMMS & OPTICS. Default: the system sits on the new legs zone (work plan v4 suggestion, not yet confirmed). |
| Tabs | STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES | As live (SOURCE CODE is inserted by `sctab.js`). |
| Speaker keys | `n` narrator/lab console · `a` AVI · `v` VERA · `f` FEN · historical figures speak through VERA/narrator, as in live files | |
| Learner name | Written as **Avi** in dialogue and **AVI** in speaker chips | Build reads it from the queued global learner-name setting (default Avi). |
| Labels | No outside-the-book tags anywhere (Alex t90u) | Optional expert missions are labelled **OVERDRIVE** only. |
| Ledger | Running “Avi N, Vera N” tally | Chapter V ends at Avi 11, Vera 0. VI.1 gives Vera her first point (Avi 11, Vera 1). Proposed: 5.5 adds no Ledger points, so Chapter VI is untouched (see section 7). |
| Vera’s smile | Once: 5.5.5 finale | V.5 already has a logged Vera smile; keep 5.5’s to one. |
| Patch numbering | **v5.5.0 – v5.5.14** (proposed) | Keeps the tongue-in-cheek half-number and leaves Chapter VI at v6.x. |
| Sound speed | 343 m/s at 20 °C (293 K) unless stated; IV.4 card: 331 m/s at 273 K | Given in stems where needed. |
| Ducks | One rubber duck per chapter: on the 5.5.3 flatcar | Running gag. |
| Art | Lab sheets: both canonical Avi refs (the two likeness images in `refs/` named in STYLE-FINGERPRINT section 1) + swatch v2 + Vera and Avi model sheets. Historical-only sheets: only `docs/style/ref-hist-pythagoras.jpg` (+ a model sheet for recurring figures). Suit: smooth, blank red chest plate. No text, letters or numbers in any image. | STYLE-FINGERPRINT rules. |

### 0.1 Academic ladder for the chapter

| Lesson | High-school gap closed | LITE targets | DEEP CODE | Math pop-ups |
|---|---|---|---|---|
| 5.5.1 | Circuits beyond Ohm: capacitors | C = Q/V, parallel and series capacitors, energy ½CV², RC discharge read from a graph | dQ/dt = −Q/RC and its exponential solution | ln/exp only in DEEP CODE |
| 5.5.2 | Circuits beyond Ohm: series/parallel and Kirchhoff | Series and parallel resistance, dividers, junction and loop rules | Same in LITE and DEEP CODE | none (fractions, ratios) |
| 5.5.3 | Doppler effect | f′ = f(v ± v_o)/(v ∓ v_s), signs explained in words | Same in LITE and DEEP CODE (wave-equation link optional) | none (ratios) |
| 5.5.4 | Lenses and image formation | Thin-lens equation, magnification, real vs virtual, magnifier and telescope basics | Optional lens-maker’s equation (no calculus) | none (reciprocals) |
| 5.5.5 | Sound waves beyond strings: standing waves, resonance | Nodes and antinodes, v = fλ, open and closed pipes | Wave equation and standing-wave solutions | none |

**Bridge V → VI.** V.5 ends on the radio delay across the hangar (“that tiny delay breaks physics”). Chapter 5.5 slots in between V and VI: V.1’s Leyden jar leads to 5.5.1 (capacitance as a measured quantity); V.2’s Ohm’s law leads to 5.5.2 (networks); IV.4’s sound speed and I.1’s strings lead to 5.5.3 and 5.5.5; I.4 refraction, II.4 Galileo’s telescope and III.5’s achromatic fix lead to 5.5.4. 5.5.5 hands back the delay hook to VI.1 unchanged.

### 0.2 Continuity checks against the live game

- **V.1 already mentions the Leyden jar and installs a capacitor bank.** V.1 story: the Leyden jar “from the university in Holland”, foil inside and out; “Today’s version is called a capacitor, and the suit is full of them. One of them is your Static Buffer.” STATIC BUFFER Mk I includes grounding strips down the legs and “a capacitor bank to soak up stray charge” on the back pack. So 5.5.1 does not introduce the capacitor; it measures it (C = Q/V, energy, banks) and adds a separate **PULSE BANK Mk I** for burst power. Flagged for Alex (section 7).
- **V.1 grounding strips run down the legs to the boots.** The suggested legs zone for 5.5 already carries them; the new parts should be drawn as distinct modules.
- **V.2 electric eel:** the eel was proved electric once it charged a Leyden jar; 5.5.1 uses it as a one-line callback.
- **Kirchhoff in IV.5:** Kirchhoff appears in IV.5 with Bunsen for spectra. 5.5.2 calls back: the same man who read starlight also wired circuits (as a student, years earlier).
- **V.5 radio delay hook:** V.5’s last line sets up Chapter VI. Inserting 5.5 must not lose it: 5.5.1 opens after V.5’s radio test, and 5.5.5 closes by handing the delay back (“Hold that thought… Next: that tiny delay breaks physics”).
- **VI.1 LIGHT RANGER Mk I** is a visor range-finder (echo timing); 5.5.4’s ZOOM VISOR Mk II is about focusing images. Different jobs, but both are visor optics; art should keep them distinct.
- **III.5 achromat card** already covers fixing colour fringes with two glasses or a mirror; 5.5.4 mentions it only as a callback.
- **V.5 oscillator card** (“Two spheres slosh like a pendulum”) is the electrical resonance; 5.5.5 is acoustic resonance and says so.

---
## 1. Lesson 5.5.1 · Stored lightning: the Leyden jar

**Header.** Holo-file 5.5.1 · CAPACITORS. Story heading: *A jar that bites, a flat plate that proves the point, and a burst supply for the suit*. Picker hook: *The suit’s radio needs a burst of power in a split second, more than the battery can give at once. Two men grab a jar and get a shock; a printer shows where the charge really sits.*

| Item | Content |
|---|---|
| Suit sub-part | PULSE BANK Mk I (burst capacitor bank for radio pulses and jumps) |
| Concepts | Capacitance C = Q/V; charging and discharging; energy stored ½CV²; capacitors in parallel (add) and in series (less than the smallest); RC discharge read from a graph (time constant = time to fall to about 37%) |
| Ladder | Closes gap 5. AP 2 unit 11; AP C E&M; IB D.2; Singapore H2; Japan Physics. |
| Bridge | From V.1 Leyden jar and Static Buffer to measured capacitance; on to 5.5.2 networks. |
| Story | Leyden jar (in the book, V.1); Ewald von Kleist (1745) and Pieter van Musschenbroek in Leiden (1746), independent; Franklin’s flat “Franklin square” glass plate; later name “condenser”; eel callback from V.2. |
| Hook line | VERA: “A battery is a slow river. A capacitor is a bucket you tip over.” |

### 1.1 STORY (8 panels) — `chapters/ch11/f1/story.js`

**Panel 1 · lab** — *The lab radio console dims and stutters as the suit tries to send a burst; Avi taps the console; Vera holds her tablet, unimpressed.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: RADIO LINK ONLINE. BURST TRANSMISSION: FAILED. BATTERY: TOO SLOW.
- A: The radio works, but when I send a burst it just… sags.
- V: A battery gives a steady trickle. A burst needs everything at once. Chapter 5.5: Wires, Waves and Lenses.
- A: So we need a bigger battery.
- V: We need a bucket. Something that fills slowly and empties instantly. People found one by accident, and it bit them.

**Panel 2 · historical** — *Leiden, 1746: Pieter van Musschenbroek, a Dutch professor in a dark coat and wig, holds a glass jar partly filled with water, a brass wire dipping into it from a sparking electrostatic machine; his other hand reaches for the wire, hair standing slightly on end.* Historical-only sheet. No gore.
- N: LEIDEN, 1746. PIETER VAN MUSSCHENBROEK.
- V: Musschenbroek tried to store electricity in a glass jar of water. He touched the wire and got a shock he said he wouldn’t take again for the crown of France.
- A: Dramatic.
- V: A year earlier, Ewald von Kleist in Pomerania had found the same thing on his own. Two inventors, one jar.
- A: And it stores charge?
- V: Lots of it. Charge piles up on the inside, can’t cross the glass, and waits. You met it in Chapter V.

**Panel 3 · historical** — *Philadelphia, late 1740s: Benjamin Franklin, a middle-aged man with long hair and spectacles, holds a flat square of glass coated with foil on both sides, beside a row of Leyden jars and a kite string wound on a reel.* Historical-only sheet.
- N: PHILADELPHIA. BENJAMIN FRANKLIN’S FLAT PLATE.
- V: Franklin swapped the jar for a flat square of glass with foil on both sides. It stored charge just as well.
- A: So the jar shape doesn’t matter.
- V: The glass does, and the two metal coats. Later people called it a condenser. Today: a capacitor.
- A: And the eel?
- V: Proved electric once it charged a Leyden jar. Chapter V.

**Panel 4 · lab** — *A cyan hologram of two metal plates with plus and minus charges facing each other across glass, a bucket icon beside it; Avi points at the plates; Vera holds the tablet.* Refs: lab set + both canonical Avi refs.
- V: Capacitance is how much charge a capacitor holds for each volt across it: C = Q over V.
- A: Bigger plates, more charge.
- V: Bigger plates, closer together: more capacitance. And the energy stored is ½CV². Double the voltage, four times the energy.
- A: Squared again.
- V: Squared again. Energy likes squares.

**Panel 5 · lab** — *Three glass Leyden jars with foil coats and brass knobs linked side by side on the bench, wires joining their knobs; Avi connects a fourth; Vera watches.* Refs: lab set + both canonical Avi refs.
- V: Link jars side by side, in parallel, and their capacitances add. You get more storage.
- A: Chain them end to end?
- V: In series, the total is less than the smallest one. But the chain can take a higher voltage before it sparks over.

**Panel 6 · lab** — *A strip-chart trace on a lab monitor shows a voltage curve falling steeply then flattening; a small lamp fades beside a discharging jar; Avi watches the trace; Vera points at the curve.* Refs: lab set + both canonical Avi refs.
- V: Discharge it through a resistor and the voltage falls fast at first, then slower and slower. After one “time constant” it’s down to about 37%.
- A: Never quite empty.
- V: Never quite. Which is why nobody touches a big capacitor bank without checking it first.

**Panel 7 · lab** — *The lab bench: glass Leyden jars, a hand-crank electrostatic generator, an electrometer with a needle, a spark gap; Fen holds a jar by its knob with both hands, hair slightly lifted; Avi grins.* Refs: lab set + both canonical Avi refs.
- F: I labelled this one “empty”. It was not empty.
- V: Thank you, Intern. Noted.
- A: Jar Bank Bench. Crank, read, link, discharge.
- V: Watch the needle. Parallel jars store more at the same voltage. Series jars store less.

**Panel 8 · lab** — *The suit stands in its bay with a compact bank of slim capacitor modules along the cable runs; a cyan pulse flashes through the radio antenna fin; Avi gives a thumbs up; Vera nods.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: PULSE BANK Mk I: READY TO INSTALL.
- A: A battery is a slow river. A capacitor is a bucket you tip over.
- V: That’s my line.
- A: It’s a good line.
- V: The bank fills from the battery, then dumps its energy into the radio in a burst. Next: where the current goes when the wires split.

### 1.2 TOY · Jar Bank Bench (`toys.js`, root `#jarbank-root`)

**Lead.** *Glass Leyden jars, a hand-crank generator and a needle electrometer. Charge a jar, link jars in parallel or series, and discharge through a lamp to watch the voltage fall.*

**Look.** Dark navy bench; line drawings of glass jars with hatched foil coats and brass knobs; a brass-and-glass crank generator; a round electrometer dial with a needle; a small spark gap with a cyan spark; a strip-chart trace of voltage against time. Monospace telemetry.

**Layout.** Landscape: jars and generator left, electrometer and trace right; controls: CRANK (tap or hold), JAR COUNT, LINK toggle PARALLEL/SERIES, DISCHARGE. Portrait: bench on top, trace below.

**Physics.** Each jar C = 10 µF. Crank adds charge in steps of 10 µC per turn. One jar: 10 turns → Q = 100 µC → V = Q/C = 10 V. Three in parallel: C = 30 µF → same charge gives 3.33 V; to reach 10 V needs three times the charge. Three in series: C = 3.33 µF → same charge gives 30 V. Energy E = ½CV². Discharge through R = 100 kΩ: time constant RC = 1.0 s for one jar; V falls to 37% after RC. Needle noise ±1%.

**Missions.**
- **M1 “Target voltage”.** Charge one jar to 10 V (±0.3 V) using the crank; then reach 10 V with three jars in parallel (needs 3× the turns). Pass both.
- **M2 “Hidden jar”.** A jar of unknown capacitance (5–40 µF). Put a known charge on it (counted turns), read V: C = Q/V. Type C with unit. Pass ±5%.
- **M3 “Burst budget”.** Deliver a set energy burst (e.g. 4.0 mJ) using at most **4 jars** and a voltage limit (e.g. 20 V). Choose jar count, link and voltage. Pass if energy within ±5%, within limits.
- **OVERDRIVE “Time constant”.** From the discharge trace, read the time to fall to 37% for two jars in parallel, and find R.

**Win:** M1 + M2 + M3. Stars: 1 + (M1 without overshooting) + (M3 on first try).

**Vera lines.** Start: “Count your turns. Every turn is charge.” · Series surprise: “End to end, less storage. The chain shares the voltage.” · Win: “Filled slowly, emptied at once. That’s a bucket.”

**Hook.** `window.PW_JARBANK={mission:()=>m,crank(n),setJars(k),setLink(s),V:()=>V,discharge(),stars:()=>s}`.

**Drummer’s tie-in.** A drum hit is a burst: all the energy of the swing arrives at once, like a capacitor discharging.

**Check against the bar.** iPad: taps and one toggle. Look: glass, brass, needle dial, strip chart. Teaches: the real Leyden-jar charging and linking measurements. Not a duplicate: V.1 measured force between charges; here storage.

### 1.3 SOURCE CODE cards (4)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `capacitance` | law | Capacitance: charge per volt | C = Q/V | Same in LITE and DEEP CODE | none |
| `capcombo` | law | Capacitors in parallel and in series | parallel: C = C₁ + C₂; series: 1/C = 1/C₁ + 1/C₂ | Same in LITE and DEEP CODE | none |
| `capenergy` | law | Energy stored in a capacitor | E = ½CV² = Q²/2C | E = ∫ V dQ = ∫ (Q/C) dQ = Q²/2C | none |
| `rcdischarge` | prop | RC discharge: the falling curve | after one time constant RC, about 37% left | dQ/dt = −Q/RC, Q = Q₀e^(−t/RC) | ln/exp (DEEP) |

- **Capacitance.** plain: *How much charge a capacitor holds for each volt across it.* eq `C = Q / V`. ex: *100 µC on a 10 µF jar: V = 10 V.* who: Leyden jar (1745–46); unit named after Faraday. limits: Below the voltage where the insulator breaks down.
- **Parallel and series.** plain: *Side by side, capacitors add. End to end, the total is smaller than the smallest.* ex: *Three 10 µF jars: parallel 30 µF; series 3.3 µF.* limits: Ideal capacitors, no leakage.
- **Energy stored.** plain: *A charged capacitor stores energy; double the voltage, four times the energy.* eq `E = ½ C V²`. ex: *10 µF at 20 V: E = ½ × 10⁻⁵ × 400 = 2.0 mJ.* DEEP: `E = ∫₀^Q (q/C) dq = Q²/2C`, fullNote: *The voltage grows as charge goes in, so the energy is the triangle under the voltage–charge line.*
- **RC discharge.** plain: *Through a resistor, a capacitor empties fast at first, then slower and slower. After one time constant RC, about 37% of the voltage is left.* ex: *10 µF through 100 kΩ: RC = 1.0 s.* DEEP: `dQ/dt = −Q/RC ⇒ Q = Q₀ e^(−t/RC)`, fullNote: *The rate of draining is proportional to what is left, which gives the exponential.*

### 1.4 FIELD TEST · Pulse Supply (BUDGET BUILD)

**Scenario.** *The suit radio must fire a burst carrying at least 0.50 J. The pulse bank charges from a 5.0 mA supply and must be ready again within 4.0 s. The bank’s insulation is safe up to 300 V. Set the bank capacitance and charging voltage.*

**One level up.** Combines E = ½CV² with Q = CV for recharge time t = CV/I, plus a voltage safety limit.

**Physics.** I = 0.005 A. Recharge: t = CV/I ≤ 4.0 s → CV ≤ 0.020 C. Energy: ½CV² ≥ 0.50 → CV² ≥ 1.0. At the recharge limit V = 0.020/C, so 0.0004/C ≥ 1 → C ≤ 400 µF. Example pass: C = 100 µF, V = 200 V → E = 2.0 J, t = 4.0 s. C = 50 µF, V = 300 V → E = 2.25 J, t = 3.0 s. C = 400 µF, V = 50 V → E = 0.50 J, t = 4.0 s (edge).

**Interaction.** Capacitance slider 10–600 µF; voltage slider 20–400 V; CHARGE & FIRE. Readouts: energy bar with the 0.50 J line, recharge trace with the 4.0 s line, voltage with the 300 V limit.

**Grading.** ★ energy met · ★ recharge within 4.0 s and voltage ≤ 300 V · ★ both with at least 10% energy margin.

**Lines.** VERA start: “A bigger bank holds more charge for each volt, so at the same voltage it takes longer to fill.” · Too slow: “Ready in {t} s. The radio needed 4.” · Over voltage: “{V} V: past the 300 V insulation limit.” · Pass: “Burst delivered, recharged in time. Bucket approved.” No multiple choice.

### 1.5 PATCH NOTES · 5.5.1

```
v5.5.0 — KLEIST / MUSSCHENBROEK: THE LEYDEN JAR (1745–46)
  NEW FEATURE   Charge stored in a glass jar with metal coats.
  KNOWN BUG     Bites anyone who touches it charged.
v5.5.1 — FRANKLIN: THE FLAT PLATE
  FIX           The glass and the two coats matter, not the jar shape. Later: condenser, capacitor.
  KEPT          V.1 STATIC BUFFER Mk I capacitor bank.
  INSTALLED     PULSE BANK Mk I.
  NEXT          5.5.2: loops and junctions.
```
Entry link: V.5 PATCH NOTES “NEXT” changes from “Chapter VI…” to “Chapter 5.5: Wires, Waves and Lenses.”

### 1.6 LAB ARCHIVE records

- **FIELD NOTE — “Franklin’s kite, safely”.** Franklin charged jars from thunderclouds; later he used a rod instead. Never try the kite. 1 panel.
- **DELETED SCENE — “The shocking party”.** Chains of people holding hands discharging Leyden jars as a court entertainment. 1 panel.

---
## 2. Lesson 5.5.2 · Loops and junctions: Kirchhoff’s rules

**Header.** Holo-file 5.5.2 · NETWORKS. Story heading: *A 21-year-old student, two bookkeeping rules, and a limb that browns out*. Picker hook: *One battery feeds arms, legs, gyros and radio, and one limb keeps browning out. Kirchhoff, later famous for reading starlight, writes the rules for circuits that branch.*

| Item | Content |
|---|---|
| Suit sub-part | POWER BUS Mk I (branched power distribution with fuses) |
| Concepts | Series and parallel resistors; equivalent resistance; voltage divider and current divider; Kirchhoff’s junction rule (current in = current out) and loop rule (rises = drops); internal resistance briefly |
| Ladder | Closes gap 6. AP 1 / AP 2 unit 11; IB B.5; Singapore O-Level; Japan Physics. |
| Bridge | Builds on V.2 Ohm’s law; IV.5 Kirchhoff spectra callback. |
| Story | Ohm in the book (V.2). Gustav Kirchhoff, a 21-year-old student (1845), extended Ohm’s work to networks and stated the junction and loop rules. |
| Hook line | VERA: “Every amp that enters a junction leaves it. Even yours.” |

### 2.1 STORY (8 panels) — `chapters/ch11/f2/story.js`

**Panel 1 · lab** — *The suit stands in its bay; one forearm lamp glows dim orange while the other limbs shine normally; a cable along the torso looks slightly warm; Avi crouches by the dim arm; Vera checks the tablet.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: LEFT ARM: BROWNOUT. OTHER LIMBS: NORMAL.
- A: One arm is dim. The battery reads fine.
- V: One battery, many branches. Ohm’s law handles one resistor at a time. A network needs bookkeeping.
- A: Bookkeeping. My favourite.
- V: Two rules. Both written by a student.

**Panel 2 · historical** — *Königsberg, 1845: young Gustav Kirchhoff, a slim 21-year-old student, bent over a table of wires, galvanometer and cells, tracing a branched circuit with a pencil.* Historical-only sheet.
- N: KÖNIGSBERG, 1845. GUSTAV KIRCHHOFF, AGED 21.
- V: Kirchhoff, still a student, extended Ohm’s law to circuits that branch and loop.
- A: Twenty-one. Barely older than you.
- V: And already tidier than you.

**Panel 3 · historical callback** — *Heidelberg, 1850s: older Kirchhoff with spectacles beside Bunsen and a gas flame with a prism, a spectrum glowing on a screen (callback to IV.5).* Historical-only sheet; if Kirchhoff appears twice, use one model sheet.
- V: Years later, the same Kirchhoff read starlight with Bunsen: every element has its own colour fingerprint.
- A: Circuits and stars?
- V: Circuits and stars. Same habit: find the rules hiding in the mess.

**Panel 4 · lab** — *A cyan hologram circuit: one wire splits into two branches and rejoins, with arrows showing current splitting and recombining; Avi traces the arrows; Vera points at the junction.* Refs: lab set + both canonical Avi refs.
- N: RULE ONE: JUNCTIONS.
- V: At any junction, the current flowing in equals the current flowing out. Charge doesn’t pile up or vanish.
- A: Every amp that enters leaves.
- V: Every amp that enters a junction leaves it. Even yours.

**Panel 5 · lab** — *A cyan hologram loop: a battery and three resistors around a closed loop, with small voltage arrows; Avi follows the loop with a finger back to the start; Vera watches.* Refs: lab set + both canonical Avi refs.
- N: RULE TWO: LOOPS.
- V: Walk around any closed loop and the voltage rises and drops add to zero. What the battery gives, the resistors use up.
- A: Like walking round a hill and ending up where you started.
- V: Exactly. Height is a good picture for voltage.

**Panel 6 · lab** — *Two cyan hologram circuits side by side: resistors in a single chain, and resistors side by side; current arrows show the chain sharing one current and the side-by-side branches sharing the voltage; Avi compares.* Refs: lab set + both canonical Avi refs.
- V: In series, resistors add, and the same current goes through each. In parallel, the total resistance is less than the smallest, and each branch gets the same voltage.
- A: Parallel makes it easier for current?
- V: More paths, less resistance. Yes.

**Panel 7 · Spaceport Ferrum** — *A power junction box on a Ferrum street, frost creeping over it; Mister Slick, a sly figure in a slick coat, slips away; one street lamp dims.* No brands.
- N: SPACEPORT FERRUM. MISTER SLICK HAS BEEN AT THE JUNCTION BOX.
- A: One lamp dim, and ice on the box.
- V: A short circuit is a sneaky extra path with almost no resistance. It steals the current. Trace the branches.

**Panel 8 · lab** — *The suit’s torso opened to show a neat power bus with labelled branches and small fuses (no readable text); all limb lamps glow evenly; Avi holds a meter probe; Vera nods.* Refs: lab set + both canonical Avi refs.
- N: POWER BUS Mk I: READY TO INSTALL.
- A: Found it. A branch with too little resistance was hogging the current.
- V: Junction rule, loop rule, Ohm. Three tools, one brownout fixed. Next: sound that changes pitch as it passes.

### 2.2 TOY · Power-Bus Breadboard (`toys.js`, root `#bus-root`)

**Lead.** *A breadboard, plug-in resistor blocks, a battery pack and clip-on meters. Build series and parallel chains, read currents and voltages, and watch the junction and loop sums balance.*

**Look.** Dark breadboard with brass terminals; ceramic-look resistor blocks; battery pack; clip-on ammeters and a voltmeter with needles; small sum readouts at each junction and loop. Monospace telemetry.

**Layout.** Landscape: breadboard left, meter panel and sums right; controls: tap a slot to place/remove a resistor, tap to move a probe, battery slider, resistor value selector. Portrait: breadboard top, meters below.

**Physics.** Battery 12 V (slider 3–24 V), internal resistance neglected unless stated. Resistor blocks 2, 4, 6, 8, 12 Ω. Series 4 + 8 Ω: R = 12 Ω, I = 1.0 A; voltages 4 V and 8 V. Parallel 4 ∥ 8 Ω: R = 2.67 Ω, I = 4.5 A; branch currents 3.0 A and 1.5 A. Mixed: 4 Ω in series with (6 ∥ 12 Ω): parallel pair 4 Ω, total 8 Ω, I = 1.5 A; branch currents 1.0 A and 0.5 A.

**Missions.**
- **M1 “Target branch current”.** Build a network so a chosen branch carries 1.0 A (±3%). Pass.
- **M2 “Hidden resistor”.** One block has a hidden value (1–20 Ω). Read meters and find it with Ohm and the rules. Type with unit. Pass ±5%.
- **M3 “Three limbs”.** Power three limb branches so each gets between 0.4 and 0.6 A, using at most **6 blocks**. Pass.
- **OVERDRIVE “Tired battery”.** Add internal resistance 1 Ω and see the terminal voltage sag under load.

**Win:** M1 + M2 + M3. Stars: 1 + (M2 without extra probes) + (M3 with 5 blocks or fewer).

**Vera lines.** Start: “Build it, then read it. The sums tell you if it’s honest.” · Parallel: “More paths, less resistance. The total drops below the smallest.” · Win: “Every junction balanced. Even yours.”

**Hook.** `window.PW_BUS={mission:()=>m,place(slot,R),probe(p),I:(branch)=>I,stars:()=>s}`.

**Drummer’s tie-in.** Split a signal to two amps: more paths, and the load the mixer sees changes, like parallel resistors.

**Check against the bar.** iPad: taps and one slider. Look: breadboard, brass, needles. Teaches: real series/parallel measurements and Kirchhoff sums. Not a duplicate: V.2 Ohm bench is single resistors.

### 2.3 SOURCE CODE cards (4)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `seriesr` | law | Resistors in series | R = R₁ + R₂ + … | Same in LITE and DEEP CODE | none |
| `parallelr` | law | Resistors in parallel | 1/R = 1/R₁ + 1/R₂ + … | Same in LITE and DEEP CODE | none |
| `kirchhoffj` | law | Kirchhoff’s junction rule | ΣI_in = ΣI_out | Same in LITE and DEEP CODE (charge conservation) | none |
| `kirchhoffl` | law | Kirchhoff’s loop rule | ΣΔV = 0 around a loop | Same in LITE and DEEP CODE (energy per charge) | none |

- **Series.** plain: *In a chain, resistances add; the same current flows through each.* ex: *4 Ω + 8 Ω = 12 Ω; 12 V gives 1.0 A.*
- **Parallel.** plain: *Side by side, the total resistance is less than the smallest; each branch gets the same voltage.* ex: *4 Ω ∥ 8 Ω = 2.67 Ω; 12 V gives 4.5 A total.*
- **Junction rule.** plain: *Current in equals current out at every junction.* ex: *1.5 A in; 1.0 A and 0.5 A out.*
- **Loop rule.** plain: *Around any closed loop, voltage rises equal voltage drops.* ex: *12 V battery, 4 V + 8 V drops.*

### 2.4 FIELD TEST · Bus Fault Hunt (DEBUG / TRIAGE)

**Scenario.** *On the suit’s leg bus one limb is dim and one wire is warm. The bus: 12 V feeding a 2 Ω line resistor, then two branches in parallel, 6 Ω (left leg) and a right-leg branch. You may place meters at no more than 4 points. Find the faulty branch and its resistance.*

**One level up.** A mixed network with a hidden fault, limited probes, combining the junction rule with Ohm.

**Physics.** Healthy: 6 ∥ 6 Ω = 3 Ω; total 5 Ω; I = 2.4 A; each branch 1.2 A. Fault: right branch partly shorted to 2 Ω: parallel 6 ∥ 2 = 1.5 Ω; total 3.5 Ω; I = 3.43 A; left branch V = 12 − 3.43 × 2 = 5.14 V → 0.86 A; right branch 2.57 A. Healthy readings: total 2.4 A, branch voltage 7.2 V.

**Interaction.** Tap probe points to place an ammeter or voltmeter (PROBES LEFT 4); read; set fault branch on a dial and resistance with a slider; SUBMIT.

**Grading.** ★ correct branch · ★ resistance within ±5% · ★ within 3 probes.

**Lines.** VERA start: “Four probes. Spend them where the junction rule pays off.” · Wrong branch: “That branch reads normal. Follow the current that doesn’t add up.” · Pass: “Fault found, value pinned. Triage done.” No multiple choice.

### 2.5 PATCH NOTES · 5.5.2

```
v5.5.2 — KIRCHHOFF: NETWORK RULES (1845)
  NEW FEATURE   Junction rule: current in = current out.
  NEW FEATURE   Loop rule: rises = drops around any loop.
  NEW FEATURE   Series adds; parallel lowers.
  LORE          Same Kirchhoff later reads spectra with Bunsen (IV.5).
  INSTALLED     POWER BUS Mk I.
  NEXT          5.5.3: the pitch that shifts.
```

### 2.6 LAB ARCHIVE records

- **FIELD NOTE — “Wheatstone’s bridge”.** Comparing resistances by balancing a bridge. 1 panel.
- **DELETED SCENE — “Internal resistance”.** Why a battery’s voltage sags under heavy load. 1 panel.

---
## 3. Lesson 5.5.3 · The pitch that shifts: Doppler and the trumpeters

**Header.** Holo-file 5.5.3 · DOPPLER. Story heading: *A moving train, a flatcar of trumpeters, and a note that arrives early*. Picker hook: *Patrol drones buzz past the hangar, and the suit must tell from their sound whether each is coming or going. In 1845 a train carried trumpeters past listeners with perfect pitch.*

| Item | Content |
|---|---|
| Suit sub-part | MOTION LISTENER Mk I (acoustic motion sensing for comms) |
| Concepts | Doppler effect for sound; source moving, observer moving, both; higher pitch approaching, lower receding; shift grows with speed over sound speed; f′ = f(v ± v_o)/(v ∓ v_s) |
| Ladder | Closes gap 7. AP 2 unit 14; IB C.5; Singapore H2; Japan Physics. |
| Bridge | IV.4 sound speed and temperature; VI uses a sound analogy for the ether. |
| Story | Christian Doppler proposed the effect in 1842. In 1845 Christoph Buys Ballot tested it on the railway between Utrecht and Maarssen: trumpeters played a calibrated note on an open flatcar while musicians with perfect pitch by the track judged the shift. |
| Hook line | VERA: “The note doesn’t lie. It just arrives early.” |

### 3.1 STORY (8 panels) — `chapters/ch11/f3/story.js`

**Panel 1 · lab hangar** — *A small patrol drone flies past the open hangar door; the suit’s helmet turns to follow it; Avi listens, puzzled; Vera holds her tablet.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: DRONE PASS. SOUND: HIGH… LOW.
- A: It went eeeee-ooooom. Like every race you’ve ever heard.
- V: Exactly like every race. The pitch jumps down as it passes. That jump tells you how fast it’s going.
- A: And whether it’s coming at me.
- V: That too. Chapter 5.5, file three: the pitch that shifts.

**Panel 2 · historical** — *Prague, 1842: Christian Doppler, a dark-haired Austrian mathematician in a frock coat, at a chalkboard covered with wave sketches (no readable writing), thinking.* Historical-only sheet.
- N: PRAGUE, 1842. CHRISTIAN DOPPLER.
- V: Doppler argued that motion changes the pitch you hear: higher when the source comes toward you, lower when it goes away.
- A: He worked that out with waves of sound?
- V: Sound and light. He even tried to explain star colours with it. That part was wrong; the pitch shift was right.

**Panel 3 · historical** — *Dutch railway, 1845: an open flatcar carrying three trumpeters in uniform passes along a straight track; beside the track stand listeners in coats, heads tilted, listening; a small steam locomotive pulls the flatcar.* Historical-only sheet.
- N: UTRECHT TO MAARSSEN, 1845. CHRISTOPH BUYS BALLOT.
- V: Buys Ballot put trumpeters on an open flatcar and had them play a steady note. Musicians with perfect pitch stood by the track.
- A: A concert on rails.
- V: They heard the note jump as the flatcar passed, just as Doppler predicted.

**Panel 4 · lab** — *A cyan hologram of a moving horn with wavefront circles bunched ahead of it and stretched behind; Avi points at the bunched side; Vera points at the stretched side.* Refs: lab set + both canonical Avi refs.
- V: Here’s why. The horn keeps sending waves, but it moves between each one. Ahead, the wavefronts bunch up: shorter wavelength, higher pitch.
- A: Behind, they stretch.
- V: Longer wavelength, lower pitch. The note doesn’t lie. It just arrives early.

**Panel 5 · lab** — *A cyan hologram: a still horn and a listener running toward it; wavefronts evenly spaced; Avi runs in place beside the hologram; Vera watches.* Refs: lab set + both canonical Avi refs.
- A: What if the horn stays still and I run toward it?
- V: Then you meet the wavefronts faster. Higher pitch again, but for a different reason, and the formula is slightly different.
- A: Two ways to shift.
- V: Two ways. Source moving, listener moving. Or both.

**Panel 6 · lab** — *The lab bench: a scale track with a small flatcar carrying a brass horn and a tiny rubber duck; trackside listening posts; an oscilloscope showing two waveforms; Avi sets the flatcar speed.* Refs: lab set + both canonical Avi refs.
- F: I put the duck on the flatcar for morale.
- V: Thank you, Intern.
- A: Railway Flatcar Bench. Run it past, read the pitch before and after.
- V: Faster train, bigger jump. Read the jump, find the speed.

**Panel 7 · lab** — *A lab monitor shows a pitch-against-time trace: a high flat line, a quick drop as the source passes, then a low flat line; Avi traces the drop; Vera points at the two levels.* Refs: lab set + both canonical Avi refs.
- V: Before passing: high and steady. After: low and steady. The drop is the clue.
- A: So the suit can log a drone’s speed without seeing it.
- V: If it knows the speed of sound. Which depends on temperature. Chapter IV.

**Panel 8 · lab** — *The suit’s helmet with small acoustic sensor ports glowing cyan beside the visor; a drone passes on a monitor with a pitch trace; Avi stands beside the suit; Vera nods.* Refs: lab set + both canonical Avi refs.
- N: MOTION LISTENER Mk I: READY TO INSTALL.
- A: Coming or going, fast or slow. Heard, not seen.
- V: Next: images made by glass.

### 3.2 TOY · Railway Flatcar Bench (`toys.js`, root `#flatcar-root`)

**Lead.** *A scale track, a flatcar with a brass horn, trackside listeners and an oscilloscope. Run the car past at several speeds and read the pitch before and after it passes.*

**Look.** Dark navy bench; line drawing of a model track and flatcar with a brass horn; small trackside posts; oscilloscope with emitted and heard waveforms side by side; pitch readout in hertz; top-view wavefront circles.

**Layout.** Landscape: track and top view left, scope and readouts right; controls: SPEED slider, DIRECTION switch, LISTENER position taps, RUN, STEP. Portrait: track top, scope below.

**Physics.** v = 343 m/s, horn f = 440 Hz. Source approaching at v_s: f′ = f v/(v − v_s); receding: f′ = f v/(v + v_s). At 20 m/s: approaching 440 × 343/323 = 467.2 Hz; receding 440 × 343/363 = 415.8 Hz. Speed from the two pitches: v_s = v (R − 1)/(R + 1), R = f_app/f_rec. Listener moving toward a still horn at v_o: f′ = f (v + v_o)/v.

**Missions.**
- **M1 “Target pitch”.** Set a train speed so the approaching listener hears 460 Hz (±2 Hz). Answer: v_s = v(1 − f/f′) = 343 × (1 − 440/460) = 14.9 m/s.
- **M2 “Hidden speed”.** A run at unknown speed (8–30 m/s). Read pitches before and after; find v_s. Type with unit. Pass ±5%.
- **M3 “Coming or going, in noise”.** Three runs with added noise on the readout; say whether each source approaches first and give its speed. **4 runs** allowed. Pass all three.
- **Moving listener.** A mission variant: listener cart moves toward a fixed horn.
- **OVERDRIVE “Both moving”.** Source and listener both move; predict the heard pitch.

**Win:** M1 + M2 + M3. Stars: 1 + (M2 first try) + (M3 within 3 runs).

**Vera lines.** Start: “Listen before. Listen after. The jump is the speed.” · Wrong direction: “Higher first means it was coming toward you.” · Win: “The note doesn’t lie.”

**Hook.** `window.PW_FLATCAR={mission:()=>m,setSpeed(v),setDir(d),run(),fBefore:()=>f,fAfter:()=>f,stars:()=>s}`.

**Drummer’s tie-in.** A siren on a passing fire engine drops in pitch as it goes by, the same jump.

**Check against the bar.** iPad: slider, switch, taps. Look: model track, brass horn, oscilloscope. Teaches: the railway test in miniature. Not a duplicate: V.5 Moon Ping uses echo timing, not pitch.

### 3.3 SOURCE CODE cards (2)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `doppler` | law | Doppler effect for sound | f′ = f (v ± v_o)/(v ∓ v_s) | Same in LITE and DEEP CODE | none |
| `dopplersign` | prop | Doppler signs: toward means higher | toward: higher; away: lower | Same in LITE and DEEP CODE | none |

The wave-speed relation v = fλ gets its own card in 5.5.5 (`soundwave`).

- **Doppler effect.** plain: *Motion between source and listener changes the pitch heard: higher when closing, lower when separating.* eq `f′ = f (v ± v_o)/(v ∓ v_s)`. ex: *440 Hz, source 20 m/s toward you, v = 343 m/s: f′ = 467 Hz.* who: Christian Doppler, 1842; tested by Buys Ballot, 1845. limits: Speeds below the speed of sound; no wind.
- **Doppler signs.** plain: *Top sign for toward, bottom sign for away: listener moving toward the source goes on top; source moving toward the listener goes on the bottom.*

### 3.4 FIELD TEST · Drone Pass Log (CASE FILE)

**Scenario.** *The suit recorded the pitch of three passing drones. One log is noisy. Work out each drone’s speed and whether it was approaching first. Hangar air is at 20 °C unless the log says otherwise; one log was taken in a cold hangar at 0 °C.*

**One level up.** Both shifts given, sound speed changes with temperature (IV.4), one reading must be rejected as noise.

**Physics.** v_s = v (R − 1)/(R + 1) with R = f_before / f_after.
- Drone A (20 °C, v = 343 m/s): 470 Hz then 412 Hz → R = 1.1408 → v_s = 343 × 0.0658 = 22.6 m/s, approaching first.
- Drone B (cold hangar, 0 °C, v = 331 m/s): 455 Hz then 420 Hz → R = 1.0833 → v_s = 331 × 0.0400 = 13.2 m/s, approaching first. Using 343 m/s by mistake gives 13.7 m/s, outside tolerance.
- Drone C (noisy): 419 Hz then 462 Hz. The pitch rises as it passes, the reverse of a straight pass, so this log is corrupt and must be rejected.

**Interaction.** Read traces; set speed dial and direction toggle for each drone; mark a log as REJECT; SUBMIT.

**Grading.** ★ speeds within ±5% · ★ directions right · ★ noisy log rejected and cold-hangar speed used for B.

**Lines.** VERA start: “A clean pass goes high, then low. Anything else is suspect.” · Used warm speed for B: “That hangar was at 0 °C. Sound is slower there.” · Pass: “Case closed. Drones logged.” No multiple choice.

### 3.5 PATCH NOTES · 5.5.3

```
v5.5.3 — DOPPLER: THE SHIFT (1842)
  NEW FEATURE   Motion changes heard pitch. Toward: higher. Away: lower.
  ROLLED BACK   Doppler’s star-colour idea.
v5.5.4 — BUYS BALLOT: THE TRUMPET TRAIN (1845)
  FIX           Tested on the Utrecht–Maarssen railway with trumpeters and perfect-pitch listeners.
  INSTALLED     MOTION LISTENER Mk I.
  NEXT          5.5.4: images from glass.
```

### 3.6 LAB ARCHIVE records

- **FIELD NOTE — “Doppler and starlight”.** The shift in light, and redshift of galaxies much later. 1 panel.
- **DELETED SCENE — “The sonic boom”.** What happens when a source outruns its own sound. 1 panel.

---
## 4. Lesson 5.5.4 · Images from glass: the optical bench

**Header.** Holo-file 5.5.4 · LENSES. Story heading: *Kepler’s lens book, a sharp image on a frosted screen, and a visor that won’t focus*. Picker hook: *The suit’s zoom visor gives a blur at one distance. Kepler explained how lenses make images, and why some images can be caught on a screen and some only in your eye.*

| Item | Content |
|---|---|
| Suit sub-part | ZOOM VISOR Mk II (focusing lens train in the visor) |
| Concepts | Converging and diverging lenses; focal length; ray diagrams; thin-lens equation 1/f = 1/u + 1/v; magnification m = −v/u; real vs virtual images; magnifier, telescope and microscope basics; the eye’s near point |
| Ladder | Closes gap 8a. IB C.3; Korea; Singapore O-Level light. |
| Bridge | I.4 refraction, II.4 Galileo’s telescope, III.5 achromatic lenses (callback only). |
| Story | Telescopes in the book (Galileo, II; Newton’s reflector, III). Kepler’s *Dioptrice* (1611) explained lenses and proposed the two-convex-lens telescope; later achromatic lenses fixed Newton’s colour problem. Leeuwenhoek’s tiny single-lens microscopes as a side note. |
| Hook line | VERA: “A real image lands on a screen. A virtual one only lands in your eye.” |

### 4.1 STORY (8 panels) — `chapters/ch11/f4/story.js`

**Panel 1 · lab** — *The suit’s visor shows a blurred view of a lab target on a monitor; Avi squints at it; Vera holds her tablet.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: ZOOM VISOR: BLUR AT 2 m. OTHER RANGES: SHARP.
- A: Everything’s fuzzy at two metres. My eyes are fine. It’s the visor.
- V: The visor’s lenses focus light onto a sensor. At one distance, the focus lands in the wrong place.
- A: So we move a lens.
- V: We move a lens by the right amount. For that, meet Kepler.

**Panel 2 · historical** — *Prague, 1611: Johannes Kepler, a bearded astronomer in a dark doublet and ruff, holds a convex lens up to a window; a small bright patch of the window’s view falls on a sheet of paper behind the lens.* Historical-only sheet.
- N: PRAGUE, 1611. KEPLER’S DIOPTRICE.
- V: Kepler, the orbit man from Chapter II, also wrote about lenses. He explained how a lens gathers rays to make an image.
- A: Same Kepler? Ellipses?
- V: Same Kepler. He proposed a telescope with two convex lenses. Galileo’s used one convex and one concave.

**Panel 3 · historical callback** — *A 17th-century workshop: Newton’s small reflecting telescope with a mirror, beside a lens telescope showing coloured fringes (callback to III.5).* Historical-only sheet.
- V: Newton built a mirror telescope because he thought lenses could never lose their colour fringes.
- A: And he was wrong.
- V: Later, two kinds of glass together fixed the fringes. Chapter III has the card.

**Panel 4 · lab** — *A cyan hologram ray diagram: an arrow object, a convex lens, three rays passing through it and meeting at an inverted arrow on the far side; Avi traces a ray; Vera points at the inverted image.* Refs: lab set + both canonical Avi refs.
- V: Three handy rays. One goes straight through the centre. One comes in parallel and leaves through the far focus. One goes through the near focus and leaves parallel.
- A: Where they meet, that’s the image.
- V: And it’s upside down.

**Panel 5 · lab** — *A cyan hologram: object inside the focal length; rays leave the lens spreading apart; dashed lines traced backwards meet at a larger upright arrow on the object’s side; Avi looks through the lens.* Refs: lab set + both canonical Avi refs.
- V: Put the object closer than the focal length and the rays never meet. Trace them backwards and they seem to come from a bigger, upright image.
- A: A magnifying glass.
- V: A virtual image. A real image lands on a screen. A virtual one only lands in your eye.

**Panel 6 · lab** — *The optical bench: a steel rail with a lamp-lit arrow slide, a lens holder, a frosted screen, millimetre scale; Avi slides the screen until the arrow sharpens, upside down; Vera reads the scale.* Refs: lab set + both canonical Avi refs.
- A: Optical Bench. Move the screen until the arrow is sharp.
- V: Record object distance and image distance. One over f equals one over u plus one over v. It stays constant for one lens.

**Panel 7 · Spaceport Ferrum** — *The Glare’s light cannon on a rooftop, its lens glowing, a beam narrowing to a point on a wall.* No brands.
- N: SPACEPORT FERRUM. THE GLARE FOCUSES A LIGHT CANNON.
- V: Same lens rules, less friendly use.
- A: Then I’ll learn them first.

**Panel 8 · lab** — *The suit’s visor with a slim adjustable lens pair inside the rim; the monitor now shows a sharp target; Avi gives a thumbs up; Vera nods.* Refs: lab set + both canonical Avi refs.
- N: ZOOM VISOR Mk II: READY TO INSTALL.
- A: Sharp at two metres. Sharp everywhere.
- V: For now. Next: sound you can see.

### 4.2 TOY · Optical Bench (`toys.js`, root `#optical-root`)

**Lead.** *A steel rail, a lamp-lit arrow, lens holders and a frosted screen. Move the screen until the image is sharp, record distances, and find the lens’s focal length.*

**Look.** Dark navy bench; steel rail with millimetre scale; lamp house with an arrow slide; brass lens holders; frosted glass screen; optional thin cyan ray lines.

**Layout.** Landscape: bench across the middle, data table below; controls: drag object, lens and screen (snap to scale), lens selector, RAYS toggle. Portrait: bench top, table below.

**Physics.** Thin lens: 1/f = 1/u + 1/v; m = −v/u. Lens f = 10 cm. u = 30 cm → v = 15 cm, m = −0.5. u = 20 cm → v = 20 cm, m = −1. u = 15 cm → v = 30 cm, m = −2. u = 6 cm → v = −15 cm (virtual, no screen image). Sharpness falls off away from the focus position (blur width proportional to distance error).

**Missions.**
- **M1 “Sharp image”.** For u = 30 cm, place the screen at the sharp image (±0.3 cm). Pass.
- **M2 “Hidden focal length”.** A lens with unknown f (6–20 cm). Log three (u, v) pairs; f = uv/(u + v). Type with unit. Pass ±3%.
- **M3 “Set magnification”.** Produce an image with magnification −2 (±5%) within a rail of 60 cm, choosing from **3 lenses**. Pass.
- **Virtual check.** Move the object inside f and confirm no screen position gives a sharp image; look through the lens to see the virtual image. Required once.
- **OVERDRIVE “Two lenses”.** Add an eyepiece and make a small telescope.

**Win:** M1 + M2 + M3 + virtual check. Stars: 1 + (M2 from three well-spread pairs) + (M3 first lens).

**Vera lines.** Start: “Sharp means the rays meet on the screen.” · Inside f: “No screen position works. That’s not a broken bench; that’s a virtual image.” · Win: “Glass, bent light, and an upside-down arrow.”

**Hook.** `window.PW_OPTICAL={mission:()=>m,setU(cm),setScreen(cm),sharp:()=>bool,v:()=>cm,stars:()=>s}`.

**Drummer’s tie-in.** A camera lens focuses the drum kit onto a sensor, a real image, upside down.

**Check against the bar.** iPad: drags that snap, taps. Look: steel rail, brass holders, frosted glass. Teaches: the real optical-bench measurement. Not a duplicate: I.4 measures refraction angles; III.5 rebuilds the rainbow.

### 4.3 SOURCE CODE cards (3)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `thinlens` | law | Thin-lens equation | 1/f = 1/u + 1/v | Optional: lens-maker’s equation 1/f = (n − 1)(1/R₁ − 1/R₂) | none |
| `magnify` | law | Magnification | m = h_i/h_o = −v/u | Same in LITE and DEEP CODE | none |
| `realvirtual` | prop | Real and virtual images | real: rays meet, can land on a screen; virtual: rays only seem to meet | Same in LITE and DEEP CODE | none |

- **Thin lens.** plain: *Object distance, image distance and focal length are tied together by reciprocals.* ex: *f = 10 cm, u = 30 cm: v = 15 cm.* Sign rule: v negative means a virtual image; f negative means a diverging lens. who: lens optics since Kepler, 1611.
- **Magnification.** plain: *How much bigger or smaller the image is; a minus sign means upside down.* ex: *v = 15, u = 30: m = −0.5.*
- **Real vs virtual.** plain: *Real images can be caught on a screen; virtual images are seen by looking through the lens.* ex: *Magnifying glass: virtual, upright, bigger.*

### 4.4 FIELD TEST · Visor Focus Repair (DEBUG / FORECAST)

**Scenario.** *The suit’s zoom visor uses one lens of focal length 5.0 cm and a sensor behind it. It is sharp far away but blurred for an object 30 cm away. Find how far the lens must move, set the focus for 30 cm and for 60 cm, and forecast the image size of a 4.0 cm-tall object at 60 cm.*

**One level up.** Lens spacing in a tube; image-size forecast combines magnification with the lens equation.

**Physics.** Far away: sensor at f = 5.0 cm behind the lens. At u = 30 cm: 1/v = 1/5 − 1/30 = 1/6 → v = 6.0 cm; move the lens 1.0 cm further from the sensor. At u = 60 cm: 1/v = 1/5 − 1/60 = 11/60 → v = 5.455 cm; move 0.455 cm. Image size at 60 cm: m = −v/u = −0.0909 → 0.364 cm, inverted.

**Interaction.** Drag the lens along the tube (0.01 cm resolution); distance selector 30 / 60 cm; sharpness meter; forecast typed with unit and orientation toggle; SUBMIT.

**Grading.** ★ sharp at 30 cm · ★ sharp at 60 cm · ★ forecast size within ±5% and inverted.

**Lines.** VERA start: “Close objects focus further back. Which way does the lens move?” · Wrong way: “You moved it toward the sensor. Close objects need more room.” · Pass: “Sharp at both distances, size called in advance.” No multiple choice.

### 4.5 PATCH NOTES · 5.5.4

```
v5.5.5 — KEPLER: DIOPTRICE (1611)
  NEW FEATURE   How lenses make images; telescope with two convex lenses.
v5.5.6 — REAL AND VIRTUAL IMAGES
  NEW FEATURE   Real images land on screens; virtual images are seen through the lens.
  KEPT          III.5 achromatic fix for colour fringes.
  INSTALLED     ZOOM VISOR Mk II.
  NEXT          5.5.5: sound you can see.
```

### 4.6 LAB ARCHIVE records

- **FIELD NOTE — “Leeuwenhoek’s tiny lenses”.** Single-lens microscopes and the first microbes. 1 panel.
- **DELETED SCENE — “The eye as a lens”.** Near point, far point, and glasses. 1 panel.

---
## 5. Lesson 5.5.5 · Sound you can see: Chladni’s plates and pipes

**Header.** Holo-file 5.5.5 · STANDING WAVES. Story heading: *Sand that draws its own patterns, pipes that sing at certain lengths, and a helmet that hums*. Picker hook: *At certain engine speeds the helmet hums loudly. Chladni made sound draw pictures in sand, and air columns sing only at certain lengths.*

| Item | Content |
|---|---|
| Suit sub-part | RESONANCE MAPPER Mk I (helmet and pipe resonance sensing); completes COMMS & OPTICS |
| Concepts | Standing waves; nodes and antinodes; resonance; harmonics; open pipes (all harmonics) and closed pipes (odd harmonics); v = fλ; speed of sound |
| Ladder | Closes gap 8b. NGSS HS-PS4; AP 2 units 13–14; IB C.1–C.4; Singapore H2. |
| Bridge | I.1 monochord (strings), IV.4 sound as compression and resonance, VII standing-wave modes. Hands the radio-delay hook back to VI.1. |
| Story | Ernst Chladni (1787) drew a violin bow across metal plates sprinkled with sand; the sand gathered on the still lines. Later work on pipes and Helmholtz resonators explained air columns. |
| Hook line | VERA: “The sand sits where nothing moves. Lazy, but useful.” |

### 5.1 STORY (9 panels) — `chapters/ch11/f5/story.js`

**Panel 1 · lab** — *The suit’s helmet on a stand hums as a nearby engine test rig runs; fine dust on the helmet trembles; Avi covers his ears; Vera watches the rig.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: ENGINE AT 2,400 RPM. HELMET: HUMMING.
- A: It only hums at certain speeds.
- V: Certain speeds, certain pitches. The helmet rings at its own frequencies, like a bell. Find them, and move them.
- A: How do you see a sound?
- V: With sand.

**Panel 2 · historical** — *Wittenberg, 1787: Ernst Chladni, an 18th-century German physicist in a dark coat, draws a violin bow across the edge of a square metal plate on a stand; fine sand on the plate has gathered into a symmetrical star-like pattern.* Historical-only sheet.
- N: 1787. ERNST CHLADNI.
- V: Chladni sprinkled sand on metal plates and bowed the edges. At certain pitches the sand jumped into patterns.
- A: Sound drawing.
- V: The sand bounces away from where the plate shakes and settles where it doesn’t move. The sand sits where nothing moves. Lazy, but useful.

**Panel 3 · historical** — *The same plate touched at a different point and bowed at a different pitch, showing a different, more intricate sand pattern; Chladni watches closely.* Historical-only sheet.
- V: Touch a different spot, bow at a different pitch, and the pattern changes. Each pattern belongs to one frequency.
- A: Like fingerprints.
- V: Like fingerprints for vibrations. Napoleon was so impressed he had Chladni demonstrate in Paris.

**Panel 4 · lab callback** — *A cyan hologram of the Chapter I monochord string vibrating in halves and thirds, with still points marked; Avi points at a still point; Vera holds the tablet.* Refs: lab set + both canonical Avi refs.
- A: Still points. Like the monochord, when a string vibrates in parts.
- V: Nodes. The places that don’t move. Between them, antinodes, where it moves most.
- A: Standing waves.
- V: Standing waves. Two waves running opposite ways, adding up into a pattern that stays put.

**Panel 5 · lab** — *A cyan hologram of two pipes: an open pipe with antinodes at both ends, and a pipe closed at one end with a node at the closed end; Avi compares them; Vera points.* Refs: lab set + both canonical Avi refs.
- V: Air in a pipe makes standing waves too. An open pipe can have antinodes at both ends, so it plays every harmonic.
- A: And a closed pipe?
- V: Closed at one end means a node there. Only odd harmonics.

**Panel 6 · historical** — *A 19th-century acoustics lab: brass Helmholtz resonators, hollow spheres with small openings, on a shelf beside organ pipes; a scientist holds one resonator to his ear.* Historical-only sheet.
- N: 1800s. PIPES AND RESONATORS.
- V: Helmholtz used hollow spheres that each rang at one pitch to pick sounds apart. Organ builders had known for centuries that pipe length sets pitch.
- A: Longer pipe, lower note.
- V: Longer pipe, longer wavelength, lower frequency.

**Panel 7 · lab** — *The lab bench: a square brass plate on a stand with fine sand and a small shaker; a signal generator; a clear tube with a movable piston and a speaker; an oscilloscope; Avi turns the frequency dial.* Refs: lab set + both canonical Avi refs.
- A: Chladni Plate and Pipe Bench.
- V: Sweep the frequency. When the sand jumps into a pattern, you’ve found a resonance. In the tube, move the piston and find the lengths where it gets loud.
- A: And the spacing?
- V: Half a wavelength. From that and the frequency, the speed of sound.

**Panel 8 · lab** — *The suit’s helmet in cutaway with a small adjustable damping insert inside; a spectrum trace on a monitor shows peaks moved away from a shaded band; Avi holds the insert; Vera watches the trace.* Refs: lab set + both canonical Avi refs.
- N: RESONANCE MAPPER Mk I: READY TO INSTALL.
- A: Moved the hum out of the engine band.
- V: Quiet helmet. Finally.

**Panel 9 · lab finale** — *The suit stands complete in its bay with new comms and optics modules; the radio console shows a small delay readout; Avi stands beside the suit; Vera, tablet lowered, gives a rare small smile.* Refs: lab set + both canonical Avi refs.
- N: COMMS & OPTICS: ONLINE.
- A: Burst power, power bus, motion hearing, zoom visor, quiet helmet.
- V: Wires, waves and lenses.
- A: And the radio delay?
- V: About a ten-millionth of a second across this hangar. Hold that thought. Next: that tiny delay breaks physics.

### 5.2 TOY · Chladni Plate & Pipe Bench (`toys.js`, root `#chladni-root`)

**Lead.** *A square brass plate with fine sand, a shaker and a frequency dial; a clear tube with a movable piston and a speaker. Find resonances and measure the speed of sound.*

**Look.** Dark navy bench; polished brass plate with pale sand; small shaker; signal generator with frequency dial; clear acrylic tube with a piston on a rod and a millimetre scale; small speaker; oscilloscope trace and loudness meter.

**Layout.** Landscape: switch PLATE / PIPE; station left, generator and scope right; controls: FREQUENCY dial, piston slider, SPRINKLE, station switch. Portrait: station top, controls below.

**Physics.** Plate: resonances at set frequencies (e.g. 320, 540, 870, 1250 Hz), each with a distinct nodal pattern; sand gathers on node lines when within ±5 Hz. Pipe closed by the piston: resonances at L = λ/4, 3λ/4, 5λ/4 (end correction ignored). f = 1000 Hz, v = 343 m/s → λ = 0.343 m; spacing between resonances = λ/2 = 0.1715 m; first resonance at L = 0.0858 m.

**Missions.**
- **M1 “Find a pattern”.** Sweep to a resonance and produce a clear sand pattern. Pass.
- **M2 “Speed of sound”.** In the pipe, find three resonance lengths at 1000 Hz; spacing gives λ/2; v = fλ. Type v with unit. Pass ±3%.
- **M3 “Target note”.** Tune the pipe to 512 Hz by setting the piston length (**3 sweeps** allowed). L = v/4f = 0.1675 m. Pass ±2 mm.
- **OVERDRIVE “Open pipe”.** Open both ends: resonances at half-wavelength lengths; compare.

**Win:** M1 + M2 + M3. Stars: 1 + (M2 from three resonances) + (M3 first sweep).

**Vera lines.** Start: “Sweep slowly. Resonances are narrow.” · M2: “Spacing is half a wavelength. Don’t halve it twice.” · Win: “Sound you can see, and measure.”

**Hook.** `window.PW_CHLADNI={station:()=>s,setF(hz),pattern:()=>p,setL(m),loud:()=>x,stars:()=>s}`.

**Drummer’s tie-in.** Sprinkle salt on a drumhead and tap: the salt gathers where the head barely moves.

**Check against the bar.** iPad: dial, slider, taps. Look: brass, sand, acrylic tube, generator. Teaches: Chladni patterns and resonance-tube measurement. Not a duplicate: I.1 monochord is strings; V.5 resonance is electrical.

### 5.3 SOURCE CODE cards (3)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `soundwave` | law | Wave speed: v = fλ | v = fλ | Same in LITE and DEEP CODE | none |
| `standing` | law | Standing waves: nodes and antinodes | nodes λ/2 apart | Wave equation; a standing wave = two opposite travelling waves | none |
| `pipes` | law | Pipes: open and closed | open: f_n = n v/2L; closed: f_n = n v/4L (odd n) | Standing-wave boundary conditions from the wave equation | none |

- **Wave speed.** plain: *Speed equals frequency times wavelength.* ex: *1000 Hz, λ = 0.343 m: v = 343 m/s.*
- **Standing waves.** plain: *Two waves travelling opposite ways make a pattern that stays in place, with still nodes and moving antinodes.* ex: *Chladni sand gathers on the nodes.* DEEP: the wave equation and its standing-wave solutions.
- **Pipes.** plain: *Open pipes play all harmonics; pipes closed at one end play only odd ones.* ex: *Closed pipe, L = 0.0858 m, v = 343 m/s: f = 1000 Hz.*

### 5.4 FIELD TEST · Helmet Resonance Check (TRIAGE / DEBUG)

**Scenario.** *At certain engine speeds the helmet hums. The engine’s noise band runs from 380 to 460 Hz. The helmet’s air cavity behaves like a pipe closed at one end, with resonances at odd multiples of its fundamental. A damping insert changes the effective length. Current effective length 0.200 m; v = 343 m/s. Set the insert so no resonance falls in the engine band.*

**One level up.** Resonance combined with harmonics and a source band.

**Physics.** Closed pipe: f_n = n v / 4L, odd n. At L = 0.200 m: f₁ = 428.75 Hz (in band), f₃ = 1286 Hz. Safe ranges: L < 343/(4 × 460) = 0.1864 m; or 343/(4 × 380) = 0.2257 m < L < 3 × 343/(4 × 460) = 0.559 m (f₁ below the band, f₃ above it); or L > 3 × 343/(4 × 380) = 0.677 m. Examples: L = 0.170 m → f₁ = 504 Hz; L = 0.250 m → f₁ = 343 Hz, f₃ = 1029 Hz.

**Interaction.** Insert-length slider (effective L 0.12–0.70 m); RUN engine sweep; spectrum display with the engine band shaded and resonance peaks marked.

**Grading.** ★ original problem peak (429 Hz) identified · ★ no resonance in 380–460 Hz · ★ at least 10 Hz margin from both band edges.

**Lines.** VERA start: “Shorten or lengthen. Just don’t park a harmonic in the band.” · Still humming: “A peak at {f} Hz sits in the engine band.” · Pass: “Quiet sweep. Helmet cleared.” No multiple choice.

### 5.5 PATCH NOTES · 5.5.5

```
v5.5.7 — CHLADNI: SOUND DRAWN IN SAND (1787)
  NEW FEATURE   Sand gathers on the nodes of a vibrating plate.
v5.5.8 — PIPES AND RESONATORS
  NEW FEATURE   Air columns resonate at set lengths. Open: all harmonics. Closed: odd harmonics.
  KEPT          I.1 string nodes; IV.4 resonance.
  INSTALLED     RESONANCE MAPPER Mk I. COMMS & OPTICS: COMPLETE.
v5.5.9 — CHAPTER 5.5 CLOSE
  NEXT          VI.1: light has a speed, and it is the same for everyone. That tiny radio delay breaks physics.
```
(v5.5.10–v5.5.14 reserved for archive and checkride notes.)

### 5.6 LAB ARCHIVE records

- **FIELD NOTE — “Helmholtz resonators”.** Picking a sound apart into its pitches. 1 panel.
- **DELETED SCENE — “Napoleon hears Chladni”.** The Paris demonstration. 1 panel.

Link: 5.5.5 “NEXT” → VI.1.

---
## 6. Chapter 5.5 VERA ASKS checkride · per-tier question PLAN (for Alex’s approval)

**Status: PLAN ONLY.** No full question content until Alex approves this plan. Stamp: `part:'Comms & Optics'`. Folder `chapters/ch11/vera-data.js`, `ch:11`.

### 6.1 Structure (v30/v32, config unchanged)

| Tier | Label | Pool | Per run | Pass | Opens |
|---|---|---|---|---|---|
| Preflight Check | launch pad, no g shown | 4 conceptual items (P1–P4), VERA ARGUES BACK | 4 | 75% of drawn, rounded to nearest half | chapter done |
| Moon | 0.17 g | 8 (M1–M8) | 5 | 4 | chapter done |
| Mars | 0.38 g | 6 (R1–R6) | 4 | 3 | Moon cleared |
| Earth | 1.00 g | 5 (E1–E5) | 3 | 2 | Mars cleared; certifies FLIGHT CERTIFIED |
| Jupiter | 2.53 g, CLOAKED / CLASSIFIED (locked) | 4 banked numeric items (J1–J4) | 3 | 2 | locked for now |

**Rules applied to every item.** Concepts, connections and application, never memorisation. Gravity in decimals of g where gravity appears (most 5.5 items are gravity-free and do not mention it). Units stem on the checkride home; numeric answers need units. No scratch pad, no timer, no calculus. Randomised numbers. Every format at least once; PLAN THE FLIGHT at least twice; MC only twice, each with the four traps (close but no cigar · true but irrelevant · special case or hidden assumption · goofy / Vera-dismissive) and the assumption follow-up. Fen in every FIND THE BUG. Harder tiers mostly combine Chapters I–V, 3.5 and 5.5. No outside-the-book tags; values not on a card are given in the stem. `heavy:1` marks heavier mid-high-school math. Home line (draft): “I’m the examiner. You’re the pilot, allegedly. Chapter 5.5: capacitors, circuits, Doppler, lenses and standing waves, plus anything earlier I feel like. Pick a planet.”

**Deck scope note.** With internal ID 11 the deck must include Chapter 5.5 cards after Chapter V and before VI, and Chapter 3.5 (ID 10) cards after III.

### 6.2 Preflight Check — 4 items

| id | Title | Concept | Link | Input |
|---|---|---|---|---|
| P1 | Series jars store more? | Capacitors in series give less capacitance; parallel more | V.1 Leyden jar | VERA ARGUES BACK: Vera claims chaining jars end to end stores more. Correct: concede. Dodge: “jars leak anyway.” |
| P2 | Parallel resistors add? | Parallel total is less than the smallest | V.2 Ohm | VERA ARGUES BACK: concede. |
| P3 | Louder means higher? | Doppler changes pitch, not loudness; loudness changes with distance | IV.4 sound | VERA ARGUES BACK: split — pitch shifts with motion, loudness with distance. |
| P4 | Virtual images aren’t real? | Virtual images are seen through the lens but cannot land on a screen; they are still useful | I.4 refraction | VERA ARGUES BACK: split verdict. |

### 6.3 Moon (0.17 g) — 8 items, draw 5, pass 4

| id | Title | Concept | Link | Input | heavy |
|---|---|---|---|---|---|
| M1 | Pulse bank charge | Q = CV for a radio burst bank | 5.5.1, V.2 volt | PICK YOUR TOOLS (capacitance) → numeric, µC | |
| M2 | Fen’s series jars | Fen adds series capacitors like parallel | 5.5.1 | FIND THE BUG → numeric, µF | |
| M3 | Two lamps in parallel | Branch currents and total | 5.5.2, V.2 Ohm | PICK YOUR TOOLS (parallelr, ohm) → numeric, A | |
| M4 | Drone passing | Heard pitch as a drone approaches | 5.5.3 | PICK YOUR TOOLS (doppler) → numeric, Hz | |
| M5 | Sharp on the screen | Find image distance from u and f | 5.5.4, I.4 | PICK YOUR TOOLS (thinlens) → numeric, cm | |
| M6 | Pipe length | Closed pipe fundamental from length | 5.5.5, IV.4 sound speed | PICK YOUR TOOLS (pipes) → numeric, Hz | |
| M7 | Where does the sand sit? | Nodes vs antinodes | 5.5.5, I.1 strings | MC (rare) + assumption follow-up | |
| M8 | Fen’s junction | Fen adds currents leaving a junction wrongly | 5.5.2 | FIND THE BUG → numeric, A | |

**M7 traps.** Correct: on the still lines (nodes), because the shaking parts bounce the sand away. Close but no cigar: where the plate moves most, because the sand is thrown there. True but irrelevant: sand is heavier than air. Special case: only on nodes if the plate is square. Goofy: “Wherever the sand feels like napping.” Follow-up: “The sand is free to move on the plate.”

### 6.4 Mars (0.38 g) — 6 items, draw 4, pass 3

| id | Title | Concept | Link | Input | heavy |
|---|---|---|---|---|---|
| R1 | Burst energy | Energy ½CV² then pulse power over burst time | 5.5.1, 3.5.1 power | PICK YOUR TOOLS (capenergy, power) → numeric, W | |
| R2 | Mixed bus | Series plus parallel equivalent, then Ohm | 5.5.2, V.2 | PLAN THE FLIGHT (parallel pair → add series → Ohm; decoys: add all, parallel all) → numeric, A | |
| R3 | Cold hangar drone | Sound speed from temperature, then Doppler | IV.4 + 5.5.3 | PICK YOUR TOOLS (soundT, doppler) → numeric, Hz | heavy:1 (square root of temperature ratio) |
| R4 | Fen’s lens | Fen adds u and v instead of reciprocals | 5.5.4 | FIND THE BUG → numeric, cm | |
| R5 | Pipe harmonics | Closed pipe third harmonic | 5.5.5 | PICK YOUR TOOLS (pipes) → numeric, Hz | |
| R6 | Why series capacitors store less | Reasoning about shared voltage | 5.5.1 | MC (rare) + assumption follow-up | |

**R6 traps.** Correct: in series the same charge passes through each, and the voltages add, so each volt of supply moves less charge overall. Close but no cigar: because series capacitors lose charge through the wires. True but irrelevant: capacitors store energy in the electric field. Special case: only if the capacitors are equal. Goofy: “Series capacitors are shy.” Follow-up: “No leakage; charge is conserved.”

Cross-chapter mix: R1, R2, R3, R4 link to earlier chapters (4 of 6).

### 6.5 Earth (1.00 g) — 5 items, draw 3, pass 2

| id | Title | Concept | Link | Input | Earth path | heavy |
|---|---|---|---|---|---|---|
| E1 | Hidden network | A sealed box with three terminals; resistances measured between pairs; find each resistor | 5.5.2 | PICK YOUR TOOLS → numeric, Ω | BUILT STEP: introduce pair sums and subtract to isolate one resistor | |
| E2 | Charge shared | Two capacitors, one charged, connected together; find final voltage without a formula for sharing | 5.5.1, V.1 charge | COMMIT, THEN SEE (new sim `chargeshare`) → numeric, V → limits follow-up (leakage) | Introduce total charge conserved and total capacitance | |
| E3 | Fen’s drone log | Fen uses the wrong sound speed and sign; find drone speed | 5.5.3, IV.4 | FIND THE BUG → numeric, m/s | Combination: temperature → sound speed → speed from pitch ratio | |
| E4 | Telescope length | Two-lens telescope: length f_o + f_e and magnification f_o/f_e; find both focal lengths | 5.5.4, II.4 telescope | PLAN THE FLIGHT → numeric, cm | Introduce sum and ratio, then solve (no two-equation algebra beyond sum/difference) | |
| E5 | Resonance spacing with end correction | Find v from resonance spacing when the first length is shifted by an end correction | 5.5.5 | PICK YOUR TOOLS → numeric, m/s | Introduce the difference between lengths so the unknown correction cancels | |

Cross-chapter mix: all 5 link to earlier chapters.

### 6.6 Jupiter (2.53 g, CLOAKED / locked) — 4 banked numeric items

| id | Title | Limit-of-the-law concept | Input |
|---|---|---|---|
| J1 | Breakdown | Capacitor insulation breaks down above a voltage; C = Q/V fails | numeric, V |
| J2 | Hot wires | Ohm’s law bends when resistors heat up | numeric |
| J3 | Source faster than sound | Doppler formula fails past the speed of sound (shock wave) | numeric |
| J4 | Thick lenses | Thin-lens equation fails for thick lenses | numeric |

### 6.7 Balance check

- Formats Moon–Earth: PICK YOUR TOOLS 9, FIND THE BUG 4, PLAN THE FLIGHT 2, COMMIT THEN SEE 1, MC 2. Preflight: ARGUES 4.
- Fen items: M2, M8, R4, E3.
- heavy:1: R3 (Alex to confirm).

---

## 7. Counts

| Item | Count |
|---|---|
| Story panels | 8 + 8 + 8 + 8 + 9 = **41** |
| SOURCE CODE cards | 5.5.1: 4 · 5.5.2: 4 · 5.5.3: 2 · 5.5.4: 3 · 5.5.5: 3 = **16** (all law/prop; no DEPRECATED card proposed). Deeper DEEP CODE form: capenergy, rcdischarge, standing, pipes (4, plus thinlens optional lens-maker’s form); the rest “Same in LITE and DEEP CODE”. |
| Toys / Field Tests | 5 / 5 |
| Lab Archive records | 10 |
| VERA ASKS planned items | 4 + 8 + 6 + 5 + 4 banked = **27** |

## 8. Notes and questions for Alex before build

1. **Capacitor overlap.** V.1 already introduces the Leyden jar and installs STATIC BUFFER Mk I with a capacitor bank on the back pack. 5.5.1 treats the jar as known, measures capacitance, and adds a separate PULSE BANK Mk I. OK?
2. **Legs zone.** The suggested legs zone already carries V.1’s grounding strips; new 5.5 modules should be drawn distinct. Placement still unconfirmed.
3. **Visor overlap.** VI.1 LIGHT RANGER Mk I is a visor range-finder; 5.5.4 adds ZOOM VISOR Mk II for focusing. OK to keep both on the visor?
4. **Radio-delay hook.** V.5 ends by setting up Chapter VI. 5.5.5 closes by repeating that hook so VI.1 still follows naturally. OK?
5. **Ledger.** Proposed: 5.5 adds no Ledger points, so Chapter VI’s Ledger (Avi 11, Vera 1) stays unchanged. OK?
6. **Patch numbers.** v5.5.0–v5.5.14 proposed.
7. **Checkride plan (section 6)** needs approval before question content is written; confirm the `heavy:1` flag on R3.
8. **Facts to double-check at build:** Kleist (1745) and Musschenbroek (1746); Franklin’s flat plate (late 1740s); Kirchhoff’s circuit rules (1845, aged 21); Doppler (1842); Buys Ballot railway test (1845, Utrecht–Maarssen); Kepler’s *Dioptrice* (1611); Chladni’s plates (1787) and his Paris demonstration for Napoleon (1808–09).

*End of script pack v1. Local only; nothing pushed or published.*
