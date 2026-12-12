# VERA ASKS · Chapter IV — Question plan

**STATUS: IMPLEMENTED (v20, 2026-12-12).** Owner approvals t17u–t23u: all 30 items kept; powers kept; C4R5's root given in the stem; C4E1 air buoyancy with "remember, gases are fluids too"; Ch V card renamed `fieldlines`. Built in `chapters/ch4/vera-data.js`; sims `plateau`, `echo`, `walk`, `fringes` in `assets/js/vera-asks.js`; test `tools/test_vera_ch4.py`. (Drafted 2026-12-11 evening ET.)

Planning only. No full prompts, no `vera-data.js`, no `vera.html`, no code. Format copied from `VERA-ASKS-ch2-plan.md` and `VERA-ASKS-ch3-plan.md`. Rules from `docs/VERA-ASKS-AUTHORING.md` and the owner's later notes (t12u Earth rule, t15u/t16u math-level rule).

**Chapter IV = "Heat as Energy"** (hub part **Heat Management**, zone `back`; people Rumford · Joule · Carnot · Maxwell; suit systems **HEAT MANAGEMENT** and **SPECTRAL SCANNER**; five files IV.1 Hot or Not · IV.2 The Cannon Borer · IV.3 The Engine Law · IV.4 Crowd Physics · IV.5 Rainbow Fingerprints). Stamp: `part:'Heat Management'`. The checkride **tests Chapters I + II + III + IV** (any lesson up to IV).

