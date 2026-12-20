# Build the Suit: Chapter 3.5 (*Applied Newton*, Gyros & Suspension) — Script Pack v1

**FULL SCRIPT PACK FOR REVIEW BEFORE BUILD · FUTURE BUILD, NOT SCHEDULED · LOCAL ONLY**

Sun Dec 20, 2026, evening ET. Prepared for Alex from the approved framing proposal v1 (Alex t90u: “will go with your recos”), work plan v4, and Alex’s decisions of Dec 20 (outside-the-book tags dropped throughout; learner called Avi). Checked against the live v32 working copy (read only). Nothing in the app has been built, changed or published.

Internal ID 10, folder `chapters/ch10`, lessons `f1`–`f4`, displayed as Chapter **3.5**. Suit system **GYROS & SUSPENSION**. Four lessons, each with a STORY, a TOY, SOURCE CODE cards, a FIELD TEST, PATCH NOTES and Lab Archive records. Section 6 holds the VERA ASKS per-tier question **plan** for Alex’s approval; no checkride content is written yet (standing rule: plan first, approval, then content).

## 0. Chapter-wide decisions and conventions

| Setting | Value | Note |
|---|---|---|
| Lessons | 3.5.1 Energy that never dies · 3.5.2 Circles need a pull · 3.5.3 Springs fight back · 3.5.4 Spin and balance | Approved framing v1. All CORE and required; lessons open in any order. |
| Suit sub-parts | 3.5.1 SUSPENSION LEGS Mk I · 3.5.2 BANK & SWING GYRO LINK Mk I · 3.5.3 SPRING TUNER Mk I · 3.5.4 REACTION WHEEL Mk I | They add up to GYROS & SUSPENSION. Default: the system sits on the free waist band (work plan v4 suggestion, not yet confirmed). |
| Tabs | STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES | As live (SOURCE CODE is inserted by `sctab.js`). |
| Speaker keys | `n` narrator/lab console · `a` AVI · `v` VERA · `f` FEN · historical figures speak through VERA/narrator, as in live files | Live story files use `n`, `a`, `v`; `f` exists for Fen in Chapter IX. |
| Learner name | Written as **Avi** in dialogue and **AVI** in speaker chips | Build reads it from the queued global learner-name setting (default Avi). |
| Labels | No outside-the-book tags anywhere (Alex t90u: the old outside-the-book labels are dropped) | Optional expert missions are labelled **OVERDRIVE** only. |
| Ledger | Running “Avi N, Vera 0” tally of Avi’s wrong guesses | Starts after III.6 (live: Avi 6). Proposed: +1 in 3.5.2 (7), +1 in 3.5.3 (8). Chapter IV enters at Avi 6 today, so its Ledger lines would shift by +2 when 3.5 is built (see section 7). |
| Vera’s smile | Once: 3.5.4 finale | Rare, as everywhere. |
| Patch numbering | **v3.5.0 – v3.5.11** (proposed) | Keeps the tongue-in-cheek half-number and leaves Chapter IV at v4.x. |
| g values | Earth 1.00 g = 9.81 m/s²; Moon 0.17 g = 1.67 m/s²; Mars 0.38 g = 3.73 m/s² | Gravity always in decimals of g. |
| Ducks | One rubber duck per chapter: on the 3.5.1 clay tray | Running gag. |
| Art | Lab sheets: both canonical Avi refs (the two likeness images in `refs/` named in STYLE-FINGERPRINT section 1) + swatch v2 + Vera and Avi model sheets. Historical-only sheets: only `docs/style/ref-hist-pythagoras.jpg` (+ a model sheet for recurring figures). Suit: smooth, blank red chest plate. No text, letters or numbers in any image. | STYLE-FINGERPRINT rules. |

### 0.1 Academic ladder for the chapter

| Lesson | High-school gap closed | LITE targets | DEEP CODE | Math pop-ups |
|---|---|---|---|---|
| 3.5.1 | Mechanical energy (KE, PE, conservation) has no law card of its own | W = Fd cos θ, KE = ½mv², PE = mgh, spring PE = ½kx², conservation, power | W = ∫F dx and the work–energy theorem from Newton II | squares/square roots (no tool needed); existing vectors (work along a direction) |
| 3.5.2 | Circular motion and centripetal force | T, f, v = 2πr/T, a = v²/r, F = mv²/r, banking | Centripetal acceleration from vectors and limits | existing sin/cos (banking), vectors |
| 3.5.3 | Oscillations / SHM (springs) | F = kx, elastic limit, spring energy, T = 2π√(m/k) | m·ẍ = −kx and ½kx² as the integral of kx | square root; optional radian/ω pop-up |
| 3.5.4 | Rotational dynamics | τ = rF, I, τ = Iα, KE = ½Iω², L = Iω and conservation | τ = Iα from summing r × F; L from integrals over the body | existing vectors; optional radian/ω pop-up |

**Bridge III → IV.** III.6 ends on “Next: heat.” Chapter 3.5 slots in between: III.1’s recoil (momentum) leads to 3.5.1 (energy); III.2’s Moon test leads to 3.5.2 (the inward pull); III.1’s spring launcher kept ½kx² hidden, and 3.5.3 opens it; I.2’s lever leads to 3.5.4 (torque). 3.5.1’s crash-test dents become heat in IV.2 (the cannon borer), so 3.5.4 hands off to IV.1 as “where did the missing energy go?”.

### 0.2 Continuity checks against the live game

- **III.3 already installs GYRO STABILIZER Mk I** (in the back pack: “a spinning wheel… push it, it doesn’t tip. It just turns, slowly.”). So Chapter 3.5 does not introduce the gyro; it explains it. 3.5.4 treats the Mk I as already fitted and adds the waist **REACTION WHEEL Mk I** that turns the suit in mid-air. The Mk I keeps balance by precession (the planet’s 26,000-year wobble, III.3), which 3.5.4 names as the next-level version of torque turning the spin axis.
- **III.1 spring launcher** hides E = ½kx² in code; 3.5.3 cites it as a callback.
- **III.4 penetration rule** (a rod driven into a medium) is a close cousin of the clay dent; 3.5.1 uses it as a callback.
- **IV.2 Energy Ledger / paddle wheel** turns work into heat; 3.5.1’s dents are the “before heat” picture.
- **II.2 pendulum** keeps time; 3.5.3 contrasts the spring (mass matters) with the pendulum (mass doesn’t).

---
## 1. Lesson 3.5.1 · Energy that never dies: the *vis viva* quarrel

**Header.** Holo-file 3.5.1 · ENERGY. Story heading: *Two camps, one clay tray, and a countess who settled the fight*. Picker hook: *The suit lands hard and its legs buckle. Leibniz counts living force, a Dutch professor drops brass balls into clay, and a countess checks his homework.*

| Item | Content |
|---|---|
| Suit sub-part | SUSPENSION LEGS Mk I (shock-absorbing legs with spring stacks) |
| Concepts | Work W = Fd cos θ; kinetic energy KE = ½mv²; gravitational PE = mgh; spring PE = ½kx²; conservation of mechanical energy; power P = W/t; the difference between momentum (mv, a vector) and kinetic energy (½mv², a scalar) |
| Ladder | Closes gap 1 (mechanical energy). Grade 9–11 in Singapore/Japan; AP 1 / AP C units 3–4; IB A.2–A.3. |
| Bridge | From III.1 recoil (momentum) to 3.5.1 (energy), then on to IV.2 (energy becomes heat). |
| Story | Leibniz’s “living force” mv² against Descartes’ mv; Willem ’s Gravesande’s brass balls into clay (1722); Émilie du Châtelet repeats and champions it (*Institutions de physique*, 1740) and later translates Newton’s *Principia* into French. DEPRECATED: Descartes’ scalar “quantity of motion” mv. |
| Hook line | VERA: “Momentum tells you what hits you. Energy tells you how deep the dent.” |

### 1.1 STORY (8 panels) — `chapters/ch10/f1/story.js`

**Panel 1 · lab** — *The suit drops from a low gantry onto the lab floor; its straight red-and-silver legs buckle at the knees with a puff of dust; Avi winces; Vera checks her tablet.* Refs: lab set + both canonical Avi refs. Suit: smooth, blank red chest plate.
- N: LAB STATUS: DROP TEST FROM 1 m. SUIT: LANDED. LEGS: FOLDED.
- A: It landed. Mostly. The knees went the wrong way.
- V: Chapter 3.5: Applied Newton. The suit can fly now. It cannot land without folding like a lawn chair.
- A: So we need shock absorbers.
- V: We need to know how much *oomph* a landing carries. Newton gave you forces and momentum. Landing is about energy, and that’s a fight that lasted fifty years.

**Panel 2 · historical** — *Paris, 1640s: René Descartes, neat moustache and dark 17th-century clothes, at a writing desk covered in diagrams of colliding balls.* Historical-only sheet.
- N: 1644. RENÉ DESCARTES: THE “QUANTITY OF MOTION”.
- V: Descartes said the amount of motion in the universe never changes. He measured it as mass times speed: mv.
- A: Momentum. Chapter III.
- V: Almost. He added up the speeds and ignored direction. A ball bouncing straight back has the same mv, so for him nothing changed.
- A: But it clearly turned around.

**Panel 3 · historical** — *Gottfried Wilhelm Leibniz, long curly wig, argues across a table strewn with letters; opposite him a stack of sealed envelopes from Paris and London.* Historical-only sheet.
- N: 1686. LEIBNIZ: THE “LIVING FORCE”.
- V: Leibniz said the thing that is really conserved is the *vis viva*, the living force: mass times speed *squared*, mv².
- A: Why squared?
- V: Because of falling. Drop a ball from four times the height and it arrives twice as fast. Whatever it can do on landing grows with the height, so with the square of the speed.
- A: So who’s right?
- V: Both, partly. It took a century and a clay tray to sort out.

