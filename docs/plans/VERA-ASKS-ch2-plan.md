# VERA ASKS · Chapter II — Question plan

**STATUS: APPROVED by the owner, 2026-12-11 10:29 PM ET (t12u), with these changes, all built in v19 (`chapters/ch2/vera-data.js`):**
- **C2E4 swapped** to the Chapter I crown-alloy reserve item (helper variable V_g and its complement V − V_g; gold mass in g; limits follow-up). The degenerate-ellipse fall into the Sun is retired to the reserve pool.
- **C2M8 is FIND THE BUG only:** tap Fen's line, pick why (multiplied instead of dividing, so sin θ₂ > 1, impossible). No inverse-sine numeric part.
- **Keep the later-chapter distractor cards** in the PICK YOUR TOOLS deck (engine default).
- **Trig and numerical ellipse maths kept light** everywhere (rise ÷ length ratios only; no inverse trig; C2R4 gives the cube roots it needs).
- Earth items need not all be BUILT STEPs: combining two concepts or iterating a law for a couple of steps also qualifies (authoring guide §5.3).
- Owner note: balance is a tad heavy on numbers vs concept testing; fine for now; tune after the guinea-pig playtest.


Planning only. No full prompts, no `vera-data.js`, no `vera.html`, no code. Format copied from `VERA-ASKS-ch3-plan.md`. Rules from `docs/VERA-ASKS-AUTHORING.md`.

Chapter I gets no checkride (owner t9u: too thin). **Chapter II is the first checkride and tests Chapters I + II** (Chapter I = Pythagoras, Archimedes, Ptolemy; Chapter II = Kepler, Stevinus, Galileo). **Nothing from Chapter III or later is used** (no F = ma, no inverse-square gravity, no pressure, no recoil, no polarisation). Suit part for the stamp: **Targeting & Trajectory** (`part:'Targeting & Trajectory'`, left arm; the four lesson parts are Orbit Tracker, Fall Sensor, Ballistic Computer, Star Scope).

## House rules (owner-approved, same as Chapter III)
- Gravity always in decimals of g: Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g (never fractions). Where an item needs g it says e.g. "0.17 g, so g = 1.67 m/s²".
- Stem on every checkride: "Give units with every answer. A number without units is not an answer." Every numeric item below states its answer unit (and direction where it matters).
- No scratch pad, no timer, no calculus. Flashes and shakes fine. Jupiter is **CLOAKED** until a perfect Earth run.
- Pass (unchanged config): Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3; half credit after a hint.
- World: Spaceport Ferrum (harbour, lab, rescue drills); Mister Slick (ice), Torque (muscle, vehicles), The Glare (light cannons). Original names only; no brands. Fenwick "Fen" Pell is the lab-coat intern in every FIND THE BUG.
- Weight is given in newtons wherever a Chapter II law needs it (weight = mass × g is Chapter III). Only buoyancy (Ch I, which carries g in its own formula) is allowed to build a weight from a density.
- Chapter tags: I, II. Anything beyond Gamow's Chapters I–II is marked **BONUS, NOT IN THE BOOK** (items E4, J2, J4 carry a BONUS part).
- Deck for PICK YOUR TOOLS: the 22 Chapter I + II cards (ids below). Verified in `sourcecode-data.js`.