## House rules (owner-approved, same as Chapters II and III)
- Gravity always in decimals of g: Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g (never fractions). Where an item needs g it says e.g. "0.38 g, so g = 3.73 m/s²". Items that never touch gravity do not mention it.
- Stem on every checkride: "Give units with every answer…". Every numeric item below states its answer unit.
- No scratch pad, no timer, **no calculus** (calculus stays in DEEP CODE). Flashes fine. Jupiter is **CLOAKED** until a perfect Earth run.
- Pass (config unchanged): Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3; half credit after a hint.
- World: Spaceport Ferrum; Mister Slick (ice, cold), Torque (muscle, engines, vehicles), The Glare (light cannons, lamps, flames). Fenwick "Fen" Pell is the intern in every FIND THE BUG. Original names only; no brands.
- Earth items need **not** all be BUILT STEPs: a BUILT STEP, a two-concept combination or a law iterated over a couple of steps all qualify (owner t12u). Each Earth item says which it is and ends with a limits / hidden-assumption part.
- Anything beyond Gamow is marked **BONUS, NOT IN THE BOOK** (or **BONUS DATA** for standard values: water 4,186 J per kg per °C, 4.19 J per calorie, ice melts at 80 cal/g, ice density 0.92 g/cm³, air density 1.22 kg/m³, sound 331 m/s at 273 K, line wavelengths). Every such value is **given in the stem**; Avram never has to remember a constant.
- Temperatures: the cards use +273 (`gaylussac`: 1/273; `soundT`: 273 K), so this plan uses 273 everywhere.
- Energy ingredient: a falling weight does work = **weight × drop** (the Brake Heat Field Test's E = m·g·h); no kinetic-energy formula is needed or used.

## Math-level flags (owner t15u/t16u: do NOT dumb down; flag heavier mid-high-school math, ask when in doubt)
Every item carries a **Math:** line. **⚠️ HEAVIER MATH** = needs a mid-high-school tool (non-perfect square roots, a fourth power, logarithm rules, solving a multi-term equation, trig, quadratics, two-equation systems). "Light" = arithmetic, ratios, one-step algebra, square roots of perfect squares (the level Chapters II and III already use). **No trig, no quadratics and no two-equation systems appear anywhere in this plan.** The primary design stays at the agreed target; each flag names an optional gentler variant for Gerry to accept or reject.

| ⚠️ item | Heavier math needed | Gentler variant (optional) |
|---|---|---|
| C4R5 echo in cold air | √ of a non-square ratio, √(250/273) ≈ 0.957 | Vera hands over the root, or pick a Kelvin ratio that is a perfect square (4 : 1 → ×2) |
| C4R8 Fen's two stars | fourth power of a ratio (2⁴ = 16, 3⁴ = 81) | Give the powers table; or ask only "16× or 4×?" |
| C4J4 "double P, double S" | logarithm rule: ln(2P) = ln P + ln 2 (no calculator, no ln values) | Word it as "multiply the odds, add the entropies" with no ln symbol |
| C4J5 hotter star vs bigger star | T⁴ and area ∝ radius² (numbers given: 16×, 4×) | Drop the radius part; keep "same size only" as the whole limit |
| C4J6 Moon's air | speed ∝ √T and ∝ 1/√m, perfect-square ratios only | State the speed ratios in the claim |
Items marked "Math: light + note" use a one-unknown linear equation, a perfect-square root or a chain of ratios only (C4M2, C4M7, C4E1, C4E3, C4E4).

## Verified SOURCE CODE cards (ch 1 to 4, 66 cards; later unlocked cards act as distractors)
- **Ch I (10):** `pitch`, `intervals`, `atoms`, `lever`, `pulley`, `aristotle-motion` (dep), `density`, `buoyancy`, `reflection`, `refraction`.
- **Ch II (12):** `kepler1`, `kepler2`, `kepler3`, `slope`, `freefall`, `fall-alike`, `aristotle-fall` (dep), `pendulum`, `projectile`, `relativity`, `jupiter-moons`, `venus-phases`.
- **Ch III (21):** `newton1`, `newton2`, `newton3`, `recoil`, `rocket`, `gravity`, `moontest`, `orbitv`, `escape`, `tides`, `shape`, `precession`, `pascal`, `penetration`, `bernoulli`, `dispersion`, `rainbow`, `achromat`, `young`, `thinfilm`, `polar`.
- **Ch IV (23):** IV.1 `boyle`, `gaylussac`, `kelvin-scale`, `heatmix`, `latent`, `caloric` (dep) · IV.2 `heatmotion`, `joule-eq`, `firstlaw` · IV.3 `carnot`, `secondlaw`, `hillpump`, `perpetual` (dep) · IV.4 `kinetic`, `equipart`, `randomwalk`, `entropy`, `demon` (dep), `soundT` · IV.5 `wien`, `stefan`, `lines`, `absorb`.
- **Ch V distractors (24 cards, appear in the deck once unlocked):** `earthmagnet`, `magplanets` (dep), `twokinds`, `induction`, `coulomb` · `galvani` (dep), `pile`, `volt`, `ohm`, `resist` · `oersted`, `ampere`, `tinycurrents`, `motor` · `electrolysis1`, `electrolysis2`, `faradaylaw`, `faradayeffect`, `lines` (**same id as Ch IV's `lines`**, see open choice 3), `field` · `maxwell`, `emwave`, `oscillator`, `hertz`.
- Tempting Ch V decoys named per item below (`volt` = "work per charge", `emwave` = light speed/wavelength, `resist` and `ohm` = "heating wires", `faradayeffect` = "magnetism and light").

## Liftoff on Moon, 0.17 g (8, draw 5): one law, used once, a hidden ingredient

- **C4M1 · PICK YOUR TOOLS** — a sealed, rigid coolant tank sits at 27 °C and its gauge reads 150 kPa; the Glare's beam heats it to 327 °C. What does the gauge read now? Tag: Ch IV.
  - Cards: `gaylussac` [IV] (alt `kelvin-scale`; decoys `boyle`, `kinetic`; Ch V decoy `ohm`)
  - Answer: pressure, **kPa** (300 kPa; seed varies P₁ and keeps T₂ so the Kelvin ratio is exactly 2, 1.5 or 3).
  - Insight / step: Temperature in the gas law counts from absolute zero, so 27 → 327 °C is 300 K → 600 K: pressure doubles, not "12 times".
  - Trap / limit: Ratio of Celsius numbers (12.1×); using Boyle (volume is fixed).
  - Math: light (add 273, one ratio).
- **C4M2 · FIND THE BUG** — Fen mixes 100 g of 90 °C water with 300 g of 10 °C water for the visor coolant tank and gets 50 °C; the visor fogs over. Tag: Ch IV (water mass from volume is one clause of Ch I density).
  - Cards: `heatmix` [IV]
  - Lines: (1) heat lost by the hot water = heat gained by the cold ✓; (2) same liquid, so its heat-holding number cancels ✓; (3) **"so the final temperature is the middle, (90 + 10) ÷ 2 = 50 °C" ✗**; (4) the tank holds 400 g at 50 °C.
  - Numeric part: corrected final temperature, **°C** (30 °C).
  - Insight / step: Each degree is weighted by mass: three times the cold water drags the answer to 10 + (90 − 10) ÷ 4.
  - Trap / limit: Plain average. Why-choices: masses weight the average (correct); water holds no heat; mixing always lands at the cold temperature.
  - Math: light + note (one-unknown linear equation, same level as Chapter III E1's "x and D − x").
- **C4M3 · COMMIT, THEN SEE** (sim **`plateau`**) — Torque's ice block sits in a steady heater: volume 300 cm³ of ice (0.92 g/cm³, BONUS DATA), 500 cal per minute. Halfway through, what does the thermometer in the slush read? Then: how many minutes until every gram has melted? Tag: Ch I + IV.
  - Cards: `latent` [IV], `density` [I] (decoys `heatmix`, `caloric`; Ch V decoy `resist`)
  - Prediction options: it creeps up steadily (the intuitive guess); it stays at 0 °C the whole time (correct); it falls below 0 °C (melting cools the slush further).
  - Answer: time, **min** (mass 276 g × 80 cal/g ÷ 500 cal/min = 44.2 min; seed varies volume and heater).
  - Insight / step: Melting soaks up heat without raising the temperature; mass comes from volume × density first.
  - Trap / limit: Using the volume as the mass; adding temperature rise during the melt. Follow-up (assumption): the heat all goes into the ice, none lost to the room.
  - Math: light.
- **C4M4 · PICK YOUR TOOLS** — Fen's Moon-base Paddle Wheel Rig: a 450 kg lead weight drops 12 m (0.17 g, so g = 1.67 m/s²) turning the paddles in a water drum: how much heat, in calories, does it make? Exchange rate 1 cal = 4.19 J (BONUS DATA, given). Tag: Ch III + IV.
  - Cards: `joule-eq` [IV], `newton2` [III] (weight from mass) (alt `heatmotion`, `firstlaw`; decoys `freefall`; Ch V decoy `volt`)
  - Answer: heat, **cal** (≈ 2,150 cal; seed varies mass and drop).
  - Insight / step: Work = weight × drop; weight on the Moon is 0.17 of the Earth's, so the same weight makes only 0.17 as much heat; then work ÷ exchange rate.
  - Trap / limit: 9.81 instead of 1.67; forgetting the J → cal division; counting the mass in kg as newtons.
  - Math: light.
- **C4M5 · MULTIPLE CHOICE** — Count Rumford's borer keeps cooking the bronze for as long as the horse walks, and the heat weighs nothing. What does that show? Tag: Ch IV.
  - Cards: `caloric` [IV, dep], `heatmotion` [IV]
  - Correct: heat is not a fixed stuff stored in the metal; it is made out of the motion fed in.
  - The four traps:
    1. Close but no cigar: "Shavings hold less heat-fluid than solid bronze, so cutting squeezes the fluid out." (the very idea Rumford tested: same weight, same heat capacity, and a fluid store would run out).
    2. True but irrelevant: "Bronze has a very high melting point."
    3. Special case passed off as general: "Only blunt borers make heat; the sharp ones don't." (rubbing, stirring and paddle wheels all make it; a sharp borer just wastes less on the shavings).
    4. Goofy / Vera-dismissive: "The cannon was embarrassed to be drilled." (Vera: "Noted for your file.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the heat keeps coming only while work keeps being fed in, and no fire or chemistry is secretly feeding it. Decoys: the horse is a strong horse; the cannon is bronze.
  - Math: none.
- **C4M6 · PLAN THE FLIGHT** — A rigid sealed tank reads 90 kPa at 0 °C and 123 kPa at 100 °C: order the steps to find the temperature where its pressure would hit zero. Tag: Ch IV.
  - Cards: `gaylussac` [IV], `kelvin-scale` [IV]
  - Answer: temperature, **°C** (−273 °C; also 0 K; seed varies P₀).
  - Insight / step: Pressure rises by the same amount per degree, so (1) take the two readings, (2) pressure gained per degree = 33 ÷ 100, (3) run the line back: P₀ ÷ that rate = 273 degrees below zero. Real steps 3; decoys 2. Any amount of gas gives −273: absolute zero is a place, not a gas.
  - Trap / limit: Decoys: "average the two readings"; "stop at the lowest temperature you measured". Limit follow-up: real gases turn liquid before the line reaches zero (helium, neon, argon follow it best).
  - Math: light (a slope and one division).
- **C4M7 · FIND THE BUG** — Fen sizes the Corridor Sniffer for oxygen (16× the mass of hydrogen): "like a recoil, equal push, so oxygen is 16× slower"; the drone is timed 4× too late. Tag: Ch III + IV.
  - Cards: `equipart` [IV], `recoil` [III] (decoy), `kinetic`
  - Lines: (1) oxygen's molecule is 16× the mass of hydrogen's ✓; (2) both gases sit in the same room at the same temperature ✓; (3) **"so m·v is shared equally, like a recoil: oxygen is 16× slower" ✗**; (4) the Sniffer needs 16× the waiting time.
  - Numeric part: speed ratio, **× slower** (4×; seed picks mass ratio 4, 9, 16 or 25 → 2×, 3×, 4×, 5×).
  - Insight / step: At one temperature what is shared is the average motion energy (½mv²), not m·v; speed goes as 1 ÷ √mass.
  - Trap / limit: Borrowing the recoil rule (Ch III) for a crowd at one temperature. Why-choices: energy (not m·v) is shared (correct); recoil only works in air; heavier molecules are faster.
  - Math: light + note (square root of a perfect square only).
- **C4M8 · PICK YOUR TOOLS** — The Glare's lamp is aimed at the spectral scanner: the brightest colour peaks at 600 nm. What is the lamp's temperature? Tag: Ch IV.
  - Cards: `wien` [IV] (decoys `stefan`, `lines`, `absorb`; Ch V decoys `emwave`, `hertz`)
  - Answer: temperature, **K** (5,000 K; Wien constant 3.0 × 10⁶ nm·K from the card; seed varies the peak).
  - Insight / step: Hotter glows bluer, so the temperature is the constant divided by the wavelength, not multiplied.
  - Trap / limit: Multiplying; answering in nm; taking the Stefan law (brightness) for the colour law.
  - Math: light (one division).

## Liftoff on Mars, 0.38 g (8, draw 4): combine two concepts or iterate, mostly with Chapters I–III

- **C4R1 · PLAN THE FLIGHT** — A 150 kg lander leg drops freely for 2.0 s on Mars (0.38 g, g = 3.73 m/s²) and the damper turns the whole drop into heat in a 0.5 kg water reservoir (4,186 J per kg per °C, BONUS DATA, given). Order the steps to find the temperature rise. Tag: Ch II + III + IV.
  - Cards: `freefall` [II], `newton2` [III], `firstlaw` [IV], `joule-eq` [IV]
  - Answer: temperature rise, **°C** (≈ 2.0 °C; seed varies mass, time and reservoir).
  - Insight / step: A chain: drop height d = ½gt² (7.46 m) → work = weight × drop (4,170 J) → all of it becomes heat in the reservoir → rise = heat ÷ (mass × heat-holding number). Real steps 4; decoys 2.
  - Trap / limit: Decoys: "use 9.81 m/s² because the leg was built on Earth"; "heat = mass × speed". Follow-up (assumption): all the energy ends up as heat in the water (no leak, no sound).
  - Math: light.
- **C4R2 · PLAN THE FLIGHT** — Avram's air-spring helmet latch: 6.0 L of air at 100 kPa is squeezed into 1.5 L at the same temperature. Order the steps to find how hard the air pushes back on the 25 cm² piston. Tag: Ch III + IV.
  - Cards: `boyle` [IV], `pascal` [III] (pressure = force ÷ area) (decoys `bernoulli`, `gaylussac`; Ch V decoy `coulomb`)
  - Answer: force, **N** (1,000 N; direction: against the push).
  - Insight / step: Boyle first (P₂ = 100 × 6.0 ÷ 1.5 = 400 kPa), then force = pressure × area, with the area converted to m² (0.0025).
  - Trap / limit: Decoys: "pressure goes up by the volume removed (100 + 4.5)"; "force = pressure ÷ area". Follow-up: Boyle needs the temperature held steady (a slow squeeze).
  - Math: light (units conversion cm² → m²).
- **C4R3 · PICK YOUR TOOLS** — A 200 kg crate slides at steady speed down a rough Mars ramp 12 m long and 3 m high (0.38 g): how much heat do the brake pads make? Tag: Ch II + III + IV.
  - Cards: `slope` [II], `firstlaw` [IV] (alt `heatmotion`; decoys `freefall`, `newton2`; Ch V decoy `ampere`)
  - Answer: heat, **J** (≈ 2,240 J).
  - Insight / step: Constant speed means no motion energy gained, so everything the fall pays is heat. Along the slope the pull is W × h ÷ ℓ (186 N) over 12 m = W × h: only the height counts.
  - Trap / limit: Weight × ramp length (8,950 J); 9.81 instead of 3.73.
  - Math: light.
- **C4R4 · PICK YOUR TOOLS** — Avram hauls a 126 kg lead weight 5.0 m up with a 4-strand pulley on Mars (0.38 g), then lets it fall through a paddle rig. How much heat does the fall make, in calories (1 cal = 4.19 J, given)? Tag: Ch I + III + IV.
  - Cards: `pulley` [I], `joule-eq` [IV], `firstlaw` [IV] (decoys `lever`; Ch V decoy `volt`)
  - Answer: heat, **cal** (≈ 561 cal).
  - Insight / step: The pulley cuts the force to a quarter and lengthens the rope four times (117 N × 20 m = 470 N × 5 m = 2,350 J): the work is unchanged ("no free lunch"), and the fall pays it back as heat.
  - Trap / limit: Using his pull × the lift (117 N × 5 m); counting the work twice.
  - Math: light.
- **C4R5 · COMMIT, THEN SEE** (sim **`echo`**) — Avram's acoustic range finder is set for air at 0 °C (331 m/s at 273 K, BONUS DATA, given). In Mister Slick's cold-store at −23 °C (250 K) it reads 100 m to the far wall. Is the wall nearer, farther or exactly at 100 m? Then: how far is it really? Tag: Ch I + IV.
  - Cards: `soundT` [IV], `reflection` [I] (echo goes there and back)
  - Prediction options: exactly 100 m (the sensor is trustworthy); farther than 100 m (the intuitive "cold air is denser, so sound is faster"); nearer than 100 m, because sound is slower in cold air, the echo comes back late and the sensor over-reads (correct).
  - Answer: distance, **m** (≈ 95.7 m).
  - Insight / step: Sound speed goes as √T, so it is slower when cold; the sensor times the echo, assumes the old speed, and over-reads. Real distance = reading × (real speed ÷ assumed speed).
  - Trap / limit: Colder = faster (wall "really farther"); applying the temperature ratio without the root. Follow-up (assumption): still air, and the same air all along the path.
  - **⚠️ HEAVIER MATH: square root of a non-perfect-square ratio, √(250 ÷ 273) ≈ 0.957.** Gentler variant (optional): Vera gives √0.916 ≈ 0.957 on the data card, or the seed uses Kelvin ratios 4 : 1 and 9 : 4 (→ ×2, ×1.5). Tolerance stays ±3 %, which forgives a rounded root.
- **C4R6 · PICK YOUR TOOLS** — A harbour crane engine with a 327 °C boiler and a 12 °C river must lift a 300 kg crate 5.0 m on Mars (0.38 g). What is the least fuel heat it must be fed? Tag: Ch III + IV.
  - Cards: `carnot` [IV], `firstlaw` [IV] (alt `secondlaw`; decoys `hillpump`; Ch V decoys `pile`, `volt`)
  - Answer: heat, **J** (≈ 10,650 J; "at least").
  - Insight / step: Work needed = weight × lift (5,590 J, with the Mars weight); the ceiling uses kelvins (600 K and 285 K → 52.5 %); fuel heat ≥ work ÷ ceiling.
  - Trap / limit: Celsius in the ceiling (a silly 96 %); multiplying by the ceiling instead of dividing; Earth's g.
  - Math: light (convert, one fraction, one division).
- **C4R7 · MULTIPLE CHOICE** — Fen rebuilds the hill pump (a water wheel at the dam lifts part of the creek to the house) on Mars (0.38 g) with the same dam and house heights. Compared with Earth, what fraction of the creek reaches the house? Tag: Ch III + IV.
  - Cards: `hillpump` [IV], `newton2` [III]
  - Correct: the same fraction: the falling water's payment and the climbing water's cost both shrink to 0.38 of Earth's.
  - The four traps:
    1. Close but no cigar: "A larger fraction: everything weighs less, so lifting is easier." (the wheel's drive is weaker by the same factor).
    2. True but irrelevant: "Mars has less air pressure than Earth."
    3. Special case passed off as general: "Always one fifth, whatever the heights." (one fifth is only the 3 ft / 12 ft dam; the fraction is D ÷ (D + H)).
    4. Goofy / Vera-dismissive: "Smaller: Martian water is lazy." (Vera: "Noted.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the same gravity pulls on the falling and the lifted water, and the wheel and pump are ideal (no friction). Decoys: the creek never freezes; the house is made of rock.
  - Math: none.
- **C4R8 · FIND THE BUG** — Fen surveys two same-size stars for the suit's panels (power needed ≥ 10× the reference star): reference peaks at 1,000 nm, survey star at 500 nm. "Twice as hot, so twice the light, not enough. Dock at the hotter one." The panels starve. Tag: Ch IV (two laws chained).
  - Cards: `wien` [IV], `stefan` [IV]
  - Lines: (1) reference: 3.0 × 10⁶ ÷ 1,000 = 3,000 K ✓; (2) survey star: 3.0 × 10⁶ ÷ 500 = 6,000 K ✓; (3) **"twice as hot, so twice the light" ✗**; (4) 2× is below the 10× needed, so skip it.
  - Numeric part: brightness ratio, **× brighter** (16×; seed uses temperature ratios 2 and 3 only → 16×, 81×).
  - Insight / step: Brightness goes as the fourth power of the absolute temperature.
  - Trap / limit: Linear scaling; Celsius temperatures. Why-choices: it goes as T⁴ (correct); it goes as T²; it depends on the colour, not the temperature.
  - **⚠️ HEAVIER MATH: a fourth power of a ratio (2⁴, 3⁴).** Gentler variant (optional): print the powers (2⁴ = 16, 3⁴ = 81) on Vera's data card, or ask only "16× or 4×?". The 1.5 ratio (5.06×, the Field Test's) is kept out of the pool for this reason.

## Liftoff on Earth, 1.00 g (8, draw 3): creative construction, combination or iteration, plus limits

Every Earth item names how it earns its place (BUILT STEP, combination, or iteration) and ends with a limits follow-up.

- **C4E1 · PICK YOUR TOOLS (+ limits)** — Torque's festival balloon: a 1,500 m³ envelope, open at the bottom, holds air at 100 °C; the harbour air is 15 °C (density 1.22 kg/m³, BONUS DATA, given). What net lifting force does the hot air give? Tag: Ch I + IV (Archimedes applied to air; see open choice 6).
  - Cards: `buoyancy` [I], `boyle` [IV], `gaylussac` [IV] (alt `density`; decoys `pascal`; Ch V decoy `induction`)
  - Answer: force, **N** (≈ 4,090 N; direction: up).
  - BUILT STEP: Heat the air in an imaginary rigid box first (pressure ∝ T, Gay-Lussac), then let the lid slide back out until the pressure is back to the outside value (Boyle): the volume has grown by 373 ÷ 288, so the same air is less dense by 288 ÷ 373. Then lift = (cold density − hot density) × V × g.
  - Insight / step: Hot air is lighter at the SAME pressure; two gas laws chained build "density goes as 1 ÷ T".
  - Trap / limit: Using the cold air's whole weight as the lift; Celsius ratio (15 ÷ 100). Limits follow-up: the mouth is open so inside pressure = outside pressure; an ideal gas; no stretch or leak in the envelope.
  - Math: light + note (ratio chain of kelvins).
- **C4E2 · PICK YOUR TOOLS (+ limits)** — Mister Slick drops a 500 cm³ block of ice (0.92 g/cm³, BONUS DATA) into 500 g of 60 °C water in a sealed, insulated coolant tank. How much ice is still unmelted at the end? Tag: Ch I + IV.
  - Cards: `heatmix` [IV], `latent` [IV], `density` [I] (decoys `caloric`; Ch V decoy `resist`)
  - Answer: mass of ice left, **g** (85 g; the seed keeps the regime "not all melts"; the final temperature is 0 °C).
  - BUILT STEP: Test the extreme first: let the water cool all the way to 0 °C and ask whether that heat (30,000 cal) can melt all the ice (460 g × 80 = 36,800 cal needed). It cannot, so the mix stops at 0 °C and the leftover ice is 460 − 30,000 ÷ 80 = 85 g. (Name the boundary case, test it, then solve; no unknown T needed.)
  - Insight / step: The mixing law assumes nothing melts; once ice is in the cup, the first question is which regime you are in.
  - Trap / limit: Applying the plain mixing average (a final temperature below zero); forgetting to convert volume to mass. Limits follow-up: sealed, no heat from the room; ice and water share 0 °C while any ice is left.
  - Math: light (the heavier alternative, writing the final T as an unknown with three terms, is held out; see reserve pool).
- **C4E3 · PICK YOUR TOOLS (+ limits)** — Fen stacks two engines: boiler 700 K → engine 1 → exhaust 400 K → engine 2 → river 285 K, each at its Carnot ceiling. The crane has 500 kJ of fuel heat and lifts a 2,000 kg load (1.00 g). How high can it lift it at best? Tag: Ch III + IV.
  - Cards: `carnot` [IV], `secondlaw` [IV], `firstlaw` [IV], `newton2` [III] (decoys `hillpump`; Ch V decoys `volt`, `pile`)
  - Answer: height, **m** (≈ 15.1 m).
  - BUILT STEP: Name the middle temperature (400 K) and chase the heat: engine 1 turns 42.9 % into work and passes the rest on; engine 2 turns 28.75 % of THAT into work. Add the works: 59.3 % of the fuel. The middle temperature cancels: the pair equals one engine from 700 K to 285 K (1 − 285 ÷ 700), so stacking cannot beat the ceiling. Then work = weight × lift.
  - Insight / step: Applying the ceiling twice (iteration) and finding that the intermediate value drops out.
  - Trap / limit: Adding the two ceilings (about 72 %); using only the first engine; Celsius. Limits follow-up: ideal, loss-free hand-over between engines; real engines reach about 70 % of the ceiling (the toy's rule).
  - Math: light + note (percent chains; no symbolic algebra is required of Avram).
- **C4E4 · COMMIT, THEN SEE (+ limits)** (sim **`walk`**) — A lab leak: in still air a smell takes 20 days to cross 10 m (card figure). How long to cross 30 m? Then a gas 9× heavier (same temperature, same step length, a simplification) leaks along the same hall: how long? Tag: Ch IV (two laws combined).
  - Cards: `randomwalk` [IV], `equipart` [IV], `kinetic` [IV]
  - Prediction options: 60 days (3× the distance, 3× the time); about 35 days; 180 days (correct).
  - Answer: time for the heavy gas, **days** (30 m = 20 × 3² = 180 days; 9× mass → ⅓ the speed → ×3 → 540 days; seed varies distance and mass ratio).
  - BUILT STEP: Use the measured case as the reference: time ∝ distance², so the unknown step length and molecular speed never have to be found. Then the heavy gas only changes the speed (v ∝ 1 ÷ √m): time ∝ 1 ÷ v.
  - Insight / step: Blind zig-zags get you √N steps from home: three times as far costs nine times the time.
  - Trap / limit: Linear scaling; forgetting the heavier gas, or dividing by 9 instead of √9. Limits follow-up: still air only (draughts, vents and heat currents carry smells far faster); the "same step length" simplification.
  - Math: light + note (squares and one perfect-square root).
- **C4E5 · COMMIT, THEN SEE (+ limits)** (sim **`fringes`**) — The Glare's lab flame goes through two thin slits onto a screen: sodium (589 nm, BONUS DATA) gives bright bands 5.9 mm apart. An unknown flame at the same setup gives 7.7 mm. Which colour pattern is wider, and what is the unknown flame's wavelength and element (library: Na 589, K 766, Cu 515, H 656)? Tag: Ch III + IV.
  - Cards: `young` [III], `lines` [IV] (alt `absorb`; decoys `wien`, `dispersion`; Ch V decoys `faradayeffect`, `emwave`)
  - Prediction options: the unknown flame is a longer wavelength than sodium (correct: bands spread more); shorter; the same.
  - Answer: wavelength, **nm** (≈ 769 nm → potassium; seed picks from the library).
  - BUILT STEP: Take the sodium run as a reference case: slit gap d and screen distance L are the same, so λ₂ ÷ λ₁ = spacing₂ ÷ spacing₁. L and d are never needed.
  - Insight / step: Fringe spacing is proportional to wavelength (Young); a thin hot gas gives sharp lines whose wavelengths name the element.
  - Trap / limit: Matching spacing to the wavelength directly (7.7 nm); using a hot solid instead of a thin gas. Limits follow-up: needs sharp lines from a thin hot gas (a glowing solid gives a smear, Wien); same slits and screen for both runs.
  - Math: light (one proportion).
- **C4E6 · MULTIPLE CHOICE (+ limits)** — Fen props open the door of the lab fridge and walks off, in a sealed, insulated lab, power plugged in from outside. What happens to the room's temperature? Tag: Ch IV (first + second laws combined).
  - Cards: `secondlaw` [IV], `firstlaw` [IV]
  - BUILT STEP (concept): Draw the system boundary around the whole sealed lab and count what crosses it: only electricity comes in (work), nothing goes out.
  - Correct: it warms up: the fridge only moves heat around inside the box, and the motor's work ends up as extra heat in the room.
  - The four traps:
    1. Close but no cigar: "It stays the same: the fridge just moves heat from one place to another." (true for the heat it moves; it forgets the motor's own work, W = Q_h − Q_c).
    2. True but irrelevant: "Heat flows from hot to cold by itself." (true; says nothing about what the open door does).
    3. Special case passed off as general: "It cools down: fridges make cold." (a fridge makes a cold inside by dumping heat outside; if "outside" is the same room it can't).
    4. Goofy / Vera-dismissive: "It fills with polar bears." (Vera: "Noted for your file.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: no heat can leave the room and the electricity comes from outside it. Decoys: the fridge has no motor; the lab is on Earth.
  - Math: none.
- **C4E7 · FIND THE BUG (+ limits)** — Fen's hammer-blow piston: 4.0 L of air at 100 kPa and 300 K is slammed to 1.0 L, "so pressure ×4 = 400 kPa" and the 50 cm² piston face should feel 2,000 N; the seal bursts. After the blow the gas reads 450 K. Tag: Ch III + IV.
  - Cards: `boyle` [IV], `gaylussac` [IV], `firstlaw` [IV], `pascal` [III] (decoy)
  - Lines: (1) start: 4.0 L, 100 kPa, 300 K ✓; (2) **"slamming the piston does work on the gas, but its temperature stays at 300 K" ✗**; (3) Boyle: 100 × 4.0 ÷ 1.0 = 400 kPa; (4) force = 400 kPa × 0.0050 m² = 2,000 N.
  - Numeric part: real force on the piston, **N** (3,000 N: 100 × 4 × 450 ÷ 300 = 600 kPa, × 0.0050 m²; seed varies the final temperature).
  - BUILT STEP (iteration): split the blow into two moves, a slow squeeze at fixed temperature (Boyle), then heat the gas at fixed volume to 450 K (Gay-Lussac).
  - Insight / step: Boyle's law is a fixed-temperature law; fast compression is work, work is heat (Rumford), and hotter molecules hit harder.
  - Trap / limit: Applying a law outside its fine print. Why-choices: work heats the gas (correct); Boyle only works for liquids; pressure should drop when squeezed.
  - Math: light (two ratios multiplied).
- **C4E8 · PLAN THE FLIGHT (+ limits)** — Spaceport Ferrum's river-cooled pump: boiler 327 °C, river 15 °C, it must deliver 600 kJ of work per cycle and the river may warm by at most 2 °C (water 4,186 J per kg per °C, BONUS DATA, given). Order the steps to find how many litres of river water must flow through per cycle. Tag: Ch I + IV.
  - Cards: `carnot` [IV], `secondlaw` [IV], `firstlaw` [IV], `density` [I] (litres from kilograms)
  - Answer: volume, **L** (≈ 66 L).
  - BUILT STEP (iteration / chained ledger): ceiling in kelvins (600 K, 288 K: 52 %) → least fuel heat in = 600 ÷ 0.52 = 1,154 kJ → waste heat dumped in the river = 1,154 − 600 = 554 kJ → river mass = waste ÷ (c × 2 °C) = 66 kg → 66 L. Real steps 4; decoys 3.
  - Trap / limit: Decoys: "use Celsius in the ceiling"; "waste = work × (1 − ceiling)" (the share of the fuel, not of the work); "the river carries away the work, not the waste". Limits follow-up: ceiling is a best case: a real engine wastes more, so the river needs even more water.
  - Math: light (a four-step arithmetic chain; no algebra).

## Jupiter, 2.53 g, CLOAKED (6, draw 3)

All six give Vera's confident claim, then the stance options defend / concede / split / dodge / goofy with Vera's one push-back. Math there is conceptual (numbers are in the claim).

- **C4J1 · VERA ARGUES BACK** — "Boyle: pressure × volume never changes. So squeeze the Jupiter-dive gas cylinder to a thousandth of its volume and the pressure is exactly a thousand times higher. Same law as the hydraulic jack." Defend or concede? Tag: Ch III + IV.
  - Cards: `boyle` [IV], `pascal` [III]
  - Correct: SPLIT. Defend: a gas is a spring and pressure does rise in step with squeezing. Concede: the law needs the temperature held steady (a hard squeeze heats it), and real gases drift when squeezed hard or cooled near the liquid point; and a gas, unlike the jack's liquid, squashes.
  - Dodge: "Nobody has a piston that strong." Goofy: "Gas has feelings; it pushes back out of spite."
  - Trap / limit: Applying a fixed-temperature, low-pressure law without its fine print.
- **C4J2 · VERA ARGUES BACK** — "In Shutter Duty you sorted hot from cold with nothing but a door. Free temperature gap, no work. The second law is dead." Defend or concede? Tag: Ch IV (BONUS part).
  - Cards: `demon` [IV, dep], `secondlaw` [IV], `entropy` [IV]
  - Correct: SPLIT. Defend: with a small crowd a gap really can appear by chance; the law is about odds, not an absolute wall. Concede: it cannot be kept up or made into free power: a demon small enough to see molecules is shoved by them, and anything with a brain needs a crowd of atoms (BONUS: later physicists showed that remembering and forgetting costs energy, not in the book).
  - Dodge: "The shutter had no friction." Goofy: "Demons work unpaid; that's the free part."
  - Trap / limit: Mistaking "unlikely" for "impossible" and "possible once" for "free".
- **C4J3 · VERA ARGUES BACK** — "Joule: a falling weight turns into heat at one fixed exchange rate. Rates work both ways: heat the water, run the paddle rig backwards, and the weight climbs back up at the same rate. Free power." Defend or concede? Tag: Ch I/II link + IV.
  - Cards: `joule-eq` [IV], `secondlaw` [IV], `perpetual` [IV, dep]; Ch I `pulley` "no free lunch" is the earlier link (Stevinus's chain, Ch II)
  - Correct: SPLIT. Defend: the exchange rate is exact (energy is never made or destroyed). Concede: the trip does not run backwards at that rate: heat only becomes work when some of it falls to a colder place (Carnot's ceiling), so you never get all of it back and the loop never pays.
  - Dodge: "Joule's weights were lead." Goofy: "Water has a bad memory."
  - Trap / limit: Reading a fixed rate as a two-way street.
- **C4J4 · VERA ARGUES BACK** — "Entropy is S = k ln P. So double the probability and the entropy doubles. Easy." Defend or concede? Tag: Ch IV. **⚠️ HEAVIER MATH: logarithm rule (the log of a product is a sum; doubling P adds a fixed k ln 2); no calculator and no ln values are needed.**
  - Cards: `entropy` [IV]
  - Correct: SPLIT. Concede the arithmetic: doubling P only ADDS the same amount (k ln 2), it does not double S. Defend the idea: more probable means more entropy, and probabilities multiply while entropies add (loot odds 1/4 × 1/3 × 1/50 = 1/600).
  - Dodge: "Mixed things never un-mix." Goofy: "Entropy is just a tidy-minded word for tidying."
  - Gentler variant (optional): drop the ln symbol; claim "doubling the odds doubles the entropy" and let the push-back be "multiply the odds, add the entropies".
  - Note: the SOURCE CODE already ships an interactive ln math tool on this card in DEEP CODE.
- **C4J5 · VERA ARGUES BACK** — "A 6,000 K star shines 16× as brightly as a 3,000 K one. So a red 3,000 K star can never outshine a white 6,000 K star." Defend or concede? Tag: Ch III (colour and prism link) + IV (BONUS part). **⚠️ HEAVIER MATH: T⁴ and area ∝ radius² (16× and 4× are given).**
  - Cards: `stefan` [IV], `wien` [IV], `dispersion` [III]
  - Correct: SPLIT. Defend: for equal patches of surface the hotter one sends out far more light (T⁴). Concede: the card's fine print is "same-size bodies": total light also grows with surface area, so a star with 4× the radius (16× the area) at half the temperature matches it. BONUS: the radius² rule is not in the book.
  - Dodge: "Red things feel cooler." Goofy: "Red stars are shy."
  - Trap / limit: Per-area law quoted as a total-light law.
  - Gentler variant (optional): drop the radius part; the limit becomes "same size only".
- **C4J6 · VERA ARGUES BACK** — "Air molecules at room temperature move at a few hundred metres per second. The Moon's (0.17 g) escape speed is about 2.4 km/s (BONUS DATA). Typical speed is far below escape, so the Moon can keep an atmosphere. Case closed." Defend or concede? Tag: Ch III + IV (BONUS part).
  - Cards: `escape` [III], `equipart` [IV], `soundT` [IV]
  - Correct: SPLIT. Defend: heavy molecules at room temperature are far slower than escape, which is the right comparison. Concede: "typical" is not "every": molecules have a spread of speeds, the fast ones leave, light gases (hydrogen is 4× faster than oxygen) leave first, and the sunlit lunar day is far hotter than a lab (speed ∝ √T). BONUS: the "spread of speeds" leak-out is beyond the book.
  - Dodge: "The Moon has no wind." Goofy: "Air hates the Moon's accent."
  - Trap / limit: An average used as if it were a limit on each molecule.
  - Math: conceptual; speed ratios (√ of perfect squares) only.

## Reserve pool (not drawn by default)
- **Carnot at absolute zero** (argue): "Put the cold side at 0 K and every engine reaches 100 %." Split: the formula says yes; absolute zero can only be approached, and real engines sit below the ceiling.
- **Alien star dark line** (tools): a dark line at 589 nm in a star that peaks at 500 nm: which gas, how hot (`absorb`, `lines`, `wien`). Light math.
- **Coolant Swap, algebra edition** (tools, ⚠️ HEAVIER MATH): the Field Test's panel, with the final temperature T written as an unknown in a four-term equation (steel, ice, water, oil). The heavier alternative to C4E2, kept only if Gerry wants a "solve for T" item.
- **Perpetual loop** (mc): motor, generator and flywheel with every leak named; the four traps with `perpetual`.
- **Hill House, Earth edition** (tools): the 3 ft / 12 ft creek fraction; pure Chapter IV; duplicates C4R7's card.
- **Brownian jiggle** (mc, BONUS): the story's Brown / Einstein link; no card, so not used.

## Format counts and balance checklist
Totals: **30 items** (Moon 8, Mars 8, Earth 8, Jupiter 6), run size 5 + 4 + 3 + 3 = 15 questions (config unchanged).

| Format | Moon | Mars | Earth | Jupiter | Total |
|---|---|---|---|---|---|
| PICK YOUR TOOLS (`tools`) | M1, M4, M8 | R3, R4, R6 | E1, E2, E3 | | **9** |
| MULTIPLE CHOICE (`mc`) | M5 | R7 | E6 | | **3** (≤ 3 ✔) |
| COMMIT, THEN SEE (`commit`) | M3 | R5 | E4, E5 | | **4** |
| FIND THE BUG (`bug`) | M2, M7 | R8 | E7 | | **4** |
| PLAN THE FLIGHT (`plan`) | M6 | R1, R2 | E8 | | **4** (≥ 2 ✔) |
| VERA ARGUES BACK (`argue`) | | | | J1–J6 | **6** |

Chapter mix (by tag):
- Moon: Chapters I, III link in 3 of 8 (M3 density, M4 weight, M7 recoil); M1, M2, M5, M6, M8 pure IV.
- Mars: earlier chapters in 7 of 8 (R1 II+III, R2 III, R3 II+III, R4 I+III, R5 I, R6 III, R7 III); R8 pure IV (two laws chained).
- Earth: earlier chapters in 6 of 8 (E1 I, E2 I, E3 III, E5 III, E7 III, E8 I); E4, E6 pure IV (two laws combined).
- Jupiter: 4 of 6 (J1 III, J3 I/II, J5 III, J6 III); J2, J4 pure IV.
- Overall 20 of 30 draw on Chapters I–III.

Checklist:
- [x] All 6 formats appear; PLAN THE FLIGHT 4; MC 3 (sparing).
- [x] All 3 MC items (C4M5, C4R7, C4E6) list the 4 traps (close / true-but-irrelevant / special case / goofy) plus the assumption follow-up.
- [x] All 4 FIND THE BUG items (C4M2, C4M7, C4R8, C4E7) feature Fen, exactly one wrong line, earlier lines right, and a concrete damage.
- [x] Every PICK YOUR TOOLS item names verified card ids (above) and a Ch V decoy by exact id; later unlocked cards stay in the deck (engine default).
- [x] Every numeric item gives its answer unit (kPa, °C, min, cal, J, N, m, nm, K, ×, days, L) and a direction where it matters.
- [x] Gravity in decimals of g (0.17 g, 0.38 g, 1.00 g, 2.53 g); no calculus; no scratch pad; no trig, quadratics or two-equation systems.
- [x] Every Earth item (E1–E8) names its BUILT STEP / combination / iteration and ends with limits or an assumption part.
- [x] Every ⚠️ HEAVIER MATH item is flagged above with a gentler variant (C4R5, C4R8, C4J4, C4J5; C4J6 conceptual).
- [x] Spaceport Ferrum cast only; no brands. BONUS / BONUS DATA marked (E1 density of air, E2 ice, M3 ice, R5 sound speed, J2, J5, J6, constants).
- [x] Schema fit: id prefix `C4M` / `C4R` / `C4E` / `C4J`; `ch:4`; `part:'Heat Management'`.

## Mini-sims (4 new, small SVG animations added to `SIMS` in `vera-asks.js` at build time)
- **`plateau`** (C4M3): a beaker with an ice block and a thermometer column plus a time-versus-temperature trace beside it. The heater runs; the ice shrinks while the trace lies flat at 0 °C and the label counts grams of ice left and minutes; when the last ice goes the trace finally climbs. Caption: "Melting eats heat; the thermometer waits."
- **`echo`** (C4R5): top view, Avram's sensor and the far wall. A grey ghost pulse (the speed the sensor assumes) and a cyan pulse (the real, slower cold-air pulse) leave together; the ghost returns first, the cyan one later. Two readouts show "assumed 100 m" and "echo late, so the wall is really 95.7 m".
- **`walk`** (C4E4): a leak point and a dotted ruler. About 30 faint random walkers (seeded, deterministic) zig-zag out while a ring marks their typical distance after N, 4N and 9N steps; the ring radii grow as 1 : 2 : 3. Caption: "4× the steps, only 2× the distance."
- **`fringes`** (C4E5): the screen from above with two strips of bright bands: sodium (yellow, spacing s) above, the unknown flame (red-orange) below with its wider spacing, a bracket labelled with each spacing and the slits and screen drawn identical. Caption: "Same slits, same screen: longer wavelength, wider bands."
- Not reused: `glide`, `orbit`, `cable`, `filters` (Chapter III topics), `drips`, `canshot`, `mirror` (Chapter II topics).

## Open design choices for the owner
1. **Question count and id letters.** This plan follows the brief: **30 items (8 / 8 / 8 / 6)** and ids **C4M# / C4R# / C4E# / C4J#**. Note that the built Chapters II and III have **23 items (8 / 6 / 5 / 4)** and used M = Moon, R = Mars (`C2M1`…`C2R6`), so here `C4M` means Moon and `C4R` means Mars to stay consistent. If Gerry prefers Chapter III's size, cut to 23 by keeping Moon all 8; Mars C4R1, C4R3, C4R4, C4R5, C4R7, C4R8; Earth C4E1, C4E2, C4E3, C4E5, C4E7; Jupiter C4J1, C4J3, C4J5, C4J6. That still leaves every format, 2 plans (C4M6, C4R1), 2 MC (C4M5, C4R7) and 3 sims (`plateau`, `echo`, `fringes`). Larger pools only make a retry fresher; run size and pass rules stay unchanged.
2. **Heavier-math flags.** Keep the ⚠️ items as designed (C4R5, C4R8, C4J4, C4J5), or take the gentler variants? Everything else is arithmetic, ratios, one-step algebra or perfect-square roots.
3. **Deck decoys and a duplicate card id.** The deck is Chapters I–IV (66 cards) plus unlocked Ch V cards. **`lines` exists twice** (Ch IV.5 "Every element has a line fingerprint" and Ch V.4 "Lines of force"); the engine's deck keeps only the first, so the Ch V card never appears as a decoy, and a review link on `lines` would match both. **Resolved in v20 Milestone 1 (owner t17u):** the Ch V card id is now `fieldlines`, so both cards coexist in the deck.
4. **BONUS DATA given in the stem** (water 4,186, 4.19 J per cal, ice 80 cal/g and 0.92 g/cm³, air 1.22 kg/m³, sound 331 m/s, line wavelengths). Fine, or should some be hidden behind a card?
5. **Earth load.** E1, E3 and E8 are 4-step chains; E3 combines two engines AND a lift. If Earth feels heavy after the guinea-pig run, E3's lift step is the first to drop (ask the fuel-to-work total in kJ instead).
6. **Air as a buoyant fluid (C4E1).** The Ch I card is stated for water. Treating air as a fluid in Archimedes' principle is true but a small stretch beyond the card; mark it BONUS, or swap E1 for the reserve "Alien star" item?
7. **Calculator question.** Avram has no calculator or scratch pad. Items needing a decimal root (C4R5) or fourth power (C4R8) are the ones to watch; the existing SOURCE CODE math tools cover only sin / cos / tan / ln / vectors.
8. **Home and certification lines (to confirm when writing content).** Home: "I'm the examiner. You're the pilot, allegedly. Chapter IV: heat, work and the law nobody can cheat, plus whatever from Chapters I to III I feel like. Pick a planet." Cert: "Glasses off. You kept the books and they balance. Don't let it go to your head; it's already running hot."
9. **Housekeeping noticed while reading (not touched).** The Chapter IV picker page (`chapters/ch4/index.html`) still says "Files IV.4 and IV.5 arrive in the next build" though both are live; the VERA tile, `vera.html`, precache entries and `tools/test_vera_ch4.py` are build-milestone work.