**Panel 4 · historical** — *Leiden, 1722: Willem ’s Gravesande, a Dutch professor in a brown coat, releases small polished brass balls from different heights down a wooden drop frame into a shallow tray of soft grey clay; dents of different depths are visible.* Historical-only sheet.
- N: LEIDEN, 1722. WILLEM ’S GRAVESANDE.
- V: ’s Gravesande dropped brass balls into soft clay and measured the dents. Twice the speed, and the dent was about four times as deep.
- A: Four. Not two.
- V: Four. The dent measures how much the ball could *do*: squash clay. That grows with v², as Leibniz said.
- A: Okay, Leibniz wins.
- V: Not so fast. Descartes’ side keeps a real law: momentum, once you give it a direction.

**Panel 5 · historical** — *Émilie du Châtelet, an elegant 18th-century French noblewoman at a desk with a clay tray, brass balls and a manuscript, checking measurements with dividers; a portrait of Voltaire hangs on the wall behind.* Historical-only sheet.
- N: FRANCE, 1740. ÉMILIE DU CHÂTELET.
- V: Émilie du Châtelet repeated ’s Gravesande’s experiment, got the same answer, and put it in her *Institutions de physique*.
- A: She checked the Dutch guy’s homework.
- V: And improved it. Later she translated Newton’s *Principia* into French, with her own commentary. It is still the standard French edition.
- A: Translator, experimenter, referee.

**Panel 6 · lab** — *Back in the lab, a cyan hologram shows two bars side by side: a momentum arrow and an energy block that grows four times when speed doubles; Avi points at the energy block; Vera holds the tablet.* Refs: lab set + both canonical Avi refs.
- V: Here’s the truce. Momentum, mv, is a vector: it has a direction, and it is conserved in every collision. Kinetic energy, ½mv², is conserved only when nothing turns it into heat or dent.
- A: So momentum for “what hits you”, energy for “how deep the dent”.
- V: Now you’re quoting me before I said it. Momentum tells you what hits you. Energy tells you how deep the dent.
- N: THE ½ IS MODERN BOOKKEEPING: LEIBNIZ COUNTED mv².

**Panel 7 · lab** — *The lab bench holds a brass drop tower with a height scale over a tray of grey clay; a small rubber duck sits at the tray’s edge; Fen, in a lab coat two sizes too big, proudly holds up a clipboard; Avi looks at the tower.* Refs: lab set + both canonical Avi refs.
- F: I labelled the duck “calibration weight”. You’re welcome.
- V: Thank you, Intern.
- A: Clay Drop Bench. Drop, measure, plot.
- V: Dent depth follows the drop height, so it follows v². Watch the energy bars: height energy turns into motion energy, and the total stays level until the clay takes it.

**Panel 8 · lab** — *The suit stands in its bay with new spring-stack legs: silver pistons with red coil springs at the knees and ankles; Avi crouches beside one spring; Vera, tablet under her arm, gives a small nod.* Refs: lab set + both canonical Avi refs.
- N: SUSPENSION LEGS Mk I: READY TO INSTALL.
- A: Springs in the legs. The landing energy goes into the springs, not my knees.
- V: Exactly. Then the springs push back and give most of it back. What they don’t give back becomes a little heat. Chapter IV will want to talk about that.
- A: Next: circles?
- V: Next: why anything going round a corner needs a pull.

### 1.2 TOY · Clay Drop Bench (`toys.js`, root `#clay-root`)

**Lead.** *A brass drop tower, a tray of soft grey clay and a pair of calipers. Drop brass balls from different heights, measure each dent, and find out what the dent really measures: speed, or speed squared.*

**Look.** Dark navy bench panel; thin line drawing of a brass drop tower with an engraved height scale (0–100 cm); an electromagnet release; a shallow tray of matte grey modelling clay; brass calipers with a depth rod; three live energy bars (PE amber, KE cyan, TOTAL white outline) beside a chart of dent depth against drop height. Monospace telemetry. No mascots (the duck is a prop on the tray edge, drawn small and plain).

**Layout.** Landscape: tower and clay on the left (about 55%), bars and chart on the right, mission tabs across the top, controls in one row under the tower (at most 4 visible: HEIGHT slider, BALL selector, DROP, LOG). Portrait: tower on top, chart below, controls between.

**Controls.** HEIGHT slider 5–100 cm (1 cm steps, pointer events, touch-action:none); BALL selector tap: small 50 g, medium 100 g, large 200 g (brass); DROP button; LOG button; tap a logged point to read it. Calipers: after each drop the dent is shown in cross-section and the depth is read automatically to 0.1 mm (tap MEASURE to confirm).

**Physics.** v² = 2gh, g = 9.81 m/s². Clay modelled as constant resisting force R = 40 N (soft clay), so dent depth d = mgh/R. Reading noise ±0.15 mm. Reference: 100 g from 40 cm → KE = 0.392 J → d = 9.8 mm; 100 g from 10 cm → 2.45 mm; 200 g from 40 cm → 19.6 mm. During the fall the bars animate: PE falls, KE rises, total level; on impact KE drains into the dent.

**Missions.**
- **M1 “Chart the dents”.** Log at least 4 drops of the 100 g ball at spread heights (e.g. 10, 30, 60, 90 cm). Then choose how depth grows: with height, or with speed (a two-button toggle that draws each fit). Pass when the straight depth–height line is chosen and fits within the noise. Lesson: bunched heights can’t tell the two apart; spread them.
- **M2 “Hidden ball”.** A fourth ball of unknown mass (hidden 75–160 g). Drop it from 50 cm, read the dent, compare with the 100 g ball from 50 cm: m = 100 g × d/d₁₀₀. Type the mass with unit. Pass ±5%.
- **M3 “Call it first”.** A new height and ball are announced (e.g. 200 g from 35 cm). Type the predicted dent before dropping. Only **3 drops** allowed in total for checking. Pass within ±8%.
- **OVERDRIVE “Twice the speed”.** Given a dent from one height, find the height that doubles the impact speed, and predict the dent (×4). Predict, then drop once.

**Win** (sets the lesson done): M1 + M2 + M3. Stars: 1 + (M1 with 4 well-spread heights) + (M3 on the first prediction).

**On-screen text.** `DROP 100 g FROM 40 cm · DENT 9.8 mm · PE 0.39 J`. M1 pass `Straight line against height. Depth follows v², not v.` M3 miss `Close. Energy follows the height, and height follows speed squared.` Win `SUSPENSION LEGS Mk I ONLINE. Landings now go into springs, not knees.`

**Vera lines.** Start: “Clay remembers. That’s its one talent.” · Bunched heights: “Three drops from nearly the same height fit any curve. Spread out.” · M2: “Same height, same speed. A deeper dent means a heavier ball.” · M3 miss: “Twice the speed is four times the dent. ’s Gravesande counted.” · Win: “Momentum tells you what hits you. Energy tells you how deep the dent.”

**Failure that teaches.** A failed prediction shows the predicted and measured dents side by side with the energy bars, so the miss points at the rule.

**Hook.** `window.PW_CLAY={mission:()=>m,setH(cm),setBall(g),drop()->{d},log()->pts,predict(mm)->{pass},stars:()=>s}`.

**Drummer’s tie-in.** Hit a drum twice as fast and it is not twice as loud in energy terms: the energy of the moving stick grows with the square of its speed.

**Check against the bar.** iPad: 4 controls, taps and one slider. Look: brass tower, clay, calipers, meter-style bars. Teaches: the real ’s Gravesande measurement, depth against height. Not a duplicate: II.2 times falls; here height is an energy budget.

### 1.3 SOURCE CODE cards (7: 6 law/prop + 1 DEPRECATED)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `work` | law | Work: force along the way | W = F d cos θ | W = ∫ F dx (same only when F is constant and along the motion) | vectors |
| `ke` | law | Kinetic energy: ½mv² | KE = ½mv² | Work–energy theorem: W_net = ΔKE, from F = m dv/dt | none new (squares) |
| `pegrav` | law | Gravitational potential energy: mgh | PE = mgh | PE = −GMm/r; mgh is its change near the ground | none |
| `springpe` | law | Spring energy: ½kx² | PE = ½kx² | ∫ kx dx = ½kx² | none |
| `mechcons` | law | Conservation of mechanical energy | KE + PE = constant (no friction) | d(KE + PE)/dt = 0 when only conservative forces act | none |
| `power` | prop | Power: energy per second | P = W/t = Fv | P = dW/dt | none |
| `descartes-mv` | dep | Descartes: quantity of motion is mv (scalar) | “Motion” = m × speed, added without direction | Same in LITE and DEEP CODE | none |

Card text (ready to build):

