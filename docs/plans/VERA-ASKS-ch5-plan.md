# VERA ASKS · Chapter V — Question plan

**STATUS: IMPLEMENTED v21 (2026-12-12 ET; owner approved all recommendations in t25u).** Built as chapters/ch5/vera-data.js + vera.html, sims compass/race/coilmag/slosh, test tools/test_vera_ch5.py. Build notes: PICK YOUR TOOLS items require the core cards (the plan's extra context card, e.g. firstlaw in C5M4/C5E3, sits in review and is forgiven by the one-spare rule); second numeric parts of C5R3/C5E7 are shown in the worked solution (the engine has one numeric ask per item). Originally: DRAFT FOR APPROVAL (owner t24u). Planning only. No full prompts, no `chapters/ch5/vera-data.js`, no `vera.html`, no code. Format copied from `VERA-ASKS-ch4-plan.md` (which follows ch2/ch3). Rules from `docs/VERA-ASKS-AUTHORING.md` (incl. §14a v19 and §14b v20) and the owner's later notes (t12u Earth rule, t15u/t16u math-level rule, t17u "powers of 2, 3, 4 are fine; roots can be given in the stem", t17u "don't trim, we might build more", t17u/t18u "Moon and part of Earth = basic problem-solving; Jupiter = really analytical").

**Chapter V = "The Age of Electricity"** (File V; hub part **Power, Coils & Radio**, hub zone `armR`, icon `coil`; people Franklin · Volta · Ohm · Faraday · Maxwell; suit systems **POWER SYSTEMS** (Static Buffer V.1, Power Cell V.2, Regen Charger V.4), **COIL DRIVE** (V.3) and **RADIO LINK** (V.5); five files V.1 Sparks & Fluids · V.2 Frog Legs & the Pile · V.3 The Compass Twitch · V.4 The Bookbinder · V.5 The Field Becomes a Wave). Stamp: `part:'Power, Coils & Radio'` (exactly as in `assets/js/chapters.js`). The checkride **tests Chapters I + II + III + IV + V** (any lesson up to V).

Subfiles read for this plan (each `chapters/ch5/fN/` has `story.js` `toys.js` `field.js` `index.html`): toys = V.1 Coulomb's Balance, V.2 Build the Pile, V.3 Motor Rhythm, V.4 Shake the Magnet, V.5 Tune the Station; Field Tests = V.1 Levitation Contract, V.2 Brown-Out Triage, V.3 Hidden Cable, V.4 Plating Shop, V.5 Moon Ping. Each `fN/index.html` also carries the patch notes and a Lab Archive link.

## House rules (owner-approved, same as Chapters II to IV)
- Gravity always in decimals of g: Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g (never fractions). Where an item needs g it says e.g. "0.38 g, so g = 3.73 m/s²". Items that never touch gravity do not mention it (most of Chapter V is gravity-free, so only M4, R1, R3, R4, E8 carry a g).
- Stem on every checkride (units, "Good pilots follow checklists…", config unchanged). Every numeric item below states its answer unit.
- No scratch pad, no timer, **no calculus** (calculus stays in DEEP CODE). Flashes fine. Jupiter is **CLOAKED** until a perfect Earth run; clearing Jupiter uses the v20 ending line ("There isn't a heavier planet").
- Pass (config unchanged): Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3; half credit after a hint.
- World: **Spaceport Ferrum** (never the old short city name). Cast: Vera (examiner), Fenwick "Fen" Pell (intern, every FIND THE BUG), Torque (muscle, motors, cables, generators), Mister Slick (ice, coolant, cold baths), The Glare (lamps, flashes, sparks, mirrors). Original names only; no brands.
- Earth items need not all be BUILT STEPs: a BUILT STEP, a two-concept combination or a law iterated over a couple of steps all qualify (owner t12u). Each Earth item says which it is and ends with a limits / hidden-assumption part.
- **BONUS, NOT IN THE BOOK** marks anything beyond Gamow and the cards; **BONUS DATA** marks standard values. Every such value is **given in the stem**; Avram never has to remember a constant. Chapter V BONUS DATA used here: cell 0.75 V and 0.2 Ω; copper 0.017 Ω·mm²/m; silver 108 g per 26.8 A·h and density 10.5 g/cm³; speed of light 300,000 km/s; sound 331 m/s at 273 K; water 4,186 J per kg per °C; oscillator reference (1.25 mH, 80 pF, 2.0 µs); bar-to-bar force 1.8 mN/m; all invented "game" readings (gauge values, twist angles). **Coulomb's k = 8.99×10⁹ is never needed** (all Coulomb items are ratio or reference-case items, so no big powers of ten).
- Energy bridge used on purpose: the volt card says **volt = joule per coulomb**, the ampere is **coulomb per second**, so **power = volt × amp** follows in one line. It is not a card, so wherever it is used the item marks it **BONUS, NOT IN THE BOOK** and the worked solution derives it (R2, E3, E8). See open choice 2.

## Math-level flags (owner t15u/t16u: do NOT dumb down; flag heavier mid-high-school math, ask when in doubt)
Every item carries a **Math:** line. **⚠️ HEAVIER MATH** = needs a mid-high-school tool (non-perfect-square roots, large/small powers of ten or scientific notation, logs, trig, quadratics, two-equation systems). "Light" = arithmetic, ratios, one-step algebra, powers 2/3/4, square roots of perfect squares, unit-prefix labels (mN, µT, ms, pF). **No calculus, no logs, no quadratics, no two-equation systems and no inverse trig anywhere in this plan.** The primary design stays at the agreed target; each flag names an optional gentler variant for Gerry to accept or reject.

| ⚠️ item | Heavier math needed | Gentler variant (optional) |
|---|---|---|
| C5R5 flash and bang (follow-up part only) | orders of magnitude: 300,000 km/s ÷ 0.331 km/s ≈ 900,000 (a ratio of numbers six powers of ten apart); the µs delay of the light | Drop the follow-up; keep the distance part only (light math); or print "about a million times" |
| C5J6 "the number is only paperwork" | the claim quotes 3×10¹⁰ cm/s (scientific notation); no calculation | Write it as "thirty billion cm/s" |
| C5E5 (alternative only, not the primary) | absolute period T = 2π√(LC) with 10⁻³ and 10⁻¹² (non-square root, tiny powers) | **Primary already avoids it** (reference case: T ∝ √(LC), ratios of perfect squares) |
| C5R6 (alternative only, not the primary) | cos² of 60° (twist 30°) | **Primary uses a 45° twist** (cos² 45° = ½, the Chapter III level) |
Items marked "Math: light + note" use a one-unknown linear equation, a perfect-square root, a squared current or a chain of ratios only (C5E1, C5E3, C5E5, C5E7). The calculator question (open choice 4) is minor here: no item needs a decimal root or a fourth power.

## Verified SOURCE CODE cards (ch 1 to 5, 90 cards; no Chapter VI cards exist yet)
Checked against `assets/js/sourcecode-data.js` (evaluated, no duplicate ids; *dep* = deprecated card). Deck at Chapter V = all **90** cards of Chapters I to V, because Chapters VI to VIII are still locked and have no cards: **every Chapter I–IV card and every Chapter V card not named in an item is a distractor** (the engine's deck keeps only the first card of a repeated id; there are none left now that `fieldlines` is renamed). Authoring-guide open question on deck size (about 90) now bites: see open choice 6.
- **Ch I (10):** `pitch`, `intervals`, `atoms`, `lever`, `pulley`, `aristotle-motion` (dep), `density`, `buoyancy`, `reflection`, `refraction`.
- **Ch II (12):** `kepler1`, `kepler2`, `kepler3`, `slope`, `freefall`, `fall-alike`, `aristotle-fall` (dep), `pendulum`, `projectile`, `relativity`, `jupiter-moons`, `venus-phases`.
- **Ch III (21):** `newton1`, `newton2`, `newton3`, `recoil`, `rocket`, `gravity`, `moontest`, `orbitv`, `escape`, `tides`, `shape`, `precession`, `pascal`, `penetration`, `bernoulli`, `dispersion`, `rainbow`, `achromat`, `young`, `thinfilm`, `polar`.
- **Ch IV (23):** `boyle`, `gaylussac`, `kelvin-scale`, `heatmix`, `latent`, `caloric` (dep), `heatmotion`, `joule-eq`, `firstlaw`, `carnot`, `secondlaw`, `hillpump`, `perpetual` (dep), `kinetic`, `equipart`, `randomwalk`, `entropy`, `demon` (dep), `soundT`, `wien`, `stefan`, `lines`, `absorb`.
- **Ch V (24):** V.1 `earthmagnet`, `magplanets` (dep), `twokinds`, `induction`, `coulomb` · V.2 `galvani` (dep), `pile`, `volt`, `ohm`, `resist` · V.3 `oersted`, `ampere`, `tinycurrents`, `motor` · V.4 `electrolysis1`, `electrolysis2`, `faradaylaw`, `faradayeffect`, `fieldlines` (renamed from `lines` in v20) · V.5 `field`, `maxwell`, `emwave`, `oscillator`, `hertz`.
- Tempting decoys named per item below (`gravity` = same maths as Coulomb; `joule-eq` / `heatmix` for "heating"; `soundT` for "speed of a wave"; `recoil` for "equal pushes"; `pendulum` for "swinging").

## Liftoff on Moon, 0.17 g (8, draw 5): one law, used once, a hidden ingredient (basic problem-solving workout)

- **C5M1 · PICK YOUR TOOLS** — Mister Slick's frost-guard pads on the Moon dock carry like charges and push apart with 12 mN at 3 cm. A spark triples the charge on the second pad and Torque slides it out to 6 cm. What is the force on the FIRST pad now, and which way? Tag: Ch III + V.
  - Cards: `coulomb` [V], `twokinds` [V] (like charges push apart), `newton3` [III] (alt for the "same on both pads" step; decoys `gravity`, `oersted`, `ohm`)
  - Answer: force, **mN** (9 mN, direction: away from the other pad; seed varies the multiplier 2–4 and the distance factor 2–3).
  - Insight / step: Charge product ×3, distance ×2 so the square ×4: 12 × 3 ÷ 4. The push is the same size on both pads: the tripled pad does not push harder than it is pushed.
  - Trap / limit: Distance ÷2 only (×½), or ×3 on the first pad only; answering "pull" for like charges.
  - Math: light.
- **C5M2 · FIND THE BUG** — Fen checks a 20 m run of 0.25 mm² copper to the helmet lamp (copper 0.017 Ω·mm² per m, BONUS DATA, given) and finds 0.085 Ω: "tiny, any wire will do". The lamp browns out. Tag: Ch V.
  - Cards: `resist` [V] (decoys `ohm`, `pile`)
  - Lines: (1) copper 0.017 Ω·mm² per m ✓; (2) run is 20 m, wire is 0.25 mm² ✓; (3) **"resistance = 0.017 × 20 × 0.25 = 0.085 Ω: thicker wire is worse, so a thin wire is best" ✗**; (4) so the run is fine.
  - Numeric part: corrected resistance, **Ω** (1.36 Ω; seed varies length and gauge).
  - Insight / step: Resistance grows with length and **falls** with thickness: divide by the area (long and thin resists).
  - Trap / limit: Multiplying by the area. Why-choices: thickness is in the denominator, like a wider pipe (correct); resistance depends only on voltage; copper never resists.
  - Math: light (one division with decimals).
- **C5M3 · COMMIT, THEN SEE** (sim **`compass`**) — Under the hangar floor runs one of Torque's bus cables, and Avram's hiking compass sits just above it. With the current on, which way does the needle swing, and what happens when the current is reversed? Then: the gauge reads 24 µT at 8 cm from the cable; Torque doubles the current and Avram moves to 2 cm: what does the gauge read? Tag: Ch V.
  - Cards: `oersted` [V] (decoys `coulomb` (inverse square), `ampere`, `motor`, `earthmagnet`)
  - Prediction options: the needle swings to point at the cable (intuitive "attracted to the wire"); it stays on north because only magnets move needles; it swings sideways, across the cable, and flips when the current flips (correct).
  - Answer: field gauge, **µT** (192 µT: current ×2, distance 8 → 2 cm is ×4 closer; seed varies the numbers).
  - Insight / step: A current makes a field that circles the wire and falls off as 1 ÷ distance (not 1 ÷ distance²), and scales with the current.
  - Trap / limit: Using the inverse-square rule from Coulomb and gravity (×16 → 768 µT); ignoring the current doubling; thinking the hot wire or the air does it (Oersted's cardboard test). Follow-up (assumption): a long straight wire; a coil would concentrate the field.
  - Math: light.
- **C5M4 · PICK YOUR TOOLS** — Torque's crane winch on the Moon dock lifts a 300 kg crate 4.0 m at 0.17 g (g = 1.67 m/s²) on a 12 V battery; all the battery's work goes into the lift (ideal winch). How many coulombs does the battery push round? Tag: Ch III + IV + V.
  - Cards: `volt` [V], `newton2` [III] (weight from mass), `firstlaw` [IV] (decoys `ohm`, `pile`, `lever`)
  - Answer: charge, **C** (≈ 167 C; seed varies mass, height and battery volts).
  - Insight / step: Work = weight × lift (2,000 J, with the Moon weight); a volt is a joule **per coulomb**, so charge = work ÷ volts. Same battery on Earth would move six times the charge.
  - Trap / limit: 9.81 instead of 1.67; volts × work; confusing the answer with current (A). Follow-up (assumption): ideal winch, nothing lost to heat.
  - Math: light.
- **C5M5 · MULTIPLE CHOICE** — Vera rubs a rod and holds it over scraps of NEUTRAL paper on the Moon dock: the scraps jump up to the rod. Why does a charged rod pull on paper that carries no net charge? Tag: Ch V.
  - Cards: `induction` [V], `coulomb` [V], `twokinds` [V]
  - Correct: inside each scrap the opposite kind of charge slides toward the rod and the same kind is pushed to the far side; the near side is closer, so it pulls harder than the far side pushes.
  - The four traps:
    1. Close but no cigar: "The rod hands its charge to the paper, and then they attract." (the scraps jump before touching; after a touch the paper would be pushed away).
    2. True but irrelevant: "Like charges push apart and opposite charges pull together." (true; says nothing about neutral paper).
    3. Special case passed off as general: "It only works for paper; metal and glass can't be pulled." (any neutral object, conductor or not, shifts its charge a little).
    4. Goofy / Vera-dismissive: "Paper is just very impressionable." (Vera: "Noted for your file.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the force gets weaker with distance (Coulomb), so near beats far. Decoys: the paper is wet; the rod is made of amber.
  - Math: none.
- **C5M6 · PLAN THE FLIGHT** — The Glare's lamp reflector (a flat panel 20 cm²) needs a silver layer 0.0100 cm thick, plated at 3 A. The logbook says 1 A for 26.8 h plates 108 g of silver; silver is 10.5 g/cm³ (both BONUS DATA, given). Order the steps to find the plating time. Tag: Ch I + V.
  - Cards: `electrolysis1` [V], `density` [I] (decoys `electrolysis2`, `ohm`, `buoyancy`)
  - Answer: time, **min** (≈ 10.4 min; seed varies area, thickness and current).
  - Insight / step: A four-step chain: volume = area × thickness (0.20 cm³) → mass = volume × density (2.1 g) → charge needed is in proportion to the logbook run (2.1 ÷ 108 of 26.8 A·h = 0.52 A·h) → time = charge ÷ current. Real steps 4; decoys 2.
  - Trap / limit: Decoys: "time = mass ÷ current"; "multiply the atomic weight in again". Follow-up (assumption): every bit of current does the plating (no side reactions: card limit).
  - Math: light (one proportion, decimals).
- **C5M7 · FIND THE BUG** — Fen builds the brush timer for the Coil Drive: the rotor turns at 120 rpm and he sets "one flip per turn, so 2 flips a second". The rotor stalls and the arm hangs limp. Tag: Ch V.
  - Cards: `motor` [V] (decoys `ampere`, `faradaylaw`, `pitch`)
  - Lines: (1) 120 rpm = 2 turns each second ✓; (2) the coil lines up with the magnet twice every turn ✓; (3) **"so flip the current once per turn: 2 flips a second" ✗**; (4) set the timer to 2 flips a second.
  - Numeric part: flips per second, **flips/s** (4; seed varies the rpm).
  - Insight / step: The current must reverse every half-turn, so twice per turn; the motor is a drummer (the V.3 story's "off the beat and it stalls").
  - Trap / limit: Once per turn. Why-choices: it lines up twice a turn (correct); flipping once per turn would spin the coil backward; flips cost fuel.
  - Math: light.
- **C5M8 · PICK YOUR TOOLS** — Regen Charger bench test: a bar magnet pushed INTO a coil at 10 cm/s makes the meter read +0.50 V. Avram now pulls it OUT at 30 cm/s. What does the meter read, with sign? Tag: Ch V.
  - Cards: `faradaylaw` [V] (decoys `oersted`, `ampere`, `motor`, `electrolysis1`)
  - Answer: voltage, **V** (−1.5 V, direction/sign picker: opposite to the in-stroke; seed varies speeds).
  - Insight / step: A coil makes a push only while the field through it is **changing**; the faster the change, the bigger the push (×3 speed, ×3 volts); out-strokes push the opposite way.
  - Trap / limit: Same sign; no change in size ("same magnet, same push"); using the still magnet's 0.
  - Math: light.

## Liftoff on Mars, 0.38 g (8, draw 4): combine two concepts or iterate, mostly with Chapters I–IV

- **C5R1 · PLAN THE FLIGHT** — Torque's winch on Mars lifts a 150 kg crate 6.0 m at 0.38 g (g = 3.73 m/s²), powered by a 12 V battery pushing 25 A through an ideal motor. Order the steps to find how long the lift takes. Tag: Ch III + IV + V.
  - Cards: `newton2` [III], `firstlaw` [IV], `volt` [V]
  - Answer: time, **s** (≈ 11.2 s; seed varies mass, height, volts and amps).
  - Insight / step: A chain: weight = mass × 3.73 (560 N) → work = weight × lift (3,360 J) → charge = work ÷ volts (280 C) → time = charge ÷ amps (11.2 s). Real steps 4; decoys 2.
  - Trap / limit: Decoys: "use 9.81 m/s² because the winch was built on Earth"; "charge = work × volts". Follow-up (assumption): all the electrical work ends up as lift (no heat in the motor).
  - Math: light.
- **C5R2 · PLAN THE FLIGHT** — Mister Slick's coolant bath is warmed by a 6 Ω heater coil on a 12 V supply. How long to warm 0.50 L of water by 10 °C (water 1.00 kg per L, density, and 4,186 J per kg per °C, both BONUS DATA, given)? Tag: Ch I + IV + V.
  - Cards: `ohm` [V], `volt` [V], `firstlaw` [IV] (alt `joule-eq`, `heatmix`), `density` [I] (decoys `resist`, `pile`)
  - Answer: time, **min** (≈ 14.5 min).
  - Insight / step: Ohm: current = 12 ÷ 6 = 2 A → power = volts × amps = 24 W (a volt is a joule per coulomb and an amp is a coulomb per second: **BONUS, NOT IN THE BOOK**, derived in the solution) → heat needed = mass × 4,186 × 10 = 20,930 J → time = energy ÷ power. Real steps 4 (the litres-to-kilograms clause is part of step 3); decoys 2.
  - Trap / limit: Decoys: "time = energy ÷ current"; "power = volts ÷ ohms × 6". Follow-up (assumption): all the electrical energy ends up in the water (a lid, no leak).
  - Math: light.
- **C5R3 · PICK YOUR TOOLS** — Torque's levitation contract on Mars (0.38 g): a 2.0 g test ball floats exactly 3.0 cm above a fixed charge (the same two charges every time). He swaps in an 8.0 g ball. At what height does it float, and what electric push must hold it? Tag: Ch III + V.
  - Cards: `coulomb` [V], `newton2` [III] (weight is mass × 0.38 g), `gravity` [III] (decoy: same maths, wrong force)
  - Answer: height, **cm** (1.5 cm; follow-up part: push, **mN**, ≈ 29.8 mN = 0.008 kg × 3.73 m/s²; seed varies the mass ratio to 4× or 9×).
  - Insight / step: Floating means electric push = weight, so a 4× heavier ball needs a 4× stronger push; the push goes as 1 ÷ distance², so the distance is halved (not quartered). The weight uses Mars's g; the height ratio does not.
  - Trap / limit: ÷4 on the distance; using 9.81 for the push; thinking Mars's gravity changes the charges' push. Follow-up (assumption): same charges, ball treated as a point, a clear tube stops sideways drift.
  - Math: light (perfect-square ratios only).
- **C5R4 · PICK YOUR TOOLS** — Regen Charger drop test: a magnet released from rest falls 0.50 s through a tube and then shoots through a coil. On Earth (1.00 g) the coil meter peaks at 1.2 V. What does the same rig read on Mars (0.38 g)? Tag: Ch II + V.
  - Cards: `freefall` [II] (v = g t), `faradaylaw` [V] (decoys `newton2`, `oersted`, `projectile`)
  - Answer: voltage, **V** (≈ 0.46 V; seed varies the fall time and the Earth reading).
  - Insight / step: Speed after a fall grows with g × t, so on Mars the magnet arrives at 0.38 of the Earth speed; the induced push scales with the speed of change (×0.38). Two cards chained: one from Chapter II, one from V.
  - Trap / limit: ×0.38² (squaring the g); "same 1.2 V, a magnet is a magnet"; ×(1 ÷ 0.38). Follow-up (assumption): same magnet, same coil, coil placed at the right depth for the same 0.50 s.
  - Math: light (one multiplication by a decimal).
- **C5R5 · COMMIT, THEN SEE** (sim **`race`**) — A storm rolls over Spaceport Ferrum (do NOT fly a kite). Avram sees the flash and hears the bang 6.0 s later (sound 331 m/s, BONUS DATA, given). Which comes first, and how far away was the strike? Then: how many times faster than the sound did the light arrive? Tag: Ch IV + V.
  - Cards: `soundT` [IV] (speed of sound), `emwave` [V] (light speed; alt `hertz`; decoys `pendulum`, `kepler3`)
  - Prediction options: flash and bang arrive together (the intuitive "it all happens at once"); the bang first; the flash first, by seconds (correct).
  - Answer: distance, **km** (≈ 1.99 km; second part: ratio, **× faster**, ≈ 900,000×; seed varies the delay).
  - Insight / step: Treat the light as instant: distance = sound speed × the gap. Light is about a million times faster than sound, so over a few km the flash is ready in microseconds.
  - Trap / limit: Using the light speed on the delay (a silly 1.8 million km); halving for "there and back" (there is no round trip here). Follow-up (assumption): still air, and the strike is a point source.
  - **⚠️ HEAVIER MATH (follow-up only): orders of magnitude, 300,000 km/s ÷ 0.331 km/s ≈ 900,000.** Gentler variant (optional): drop the ratio; the primary distance part is light.
- **C5R6 · PICK YOUR TOOLS** — The Glare's mirror-visor test: two crossed polarising layers let nothing through. Faraday's heavy glass is slid between them and a magnet is switched on: it twists the light's wiggle direction by 45° (BONUS DATA, given). 80 W/m² reaches the second layer's front from the first: how much comes out the back? Tag: Ch III + V.
  - Cards: `faradayeffect` [V], `polar` [III] (decoys `dispersion`, `young`, `maxwell`, `refraction`)
  - Answer: intensity, **W/m²** (40 W/m²; seed varies the incoming value; twist stays 45°).
  - Insight / step: A magnet twists the light (Faraday); a twisted wiggle is now 45° from the second layer's blocking direction, so the Chapter III cos² rule lets ½ through. Switch the magnet off and the dark returns; reverse it and the twist reverses.
  - Trap / limit: "Light is not magnetic, so no change"; ×¼; counting the twist twice. Follow-up (assumption): the light is polarised and the glass is long enough to give exactly 45°.
  - Math: light. (Optional harder alternative: a 30° twist, cos² 60° = ¼ — would be flagged **⚠️ HEAVIER MATH: trig**; not in the primary.)
- **C5R7 · MULTIPLE CHOICE** — Avram's Regen Charger tops the suit's battery up on every step (Mars, 0.38 g). Avram: "Free power. The magnet never touches anything." Is it free? Tag: Ch IV + V.
  - Cards: `faradaylaw` [V], `firstlaw` [IV], `perpetual` [IV, dep]
  - Correct: not free: the current the coil makes pushes back on the moving magnet, so each joule of charge is paid for by a bit more effort in the step; the energy ledger still balances.
  - The four traps:
    1. Close but no cigar: "Free: the magnet and coil never touch, so there is no friction to pay for." (the cost is the push-back of the induced current, not friction).
    2. True but irrelevant: "A magnet sitting still in a coil makes no current." (true; the suit is moving).
    3. Special case passed off as general: "Free only in low gravity, where steps are light." (the push-back cost has nothing to do with g).
    4. Goofy / Vera-dismissive: "The magnet is secretly powered by Faraday." (Vera: "Noted.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the energy ledger holds: energy in = energy stored + heat out (nothing is made from nothing). Decoys: the coil is made of copper; the battery is new.
  - Math: none.
- **C5R8 · FIND THE BUG** — Fen ranges the relay satellite for the Radio Link: a ping returns after 24 ms (light 300,000 km/s, BONUS DATA, given) and he puts the dish at 7,200 km. The handover timing is off and the link drops. Tag: Ch I + V.
  - Cards: `emwave` [V], `reflection` [I] (the ping goes there and back; decoys `soundT`, `hertz`)
  - Lines: (1) 24 ms = 0.024 s ✓; (2) light covers 300,000 km each second ✓; (3) **"so the satellite is 300,000 × 0.024 = 7,200 km away" ✗**; (4) point the dish for 7,200 km.
  - Numeric part: distance, **km** (3,600 km; seed varies the delay).
  - Insight / step: The echo time is the **round trip**: halve it. (Moon Ping's "There and back. Don't forget the back.")
  - Trap / limit: Forgetting there-and-back. Why-choices: the signal went out and came back, so the distance is half of speed × time (correct); light is slower in space; the satellite moved.
  - Math: light (a ms to s conversion, one halving).

## Liftoff on Earth, 1.00 g (8, draw 3): creative construction, combination or iteration, plus limits

Every Earth item names how it earns its place (BUILT STEP, combination, or iteration) and ends with a limits follow-up. E1, E2, E6, E7 and E8 are the more "basic problem-solving" end of Earth; E3, E4, E5 are the heavier ones.

- **C5E1 · PICK YOUR TOOLS (+ limits)** — Two Slick-frozen metal spheres, +4q and +q (same kind), sit 9.0 cm apart on a frictionless ice rail. Where along the line between them would a small test charge feel NO net push? Tag: Ch III + V.
  - Cards: `coulomb` [V], `twokinds` [V] (decoys `gravity`, `moontest`, `newton3`, `ohm`)
  - Answer: distance from the big sphere, **cm** (6.0 cm; seed varies the charge ratio 4, 9 or 16 and the gap, so the answer is always a clean fraction).
  - BUILT STEP: Introduce an unknown and its complement: let x be the distance to the big charge and 9.0 − x to the small one (the S/P "let x" idea from Chapter III). Zero net push means the two pushes are equal: 4 ÷ x² = 1 ÷ (9.0 − x)². Square roots of both sides are perfect squares (√4 = 2): 2 ÷ x = 1 ÷ (9.0 − x), so x = 6.0.
  - Insight / step: The balance point sits nearer the SMALL charge, and 1 ÷ distance² is the whole story (the same shape as Newton's gravity).
  - Trap / limit: Splitting it 50/50; using 4 instead of √4 (x = 7.2). Limits follow-up: for opposite charges the pushes point the same way between them (no zero between, only outside); a point-like test charge that does not disturb the others; the charges are held still.
  - Math: light + note (one linear equation after perfect-square roots; same level as Chapter III E1).
- **C5E2 · PICK YOUR TOOLS (+ limits)** — Torque runs three identical bus bars side by side, 10 cm apart, each carrying 30 A the same way. Any two neighbours pull together with 1.8 mN per metre (BONUS DATA, given). What is the net force per metre on an OUTER bar, and on the MIDDLE bar? Tag: Ch III + V.
  - Cards: `ampere` [V], `newton3` [III] (alt `oersted`; decoys `coulomb`, `tinycurrents`, `motor`)
  - Answer: force per metre on an outer bar, **mN/m** (2.7 mN/m, toward the others; the middle bar: 0; seed varies the neighbour value).
  - BUILT STEP: Use the measured pair as the reference so no constants are needed, then add the pushes (a symmetry and superposition argument): the middle bar is pulled equally both ways (0), the outer bar is pulled by the near bar (1.8) and by the far bar at twice the distance (half as much: 0.9).
  - Insight / step: Currents pull on each other in proportion to I₁ × I₂ ÷ distance; forces from different neighbours simply add.
  - Trap / limit: Using the inverse-square rule (the far bar adds only ¼ → 2.25); forgetting the far bar (1.8); a nonzero middle bar. Limits follow-up: long parallel bars only; the 1 ÷ distance rule holds for long wires, not for short ones; forces add as arrows (same direction here).
  - Math: light (halving, adding).
- **C5E3 · PICK YOUR TOOLS (+ limits)** — Torque's generator delivers 24 kW to the dock through 400 m out and 400 m back of 10 mm² copper (0.017 Ω·mm²/m, BONUS DATA, given). The line voltage is 1,200 V. How much power does the wire itself waste as heat? Tag: Ch IV + V.
  - Cards: `ohm` [V], `resist` [V], `volt` [V], `firstlaw` [IV] (decoys `joule-eq`, `heatmix`, `pile`)
  - Answer: wasted power, **W** (544 W, about 2.3 % of the 24 kW; seed varies voltage and length).
  - BUILT STEP: Chase what stays fixed: the load takes 24 kW whatever the voltage, so current = power ÷ volts = 20 A (**BONUS, NOT IN THE BOOK**: power = volts × amps, from the volt and the ampere); the wire is a resistor (1.36 Ω); heat in a resistor = current² × resistance (**BONUS, NOT IN THE BOOK**: power × Ohm; the energy goes to heat as in Chapter IV's first law). Try the same job at 120 V in your head: 200 A and 54 kW wasted, more than the generator makes.
  - Insight / step: Raising the voltage cuts the current, and the waste goes as the **square** of the current: ×10 the voltage, ÷100 the waste.
  - Trap / limit: "Waste = current × resistance" (volts, not watts); using 24 kW ÷ 1.36 Ω; adding the wire length only once (one-way). Limits follow-up: steady current; the line resistance is fixed (copper warms and resists more); higher voltage needs better insulation.
  - Math: light + note (squares of 20 and 200; no algebra). Conceptually the heaviest Earth item: see open choice 2.
- **C5E4 · COMMIT, THEN SEE (+ limits)** (sim **`coilmag`**) — Regen bench: Avram's sleeve carries a coil and sweeps it past a fixed magnet at 0.20 m/s: the meter reads 0.60 V. Now the coil is held still and the magnet is swept past it at 0.20 m/s. What does the meter read? Then both move toward each other at 0.20 m/s each? Tag: Ch II + V (BONUS: relative-motion reading).
  - Cards: `faradaylaw` [V], `relativity` [II] (decoys `newton1`, `oersted`, `field`, `projectile`)
  - Prediction options: nothing (the field is in the magnet, so only a moving magnet counts); 1.20 V (a moving magnet works twice as hard); 0.60 V (correct: only the relative motion counts).
  - Answer: voltage with both moving, **V** (1.20 V; seed varies speeds and the reference reading).
  - BUILT STEP (combination): Take the measured sleeve case as the reference, then use Galileo's relativity (Chapter II): ride along with the magnet and you cannot tell which one moves, so the push depends on the speed between them. Both moving toward each other: 0.20 + 0.20 = 0.40 m/s relative, so ×2 (0.60 → 1.20 V).
  - Insight / step: Induction is about change, and change depends only on how fast they approach each other. (Foreshadows Chapter VI; the V.4 story hint "light and magnets" and Einstein's 1905 opening are **BONUS**, left out of the item.)
  - Trap / limit: Adding the speeds the wrong way (0 V); doubling for "two moving parts" when only one of them moves in the second case. Limits follow-up: steady, smooth, slow motion (Galileo's relativity works for smooth motion; a spinning or accelerating coil is not covered); the reading ∝ speed only while the coil and magnet are close.
  - Math: light.
- **C5E5 · COMMIT, THEN SEE (+ limits)** (sim **`slosh`**) — Radio Link tuning: two charged spheres joined by a wire and a coil slosh like a pendulum. A 1.25 mH coil with 80 pF of spheres gives a 2.0 µs swing (BONUS DATA, the toy's reference case, given). At the instant the spheres are completely empty, where is all the energy? Then: with the same coil, what sphere pair (in pF) gives a 4.0 µs swing? Tag: Ch II + V.
  - Cards: `oscillator` [V], `pendulum` [II] (alt `maxwell`; decoys `pitch`, `emwave`, `hertz`)
  - Prediction options: gone (an empty sphere has no energy); turned into heat in the wire; sitting in the coil's magnetic field (correct).
  - Answer: capacitance, **pF** (320 pF; seed varies the target period ×2 or ×3, so 4× or 9× the capacitance: 320 pF or 720 pF).
  - BUILT STEP: Use the measured case as the reference, so 2π and the units never have to be handled: the swing time goes as √(L × C) (BONUS formula; same pattern as a pendulum's time going as √length), so 2× the time needs 4× the L × C: 4 × 80 = 320 pF.
  - Insight / step: Energy sloshes between the electric field of the spheres and the magnetic field of the coil, like a pendulum between height and speed; every swing throws off a wave.
  - Trap / limit: ×2 on the capacitance (160 pF); making the time shorter by adding capacitance; "the energy is gone when the spheres are empty". Limits follow-up: no losses (real coils turn some into heat; big coils damp faster); the spheres' wave carries energy away too, so the sloshing dies down.
  - Math: light + note (square root of the perfect squares 4 and 9). **Alternative (not primary): absolute T = 2π√(LC)** — would be ⚠️ HEAVIER MATH (non-perfect-square root, 10⁻³ and 10⁻¹²).
- **C5E6 · MULTIPLE CHOICE (+ limits)** — Avram talks to Vera across the hangar with the Radio Link, and later from the Moon dock, where there is no air at all. What carries his voice? Tag: Ch IV + V.
  - Cards: `maxwell` [V], `emwave` [V], `field` [V]
  - BUILT STEP (concept): Name what is changing at the antenna: the antenna current changes, the changing electric field makes a magnetic field and the changing magnetic field makes an electric one; the pair can detach and travel by itself.
  - Correct: a wave of electric and magnetic fields that leaves the antenna and crosses the empty space, needing no air; light is the same thing.
  - The four traps:
    1. Close but no cigar: "The antenna's electric field reaches the receiver across the gap and tugs it, instantly." (a steady field carries no message and fields do not act instantly; a changing field travels at light speed).
    2. True but irrelevant: "Radio waves travel at the same speed as light." (true; says nothing about what carries them).
    3. Special case passed off as general: "It needs air to carry it, just like sound." (sound needs molecules, Chapter IV; this wave needs nothing).
    4. Goofy / Vera-dismissive: "Very small, very fast couriers on very small bicycles." (Vera: "Noted for your file.")
  - Follow-up (assumption): "Which assumption makes your answer true?" Correct: the antenna current keeps **changing** back and forth (a steady current only makes a steady field). Decoys: the Moon dock has a thin atmosphere; the receiver is made of iron.
  - Math: none.
- **C5E7 · FIND THE BUG (+ limits)** — Fen lights the helmet lamp from a pile (each cell 0.75 V and 0.2 Ω inside, lamp 10 Ω, 10 m of 0.25 mm² copper, so 0.68 Ω; all BONUS DATA, given). The lamp needs 0.30 to 0.35 A. He builds 4 cells: "3.0 V ÷ 10 Ω = 0.30 A, perfect". The lamp stays dim. Tag: Ch V.
  - Cards: `pile` [V], `ohm` [V], `resist` [V] (decoys `volt`, `coulomb`, `oersted`)
  - Lines: (1) lamp window 0.30–0.35 A ✓; (2) 4 cells × 0.75 V = 3.0 V ✓; (3) wire 0.017 × 10 ÷ 0.25 = 0.68 Ω ✓; (4) **"so the current is 3.0 V ÷ 10 Ω = 0.30 A" ✗**.
  - Numeric part: the real current of Fen's build, **A** (≈ 0.26 A); second part: how many cells actually fit the window, **cells** (5).
  - BUILT STEP (iteration): treat each cell as a push **plus** its own 0.2 Ω; total resistance = 0.2 × n + 10 + 0.68; try n = 4 (0.26 A, dim), n = 5 (0.32 A, lit), n = 6 (0.38 A, burnout).
  - Insight / step: The pile adds push, but also adds resistance inside the cells and the wire; "more cells" is not "linear current".
  - Trap / limit: Dividing the push by the lamp alone. Why-choices: the cells and wire resist too (correct); current is volts × ohms; cells lose charge when stacked. Limits follow-up: diminishing returns (current tends toward 0.75 ÷ 0.2 = 3.75 A for a tiny load), and the cell values hold only for fresh cells.
  - Math: light + note (three sums and divisions, iterated).
- **C5E8 · PLAN THE FLIGHT (+ limits)** — Spaceport Ferrum's river plant: 500 L of river water fall 20 m every second (1.00 g; water 1.00 kg per L); the turbine and generator together keep 80 % of the energy and feed a 500 V line. Order the steps to find the line current. Tag: Ch I + III + IV + V.
  - Cards: `density` [I], `newton2` [III], `firstlaw` [IV], `volt` [V] (decoys `hillpump`, `carnot`, `ohm`)
  - Answer: current, **A** (≈ 157 A; seed varies the flow, drop, efficiency and volts).
  - BUILT STEP (chained ledger): litres per second to kilograms per second (density, 500 kg/s) → weight falling each second (500 × 9.81 = 4,905 N) → energy per second = weight × drop = 98,100 W → 80 % kept = 78,480 W → current = power ÷ volts (**BONUS, NOT IN THE BOOK**: power = volts × amps). Real steps 4 or 5 (the efficiency step may be counted separately); decoys 3.
  - Trap / limit: Decoys: "use 0.38 g because the plant is on Mars" (it is on Earth); "current = power × volts"; "the 80 % applies to the voltage". Limits follow-up: an 80 % plant is a best guess; the river must be steady; the water keeps no speed at the bottom (all the fall pays).
  - Math: light (four-step arithmetic chain, kW sized numbers).

## Jupiter, 2.53 g, CLOAKED (6, draw 3)

All six give Vera's confident claim, then the stance options defend / concede / split / dodge / goofy with Vera's one push-back. Deeply analytical, in the style of Chapter II and IV Jupiter: each claim is half right, and the limit is where the card's own fine print sits. Math there is conceptual (numbers are in the claim).

- **C5J1 · VERA ARGUES BACK** — "Coulomb's law is Newton's gravity with charges instead of masses: same product over distance squared. So Gilbert and Guericke were right: magnets and electricity could have held the planets, just as well as gravity." Defend or concede? Tag: Ch III + V (the archive's "overreach" thread).
  - Cards: `coulomb` [V], `gravity` [III], `twokinds` [V], `magplanets` [V, dep]
  - Correct: SPLIT. Defend: the maths is the same shape (both go as 1 ÷ distance² and both multiply the two sources). Concede: electricity comes in two kinds that cancel and a planet holds equal amounts of each, so its net electric pull on another planet is about zero; gravity has only one kind, so it always adds up. That is why gravity won the sky.
  - Dodge: "The planets are too far apart for any force." Goofy: "Planets don't carry insurance."
  - Trap / limit: Same maths ≠ same behaviour; the difference is the sign (one kind vs two).
- **C5J2 · VERA ARGUES BACK** — "Franklin said current runs from plus to minus. But the moving bits inside a wire go from minus to plus. So Franklin got it backwards and every circuit diagram in the world is wrong." Defend or concede? Tag: Ch I (atoms: the moving bits) + V.
  - Cards: `twokinds` [V], `pile` [V], `ohm` [V], `atoms` [I]
  - Correct: SPLIT. Defend: the bits that actually move in a metal wire are the negative ones, so the real traffic runs the other way (the first hint of the electron, Chapter VII). Concede: the diagram is not "wrong": heating, Ohm's law and the compass swing all come out the same whichever way you label the arrow, as long as you stay consistent; and in a salt bath BOTH signs of particle move.
  - Dodge: "Franklin was a busy man and went fishing for lightning." Goofy: "The bits ran the wrong way just to annoy him."
  - Trap / limit: "Wrong" needs a test; a convention is not a measurement. Consistency of the sign, not the sign.
- **C5J3 · VERA ARGUES BACK** — "Ohm: double the voltage, double the current. A lamp on 6 V draws 1.0 A, so on 12 V it draws 2.0 A. Every time. It's a law." Defend or concede? Tag: Ch IV + V.
  - Cards: `ohm` [V], `resist` [V], `kinetic` [IV], `wien` [IV]
  - Correct: SPLIT. Defend: for a cool metal wire at a steady temperature the current really is in proportion to the push (the schoolteacher's measurements). Concede: a lamp's wire is hot and glowing, a hot wire resists more (the jiggling atoms in the way, Chapter IV), so the current rises by less than double. Ohm's "law" is a good rule for the case he tested, not a universal rule.
  - Dodge: "Nobody makes 12 V lamps for the Moon." Goofy: "Lamps get stage fright at 12 V."
  - Trap / limit: A proportionality that holds only while R stays fixed.
- **C5J4 · VERA ARGUES BACK** — "Iron filings show Faraday's lines of force, so the lines are real threads in space, like rubber bands: they stretch, they snap, and that is how magnets pull." Defend or concede? Tag: Ch III (gravity "action at a distance") + V.
  - Cards: `fieldlines` [V], `field` [V], `maxwell` [V], `gravity` [III]
  - Correct: SPLIT. Defend: the field is real: it carries a push through empty space, no jumping across, and it can hold energy and detach as waves. Concede: the *lines* are a picture: the field is there everywhere, not only on the lines the filings happen to draw; crowding of lines means strength; and the rubber-band picture gives no waves, no speed limit, no energy. Faraday used it with little maths; Maxwell turned it into equations.
  - Dodge: "Filings are just iron." Goofy: "The rubber bands are on strike."
  - Trap / limit: Mistaking the map for the territory (and the territory is real).
- **C5J5 · VERA ARGUES BACK** — "Coulomb's law is exact: two charges q₁ and q₂ at distance r always push with q₁ × q₂ ÷ r², full stop. Fire two like charges side by side down a tunnel at high speed and the push between them does not change." Defend or concede? Tag: Ch II (relativity) + V (BONUS part).
  - Cards: `coulomb` [V], `ampere` [V], `oersted` [V], `relativity` [II]
  - Correct: SPLIT. Defend: ride along with them and they are at rest, so Galileo's relativity says Coulomb's rule is all you measure there. Concede: from the tunnel wall two charges moving side by side are two parallel currents, and parallel currents pull together (Ampère), shaving a bit off the push; the card's own fine print says moving charges add magnetic forces. So the push depends on who is looking, a loose thread that Chapter VI will pull. BONUS: the cancellation as the speed nears light speed is beyond the book.
  - Dodge: "Nobody can build that tunnel." Goofy: "Charges don't like the commute."
  - Trap / limit: A static law used for moving charges (the Coulomb card's limits).
- **C5J6 · VERA ARGUES BACK** — "Maxwell's famous number, 3×10¹⁰ cm/s, came from converting between two sets of electrical units. A conversion factor is a human choice, like inches to cm, so 'light is an electromagnetic wave' is just paperwork." Defend or concede? Tag: Ch IV (a wave speed set by the medium) + V. **⚠️ HEAVIER MATH (read-only): scientific notation in the claim; no calculation.**
  - Cards: `emwave` [V], `maxwell` [V], `hertz` [V], `soundT` [IV]
  - Correct: SPLIT. Defend: the number's *value* in cm/s depends on the units and on how you define electrical units, so a bare number proves nothing. Concede: the factor came out as a **speed**, and the speed of light was already measured separately long before he was born; two unrelated measurements agreeing exactly cannot be paperwork. Then Hertz's spark across the room confirmed the waves are real (Gamow's point: when two numbers that shouldn't be related turn out equal, pay attention).
  - Dodge: "Maxwell never measured anything himself." Goofy: "Two numbers met in a bar and agreed."
  - Trap / limit: Mixing the label (units) with the ratio (a real speed).
  - Gentler variant (optional): write "thirty billion cm/s".

## Reserve pool (not drawn by default)
- **Moon Ping, reloaded** (tools): the Field Test's echo off the Moon with a new forecast; duplicates the Field Test, so kept in reserve.
- **Hidden cable, reading ratio** (tools, **⚠️ HEAVIER MATH: inverse tangent**): the Field Test's 21.8° / 11.3° / 4.6° readings; needs ∠ = atan(ratio). Not used (owner: no inverse trig).
- **Brown-Out Triage, algebra edition** (tools, ⚠️ HEAVIER MATH): three limbs with a copper budget as a two-equation system; kept out.
- **Electrolysis law 2 ID** (tools): from the same-charge series bath, find a new metal's charge per ion (Plating Shop); duplicates the Field Test. If we want more Moon items, this is the first to add.
- **Leyden jar** (mc): why a foil jar stores charge on the inside (capacitor); no quantitative card.
- **Galvani's frog** (bug): Fen blames the animal for the twitch; `galvani` is the deprecated card.
- **Two coils on an iron ring** (commit): the Aug 1831 on/off pulses; would need a 5th sim.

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

Chapter mix (by tag), against "overall ~20 of 30":
- Moon: Chapters I, III link in 3 of 8 (M1 III newton3, M4 III + IV, M6 I density); M2, M3, M5, M7, M8 pure V.
- Mars: earlier chapters in **8 of 8** (R1 III+IV, R2 I+IV, R3 III, R4 II, R5 IV, R6 III, R7 IV, R8 I).
- Earth: earlier chapters in 7 of 8 (E1 III, E2 III, E3 IV, E4 II, E5 II, E6 IV, E8 I+III+IV); E7 pure V (iteration).
- Jupiter: 6 of 6 (J1 III, J2 I (light tie), J3 IV, J4 III, J5 II, J6 IV).
- **Overall 24 of 30** draw on Chapters I–IV (target ~20; the 4 weakest ties to trim if wanted are M1's newton3 clause, E1's gravity link, J2's atoms link and E6's soundT link). Chapter coverage across I–IV: I (M6, R2, R8, E8, J2), II (R4, E4, E5, J5), III (M1, M4, R1, R3, R6, E1, E2, E8, J1, J4), IV (M4, R1, R2, R5, R7, E3, E6, E8, J3, J6).

Checklist:
- [x] All 6 formats appear; PLAN THE FLIGHT 4; MC 3 (sparing).
- [x] All 3 MC items (C5M5, C5R7, C5E6) list the 4 traps (close / true-but-irrelevant / special case / goofy) plus the assumption follow-up.
- [x] All 4 FIND THE BUG items (C5M2, C5M7, C5R8, C5E7) feature Fen, exactly one wrong line (earlier lines right) and a concrete damage (brown-out lamp, limp arm, dropped link, dim lamp).
- [x] Every PICK YOUR TOOLS item names verified card ids (above) and decoys by exact id; later unlocked cards do not exist yet, so all unused Ch I–V cards are distractors (90-card deck).
- [x] Every numeric item gives its answer unit (mN, Ω, µT, C, min, flips/s, V, s, cm, km, W/m², pF, W, A, mN/m, cells, ×) and a direction/sign where it matters (M1, M8, E2).
- [x] Gravity in decimals of g (0.17 g, 0.38 g, 1.00 g, 2.53 g); no calculus; no scratch pad; no trig, logs, quadratics, inverse trig or two-equation systems; no old short city name.
- [x] Every Earth item (E1–E8) names its BUILT STEP / combination / iteration and ends with limits or an assumption part.
- [x] Every ⚠️ HEAVIER MATH flag is listed in the table with a gentler variant (C5R5 follow-up, C5J6; alternatives for C5E5 and C5R6 are not primaries).
- [x] Spaceport Ferrum cast only; no brands. BONUS / BONUS DATA marked (R2, E3, E8 power = volts × amps; E3 heat = current² × resistance; E4 relative-motion reading; E5 oscillator formula; M6 silver data; J5 cancellation).
- [x] Schema fit: id prefix `C5M` / `C5R` / `C5E` / `C5J`; `ch:5`; `part:'Power, Coils & Radio'`.

## Mini-sims (4 new, small SVG animations added to `SIMS` in `vera-asks.js` at build time)
- **`compass`** (C5M3): top view of a cable (a dot for current coming toward you, a cross for current going away) with two little compass rings, one at 8 cm and one at 2 cm. The current switches on: both needles swing sideways (across the cable), the near one four times as far; a quick reversal flips both. Caption: "The needle never points at the wire; it swings round it, and flips with the current."
- **`race`** (C5R5): top view of the strike and Avram. A bright flash dot crosses the whole gap in one frame (readout "light: 0.000007 s") while a grey ring of sound creeps out and arrives after the counter reaches the delay ("sound: 6.0 s"); a two-line timeline underneath. Caption: "The flash was ready long before the bang."
- **`coilmag`** (C5E4): a bar magnet and a coil with a needle meter, in three short panels: coil sweeping past a fixed magnet, magnet sweeping past a fixed coil (same swing), both approaching (double swing); a frozen "held still" panel with a flat needle. Caption: "Only how fast they approach each other counts."
- **`slosh`** (C5E5): two spheres with a wire and coil; two energy bars (electric, magnetic) swing in opposition while a ghost pendulum swings beside them; at the instant the spheres are empty the magnetic bar is full; a slow decay and a faint ring leaves the wire each swing. Caption: "Empty spheres, full coil: the energy is in the magnetic field."
- Not reused: `glide`, `orbit`, `cable`, `filters` (Chapter III), `drips`, `canshot`, `mirror` (Chapter II), `plateau`, `echo`, `walk`, `fringes` (Chapter IV). Ids `compass`, `race`, `coilmag`, `slosh` do not collide with any existing sim id.

## Open design choices for the owner
1. **Question count and id letters.** Per the brief and t17u: **30 items (8 / 8 / 8 / 6)**, ids **C5M# / C5R# / C5E# / C5J#** (M = Moon, R = Mars, like `C2M`/`C2R` and `C4M`/`C4R`). Not trimmed (owner t17u). The Reserve pool above is ready if we ever build more rather than fewer.
2. **How much "Chapter V physics" is too heavy?** Gerry's Chapter IV worry (the underlying physics may be a notch heavy for end of middle school / early high school) applies here too, so the load is named: (a) **power = volts × amps** (R2, E3, E8) and **heat = current² × resistance** (E3) are *not* cards; each is derived in the solution from the volt and ampere cards and marked BONUS. If that is too much, I can restate R2/E8 via charge (energy = volts × coulombs, no "power") and replace E3 with the 2-wires-at-a-distance item from the Reserve pool; (b) the **LC oscillator** (E5) uses a BONUS formula, kept ratio-only; (c) E4 uses Galileo's relativity on Faraday's coil (a bonus link that sets up Chapter VI); (d) E1 is the "let x and 9.0 − x" item at Chapter III E1's level. Ask when in doubt: which of (a)–(d) should stay at full strength?
3. **Heavier-math flags.** Keep **C5R5**'s follow-up (order-of-magnitude ratio) and **C5J6**'s scientific notation as designed, or take the gentler variants? Everything else is arithmetic, ratios, perfect-square roots, squares of 20 or 200, or ms-to-s conversions.
4. **Calculator / numbers.** No item needs a non-perfect root or a fourth power (nothing like Chapter IV's √(250 ÷ 273)). The big/small powers of ten are never computed (Coulomb's k is not used; prefixes mN, µT, ms, pF are labels only).
5. **New recurring characters or settings?** None needed: Chapter V's story has only Avram and Vera, plus historical figures. We could add two cheap continuity touches, owner's call: (a) the **yellow rubber duck** from V.2's bench ("It's yours. You tell me.") as a recurring prop in Vera's lines, and (b) the **Ledger** (Avram's running "wrong calls" tally, "LEDGER: AVRAM, TEN/ELEVEN") as a Vera quip on turbulence. Locations to use: **Spaceport Ferrum River Plant** (E8), **Relay Tower / satellite dish** (R8, E5, E6), **Moon dock** (M1, M4). The cast placement per item: Torque (M3, M4, R1, R3, E2, E3, E8), Mister Slick (M1, R2, E1), The Glare (M6, R6), Fen (M2, M7, R8, E7), Vera (M5, M8, R5, E5, E6, all J).
6. **Deck size (90 cards).** The PICK YOUR TOOLS deck now holds **all 90 cards** (the authoring guide's open question 20). It stays as is unless Gerry wants it grouped by topic; the engine already groups by chapter (ROM chips).
7. **Home and certification lines (to confirm when writing content).** Home: "I'm the examiner. You're the pilot, allegedly. Chapter V: sparks, cells, coils and a field that turned out to be light, plus whatever from Chapters I to IV I feel like. Pick a planet." Cert: "Glasses off. Power, motors and a radio, and the books balance. Don't let it go to your head; it's already live." Jupiter ending: uses the v20 line (no heavier planet).
8. **BONUS marks.** The BONUS-heavy items are R2, E3, E4, E5, E8, J5; the J-tier BONUS parts are in the "split" explanations only, as in Chapter IV.

## Side catches for the `v21` build (found while reading Chapter V; none touched)
- **No VERA tile, `vera.html` or hub stamp yet for Chapter V.** `chapters/ch5/index.html` lacks `vera-asks.css`, `vera-tile.js` and the `PW_VERA_TILE(5,'V',5,…)` call; add `chapters/ch5/vera.html` (copy from ch4), `vera-data.js` (`ch:5`, `part:'Power, Coils & Radio'`, `homeLine`, `certLine`), sw.js precache for both, and `tools/test_vera_ch5.py`. The hub already shows `FLIGHT CERTIFIED` for any chapter with `vera.cert`, so the stamp needs no new code; verify it for the `armR` zone. The hub part string must match `chapters.js` exactly (**Power, Coils & Radio**, not "Power Systems").
- **`PW_SC_VERA` has no entries for 5.1–5.5** (`assets/js/sourcecode-data.js` lines 8–26 stop at '4.5'), so every Chapter V unlock panel falls back to the generic "Decrypted." line. Worth five one-liners in Vera's voice.
- **Stale comment** at the head of the Chapter V card block: "build-ch5 M2: V.1–V.3" (the block now holds V.1–V.5).
- **Card title clash:** `induction` ("Induction: charged things pull neutral things") and `faradaylaw` ("Induction: a changing field makes a current") both start with "Induction" in the deck chips; suggest "Charge induction: …" and "Magnetic induction: …" (titles only; ids stay).
- **Stale branch in `chapters/ch5/index.html`:** the "IN THE NEXT BUILD" / `.sub.soon` code path is dead (all five files are `state:'play'`); harmless, can be removed (same pattern as Chapter IV's cleaned banner). Its lead says "Three systems" while listing five files; fine, but note the part names (Static Buffer, Power Cell, Coil Drive, Regen Charger, Radio Link) differ from the three systems.
- **Card-id quirks now clean:** `fieldlines` (renamed v20) and Ch IV `lines` coexist; no duplicate ids across the 90 cards; `field` and `fieldlines` are close in name (decoys for each other in C5J4, deliberate). Dep (deprecated) cards: `magplanets`, `galvani` (Chapter V), `aristotle-motion`, `aristotle-fall`, `caloric`, `perpetual`, `demon`.
- **Units in the cards:** `emwave` states c as 3×10¹⁰ cm/s while our items give 300,000 km/s as BONUS DATA; the item stems should print one unit only (km/s) and the solution can mention the card's cm/s.
- **Spaceport Ferrum:** `grep` finds no old short city name in `chapters/ch5` or Chapter V docs; Chapter V itself never names the city, so none of the story needs renaming.