## Verified SOURCE CODE cards (ch 1 and ch 2, 22 cards)
- **Ch I:** `pitch` (f ∝ 1/L), `intervals` (octave 1:2, fifth 2:3, fourth 3:4), `atoms`, `lever` (F₁d₁ = F₂d₂), `pulley` (F = W/n, s = n·h), `aristotle-motion` (dep, v ∝ F), `density` (ρ = m/V), `buoyancy` (F_b = ρ_fluid·V·g), `reflection` (θi = θr, from the normal), `refraction` (sin θ₁ / sin θ₂ = n ≈ 1.33).
- **Ch II:** `kepler1` (r₁ + r₂ = 2a), `kepler2` (equal areas in equal times), `kepler3` (T²/a³ same for every planet), `slope` (F = W sin θ = W·h/ℓ), `freefall` (d = ½gt², v = gt), `fall-alike`, `aristotle-fall` (dep, v ∝ W), `pendulum` (same time for any swing and weight), `projectile` (x = vₓt, y = ½gt²), `relativity` (Galileo's ship), `jupiter-moons`, `venus-phases`.

## Liftoff on Moon, 0.17 g (8, draw 5)

- **C2M1 · PICK YOUR TOOLS** — Slick's ice-gun knocks a wrench off a 20 m gantry on the Moon (0.17 g, g = 1.67 m/s²): how long until it hits? Tag: Ch II.
  - Cards: `freefall` [II] (decoys: `fall-alike`, `aristotle-fall`)
  - Answer: time, **s**.
  - Insight / step: Distance grows with time squared, so time comes from the distance and the planet's g; the wrench's weight is irrelevant.
  - Trap / limit: Using 1.00 g; d = g·t²; dividing distance by a speed.
- **C2M2 · PICK YOUR TOOLS** — Rescue winch: a 250 N (on the Moon) crate; Avram can pull at most 70 N: how much rope does he haul to lift it 1.5 m? Tag: Ch I.
  - Cards: `pulley` [I] (decoy: `lever`)
  - Answer: rope length, **m**.
  - Insight / step: Smallest whole number of strands first (250 ÷ 70 → 4), then rope = strands × lift (6 m): the pulley law applied in two steps, "no free lunch".
  - Trap / limit: 3.57 strands left as a fraction; forgetting the rope cost (answering 1.5 m).
- **C2M3 · MULTIPLE CHOICE** — Slick's gadget drops an anvil and a wrench together from the same height in the airless lab on the Moon: which lands first? Tag: Ch II (Aristotle's rule is the dep card).
  - Cards: `fall-alike` [II], `aristotle-fall` [II]
  - Insight / step: Together: without air every body falls at the same rate, whatever its weight.
  - The four traps:
    1. Close but no cigar: "The anvil, but only by a hair: heavier things do fall slightly faster." (a watered-down Aristotle; the difference is exactly zero).
    2. True but irrelevant: "The Moon's gravity is only 0.17 g, so both fall slowly." (true, silent on which lands first).
    3. Special case passed off as general: "The anvil: everyone knows a stone beats a feather." (true only when air drag matters).
    4. Goofy / Vera-dismissive: "The wrench. Anvils are scared of heights." (Vera: "Noted for your file.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: no air (or other drag) favours one of them. Decoys: they have the same weight; they start from less than 10 m.
- **C2M4 · FIND THE BUG** — Fen fits a heavier bob to the Spaceport Ferrum clock-tower pendulum to slow its ticks; the tower now rings the wrong hours. Tag: Ch II.
  - Cards: `pendulum` [II], `aristotle-fall` [II]
  - Insight / step: Exactly one wrong line: "a heavy bob drags harder, so it swings slower". Weight does not change the time of a swing; only the string length does.
  - Trap / limit: Aristotle's "heavier is faster/slower"; why-choices: weight matters, swing size matters (a plausible misreading), only length matters (correct). No numeric part (the book gives no formula for the time).
- **C2M5 · PLAN THE FLIGHT** — Torque's drone, 40 m up and flying level at 6 m/s over the Moon dock (0.17 g), drops a relief package: order the steps to find how far ahead of the release point it lands. Tag: Ch II.
  - Cards: `projectile` [II], `freefall` [II]
  - Answer: distance, **m** (direction: ahead of the release point; picker ahead / behind).
  - Insight / step: Two independent motions: fall time from the height first (0.17 g, 6.9 s), then sideways distance = speed × time (41.6 m). Real steps 3; decoys 2.
  - Trap / limit: Decoys: "use 1.00 g"; "time = height ÷ speed"; "package lands directly below the release point".
- **C2M6 · COMMIT, THEN SEE** — Water-clock ramp in the Moon lab (drip every 0.5 s): the ball covers 4 cm by the first drip; where is it at the fifth? Tag: Ch II.
  - Cards: `freefall` [II], `slope` [II]
  - Prediction options: equal steps (5 × 4 cm); "grows like 1, 3, 5, 7" without totalling; 25 × 4 cm (correct, 1, 4, 9, 16, 25).
  - Answer: distance, **cm** (direction: down the ramp).
  - Insight / step: Total distance grows with the square of the number of drips (Galileo's 1 : 3 : 5 : 7 between drips).
  - Trap / limit: Linear growth (the Aristotle-style guess that steady speed is natural).
  - **New sim: `drips`** (see mini-sims).
- **C2M7 · PICK YOUR TOOLS** — Tycho's old comet log: closest to the Sun 0.4 AU, farthest 5.6 AU. How far apart are the Sun and the orbit's empty focus? Tag: Ch II.
  - Cards: `kepler1` [II] (decoys: `kepler2`, `kepler3`)
  - Answer: distance, **AU**.
  - Insight / step: The two extreme points sit at the ends of the long axis: 0.4 + 5.6 = 6.0 = 2a, so a = 3.0 AU; the empty focus is as far from the far end as the Sun is from the near end: 6.0 − 0.8 = **5.2 AU**.
  - Trap / limit: Answering a (3.0 AU) or the difference of the distances; placing the empty focus at the centre.
- **C2M8 · FIND THE BUG** — Fen aims the Glare's captured beam into the harbour: sin θ₁ = 0.80 in air, "so sin θ₂ = 0.80 × 1.33 = 1.06". The beam is lost; the target tank stays dark. Tag: Ch I.
  - Cards: `refraction` [I] (decoy: `reflection`)
  - **(APPROVED CHANGE, t12u) No numeric part:** tap the faulty line, then pick why. No inverse sine.
  - Insight / step: Fen multiplied where he should divide: sin θ₂ = sin θ₁ ÷ 1.33 = 0.60. A sine above 1 is impossible, so the bug is detectable. Light entering water bends toward the normal.
  - Trap / limit: Multiplying by n; (why-choices: sines are not angles, bends away from the normal, the ratio is for glass only).

## Liftoff on Mars, 0.38 g (6, draw 4)

- **C2R1 · PLAN THE FLIGHT** — A rover is released on a smooth ramp, 12 m long and rising 3 m, on Mars (0.38 g, g = 3.73 m/s²): order the steps to its sliding time. Tag: Ch II.
  - Cards: `slope` [II], `freefall` [II]
  - Answer: time, **s** (about 5.1 s).
  - Insight / step: Slope turns g into g × sin θ (rise ÷ length = 0.25), then the fall law run with that smaller acceleration: distance gives time. Chain, not a single formula.
  - Trap / limit: Decoys: whole 0.38 g (no sine); 1.00 g; "speed = distance ÷ time".
- **C2R2 · PICK YOUR TOOLS** — Torque's winch hauls a 1,200 N (on Mars) sled up a smooth ramp rising 3 m per 10 m of ramp through a 4-strand pulley block: what does Avram's hand pull? Tag: Ch I + II.
  - Cards: `slope` [II], `pulley` [I] (decoy: `lever`)
  - Answer: force, **N** (direction: along the ramp, up).
  - Insight / step: First the share of the weight that works along the slope (1,200 × 0.3 = 360 N), then the pulley splits it between the strands (÷ 4 = **90 N**).
  - Trap / limit: Whole weight (300 N after pulley); dividing by 4 twice; using cos.
- **C2R3 · FIND THE BUG** — Fen schedules the repair crew for a comet's closest pass: far out (2.0 AU) it moves at 8 km/s; he says it is "slower when close". The crew is late. Tag: Ch II.
  - Cards: `kepler2` [II]
  - Answer: speed at the closest point (0.5 AU), **km/s** (32 km/s).
  - Insight / step: Fen's line 3 is wrong ("a short line sweeps the same area with a short arc"). A short line needs a LONGER arc for the same area, so near the Sun it is fast; speed varies as 1 ÷ distance at the two ends of the orbit (thin wedge area ≈ ½ × distance × arc).
  - Trap / limit: Equal areas confused with equal arcs; right law, wrong direction. Lines 1, 2 and 4 right.
- **C2R4 · COMMIT, THEN SEE** — Pythagoras said the planets hum in ratios. Two moons: the outer one's lap takes 3 : 2 as long as the inner (a musical fifth, Ch I). The inner one orbits 60,000 km out: how far out is the outer? Tag: Ch I + II.
  - Cards: `kepler3` [II], `intervals` [I], `pitch` [I]
  - Prediction options: 1.5 × as far (distance in the same ratio as the periods); about 1.3 × as far (correct); 2.25 × as far.
  - Answer: distance from the planet, **km** (≈ 78,600 km; tier draws fifth, fourth, or octave: 4:3 → ×1.21, 3:2 → ×1.31, 2:1 → ×1.59).
  - Insight / step: Periods in a simple ratio do NOT mean distances in that ratio: Kepler 3 ties the period to the distance to the power 1.5, so distance ratio = (period ratio)^(2/3). The old "music of the spheres" fails the test.
  - Trap / limit: Pythagoras' ratio copied to the distance; squared instead of 2/3.
  - Sim: **reuse `orbit`** (k ≤ 1.6, inside its 2.3 radius cap, so no change).
- **C2R5 · PLAN THE FLIGHT** — Mister Slick's lever-arm launcher on Mars (0.38 g): arms 1 m and 4 m; the short end is driven down at 3 m/s; at release the long tip moves horizontally 5 m above the dock. Order the steps to find how far the buoy flies. Tag: Ch I + II.
  - Cards: `lever` [I], `projectile` [II], `freefall` [II]
  - Answer: distance, **m** (about 19.7 m; direction: away from the launcher).
  - Insight / step: Lever first: the long end covers 4 × the distance in the same time, so it moves 4 × as fast (12 m/s); then fall time from 5 m at 0.38 g (1.64 s); then sideways distance = speed × time.
  - Trap / limit: Decoys: divide by the lever ratio instead of multiplying; use 1.00 g; "range = speed × height".
- **C2R6 · MULTIPLE CHOICE** — Avram stands on a rover rolling smoothly in a straight line on Mars and tosses a wrench straight up: where does it come down? Tag: Ch I + II.
  - Cards: `relativity` [II], `aristotle-motion` [I]
  - Insight / step: In his hand: inside a smoothly moving vehicle everything happens as if it stood still; the wrench keeps the rover's sideways motion while it flies.
  - The four traps:
    1. Close but no cigar: "A little behind him: nothing keeps pushing the wrench along once it leaves his hand." (Aristotle-lite; sideways motion carries on by itself.)
    2. True but irrelevant: "On Mars (0.38 g) it stays up longer than on Earth." (true, silent on where it lands).
    3. Special case passed off as general: "In his hand, whatever the rover does: speeding up, braking or turning." (holds only for smooth, straight, steady motion).
    4. Goofy / Vera-dismissive: "In the hands of a Martian. Return policy unclear." (Vera: "Noted. Next.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the rover moves smoothly in a straight line at steady speed. Decoys: no air is needed; the wrench is light.

## Liftoff on Earth, 1.00 g (5, draw 3)

Every Earth item names its constructed step (`built`, shown as BUILT STEP) and ends with a limits follow-up.

- **C2E1 · PICK YOUR TOOLS (+ limits)** — Two sleds on opposite smooth faces of Torque's loading wedge, joined by a cable over the apex roller. The short face is 3 m long and holds a 300 N sled; the long face is 5 m. The second sled is attached through a 2-strand pulley block and the whole rig balances: how heavy is that second sled? The wedge's height is not given. Tag: Ch I + II.
  - Cards: `slope` [II], `pulley` [I]
  - Answer: weight, **N** (1,000 N).
  - BUILT STEP: Call the unknown height of the wedge h. It is the same for both faces, so it cancels: the cable pull from sled 1 is W₁·h/ℓ₁, and the pull that sled 2 needs is W₂·h/ℓ₂ ÷ 2 strands; set them equal. (An auxiliary quantity that is named, used, and cancels.)
  - Insight / step: Balance the pull in the cable on each side; each side's pull is its weight × h ÷ face length.
  - Trap / limit: Equal weights ("balanced means equal"); forgetting the 2 strands; using face length ratio the wrong way round. Limit: smooth faces and ideal pulleys (no friction); Stevinus's own "no perpetual motion" argument.
- **C2E2 · COMMIT, THEN SEE (+ limits)** — A Spaceport Ferrum shooting-range trick: Avram aims his dart gun straight at a can hanging 8 m up, 25 m away; the can is released the instant he fires. Hit or miss, and what is the least muzzle speed that still hits before the can reaches the ground (1.00 g)? Tag: Ch II.
  - Cards: `projectile` [II], `fall-alike` [II], `relativity` [II], `freefall` [II]
  - Prediction options: miss, the dart passes above (it drops from the line); miss, the dart passes below because the can falls too; hit, at any muzzle speed fast enough to arrive in time (correct).
  - Answer: speed, **m/s** (≈ 20.6 m/s).
  - BUILT STEP: Ride along with the can (the falling frame). Gravity pulls both equally, so for the dart the can stays right on the sight line and the dart flies straight at it: the time to reach it is distance along the sight line (26.25 m) ÷ muzzle speed; compare with the fall time of the can (1.28 s).
  - Insight / step: A free-fall frame deletes gravity from the problem (fall-alike + relativity).
  - Trap / limit: Aiming "where it will be"; aiming under; dividing the horizontal distance only. Limits follow-up: the hit needs no air drag, and the dart must reach the can's column before the can lands.
  - **New sim: `canshot`.**
- **C2E3 · COMMIT, THEN SEE (+ limits)** — The Glare's beam sweeps a ferry that is sailing smoothly at 12 m/s; a mirror strip runs along the deck. Avram, 3 m from the strip, must bounce it onto a sensor 9 m from the strip (along the strip the two are 20 m apart): where on the strip must the beam land? Tag: Ch I + II.
  - Cards: `reflection` [I], `relativity` [II] (decoys: `refraction`)
  - Prediction options: midway along the strip (10 m); nearer Avram's side (correct); nearer the sensor.
  - Answer: distance along the strip from the point opposite Avram, **m** (5 m).
  - BUILT STEP: Draw the sensor's mirror image behind the strip and aim along the straight line to it; where that line crosses the strip is the bounce point, and the equal angles come for free (symmetry construction, Heron's shortest-path idea).
  - Insight / step: Similar triangles with the image give 20 × 3 ÷ (3 + 9) = 5 m. The ferry's speed does not matter (Galileo's ship).
  - Trap / limit: Midway; adding the ferry's speed. Limits follow-up: needs a smooth flat mirror (rough surfaces scatter) and smooth, straight ferry motion.
  - **New sim: `mirror`.**
- **C2E4 · PICK YOUR TOOLS (+ limits)** — (APPROVED SWAP, t12u) The Spaceport Ferrum museum's "solid gold" crown has been swapped: the replica's mass is M g (1,000–2,000), and lowered into a brim-full jar it spills V cm³ of water. Gold 19.3 g/cm³, silver 10.5 g/cm³: how many grams are gold? Tag: Ch I.
  - Cards: `density` [I] (buoyancy accepted as the one extra card)
  - Answer: mass, **g** (kg accepted).
  - BUILT STEP: name a helper unknown V_g (gold volume); silver fills the rest, V − V_g; 19.3·V_g + 10.5·(V − V_g) = M.
  - Trap / limit: averaging the densities; forgetting the complement. Limit follow-up: the volumes simply add (no hollows or air pockets).
- **C2E5 · PICK YOUR TOOLS (+ limits)** — A dense salvage crate (volume 0.10 m³, density 2,500 kg/m³) lies in the harbour on a smooth ramp that rises 3 m for every 10 m of length, fully underwater. What force along the ramp holds it, with no friction? Tag: Ch I + II.
  - Cards: `buoyancy` [I], `density` [I], `slope` [II]
  - Answer: force, **N** (≈ 441 N; direction: up the ramp).
  - BUILT STEP: Imagine the same volume of ghost water in the crate's place: it sits at rest, so its weight is exactly cancelled by the water's push. Only the surplus (crate weight − that push) is left to act along the slope.
  - Insight / step: Net weight = weight − buoyancy = 2,452 − 981 = 1,471 N; the part along the slope = × 0.3.
  - Trap / limit: Dry weight along the slope (736 N); subtracting buoyancy after the slope (same value only by luck); buoyancy along the slope. Limit follow-up: smooth ramp, still water with no drag, crate fully under.
  - Mixed Ch I + II chain (Archimedes feeds Stevinus).

## Jupiter, 2.53 g, CLOAKED (4, draw 3)

All four give Vera's claim, then the stance options defend / concede / split / dodge / goofy with Vera's one push-back.

- **C2J1 · VERA ARGUES BACK** — "Venus shows a full set of phases, so Venus circles the Sun, so the Earth circles the Sun too. Case closed." Defend or concede? Tag: Ch I + II.
  - Cards: `venus-phases` [II], `jupiter-moons` [II]; Ptolemy's old arrangement is the Ch I link
  - Correct: SPLIT. Venus circling the Sun is firmly defended (Ptolemy's arrangement for Venus fails). The "so the Earth does too" step is not proved by Venus alone: an arrangement with the Sun and everything else circling the Earth while Venus circles the Sun would still show the phases. Kepler's laws and gravity finish the job.
  - Dodge: "Venus is only visible at dusk and dawn." (true, irrelevant). Goofy: "The Earth is round, so it circles things." BONUS: naming that hybrid system (the card names it only as "not every Earth-centred system").
  - Trap / limit: Over-trust ("Venus proves the whole system"); over-doubt ("phases prove nothing").
- **C2J2 · VERA ARGUES BACK** — "Kepler 3 says T² ÷ a³ is one fixed number for everything that orbits, so Io, orbiting Jupiter, must match Earth's year-and-distance number." Defend or concede? Tag: Ch II (BONUS data).
  - Cards: `kepler3` [II], `jupiter-moons` [II]
  - Correct: SPLIT. Defend: the number is the same for every planet of the Sun (and, separately, for every moon of Jupiter). Concede: it is not one number for the whole sky; it depends on what is being orbited (Earth's number would give Io a lap of about 1.3 hours; Io really takes 1.77 days). 
  - BONUS DATA: Io's real distance and period.
  - Dodge: "Io is a moon, and Kepler only wrote about planets." (true of his book; irrelevant, since the law works for moons too, with Jupiter's own number). Goofy: "The Sun gets jealous."
  - Trap / limit: Defending the claim fully; conceding the whole law.
- **C2J3 · VERA ARGUES BACK** — "Galileo: no experiment inside a ship can tell you are moving. So sailors in a storm, ship lurching and turning, can't tell either." Defend or concede? Tag: Ch I + II.
  - Cards: `relativity` [II], `aristotle-motion` [I]
  - Correct: SPLIT. Defend: for smooth, straight, steady motion, nothing inside shows it (Aristotle's "motion needs a push" is not needed to explain a steady ship). Concede: a lurch or a turn is felt at once, and speeds near the speed of light need Einstein (Chapter VI; the card's limit).
  - Dodge: "They can look out of the window." (true, irrelevant: the claim is about experiments inside a closed cabin). Goofy: "Sailors can't feel anything: it's their job."
  - Trap / limit: Defending for any motion; conceding even for a steady ship.
- **C2J4 · VERA ARGUES BACK** — "Pythagoras: halve a string, double its frequency. A pendulum is a string with a weight, so halve the pendulum and it ticks twice as fast." Defend or concede? Tag: Ch I + II (BONUS number).
  - Cards: `pitch` [I], `pendulum` [II], `intervals` [I]
  - Correct: SPLIT. Defend: a shorter pendulum does tick faster, and weight does not change anything. Concede: the "doubles" is borrowed from strings; a pendulum is a different thing, and halving its length speeds it up by only about 1.4 times (BONUS, NOT IN THE BOOK: the square-root rule).
  - Dodge: "A string makes a note; a pendulum is silent." (true, irrelevant). Goofy: "Pendulums are just slow strings. Vera, I rest my case."
  - Trap / limit: Borrowing one law for a similar-looking system; also a "big swing, same time" reminder only for small swings.

## Reserve pool (not drawn by default)
- (Crown alloy moved into the pool as C2E4.)
- Fall into the Sun (BONUS, degenerate ellipse; ex-C2E4): retired by the owner as too heavy on ellipse arithmetic.
- Galileo's chord: slide times down chords of a circle (BONUS, not in the book).
- Copernican circle vs ellipse (Kepler 1): a circle cannot fit the planet's positions; the toy's "string and two pins" step.
- Two-way pulley with a lever (pure Ch I).
- Pythagorean fourth/fifth/octave chain on a monochord: tune three strings to a 2:3:4 chord (Ch I only).

## Format counts and balance checklist
Totals: 23 items (Moon 8, Mars 6, Earth 5, Jupiter 4), run size 5 + 4 + 3 + 3 = 15 questions.

| Format | Moon | Mars | Earth | Jupiter | Total |
|---|---|---|---|---|---|
| PICK YOUR TOOLS (`tools`) | M1, M2, M7 | R2 | E1, E4, E5 | | **7** |
| MULTIPLE CHOICE (`mc`) | M3 | R6 | | | **2** (≤ 3 ✔) |
| COMMIT, THEN SEE (`commit`) | M6 | R4 | E2, E3 | | **4** |
| FIND THE BUG (`bug`) | M4, M8 | R3 | | | **3** |
| PLAN THE FLIGHT (`plan`) | M5 | R1, R5 | | | **3** (≥ 2 ✔) |
| VERA ARGUES BACK (`argue`) | | | | J1–J4 | **4** |

Chapter mix (tag):
- Moon: 6 Ch II (M1, M3, M4, M5, M6, M7) + 2 Ch I (M2, M8). Mostly Ch II with natural Ch I ties ✔.
- Mars: Ch I + II combined in 4 of 6 (R2, R4, R5, R6); R1 and R3 are Ch II chains. Target 4–5 of 6 ✔.
- Earth: Ch I + II combined in 3 of 5 (E1, E3, E5); E2, E4 are deeper Ch II. 
- Jupiter: Ch I + II in 3 of 4 (J1, J3, J4); J2 is Ch II with BONUS data.

Checklist:
- [x] All 6 formats appear; PLAN THE FLIGHT 3; MC 2 (sparing).
- [x] Both MC items (M3, R6) list all 4 traps (close / true-but-irrelevant / special case / goofy) plus the assumption follow-up.
- [x] All 3 FIND THE BUG items (M4, M8, R3) feature Fenwick "Fen" Pell and have exactly one wrong line, with the earlier lines right.
- [x] Every PICK YOUR TOOLS item names verified Chapter I/II card ids (above); no Chapter III+ cards required.
- [x] Every numeric item gives its answer unit (s, m, N, cm, km, km/s, AU, days, degrees, m/s) and a direction where it matters; M4 has no numeric part by design.
- [x] Gravity written in decimals of g (0.17 g, 0.38 g, 1.00 g, 2.53 g); no fractions of g; no calculus; no scratch pad.
- [x] Every Earth item (E1–E5) names a BUILT STEP: helper height that cancels (E1), falling frame (E2), mirror image (E3), thin-ellipse construction (E4), ghost water (E5); each ends with a limits follow-up.
- [x] Spaceport Ferrum cast only (Mister Slick, Torque, The Glare, Fen, Spaceport Ferrum dock/lab/harbour); no brands.
- [x] Chapter II law ids only; BONUS marked on E4, J1 (system name), J2 (data), J4 (number).
- [x] Fits the engine schema (id prefix `C2M/C2R/C2E/C2J`; `ch:2`; `part:'Targeting & Trajectory'`).

## Mini-sims
- Reused: `orbit` (R4; k between 1.21 and 1.59, inside the sim's 2.3 radius cap).
- Not reused: `glide` (Newton's first law is Chapter III), `cable`, `filters` (Chapter III).
- New (small SVG animations in `SIMS`): **`drips`** (M6: a ball on a ramp with a mark at each drip; positions grow 1, 4, 9, 16, 25); **`canshot`** (E2: gun, hanging can that drops at the shot, a dashed sight line, the dart arcing onto the falling can; optional second "aimed low" ghost); **`mirror`** (E3: top view, strip mirror, Avram's point and the sensor, the beam bouncing, a dashed straight line to the sensor's image behind the strip).

## Open design choices for the owner
1. **Deck size.** The guide says PICK YOUR TOOLS shows all unlocked cards: Chapters I–II (22) plus any later card Avram already unlocked (up to about 90). Keep that (later cards act as distractors and make Chapter II feel like a real checkride), or limit the Chapter II deck to Chapters I and II?
2. **Earth item E4 (BONUS):** the fall-into-the-Sun trick goes beyond the book. Keep, or swap in the reserve crown-alloy item (Ch I only)?
3. **Earth cross-chapter mix is 3 of 5**, lower than Chapter III (4 of 5), because several natural Ch II items (the can-and-gun trick, Kepler constructions) are rich inside the chapter alone. Add more Ch I links, or keep?
4. **Refraction (C2M8)** needs one inverse sine step; the item supplies sin 37° ≈ 0.60. Fine, or make it a degrees-free "which line is wrong" bug with no numeric part?
5. **Atoms** (Democritus) has no item (it is qualitative; stays only as a deck decoy). Add a Jupiter/MC reserve item, or leave it?
6. **Pass rules** unchanged (Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3), as in `vera-config.js`.
7. **Home and certification lines (to confirm when writing content).** Home: "I'm the examiner. You're the pilot, allegedly. Chapter II: Kepler, Stevinus, Galileo, plus whatever from Chapter I I feel like. Pick a planet." Cert: "Glasses off. The sky has rules and you read them. Don't let it go to your head; it's already in orbit."