- **Work: force along the way.** plain: *Push something and move it, and you do work on it. Only the part of the push along the motion counts.* eq `W = F d cos θ`. sym: W work (joule, J); F force (N); d distance moved (m); θ angle between force and motion. ex: *Lifting the 100 g ball back to 40 cm takes W = 0.981 N × 0.40 m = 0.39 J, exactly the energy it brings back down.* who: Gaspard-Gustave Coriolis (the word “work” in this sense), 1829. limits: No motion, no work, however hard you push. DEEP: `W = ∫ F dx`, fullNote: *Add up force times each tiny step; for a changing force the area under the force–distance graph is the work.*
- **Kinetic energy: ½mv².** plain: *A moving thing carries energy. Double the mass, double the energy; double the speed, four times the energy.* eq `KE = ½ m v²`. ex: *100 g at 2.80 m/s (fallen 40 cm): KE = ½ × 0.1 × 2.80² = 0.39 J. Twice the speed: 1.57 J.* who: Leibniz (mv², “vis viva”), 1686; the ½ is modern. limits: Far below light speed; near it, Einstein’s version (Chapter VI). DEEP: `W_net = Δ(½mv²)`, fullNote: *Newton II says a net force changes speed; multiply by each tiny distance moved and the work done becomes the change in kinetic energy.*
- **Gravitational PE: mgh.** plain: *Lift something and you store energy in it. Drop it and that energy comes back as motion.* eq `PE = m g h`. ex: *0.100 kg × 9.81 m/s² × 0.40 m = 0.392 J.* who: follows from Leibniz and later energy bookkeeping (19th century). limits: Near the ground, where g is constant. DEEP: `PE = −G M m / r`, fullNote: *Far from a planet the stored energy depends on distance from the centre, not on height above the ground.*
- **Spring energy: ½kx².** plain: *Squeeze or stretch a spring and it stores energy. Push it twice as far and it stores four times as much.* eq `PE = ½ k x²`. ex: *A 60,000 N/m leg spring squashed 0.24 m stores ½ × 60,000 × 0.24² = 1,728 J.* who: Robert Hooke (the spring law, 1678). limits: Only while the spring is within its elastic limit (3.5.3). DEEP: `∫₀ˣ k s ds = ½ k x²`, fullNote: *The force grows from zero to kx, so the work is the triangle under the force line: half of kx times x.*
- **Conservation of mechanical energy.** plain: *Swap height for speed and back again, and the total stays the same, as long as friction and dents don’t take a cut.* eq `KE + PE = constant`. ex: *Clay Drop Bench: at the top PE 0.392 J, KE 0; just before impact PE 0, KE 0.392 J; in the clay, all of it becomes a dent.* who: Leibniz’s living force, made general in the 1840s. limits: Holds for mechanical energy only while nothing is lost to heat, sound or permanent dents; total energy, counting heat, is always conserved (Chapter IV). DEEP: `d(KE + PE)/dt = 0`, fullNote: *When only forces that store energy act, every bit of kinetic energy gained is potential energy lost.*
- **Power: energy per second.** plain: *Power is how fast energy is used or delivered. The same work done faster means more power.* eq `P = W / t = F v`. ex: *A 120 kg suit climbing 2 m in 3 s on Earth lifts 2,354 J: P = 785 W.* who: James Watt (horsepower), 1780s. limits: Average power over t; instant power uses the speed at that moment. DEEP: `P = dW/dt`, fullNote: *Power is how fast the work piles up.*
- **DEPRECATED — Descartes: quantity of motion is mv (scalar).** plain: *Descartes measured motion as mass times speed and said the total never changes. He ignored direction, and he mixed up momentum with what we now call energy.* ex: *A ball that bounces straight back has the same mv by his count, although its motion reversed.* who: René Descartes, 1644. limits: Replaced by two separate laws: momentum as a vector (Newton, Chapter III) and kinetic energy ½mv² (Leibniz’s mv², with the modern ½). Both survive, each in its own job.

### 1.4 FIELD TEST · Landing Gear Audit (AUDIT / BUDGET BUILD)

**Scenario.** *Audit day at the Mars yard. The suit’s new suspension legs must pass a drop from a 1.50 m tower, first on the Earth pad (1.00 g), then on the Mars pad (0.38 g). Suit plus Avi: 120 kg. Each leg has 0.25 m of travel before it bottoms out, and the knee joints crush above 18,000 N of spring force. You have 4 test drops.*

**One level up.** The Toy measured dents. Here Avi sizes the springs that prevent dents: PE = mgh must fit into ½kx², on two gravities, with a force limit and a travel limit pulling in opposite directions. No formula is shown.

**Physics.** E = mgh. Earth: E = 120 × 9.81 × 1.50 = 1,766 J. Mars: E = 120 × 3.73 × 1.50 = 671 J. Compression x = √(2E/k); peak force F = √(2Ek). Earth window: k ≥ 2E/x² = 56,500 N/m (travel) and k ≤ F²/2E = 91,700 N/m (force). Mars alone allows k ≥ 21,500 N/m. One spring must pass both pads: 56,500–91,700 N/m.

**Interaction.** Spring stiffness slider 10,000–150,000 N/m (500 steps); pad toggle EARTH 1.00 g / MARS 0.38 g; DROP. Readouts: energy bars (drop energy, spring energy), compression gauge with the 0.25 m travel marked, peak-force gauge with the 18,000 N crush line. DROPS LEFT 4.

**Stars.** ★ passes the Earth pad · ★ passes the Mars pad with the same spring · ★ both within the 4 drops and with peak force at least 10% under the crush line.

**Pass/fail lines.** Bottomed out: *The spring ran out of travel at {x} m and the leg hit the stop.* Crushed: *Peak force {F} N: above the 18,000 N crush line.* Pass: *Absorbed in {x} m, peak {F} N. Audit passed.* VERA start: “Soft springs are gentle and run out of leg. Stiff springs stop early and hit hard. Find the gap.” · Mars-only spring fails on Earth: “That spring was fine on Mars. Earth weighs 1.00 g, Mars 0.38 g. Same drop, more energy.” · 3 stars: “Passed on both pads, with margin. The auditors look almost disappointed.”

No multiple choice; numbers set by slider and toggle only.

### 1.5 PATCH NOTES · 3.5.1

```
v3.5.0 — DESCARTES: QUANTITY OF MOTION (1644)
  NEW FEATURE   Motion measured as mass × speed. The universe keeps the same total.
  DEPRECATED    Counted without direction; mixed momentum with energy.
v3.5.1 — LEIBNIZ: LIVING FORCE (1686)
  NEW FEATURE   vis viva = mv². Falling from 4× the height gives 2× the speed.
  SIDE EFFECT   Fifty-year quarrel with the followers of Descartes.
v3.5.2 — ’S GRAVESANDE / DU CHÂTELET: THE CLAY TEST (1722, 1740)
  NEW FEATURE   Brass balls into clay: twice the speed, about four times the dent.
  KEPT          Momentum (mv, with direction) and kinetic energy (½mv²), each with its own job.
  LEDGER        Avi {n}. Vera 0.
  INSTALLED     SUSPENSION LEGS Mk I. Win the toy to bring them online.
  NEXT          3.5.2: circles need a pull.
```
Entry link: III.6 PATCH NOTES “NEXT” changes from “Chapter IV: heat…” to “Chapter 3.5: Applied Newton. Energy, circles, springs and spin.”

### 1.6 LAB ARCHIVE records (unlock with 3.5.1)

- **RIVALRY FILE — “mv or mv²?”** Leibniz against the Cartesians, with Newton’s camp watching; the truce: momentum is a vector, energy is ½mv². 2 panels.
- **FIELD NOTE — “The countess and the Principia”.** Du Châtelet’s French translation of Newton, finished near the end of her life and published in 1759; her partner Voltaire. 2 panels.
- **DELETED SCENE — “Where the ½ came from”.** How 19th-century bookkeeping (Coriolis, 1829) halved Leibniz’s mv² so that work and energy share one unit. 1 panel.

---
## 2. Lesson 3.5.2 · Circles need a pull: Huygens and the whirl

**Header.** Holo-file 3.5.2 · CIRCLES. Story heading: *A Dutch clockmaker, a whirling stone, and the Moon that keeps falling*. Picker hook: *Torque swings a wrecking cable in circles over the Ferrum plaza. The suit has to swing, bank and turn too. Huygens works out the pull that keeps anything going round.*

| Item | Content |
|---|---|
| Suit sub-part | BANK & SWING GYRO LINK Mk I (cable-swing and banking control tied to the gyros) |
| Concepts | Period T and frequency f; speed v = 2πr/T; centripetal acceleration a = v²/r = 4π²r/T²; centripetal force F = mv²/r; released objects fly off along the tangent; banked curve tan θ = v²/(rg) |
| Ladder | Closes gap 2. AP 1 / AP C; IB A.3; Singapore H2; Japan Physics. |
| Bridge | III.2’s Moon test computed the Moon’s “centripetal acceleration” (about 0.27 cm/s²); this lesson gives that word its own bench. Leads to IV (no direct link) through 3.5.3. |
| Story | Christiaan Huygens worked out the laws of centrifugal force around 1659; they appeared in print in *Horologium Oscillatorium* (1673), and the full treatise was published after his death (1703). Newton later used the same inward pull for the Moon. Hooke, Newton’s rival on the inverse-square law (in the book), ties back to circles. |
| Hook line | VERA: “The cable is not pushing out. It is pulling in. Let go and see.” |

### 2.1 STORY (8 panels) — `chapters/ch10/f2/story.js`

**Panel 1 · Spaceport Ferrum plaza** — *Torque, a huge strongman, swings a wrecking ball on a cable in a wide circle above a plaza; the suit clings to a swing cable on a curved ramp; Avi braces; Vera watches from a balcony with her tablet.* Refs: lab/city set + both canonical Avi refs if Avi is shown; suit smooth, blank red chest plate.
- N: SPACEPORT FERRUM. TORQUE HAS A CABLE. AND A WRECKING BALL.
- A: He’s swinging that thing in circles. If it lets go, where does it go?
- V: Good question. Most people guess “outward”. Most people are wrong.
- A: Outward feels right. When I swing on a rope I feel pulled out.
- V: You feel the rope pulling you in. Chapter 3.5, file two: circles need a pull.

**Panel 2 · historical** — *The Hague, around 1659: Christiaan Huygens, a Dutch scientist with a long curly wig, whirls a stone on a cord around his head in a garden; the cord is taut.* Historical-only sheet.
- N: THE HAGUE. AROUND 1659. CHRISTIAAN HUYGENS.
- V: Huygens, the clockmaker who built the pendulum clock, whirled stones on cords and worked out the rules of the pull.
- A: The pendulum guy.
- V: The same. He found that the pull grows with the square of the speed and shrinks with the radius.
- A: Speed squared again.
- V: Speed squared again. Energy and circles are cousins.

**Panel 3 · historical** — *A study table with Huygens’s pendulum clock, gears and manuscript pages of geometric circle diagrams (no readable writing); a sealed envelope lies on top.* Historical-only sheet.
- N: 1673. PUBLISHED BESIDE THE PENDULUM CLOCK.
- V: He printed the rules in 1673, in the same book as his pendulum clock. The full proofs came out only after his death, in 1703.
- A: Everyone back then hid their homework.
- V: Hooke hid his in an anagram. You’ll see that in the next file.

**Panel 4 · lab** — *A cyan hologram of a ball on a circle with an arrow pointing inward to the centre and a dotted straight line leaving the circle along the tangent; Avi traces the tangent with a finger; Vera points at the inward arrow.* Refs: lab set + both canonical Avi refs.
- V: Picture it from above. At every moment the ball wants to go straight, along the line that just touches the circle.
- A: The tangent.
- V: The cord keeps bending its path inward. That inward pull is the centripetal force: mv² over r.
- A: And if the cord snaps?
- V: Nothing pulls inward any more. It flies off straight along the tangent. Not outward.

**Panel 5 · lab callback** — *A hologram of the Earth and the Moon, with a small arrow from the Moon toward the Earth and a faint circle for the Moon’s orbit; Avi remembers; Vera holds the tablet.* Refs: lab set + both canonical Avi refs.
- A: Wait. The Moon test. Newton worked out how fast the Moon falls toward Earth.
- V: About 0.27 cm every second squared. And compared with 981 on the ground, that’s about 3,600 times weaker.
- A: So the Moon is a whirling stone, and gravity is the cord.
- V: Exactly. Huygens found the pull for stones. Newton saw it holding the Moon.

**Panel 6 · Spaceport Ferrum plaza** — *Torque’s cable snaps; the wrecking ball flies off in a straight line along the tangent and lands harmlessly in a sand pile to the side, not outward; Torque stares, puzzled.* No brands.
- N: THE CABLE SNAPS.
- A: It went sideways! Straight off the circle.
- V: Along the tangent, as promised. The sand pile is having a better day than Torque.
- A: So if I let go of my swing cable…
- V: You’d fly straight too. Ledger, if you guessed outward. Ledger: seven.

**Panel 7 · lab** — *The lab bench holds a glass tube held upright, a cord running through it, a rubber bung on top and slotted masses hanging below; a photogate ring around the top; Avi spins the bung; Vera watches.* Refs: lab set + both canonical Avi refs.
- V: Whirling-Bung Bench. The hanging masses set the pull. Whirl until they float level, time one lap, and you have the force.
- A: And then I cut the cord.
- V: Then you cut the cord. Carefully. Not at me.

**Panel 8 · lab** — *The suit on a curved test ramp in the lab, leaning into the bank, a cyan arc tracing the curve on the floor; Avi stands beside it; Vera makes a note.* Refs: lab set + both canonical Avi refs.
- N: BANK & SWING GYRO LINK Mk I: READY TO INSTALL.
- A: Leaning into the turn. Like a motorbike.
- V: The ramp pushes up and inward. The inward part is the pull that bends your path. No inward pull, no curve.

### 2.2 TOY · Whirling-Bung Bench (`toys.js`, root `#bung-root`)

**Lead.** *A glass tube, a cord, a rubber bung whirling above and slotted masses hanging below. Whirl until the masses float level, read the lap time, change the pull and the radius, and then cut the cord.*

**Look.** Dark navy bench; line drawing of a vertical glass tube used as a handle; cord through it; rubber bung (plain grey) circling above; brass slotted masses below with a marker clip on the cord; a photogate ring with a monospace lap-time readout; a top-view trace of the circle with the radius marked. Cyan action buttons, amber mission tabs.

**Layout.** Landscape: side view of the bench left, top-view trace and data log right; controls in one row: SPIN-RATE slider (accessibility alternative to a drag whirl), HANGING MASS selector (tap), RADIUS marker (drag on the cord), CUT CORD. Portrait: side view on top, top view below.

**Controls.** Drag in a circle on the top view to whirl (or SPIN-RATE slider); hanging mass 50–500 g in 50 g steps; radius 0.20–0.80 m; CUT CORD button; LOG.

**Physics.** Balanced when T = Mg = m ω² r, so lap time τ = 2π√(m r /(M g)), g = 9.81. Bung mass hidden (default 100 g). Example: m = 0.100 kg, r = 0.40 m, M = 0.200 kg → τ = 2π√(0.04/1.962) = 0.897 s; v = 2πr/τ = 2.80 m/s; F = mv²/r = 1.96 N = Mg. Timing noise ±0.01 s. Level indicator: hanging masses drift up or down if spin is off; a LEVEL lamp lights when balanced.

**Missions.**
- **M1 “Balance the weight”.** Set M = 200 g and r = 0.40 m; whirl until LEVEL; log τ. Then set M = 400 g and repeat. Show that doubling the pull shortens the lap by √2. Pass when both laps are logged while level (±0.03 s of target).
- **M2 “Hidden bung”.** The bung’s mass is hidden (60–180 g). From a balanced log, m = M g τ² / (4π² r). Type m with unit. Pass ±5%.
- **M3 “Target lap”.** Hit a target lap time (e.g. 0.70 s) with r no more than 0.50 m, choosing M and spin. Only **3 cords** (attempts). Pass within ±0.03 s.
- **CUT CORD (any mission).** Releases the bung; it flies along the tangent on the top view and a dotted straight trail stays. Required once before the win.
- **OVERDRIVE “Moon check”.** Given the Moon’s orbit radius and period (from III.2), compute its centripetal acceleration and compare with 0.27 cm/s².

**Win:** M1 + M2 + M3 + one CUT CORD. Stars: 1 + (M1 both level on first whirl each) + (M3 within 3 cords).

**Vera lines.** Start: “The hanging weights are the pull. Read them, don’t guess them.” · Not level: “Weights sliding down: not enough spin. Climbing: too much.” · Cut cord, if Avi predicted outward: “Straight. Along the tangent. The ‘outward force’ was the cord pulling in.” · Win: “Circles are just straight lines that keep getting bent.”

**Hook.** `window.PW_BUNG={mission:()=>m,setM(g),setR(m),setSpin(rps),level:()=>bool,lap:()=>s,cut()->{tangent:true},stars:()=>s}`.

**Drummer’s tie-in.** Swing a stick on a lanyard round your hand: faster swing, much harder pull on the lanyard.

**Check against the bar.** iPad: one drag plus three controls. Look: glass, brass, photogate, trace. Teaches: the real school whirling-bung experiment. Not a duplicate: III.2 launches orbits; here the pull is weighed directly.

### 2.3 SOURCE CODE cards (4)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `periodfreq` | prop | Laps, periods and speed on a circle | v = 2πr/T = 2πrf | Same in LITE and DEEP CODE | none |
| `centrip` | law | Centripetal acceleration: v²/r | a = v²/r = 4π²r/T² | a = lim Δv/Δt from the turning velocity vector | vectors |
| `centripf` | law | Centripetal force: mv²/r | F = mv²/r | F = m v²/r as m times the limit above; direction −r̂ | vectors |
| `banking` | prop | Banked curves: leaning into the turn | tan θ = v²/(r g) | Same in LITE and DEEP CODE (force balance in components) | sin/cos/tan |

- **Laps, periods and speed on a circle.** plain: *One lap is a circumference, 2πr. Divide by the lap time and you get the speed.* eq `v = 2π r / T`. ex: *r = 0.40 m, T = 0.897 s: v = 2.51/0.897 = 2.80 m/s.* who: standard kinematics (Galileo onward). limits: Constant speed (uniform circular motion).
- **Centripetal acceleration.** plain: *Going round a circle at steady speed still means accelerating, because the direction keeps changing. The acceleration points to the centre.* eq `a = v² / r`. ex: *2.80 m/s at 0.40 m: a = 7.84/0.40 = 19.6 m/s². The Moon: about 0.27 cm/s².* who: Huygens, around 1659; Newton for the Moon. limits: Uniform circular motion; in a changing-speed turn there is also a speeding-up part along the path. DEEP: `a = lim Δt→0 |Δv| / Δt = v² / r`, fullNote: *The velocity arrow keeps its length but turns; the tiny change Δv points inward, and its size is v times the tiny angle turned.*
- **Centripetal force.** plain: *Something must pull inward to keep bending the path: a cord, a rail, friction, gravity. Let go and the object goes straight.* eq `F = m v² / r`. ex: *0.100 kg bung: F = 0.1 × 7.84 / 0.40 = 1.96 N, the weight of the 200 g hanging mass.* who: Huygens; Newton. limits: Not a new kind of force: it is whatever force happens to point inward. The “outward force” is only felt in the turning frame. DEEP: `F = −(m v² / r) r̂`.
- **Banked curves.** plain: *Tilt the track and the track’s push tilts too. Its inward part supplies the pull for the turn, so the turn needs no friction.* eq `tan θ = v² / (r g)`. ex: *Moon rover track, r = 20 m, bank 25°, 0.17 g (g = 1.67 m/s²): v = √(20 × 1.67 × 0.466) = 3.95 m/s.* who: road and railway engineering, 19th century. limits: No friction assumed; with friction a range of speeds is safe. Pop-ups: tan.

### 2.4 FIELD TEST · Banked Curve Survey (FORECAST)

**Scenario.** *A Moon rover track (0.17 g) has a banked curve of radius 20 m. Survey it before the rover runs it: set the bank the builders used, forecast the fastest safe speed with no help from friction, then send the rover.*

**One level up.** The bench weighed the pull directly. Here the inward pull comes from the tilted track (needs tan), gravity is lower, and the forecast must be made before the run.

**Interaction.** Bank-angle dial 5–40° (reads the surveyed bank; scenario bank 25°); FORECAST speed typed with unit; RUN. The rover animation shows it holding, sliding down the bank (too slow) or climbing off the top (too fast). Friction is off for the survey run, as briefed.

**Physics.** v = √(r g tan θ) = √(20 × 1.67 × tan 25°) = √15.57 = 3.95 m/s.

**Grading.** ★ forecast within ±5% · ★ rover holds the curve at the forecast speed · ★ a second run at a new radius (30 m, bank 20° → v = √(30 × 1.67 × 0.364) = 4.27 m/s) forecast within ±5%.

**Lines.** VERA start: “On the Moon the same bank allows a slower safe speed. Gravity is 0.17 g.” · Too fast: “Climbed the bank and off the top. Less speed, or more bank.” · Pass: “Forecast first, then run. That’s a survey.” No multiple choice.

### 2.5 PATCH NOTES · 3.5.2

```
v3.5.3 — HUYGENS: THE WHIRL (around 1659; printed 1673)
  NEW FEATURE   The inward pull for a circle: grows with v², shrinks with r.
  NEW FEATURE   Let go and the stone flies off along the tangent.
  LORE          Full proofs published after his death, 1703.
v3.5.4 — NEWTON: THE MOON IS A WHIRLING STONE
  FIX           Same pull, now gravity, holding the Moon (III.2 Moon test, 0.27 cm/s²).
  LEDGER        Avi 7 (guessed outward). Vera 0.
  INSTALLED     BANK & SWING GYRO LINK Mk I.
  NEXT          3.5.3: springs fight back.
```

### 2.6 LAB ARCHIVE records

- **RIVALRY FILE — “Huygens, Newton and light”** (callback to III.6): rivals on light, neighbours on circles. 2 panels.
- **FIELD NOTE — “Centrifugal or centripetal?”** Why riders feel thrown outward, and what the road is really doing. 1 panel.

---
## 3. Lesson 3.5.3 · Springs fight back: Hooke’s anagram

**Header.** Holo-file 3.5.3 · SPRINGS. Story heading: *A riddle in fourteen letters, a spring that keeps time, and legs that bounce wrong*. Picker hook: *The suit’s leg springs bounce at the wrong rhythm and the helmet camera shakes with every step. Hooke published his spring law as a puzzle.*

| Item | Content |
|---|---|
| Suit sub-part | SPRING TUNER Mk I (adjustable suspension springs) |
| Concepts | Hooke’s law F = kx; spring constant k; elastic limit; spring energy ½kx²; simple harmonic motion; period T = 2π√(m/k), independent of amplitude (and of g); energy swaps between spring and motion |
| Ladder | Closes gap 3. AP 1 unit 7; IB C.1; Singapore H2; Japan Physics. |
| Bridge | II.2 pendulum (period ignores mass) contrasted with the spring (period grows with √m); III.1 spring launcher callback. |
| Story | Hooke appears in the book as Newton’s rival on elasticity and on priority for the inverse-square law. In 1676 he published his spring law as the anagram *ceiiinosssttuv*, and revealed it in 1678 as *ut tensio, sic vis* (“as the extension, so the force”). |
| Hook line | VERA: “He published a riddle. Typical.” |

### 3.1 STORY (8 panels) — `chapters/ch10/f3/story.js`

**Panel 1 · lab** — *Avi walks the suit across the lab; the leg springs bounce and the helmet camera view on a monitor is a blur; Vera steadies the monitor.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: SUSPENSION BOUNCE IN STEP WITH STRIDE. CAMERA: SOUP.
- A: Every step, boing. My camera is a milkshake.
- V: The legs bounce at their own rhythm, and your stride keeps hitting it. We need to tune the springs.
- A: Springs. Easy. They stretch.
- V: They stretch by a rule. The man who found it hid it in a riddle first.

**Panel 2 · historical** — *London, 1670s: Robert Hooke, a thin, intense Englishman with long hair, at a cluttered workbench with springs, a microscope and clock parts, holding a sealed note.* Historical-only sheet.
- N: LONDON, 1676. ROBERT HOOKE.
- V: Hooke was Newton’s rival: on colours, on springs, and later on who thought of the inverse-square law first.
- A: The bad roommate list.
- V: He was clever and prickly. In 1676 he published his spring law as an anagram: fourteen letters, scrambled.
- N: ON VERA’S TABLET: c e i i i n o s s s t t u v. (HTML overlay, not in the art.)

**Panel 3 · lab** — *Avi drags letter tiles on Vera’s tablet into a line; Vera watches over his shoulder, unimpressed.* Refs: lab set + both canonical Avi refs.
- A: Fourteen letters. How many ways can you shuffle those?
- V: Millions. That was the point. Nobody could steal the law before he published it properly.
- A: u… t… tensio…
- V: Keep going. Two years later, in 1678, he revealed it: *ut tensio, sic vis*.

**Panel 4 · historical** — *Hooke hangs weights on a coiled spring beside a vertical scale; the spring stretches in even steps as more weights are added.* Historical-only sheet.
- N: 1678. “AS THE EXTENSION, SO THE FORCE.”
- V: Double the weight, double the stretch. Triple the weight, triple the stretch.
- A: A straight line.
- V: A straight line, until you pull too far. Overstretch it and the spring stays bent. That’s the elastic limit.

**Panel 5 · lab** — *A vertical steel spring on a brass stand with slotted masses bouncing up and down; a strip-chart trace of a smooth wave beside it; Avi counts bounces; Vera holds a stopwatch.* Refs: lab set + both canonical Avi refs.
- V: Now let it bounce. The spring pulls back harder the further it is stretched, always toward the middle. That makes a smooth, repeating swing: simple harmonic motion.
- A: Like a pendulum.
- V: Like a pendulum with a twist. A pendulum ignores its mass. A spring doesn’t: heavier mass, slower bounce.

**Panel 6 · lab** — *Close on the strip chart: two traces, one with big swings and one with small swings, their peaks lining up in time; Avi looks surprised; Vera taps the chart.* Refs: lab set + both canonical Avi refs.
- A: I pulled it further. It should take longer.
- V: It doesn’t. Bigger swing, faster motion, same time per bounce. The period ignores amplitude.
- A: That’s… suspiciously convenient.
- V: It’s why springs can keep time. Ledger: eight.

**Panel 7 · lab** — *The lab bench: spring stand, millimetre scale, slotted masses, a force readout and an oscilloscope-style trace; Avi loads a spring; Fen holds a spare spring upside down.* Refs: lab set + both canonical Avi refs.
- F: I labelled this one “definitely not a slinky”.
- V: Thank you, Intern.
- A: Spring Bench. Load it, read the stretch, find k. Then bounce it and time it.
- V: And watch the line bend when you pass the elastic limit.

**Panel 8 · lab** — *The suit’s legs with adjustable spring cartridges; the camera monitor now shows a steady image; Avi gives a thumbs up; Vera looks at the monitor.* Refs: lab set + both canonical Avi refs.
- N: SPRING TUNER Mk I: READY TO INSTALL.
- A: Tuned. No more milkshake.
- V: You moved the legs’ bounce away from your stride. Springs fight back, but only as hard as you set them.

### 3.2 TOY · Spring Bench & Oscillator (`toys.js`, root `#spring-root`)

**Lead.** *A steel spring on a brass stand, slotted masses and a millimetre scale. Load it, plot force against stretch and read the stiffness; then pull, release and time the bounce.*

**Look.** Dark navy bench; line drawing of a vertical helical steel spring on a brass stand with a millimetre scale and pointer; brass slotted masses; a force readout (spring balance dial); a plotted graph F against x; a strip-chart/oscilloscope trace of position against time with a period readout. No cartoon faces.

**Layout.** Landscape: bench left, graph and trace right; controls: ADD MASS / REMOVE MASS taps, LOAD slider alternative, PULL-DOWN drag, RELEASE, LOG. Portrait: bench top, graph below.

**Physics.** Default spring k = 25 N/m; elastic limit at x = 0.30 m (F = 7.5 N). Loads 50–700 g in 50 g steps (plus hanger 50 g). x = mg/k; beyond the limit the line bends and the spring keeps a permanent set. Oscillation: T = 2π√(m/k); e.g. m = 0.250 kg → T = 0.628 s; m = 1.000 kg → 1.257 s. Amplitude does not change T. Timing by trace: tap two peaks, readout gives the period averaged over the counted swings (±0.005 s).

**Missions.**
- **M1 “Find k”.** Add loads, log at least 4 points, fit the slope. Pass when k is within ±5% of 25 N/m and no logged point is past the elastic limit (a point past it bends the line; the readout says so).
- **M2 “Hidden mass”.** A mass with hidden value (150–900 g) bounces on the spring. Time the period; m = k T² / (4π²). Type m with unit. Pass ±5%.
- **M3 “Tune to target”.** Choose a spring from a stiffness slider (10–80 N/m) and a mass to hit a target period (e.g. 0.80 s), with the stretch under the elastic limit. **3 springs** allowed. Pass ±3%.
- **Check “Amplitude”.** Pull to two different amplitudes and compare periods: readout shows them equal. Required once.
- **OVERDRIVE “Two springs”.** Two identical springs side by side (double k) or end to end (half k): predict the new period.

**Win:** M1 + M2 + M3 + amplitude check. Stars: 1 + (M1 without a past-limit point) + (M3 on the first spring).

**Vera lines.** Start: “Hang, read, plot. The slope is the spring’s character.” · Past limit: “That point is past the elastic limit. The spring won’t forget.” · Amplitude: “Pulled further, moved faster, same time. Suspicious, but true.” · Win: “A spring is a clock that cares how heavy you are.”

**Hook.** `window.PW_SPRING={mission:()=>m,addMass(g),x:()=>m,k:()=>k,release(amp),period:()=>s,stars:()=>s}`.

**Drummer’s tie-in.** A drumhead is a spring: tighten it and it snaps back faster, raising the pitch.

**Check against the bar.** iPad: taps, one drag, one slider. Look: steel, brass, dial, oscilloscope trace. Teaches: the real Hooke’s-law measurement and the period. Not a duplicate: II.2 times pendulums.

### 3.3 SOURCE CODE cards (3)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `hooke` | law | Hooke’s law: as the extension, so the force | F = kx | Same in LITE and DEEP CODE (F = −kx with sign) | none |
| `shm` | law | Spring bounce: T = 2π√(m/k) | T = 2π√(m/k) | m ẍ = −kx, solved by x = A cos(ωt), ω = √(k/m) | square root; optional ω |
| `shmenergy` | prop | Energy swap in a bounce | ½mv² + ½kx² = ½kA² | Same, from integrating m ẍ = −kx | none |

(Spring energy ½kx² is carded in 3.5.1 as `springpe`; 3.5.3 links to it.)

- **Hooke’s law.** plain: *Stretch a spring twice as far and it pulls back twice as hard, until you overstretch it.* eq `F = k x`. ex: *k = 25 N/m, 0.200 kg load: F = 1.96 N, x = 0.078 m.* who: Robert Hooke, 1676/1678. limits: Only within the elastic limit; beyond it the spring bends permanently or breaks.
- **Spring bounce period.** plain: *A mass on a spring bounces at a steady rhythm. Heavier mass: slower. Stiffer spring: faster. How far you pull doesn’t matter.* eq `T = 2π √(m / k)`. ex: *0.250 kg on 25 N/m: T = 2π√0.01 = 0.628 s.* who: follows from Hooke and Newton. limits: Ideal spring (light, within its limit), no friction. DEEP: `m d²x/dt² = −k x`, fullNote: *The pull back is proportional to the displacement; the motion that satisfies this is a cosine with ω = √(k/m).*
- **Energy swap in a bounce.** plain: *At the ends the energy is all in the spring; in the middle it is all in the motion. The total stays the same.* eq `½ m v² + ½ k x² = ½ k A²`. ex: *A = 0.10 m, k = 25 N/m: total 0.125 J; at the middle v = √(k/m) A.* who: 19th-century energy bookkeeping. limits: No friction; real bounces slowly die away.

### 3.4 FIELD TEST · Suspension Tuning (BUDGET BUILD / DEBUG)

**Scenario.** *The suit’s leg suspension bounces in step with Avi’s stride (one stride every 0.625 s), and the helmet camera shakes. Each leg carries 60 kg. Tune the leg springs so the bounce period is 0.45 s, safely away from the stride, without stretching past the elastic limit of 0.20 m under the standing load. Springs are picked on a stiffness dial.*

**One level up.** Combines k from the load line with T = 2π√(m/k) and adds a load limit. No list to pick from blindly: a continuous stiffness dial.

**Physics.** Target T = 0.45 s, m = 60 kg → k = 4π² m / T² = 11,700 N/m. Standing stretch x = mg/k = 588.6/11,700 = 0.050 m (within 0.20 m). Softest allowed by the limit: k ≥ mg/0.20 = 2,940 N/m. Stride period 0.625 s; keep T below 0.50 s.

**Interaction.** Stiffness dial 2,000–30,000 N/m; load shown (60 kg per leg); RELEASE (small tap); trace and period readout; standing-stretch gauge with the 0.20 m limit marked.

**Grading.** ★ period within ±5% of 0.45 s · ★ standing stretch within the elastic limit · ★ repeat for a loaded suit (90 kg per leg) by retuning (k = 17,550 N/m).

**Lines.** VERA start: “Match the stride and the camera shakes in rhythm. Move away from it.” · Too soft: “Past the elastic limit under standing load. That spring is now a bent coat hanger.” · Pass: “Steady picture. Walk on.” No multiple choice.

### 3.5 PATCH NOTES · 3.5.3

```
v3.5.5 — HOOKE: THE ANAGRAM (1676 → 1678)
  NEW FEATURE   ceiiinosssttuv → ut tensio, sic vis. Stretch ∝ force.
  KNOWN BUG     Only up to the elastic limit.
  SIDE EFFECT   Priority feud with Newton over the inverse-square law.
v3.5.6 — SPRINGS KEEP TIME
  NEW FEATURE   T = 2π√(m/k). Amplitude does not matter; mass does.
  LEDGER        Avi 8 (bigger swing, longer bounce?). Vera 0.
  INSTALLED     SPRING TUNER Mk I.
  NEXT          3.5.4: spin and balance.
```

### 3.6 LAB ARCHIVE records

- **RIVALRY FILE — “Hooke v. Newton”** (callback to III.5): the inverse-square priority quarrel. 2 panels.
- **FIELD NOTE — “The balance spring”.** Hooke’s spring-regulated watches and the priority row with Huygens. 1 panel.

---
## 4. Lesson 3.5.4 · Spin and balance: Euler’s rigid body

**Header.** Holo-file 3.5.4 · SPIN. Story heading: *A lever grows up, a wheel that refuses to tip, and a turn in mid-air*. Picker hook: *In free fall the suit must turn to face a hatch with nothing to push on. Torque twists a locked hatch. Euler explains spin.*

| Item | Content |
|---|---|
| Suit sub-part | REACTION WHEEL Mk I (waist reaction wheel for mid-air turns); completes GYROS & SUSPENSION |
| Concepts | Torque τ = r F (lever arm); moment of inertia I; τ = Iα; rotational KE = ½Iω²; angular momentum L = Iω and its conservation; gyroscopic steadiness (the Mk I from III.3) |
| Ladder | Closes gap 4. AP 1 / AP C rotation; IB A.4 (HL). |
| Bridge | I.2 lever (“turning effect”) becomes full rotation; III.3 gyro stabilizer callback. Hands off to IV.1: where does lost energy go? |
| Story | Leonhard Euler set out the mechanics of rotating rigid bodies (*Theoria motus corporum rigidorum*, 1765), including equations for a spinning top. Gyroscope history: Bohnenberger (1817); Foucault names the gyroscope (1852). |
| Hook line | VERA: “Push harder, or push further out. Pick one.” |

### 4.1 STORY (9 panels) — `chapters/ch10/f4/story.js`

**Panel 1 · lab, free fall rig** — *The suit hangs in a harness rig in mid-air, slowly drifting, facing the wrong way from a hatch mock-up; Avi floats beside it on a safety line; Vera watches from the floor.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: LAB STATUS: SUIT IN FREE FALL RIG. FACING: WRONG WAY. NOTHING TO PUSH ON.
- A: I need to turn around. There’s no floor, no wall, nothing.
- V: Chapter III gave you thrusters. Spinning a wheel inside the suit can turn you too. To see why, we need to talk about twist.
- A: Twist. Like a jar lid.

**Panel 2 · lab callback** — *A cyan hologram of the Chapter I lever: a bar on a fulcrum with a long arm and a short arm; Avi points at the long arm; Vera holds the tablet.* Refs: lab set + both canonical Avi refs.
- V: Remember Archimedes’ lever? Push further from the pivot and the same push turns harder.
- A: Give me a long enough lever…
- V: …and a place to stand. The turning effect has a name now: torque. Force times lever arm.
- A: Push harder, or push further out.
- V: Pick one. Or both.

**Panel 3 · historical** — *St Petersburg or Berlin, 1760s: Leonhard Euler, an 18th-century mathematician, one eye clouded, at a desk covered with diagrams of spinning tops and wheels.* Historical-only sheet.
- N: 1765. LEONHARD EULER: THE MECHANICS OF RIGID BODIES.
- V: Euler wrote down how solid bodies spin: tops, wheels, planets. He kept working even after losing most of his sight.
- A: He did spin maths nearly blind?
- V: In his head, with assistants writing it down. He wrote more than almost anyone.

**Panel 4 · lab** — *Two cyan hologram wheels of the same mass: one with its mass near the rim, one with its mass near the axle; a push arrow on each; the rim-heavy one turns more slowly; Avi compares them; Vera points.* Refs: lab set + both canonical Avi refs.
- V: For spinning, mass isn’t the whole story. Mass far from the axle resists a change of spin more than mass near it. That spread of mass is the moment of inertia.
- A: So a heavy rim is hard to start and hard to stop.
- V: Exactly. Same torque, bigger inertia, slower spin-up.

**Panel 5 · historical** — *A 19th-century demonstration gyroscope: a brass wheel in gimbal rings on a stand, spinning and holding its tilted axis; a frock-coated demonstrator watches.* Historical-only sheet.
- N: 1817. BOHNENBERGER’S SPINNING DEVICE. 1852. FOUCAULT NAMES THE GYROSCOPE.
- V: A fast-spinning wheel holds its axis stubbornly. Foucault used one to show the Earth turning, and gave it the name gyroscope.
- A: Our III.3 gyro stabilizer.
- V: The same trick. The back-pack wheel keeps the suit from tipping. It doesn’t turn you on purpose. That’s the next part.

**Panel 6 · Spaceport Ferrum** — *Torque strains at a locked hatch wheel, gripping close to the centre; the wheel does not move; Vera, inset on a lab screen, raises an eyebrow.* Suit not needed.
- N: SPACEPORT FERRUM. TORQUE VERSUS A LOCKED HATCH.
- V: He’s strong, but he’s pushing near the middle.
- A: Grab the rim, Torque!
- V: Push harder, or push further out. Pick one.

**Panel 7 · lab** — *The lab bench: a brass flywheel on low-friction bearings with a torque arm and hanging masses; a rotary encoder readout; beside it a gimbal-mounted gyroscope wheel and a small turntable with sliding masses; Avi winds the gyro.* Refs: lab set + both canonical Avi refs.
- A: Gyro and Flywheel Bench. Torque it, time the spin-up, then tilt the gyro.
- V: And pull the sliding masses inward on the turntable. Watch it speed up. Nothing pushed it faster.
- A: Skater pulling her arms in.
- V: Spin is conserved when nothing twists it.

**Panel 8 · lab** — *Inside a cutaway of the suit’s waist band, a heavy silver reaction wheel spins one way while the suit turns the other way to face the hatch; cyan arrows show the opposite spins; Avi watches on a monitor.* Refs: lab set + both canonical Avi refs; suit smooth, blank red chest plate.
- N: REACTION WHEEL Mk I: READY TO INSTALL.
- V: Spin the wheel one way, and the suit turns the other way. The total spin stays zero.
- A: No pushing on anything. Just sharing the spin.
- V: Stop the wheel, and the suit stops turning. Point and hold.

**Panel 9 · lab finale** — *The suit stands complete in its bay: spring-stack legs, spring cartridges, gyro ring at the waist glowing cyan; Avi stands beside it; Vera, tablet lowered, gives a rare small smile.* Refs: lab set + both canonical Avi refs.
- N: GYROS & SUSPENSION: ONLINE.
- A: Lands soft, banks clean, bounces in tune, turns in mid-air.
- V: Ledger check?
- A: Avi eight. Vera zero.
- V: You’re smiling.
- A: You’re smiling.
- V: Next: heat. Those dents had to go somewhere.

### 4.2 TOY · Gyro & Flywheel Bench (`toys.js`, root `#gyro-root`)

**Lead.** *A brass flywheel with a torque arm and hanging masses, a gimbal gyroscope and a turntable with sliding masses. Apply a twist, time the spin-up, tilt the gyro, and pull masses inward.*

**Look.** Dark navy bench; brass flywheel with engraved rim on low-friction bearings; cord wound on a drum to a hanging brass mass over a pulley; lever-arm slider along the torque arm; monospace rotary-encoder readout (rad/s); gimbal-mounted gyroscope wheel with a tilt handle; small turntable with two sliding brass masses. Cyan buttons, amber mission tabs.

**Layout.** Landscape: three stations switched by tabs FLYWHEEL · GYRO · TURNTABLE (one visible at a time to avoid crowding); controls per station at most 4. Portrait: station on top, readouts below.

**Physics.** Flywheel: τ = r F = r m g; α = τ/I; ω after time t: ω = αt from rest. Default flywheel I = 0.050 kg·m²; hanging mass 0.200 kg, arm r = 0.040 m → τ = 0.0785 N·m → α = 1.57 rad/s². Gyro: spun by a crank drag; tilting the gimbal makes the axis swing sideways (precession), shown by a cyan axis trace. Turntable: I ω constant; sliding masses from 0.25 m to 0.10 m raises ω.

**Missions.**
- **M1 “Torque budget”.** Reach a target spin (e.g. 10 rad/s in 6 s) with a torque budget: hanging mass × arm limited. Choose mass and arm. Pass within ±5%.
- **M2 “Hidden flywheel”.** The flywheel’s inertia is hidden (0.02–0.12 kg·m²). Apply a known torque, measure ω after a set time: I = τ t / ω. Type I with unit (kg·m²). Pass ±5%.
- **M3 “Gyro balance”.** Keep a tilting platform level for 10 s using the gyro: spin it up and steer its tilt. Platform drift grows if the gyro slows. Pass if tilt stays within ±3°.
- **Turntable demo.** Pull masses in: readout shows ω rising while L stays level. Required once.
- **OVERDRIVE (chains 3.5.1–3.5.3).** A jump-and-land run: energy on landing, spring bounce, banking on a curved ramp.

**Win:** M1 + M2 + M3 + turntable demo. Stars: 1 + (M1 within budget on first try) + (M3 with gyro still fast at the end).

**Vera lines.** Start: “Same push, further out: more twist. That’s the lever, grown up.” · M2: “Known twist, measured spin-up. The inertia is what’s left.” · Turntable: “Nobody pushed it faster. The masses moved in, and the spin sped up.” · Win: “Spin is stubborn. Use that.”

**Hook.** `window.PW_GYRO={station:()=>s,setMass(g),setArm(m),release(),omega:()=>w,spinGyro(v),tilt(a),slide(r),stars:()=>s}`.

**Drummer’s tie-in.** Twirl a drumstick holding it near the end: it resists turning more than when held at its middle.

**Check against the bar.** iPad: station tabs, sliders, one crank drag, one tilt handle. Look: brass flywheel, encoder, gimbals. Teaches: torque and spin-up, gyroscopic steadiness, conservation of spin. Not a duplicate of I.2 (lever balance, not spin-up).

### 4.3 SOURCE CODE cards (4)

| id | kind | Title | LITE | DEEP CODE | Pop-ups |
|---|---|---|---|---|---|
| `torque` | law | Torque: the turning effect | τ = r F (force at right angles) | τ = r × F | vectors |
| `inertia` | law | Moment of inertia and τ = Iα | τ = Iα | τ = Iα from summing r × F over the body; I = ∫ r² dm | none |
| `rotke` | prop | Rotational kinetic energy: ½Iω² | KE = ½Iω² | Same in LITE and DEEP CODE (sum of ½mv² over the parts) | none |
| `angmom` | law | Angular momentum and its conservation | L = Iω; L constant with no outside torque | τ = dL/dt | vectors |

- **Torque.** plain: *A twist. The same force twists harder when it acts further from the pivot, or more squarely.* eq `τ = r F`. ex: *0.200 kg hanging at 0.040 m: τ = 0.040 × 1.96 = 0.0785 N·m.* who: from Archimedes’ lever (Chapter I); named later. limits: r is the lever arm perpendicular to the force. DEEP: `τ = r × F`.
- **Moment of inertia.** plain: *How hard a body is to spin up. Mass far from the axle counts more.* eq `τ = I α`. ex: *τ = 0.0785 N·m, I = 0.050 kg·m²: α = 1.57 rad/s².* who: Euler, 1765. limits: Fixed axis, rigid body. DEEP: `I = ∫ r² dm`.
- **Rotational kinetic energy.** plain: *A spinning thing carries energy, like a moving thing does.* eq `KE = ½ I ω²`. ex: *I = 0.050, ω = 10 rad/s: KE = 2.5 J.* who: 19th-century energy bookkeeping. limits: Rigid body.
- **Angular momentum.** plain: *Spin stays the same unless an outside twist changes it. Pull mass inward and the spin speeds up.* eq `L = I ω`. ex: *Reaction wheel spins one way, suit turns the other; total stays zero.* who: Euler; Kepler’s equal areas are the same law in disguise (II.1 DEEP CODE). limits: No outside torque. DEEP: `τ = dL/dt`, fullNote: *A twist changes the spin; if the twist is sideways to the spin, it changes the spin’s direction instead: the gyro’s slow turn and the Earth’s wobble.*

### 4.4 FIELD TEST · Mid-Air Turn (CASE FILE / FORECAST)

**Scenario.** *Free-fall case file. The suit drifts facing 60° away from a hatch. Only the waist reaction wheel can turn it. Read the wheel’s spin log, find the suit’s unknown inertia from an earlier log entry, forecast the wheel spin that turns the suit to face the hatch in 4.0 s, then run it.*

**One level up.** Spin is shared between wheel and suit; the suit’s inertia is not given and must be found from a log entry (wheel at 200 rad/s turned the suit at 0.50 rad/s → I_s = I_w × 200 / 0.50). I_w = 0.020 kg·m² → I_s = 8.0 kg·m².

**Physics.** Needed suit turn rate 60°/4.0 s = 15°/s = 0.262 rad/s. Wheel spin ω_w = I_s ω_s / I_w = 8.0 × 0.262 / 0.020 = 104.7 rad/s. Then brake the wheel to stop the turn.

**Interaction.** Wheel-spin slider 0–300 rad/s; RUN; attitude dial; log viewer with the earlier entry.

**Grading.** ★ suit inertia found within ±5% · ★ forecast wheel spin within ±5% · ★ suit ends facing the hatch within ±3° and stops there.

**Lines.** VERA start: “The log is a case file. Read the earlier entry before you touch the slider.” · Overshoot: “Too much wheel. You turned past the hatch and kept going.” · Pass: “Turned on nothing. Euler would file that.” No multiple choice.

### 4.5 PATCH NOTES · 3.5.4

```
v3.5.7 — EULER: RIGID BODIES (1765)
  NEW FEATURE   Torque, moment of inertia, τ = Iα.
v3.5.8 — GYROSCOPES (1817, 1852)
  NEW FEATURE   A fast wheel holds its axis. Foucault names it.
  KEPT          III.3 GYRO STABILIZER Mk I.
v3.5.9 — SPIN IS CONSERVED
  NEW FEATURE   L = Iω constant without outside torque. Reaction wheels turn spacecraft.
  LEDGER        Avi 8. Vera 0.
  INSTALLED     REACTION WHEEL Mk I. GYROS & SUSPENSION: COMPLETE.
v3.5.10 — CHAPTER 3.5 CLOSE
  NEXT          IV.1: heat. Those dents had to go somewhere.
```
(v3.5.11 reserved for the chapter checkride note.)

### 4.6 LAB ARCHIVE records

- **FIELD NOTE — “Euler, writing in the dark”.** His productivity after losing his sight. 1 panel.
- **HOLO-RECORD — “Wheels that turn spacecraft”.** Reaction wheels and control-moment gyros on satellites and the space station. 2 panels.
- **DELETED SCENE — “The falling cat”.** A cat turns over in mid-air with no outside twist, by changing its shape. 1 panel.

Link: 3.5.4 “NEXT” → IV.1.

---
## 5. Chapter 3.5 VERA ASKS checkride · per-tier question PLAN (for Alex’s approval)

**Status: PLAN ONLY.** Per the standing rule, no full question content is written until Alex approves this plan. Stamp: `part:'Gyros & Suspension'`. Folder `chapters/ch10/vera-data.js`, `ch:10`.

### 5.1 Structure (v30/v32, config unchanged)

| Tier | Label | Pool | Per run | Pass | Opens |
|---|---|---|---|---|---|
| Preflight Check | launch pad, no g shown | 4 conceptual items (P1–P4), VERA ARGUES BACK | 4 | 75% of drawn, rounded to nearest half | chapter done |
| Moon | 0.17 g | 8 (M1–M8) | 5 | 4 | chapter done |
| Mars | 0.38 g | 6 (R1–R6) | 4 | 3 | Moon cleared |
| Earth | 1.00 g | 5 (E1–E5) | 3 | 2 | Mars cleared; certifies FLIGHT CERTIFIED |
| Jupiter | 2.53 g, CLOAKED / CLASSIFIED (locked) | 4 banked numeric items (J1–J4) | 3 | 2 | locked for now |

**Rules applied to every item.** Concepts, connections and application, never memorisation or plug-and-chug. Gravity in decimals of g. The units stem stays on the checkride home; every numeric answer needs a unit (direction where it matters). No scratch pad, no timer, no calculus. Numbers randomised within stated ranges. Every format appears at least once; PLAN THE FLIGHT at least twice; MC only twice, each with the four traps (close but no cigar · true but irrelevant · special case or hidden assumption · goofy / Vera-dismissive) and the “which assumption makes your answer true” follow-up. Fenwick “Fen” Pell appears in every FIND THE BUG. Harder tiers mostly combine Chapters I–III with 3.5. No outside-the-book tags: values not on a card are simply given in the stem. `heavy:1` marks heavier mid-high-school math (kept in source, hidden from the student UI, shown in Alex’s review copy). Home line (draft): “I’m the examiner. You’re the pilot, allegedly. Chapter 3.5: energy, circles, springs and spin, plus anything from Chapters I to III I feel like. Pick a planet.”

**Deck scope note.** The PICK YOUR TOOLS deck shows cards of chapters 1 to N. With internal ID 10 the deck logic must include Chapter 3.5 cards after Chapter III and before IV; flagged for the build.

### 5.2 Preflight Check (conceptual, no numbers) — 4 items

| id | Title | Concept tested | Cross-chapter link | Input |
|---|---|---|---|---|
| P1 | Straight off the circle | A released whirling bung flies along the tangent, not outward; the “outward force” is felt only in the turning frame | III.1 first law | VERA ARGUES BACK: Vera claims the bung flies straight outward. Correct: concede (it goes along the tangent). Dodge offered: “the cord was fraying anyway.” |
| P2 | Twice the speed, twice the dent? | Kinetic energy grows with v²; momentum grows with v | III.1 recoil/momentum | VERA ARGUES BACK: Vera claims doubling speed doubles the dent because momentum doubles. Correct: concede; dent follows energy. |
| P3 | The spring clock on the Moon | Spring period ignores amplitude and g; it depends on m and k (unlike the pendulum, which ignores m but needs g) | II.2 pendulum | VERA ARGUES BACK: split verdict — same period on the Moon and for any (small) pull, but not for any mass. |
| P4 | Turning on nothing | A reaction wheel turns the suit in free fall; total angular momentum stays zero | III.1 third law / recoil | VERA ARGUES BACK: Vera claims nothing can turn without pushing on something outside. Correct: concede; internal wheel shares spin. |

### 5.3 Moon (0.17 g) — 8 items, draw 5, pass 4

| id | Title | Concept | Link | Input | heavy |
|---|---|---|---|---|---|
| M1 | Dent report | Dent depth follows drop height (energy), find energy of a landing | 3.5.1 | PICK YOUR TOOLS (pegrav, ke) → numeric, J | |
| M2 | Where does it fly? | Tangent release | 3.5.2, III.1 | COMMIT, THEN SEE (new sim `tangent`: bung whirls, cord cuts, trail shown) → direction pick | |
| M3 | Fen’s lap timer | Fen uses diameter instead of radius, or T instead of f, in v = 2πr/T | 3.5.2 | FIND THE BUG → numeric, m/s | |
| M4 | Torque’s hatch | Torque from lever arm: longer arm, same force | 3.5.4, I.2 lever | PICK YOUR TOOLS (torque, lever) → numeric, N·m | |
| M5 | Spring slope | Read k from a load–extension pair; watch the elastic limit | 3.5.3 | PICK YOUR TOOLS (hooke) → numeric, N/m | |
| M6 | Four times the height | Height ×4 → speed ×2 → energy ×4 | 3.5.1, II.2 falling | PLAN THE FLIGHT (steps: height → speed → energy; decoys: speed ×4, energy ×2) → numeric, J | |
| M7 | Bigger pull, same bounce? | Period independent of amplitude | 3.5.3 | MC (rare) + assumption follow-up | |
| M8 | Fen weighs the crate with a spring | Fen uses pendulum thinking (mass doesn’t matter) for a spring | 3.5.3, II.2 | FIND THE BUG → numeric, kg | |

**M7 traps.** Correct: same period; a bigger pull makes a bigger swing but a proportionally faster motion. Close but no cigar: longer, because it travels further. True but irrelevant: the spring is within its elastic limit. Special case/assumption: longer only if the mass is heavier. Goofy: “Shorter. Springs get nervous when stretched.” Follow-up: “Within the elastic limit, the pull back grows in proportion to the stretch.”

### 5.4 Mars (0.38 g) — 6 items, draw 4, pass 3

| id | Title | Concept | Link | Input | heavy |
|---|---|---|---|---|---|
| R1 | Landing on Mars | Drop energy mgh at 0.38 g absorbed by spring ½kx²: find compression | 3.5.1, II.2 | PICK YOUR TOOLS (pegrav, springpe) → numeric, m | |
| R2 | Banked rover on Mars | Banking tan θ = v²/(rg) at 0.38 g | 3.5.2 | PLAN THE FLIGHT (g from 0.38 g → inward part → speed; decoys: 1.00 g, whole weight) → numeric, m/s | heavy:1 (trig ratio) |
| R3 | Recoil, then dent | III.1 spring recoil sets speeds by momentum; then each block’s energy makes a clay dent | III.1 + 3.5.1 | COMMIT, THEN SEE (reuse `glide`/recoil-style sim) → numeric, mm | |
| R4 | Fen’s mystery flywheel | Fen divides torque by mass instead of using I = τ/α | 3.5.4 | FIND THE BUG → numeric, kg·m² | |
| R5 | Loaded suit bounce | Retune spring for heavier load: T ∝ √m | 3.5.3 | PICK YOUR TOOLS (shm) → numeric, s | |
| R6 | Why does the dent grow fourfold? | Reasoning about v² | 3.5.1 | MC (rare) + assumption follow-up | |

**R6 traps.** Correct: twice the speed means four times the kinetic energy, and the dent depth measures the energy absorbed. Close but no cigar: four times, because the ball falls four times as long. True but irrelevant: brass is denser than clay. Special case/assumption: four times only if the ball is twice as heavy. Goofy: “Four times, because clay is dramatic.” Follow-up: “The clay resists with roughly the same force all the way down, so depth is proportional to energy.”

Cross-chapter mix: R1, R2, R3, R5 link to Chapters I–III (4 of 6).

### 5.5 Earth (1.00 g) — 5 items, draw 3, pass 2

| id | Title | Concept | Link | Input | Earth path | heavy |
|---|---|---|---|---|---|---|
| E1 | Loop-the-loop | Minimum start height for a loop: energy conservation plus centripetal requirement at the top (v² = rg) | 3.5.1 + 3.5.2, II.2 | PLAN THE FLIGHT → numeric, m | BUILT STEP: introduce the top of the loop as the critical point, where the track’s push can fall to zero | |
| E2 | Two springs, one hidden mass | Two springs, periods T₁ and T₂; find the mass ratio without knowing either k? Use ratio of periods squared when k is shared, or find k from a load line first | 3.5.3, I.2 | PICK YOUR TOOLS → numeric | Introduce a reference: divide the two period laws so the unknown cancels | |
| E3 | Fen’s reaction wheel | Fen adds the spins instead of balancing them; find suit turn | 3.5.4, III.1 | FIND THE BUG → numeric, °/s | Combination: conservation of angular momentum plus ratio of inertias | |
| E4 | Mister Slick’s frictionless landing ramp | Suit slides down a ramp and compresses a spring at the bottom; find compression; limits: friction, elastic limit | 3.5.1 + 3.5.3, II.1 slope | COMMIT, THEN SEE (new sim `rampspring`) → numeric, m → limits follow-up | Iteration: height → energy → spring compression over steps | heavy:1 (square root of a non-perfect square possible; choose ranges for clean roots) |
| E5 | The Moon as a whirling stone | From the Moon’s orbital radius and period, compute centripetal acceleration and compare with the III.2 value | 3.5.2 + III.2 | PICK YOUR TOOLS (centrip, moontest) → numeric, cm/s² | Combination across chapters; limits: circular-orbit assumption | heavy:1 (powers of ten) |

Cross-chapter mix: all 5 link to Chapters I–III.

### 5.6 Jupiter (2.53 g, CLOAKED / locked) — 4 banked numeric items for the future

| id | Title | Limit-of-the-law concept | Input |
|---|---|---|---|
| J1 | Past the elastic limit | Hooke’s law and ½kx² fail once the spring is overstretched; energy goes into permanent bending | numeric, J |
| J2 | Dent into heat | Mechanical energy “lost” in the clay becomes heat; link forward to IV.2 | numeric, J |
| J3 | Fast spin, wobbly gyro | At very high spin the rigid-body model meets flexing and friction losses | numeric |
| J4 | Loop with friction | Energy loss changes the minimum loop height | numeric, m |

### 5.7 Balance check

- Formats across Moon–Earth: PICK YOUR TOOLS 7, FIND THE BUG 4, PLAN THE FLIGHT 3, COMMIT THEN SEE 3, MC 2. Preflight: ARGUES 4.
- Fen items: M3, M8, R4, E3.
- heavy:1: R2, E4, E5 (Alex to confirm or ask for gentler variants).
- Every numeric item states its unit.

---

## 6. Counts

| Item | Count |
|---|---|
| Story panels | 8 + 8 + 8 + 9 = **33** |
| SOURCE CODE cards | 3.5.1: 6 law/prop + 1 DEPRECATED · 3.5.2: 4 · 3.5.3: 3 (+ link to `springpe`) · 3.5.4: 4 = **18** (17 law/prop + 1 DEPRECATED). Cards with a deeper DEEP CODE form: work, ke, pegrav, springpe, mechcons, power, centrip, centripf, shm, torque, inertia, angmom (12); “Same in LITE and DEEP CODE”: periodfreq, banking, hooke, shmenergy, rotke, descartes-mv (6). |
| Toys / Field Tests | 4 / 4 |
| Lab Archive records | 10 |
| VERA ASKS planned items | 4 + 8 + 6 + 5 + 4 banked = **27** |

## 7. Notes and questions for Alex before build

1. **Ledger continuity.** 3.5 adds Ledger points (proposed Avi 7 in 3.5.2, Avi 8 in 3.5.3). Live Chapter IV enters at Avi 6, so its Ledger lines would shift by +2 once 3.5 sits before it. OK to renumber later chapters’ Ledger lines, or keep 3.5’s Ledger entries unnumbered?
2. **Gyro continuity.** III.3 already installs GYRO STABILIZER Mk I in the back pack. 3.5.4 treats it as fitted and adds the waist REACTION WHEEL Mk I. OK?
3. **Suit zone.** Waist band is still only the work plan v4 suggestion; scripts assume it.
4. **Patch numbers.** v3.5.0–v3.5.11 proposed.
5. **Checkride plan (section 5)** needs Alex’s approval before any question content is written. Also confirm the three `heavy:1` flags.
6. **Removal of the old outside-the-book tags in the live app** is logged for the next rebuild; the Lab Archive has one record typed with the old outside-the-book label, which will need a neutral type name.
7. Facts to double-check at build: ’s Gravesande’s clay-drop date (1722), du Châtelet’s *Institutions de physique* (1740), Huygens’s centrifugal-force work (around 1659; printed 1673; full treatise 1703), Hooke’s anagram (1676/1678), Euler (1765), Bohnenberger (1817), Foucault (1852).

*End of script pack v1. Local only; nothing pushed or published.*
