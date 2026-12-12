# SOURCE CODE: the vault of laws (script)

Owner-approved 2026-12-11 [pt42u]. Built into Chapters I and II in `build-source` (site build v10). **This file is generated from `assets/js/sourcecode-data.js`, the single source of truth; edit the data file and regenerate.**

## Concept
- Name: **SOURCE CODE**. The laws are the code the universe runs on; the suit works because Avram keeps decoding more of it.
- On completing a lesson: hologram **LAW DECRYPTED** with the new card(s) and one dry Vera line; FILE IT flies them into the vault. Only on the first completion; never in admin read-only mode.
- Vault: hub entry under the Lab Archive; grouped by chapter; topic chips ALL, Sound, Forces, Fluids, Light, Motion, Orbits, Matter; locked cards are scrambled ENCRYPTED tiles with "finish file X to decrypt".
- Unlock: chapter I lesson 1 = `ch[1].built`; every other lesson = `ch[N].subs[k]`. Professor Mode opens all; nothing is written.
- Card: plain sentence, equation (KaTeX, vendored, offline), tap-a-symbol legend (meaning + SI unit), worked example from the game, who and when, limits / patched later, BONUS line where needed.
- `eqFull` = the later "full version" slot (label constant `PW_SC_FULL_LABEL` = "FULL VERSION"; no toggle shown yet).
- **MATH TOOL: sine** (owner t43u): tapping `sin` in an equation or its legend chip opens a pop-up with a draggable right triangle (opposite and hypotenuse highlighted), $\sin\theta = \text{opposite}/\text{hypotenuse}$, live value, one line of intuition. Reusable: cos and tan slot into the same component.

## Vera lines (hologram)

- I.1: "Decrypted. The universe was running this code long before anyone could read it. Pythagoras read it with one string."
- I.2: "Two laws installed, one law crashed. Keep the crash. It’s educational."
- I.3: "Density and buoyancy. Also known as: how to catch a goldsmith."
- I.4: "This one sat inside Ptolemy’s own table for 1,400 years. You took an afternoon. Don’t let it go to your head."
- II.1: "Three laws. Kepler fought Mars for years to get the first one. You may feel smug for eight seconds."
- II.2: "Gravity, decrypted. Aristotle’s version is now officially deprecated. Two thousand years of bugs, closed."
- II.3: "Two motions, one parabola. The ship never needed to know."
- II.4: "No formula this time. Just evidence. Sometimes that’s the bigger file."

## I.1

### 1. String length sets the pitch  (LAW · Sound · id `pitch`)

- **Plain:** Shorten a vibrating string and its note goes up: the frequency is inversely proportional to the length that vibrates.
- **Equation:** $f\;\propto\;\dfrac{1}{L}$
- **Full version (`eqFull`, hidden for now):** $f=\dfrac{1}{2L}\sqrt{\dfrac{T}{\mu}}$
  - $f$: frequency: vibrations per second (hertz (Hz))
  - $L$: length of string that vibrates (metre (m))
  - $T$: tension in the string (newton (N))
  - $\mu$: mass per metre of string (kg/m)
- **Worked example:** The monochord’s open string plays 220 Hz. Slide the bridge so half the string rings: $L \to \tfrac12 L$, so $f = 2 \times 220 = 440$ Hz, one octave up.
- **Who / when:** Pythagoras and his school, about 500 BC
- **Limits / patched later:** Pythagoras had the ratios but not the reason. Why a string vibrates this way waited for the physics of waves, about 2,000 years later.
- **Full-version note:** BONUS, NOT IN THE BOOK: the full formula with tension and string mass is modern physics.
### 2. Simple ratios sound sweet  (LAW · Sound · id `intervals`)

- **Plain:** Two notes blend best when their string lengths are in small whole-number ratios: octave 1 : 2, fifth 2 : 3, fourth 3 : 4.
- **Equation:** $\dfrac{L_2}{L_1}=\tfrac12\,\text{octave},\ \tfrac23\,\text{fifth},\ \tfrac34\,\text{fourth}$
  - $L_1$: length of the first (whole) string (metre (m))
  - $L_2$: length of the second string (metre (m))
- **Worked example:** In the lock-in challenge the FIFTH sits at two thirds of the string, so the 220 Hz open note becomes $\tfrac32 \times 220 = 330$ Hz. The FOURTH, at three quarters, gives $\tfrac43 \times 220 \approx 293$ Hz.
- **Who / when:** Pythagoras and his school, about 500 BC
- **Limits / patched later:** The first time anyone tied pure numbers to something you can hear. The Pythagoreans went further and claimed the planets hum in ratios too. That part did not survive.
### 3. Everything is made of atoms  (PROPOSITION · Matter · id `atoms`)

- **Plain:** Matter is built from tiny pieces that cannot be cut, moving through empty space. Different stuff means different atoms and arrangements.
- **Worked example:** Democritus reasoned it with no lab at all: keep breaking a stone and you must reach a piece that cannot be broken. His four kinds (stone, water, air, fire) explained burning wood as fire atoms escaping.
- **Who / when:** Democritus, about 400 BC
- **Limits / patched later:** His four kinds of atom were wrong, and real atoms can be split. The real thing gets decrypted in Chapter VIII.

## I.2

### 4. The law of the lever  (LAW · Forces · id `lever`)

- **Plain:** A lever balances when each weight times its distance from the pivot is the same on both sides. A small weight far out balances a big weight close in.
- **Equation:** $F_1\,d_1=F_2\,d_2$
  - $F_1$: weight (force) on side 1 (newton (N))
  - $d_1$: distance of weight 1 from the pivot (metre (m))
  - $F_2$: weight (force) on side 2 (newton (N))
  - $d_2$: distance of weight 2 from the pivot (metre (m))
- **Worked example:** In the lever toy the 6 kg block balances the 2 kg block when $6 \times d_1 = 2 \times d_2$, so $d_2 = 3\,d_1$: the light block must sit three times farther from the pivot.
- **Who / when:** Archimedes of Syracuse, about 250 BC
- **Limits / patched later:** Exact for a rigid beam at rest. Later physics calls force × distance the turning effect (torque) and uses it for anything that rotates.
### 5. Pulley advantage  (LAW · Forces · id `pulley`)

- **Plain:** With n strands of rope sharing a load, you pull with only 1/n of the force, but you must haul n times as much rope. No free lunch.
- **Equation:** $F=\dfrac{W}{n},\qquad s=n\,h$
  - $F$: your pull (newton (N))
  - $W$: load to move (newton (N))
  - $n$: number of strands holding the load (no unit)
  - $s$: rope you haul (metre (m))
  - $h$: distance the load moves (metre (m))
- **Worked example:** Job 1, The Slipway: a 1,200 drag and a 400 force limit. With $n = 3$, $F = 1200 / 3 = 400$, just enough. The ship moves 20 m, so you haul $3 \times 20 = 60$ m of the 80 m coil.
- **Who / when:** Archimedes of Syracuse, about 250 BC
- **Limits / patched later:** Ideal pulleys have no friction and weightless rope; real rigs lose a little. Force × distance stays the same either way: that is the idea of work and energy, Chapter IV.
### 6. Aristotle: motion needs a push  (DEPRECATED · Motion · id `aristotle-motion`)

- **Plain:** Aristotle taught that a body moves only while something pushes it, and goes faster the harder the push. Stop pushing and it stops.
- **Equation:** $v\;\propto\;F$
  - $v$: speed (m/s)
  - $F$: the push (newton (N))
- **Worked example:** It matches the crate in the lab: stop pushing and it stops. That is friction at work, not a law of motion. On ice the crate keeps sliding.
- **Who / when:** Aristotle, about 350 BC
- **Patched by:** Galileo showed that motion carries on by itself unless something stops it (Chapter II), and Newton made it his first law (Chapter III). A push changes motion; it is not needed to keep it.
- **BONUS, NOT IN THE BOOK:** Aristotle wrote no equations; the formula is his rule in modern symbols.

## I.3

### 7. Density  (LAW · Fluids · id `density`)

- **Plain:** Density is how much mass is packed into each bit of space. Same mass, denser material, less space taken up.
- **Equation:** $\rho=\dfrac{m}{V}$
  - $\rho$: density (Greek letter rho) (kg/m³ (the toy uses g/mL))
  - $m$: mass (kilogram (kg))
  - $V$: volume (cubic metre (m³))
- **Worked example:** The crown tester drops 1,000 g of each metal. Gold, 19.3 g/mL: $V = 1000/19.3 \approx 51.8$ mL of overflow. Silver, 10.5 g/mL: $V \approx 95.2$ mL. A crown that spills more than 51.8 mL has silver mixed in.
- **Who / when:** Archimedes of Syracuse, about 250 BC
- **Limits / patched later:** Density shifts a little with temperature, and a lot for gases under pressure. For a metal or water in the lab, treat it as fixed.
### 8. Archimedes’ principle  (LAW · Fluids · id `buoyancy`)

- **Plain:** Anything in a fluid is pushed up by a force equal to the weight of the fluid it pushes out of the way.
- **Equation:** $F_b=\S{rho}{\rho_{\text{fluid}}}\,V\,g$
  - $F_b$: buoyant force (the upward push) (newton (N))
  - $\rho_{\text{fluid}}$: density of the fluid (water: 1,000) (kg/m³)
  - $V$: volume of fluid pushed aside (cubic metre (m³))
  - $g$: gravity’s pull per kilogram, 9.8 (N/kg (= m/s²))
- **Worked example:** The 1 kg gold lump pushes aside 51.8 mL of water, which has a mass of 51.8 g. So $F_b = 1000 \times 0.0000518 \times 9.8 \approx 0.51$ N. Under water the gold seems to weigh 9.3 N instead of 9.8 N.
- **Who / when:** Archimedes of Syracuse, about 250 BC
- **Limits / patched later:** True for any fluid, air included: that is why balloons rise. Archimedes stated it in words; the formula with $g$ is modern notation.

## I.4

### 9. The law of reflection  (LAW · Light · id `reflection`)

- **Plain:** A mirror sends light off at the same angle it came in, both angles measured from the line straight out of the mirror (the normal).
- **Equation:** $\theta_i=\theta_r$
  - $\theta_i$: angle of the incoming ray, from the normal (degree (°))
  - $\theta_r$: angle of the reflected ray, from the normal (degree (°))
- **Worked example:** Aim a beam at a mirror 30° from the normal and it leaves 30° on the other side. Heron noticed that this is also the shortest possible path from the lamp to your eye via the mirror.
- **Who / when:** Euclid, then Heron of Alexandria, about 300 BC and the 1st century AD
- **Limits / patched later:** Perfect for a smooth mirror. Rough surfaces scatter light every way, which is why paper is not a mirror.
### 10. Refraction: the rule in Ptolemy’s table  (LAW · Light · id `refraction`)

- **Plain:** Light entering water bends toward the normal. The sines of the two angles keep the same ratio, about 1.33 for air into water.
- **Equation:** $\dfrac{\sin\theta_1}{\sin\theta_2}=n\approx 1.33$
- **Full version (`eqFull`, hidden for now):** $n_1\sin\theta_1=n_2\sin\theta_2$
  - $\theta_1$: angle in air, from the normal (degree (°))
  - $\theta_2$: angle in water, from the normal (degree (°))
  - $n$: refractive index of water (air to water) (no unit)
  - $n_1$: refractive index of the first material (no unit)
  - $n_2$: refractive index of the second material (no unit)
- **Math tool:** sin
- **Worked example:** Ptolemy’s own row: 40° in air, 29° in water. $\sin 40^\circ / \sin 29^\circ = 0.643 / 0.485 \approx 1.33$. His 60° row (40.5° in water) gives 1.33 again. The ratio of the angles themselves does not stay fixed.
- **Who / when:** Measured by Ptolemy; the sine rule found much later by Ibn Sahl, Snell and Descartes, about AD 150; the rule 984 to 1637
- **Limits / patched later:** Ptolemy had the numbers and a table of sines, and never compared them. Why light bends at all waits for light as a wave (Chapter III).
- **BONUS, NOT IN THE BOOK:** the sine rule and its names (Snell’s law) come after the book’s Chapter I; the toy lets you find it yourself.
- **Full-version note:** BONUS, NOT IN THE BOOK: Snell’s law for any two materials.

## II.1

### 11. Kepler 1: orbits are ellipses  (LAW · Orbits · id `kepler1`)

- **Plain:** Each planet moves on an ellipse, a stretched circle, with the Sun at one of its two focus points. The other focus is empty.
- **Equation:** $r_1+r_2=2a$
  - $r_1$: distance from the planet to the Sun (one focus) (metre (m) or AU)
  - $r_2$: distance from the planet to the empty focus (metre (m) or AU)
  - $a$: semi-major axis: half the ellipse’s long width (metre (m) or AU)
- **Worked example:** In Fit the Planet the string loop is this law: two pins at the foci, the string keeps $r_1 + r_2$ fixed. Tycho’s planet has $e = 0.35$: clearly not a circle.
- **Who / when:** Johannes Kepler, from Tycho Brahe’s measurements, 1609
- **Limits / patched later:** Kepler describes the orbits; he cannot say why. Newton’s gravity patches that in Chapter III.
### 12. Kepler 2: equal areas in equal times  (LAW · Orbits · id `kepler2`)

- **Plain:** The line from the Sun to a planet sweeps out equal areas in equal times. So a planet speeds up near the Sun and slows down far away.
- **Equation:** $\dfrac{\Delta A}{\Delta t}=\text{constant}$
  - $A$: area swept by the Sun–planet line (m²)
  - $t$: time (second (s))
- **Worked example:** Toy mission 2: a quarter-year later the planet has swept a quarter of the ellipse’s area, not a quarter of the angle. Near the Sun that is a big angle; far away, a small one.
- **Who / when:** Johannes Kepler, 1609
- **Limits / patched later:** True for any single body orbiting another. Newton (Chapter III) shows it comes from a pull aimed straight at the Sun.
### 13. Kepler 3: the harmonic law  (LAW · Orbits · id `kepler3`)

- **Plain:** The square of a planet’s year, divided by the cube of its orbit size, is the same number for every planet of the Sun.
- **Equation:** $\dfrac{T^2}{a^3}=\text{same for every planet}$
- **Full version (`eqFull`, hidden for now):** $\dfrac{T^2}{a^3}=\dfrac{4\pi^2}{GM}$
  - $T$: orbital period (one trip around) (second (s); here years)
  - $a$: semi-major axis (orbit size) (metre (m); here AU)
  - $G$: gravitational constant (N·m²/kg²)
  - $M$: mass of the Sun (or the central body) (kilogram (kg))
- **Worked example:** In years and AU the constant is 1, so $T^2 = a^3$. Rock X at 2.8 AU: $T = 2.8^{1.5} \approx 4.69$ years. The Field Test does the same for moons: Moon A, 150,000 km, 2 days, sets the constant for that planet.
- **Who / when:** Johannes Kepler, 1619
- **Limits / patched later:** The constant depends on what is being orbited (the Sun, or Jupiter for its moons). Newton explains the number in Chapter III.
- **Full-version note:** BONUS, NOT IN THE BOOK: Newton’s form with G and M.

## II.2

### 14. Stevinus: the force along a slope  (LAW · Forces · id `slope`)

- **Plain:** On a smooth slope, the part of a weight pulling it down the slope is the weight times the sine of the slope’s angle: the rise divided by the length.
- **Equation:** $F=W\sin\theta=W\,\dfrac{h}{\ell}$
  - $F$: force needed to hold it on the slope (newton (N))
  - $W$: the weight (newton (N))
  - $\theta$: angle of the slope (degree (°))
  - $h$: how much the slope rises (metre (m))
  - $\ell$: length along the slope (metre (m))
- **Math tool:** sin
- **Worked example:** Cliff Rescue: a 60 kg sled on a slope that rises 2.6 m per 10 m. $\sin\theta = 2.6/10 = 0.26$, so the counterweight is $60 \times 0.26 = 15.6$ kg.
- **Who / when:** Simon Stevinus (Stevin), with his loop of chain on a triangle, 1586
- **Limits / patched later:** Assumes no friction. Stevinus proved it with a chain that cannot spin forever, since perpetual motion is impossible: an energy argument 250 years early.
- **BONUS, NOT IN THE BOOK:** Stevinus used ratios of lengths; the sine notation is the modern way to write the same thing.
### 15. The law of falling  (LAW · Motion · id `freefall`)

- **Plain:** A falling body speeds up steadily. Its speed grows with time, and the distance it has fallen grows with the square of time: 1, 4, 9, 16…
- **Equation:** $d=\tfrac12\,g\,t^2,\qquad v=g\,t$
  - $d$: distance fallen (metre (m))
  - $g$: acceleration of gravity, 9.81 (m/s²)
  - $t$: time since release (second (s))
  - $v$: speed (m/s)
- **Worked example:** The water clock drips every 0.5 s. After one drip: $d = \tfrac12 \times 9.81 \times 0.5^2 \approx 1.23$ m, the 122.6 cm of toy mission 3. Cliff Rescue: a rock that clacks after 3.2 drips (1.6 s) fell $\tfrac12 \times 9.81 \times 1.6^2 \approx 12.6$ m.
- **Who / when:** Galileo Galilei, with ramps and a water clock, worked out about 1604, published 1638
- **Limits / patched later:** Ignores air. On a ramp the same law runs slower: $g$ becomes $g\sin\theta$. The number 9.81 was measured long after Galileo.
### 16. All bodies fall alike  (PROPOSITION · Motion · id `fall-alike`)

- **Plain:** Without air in the way, heavy and light things fall with exactly the same acceleration.
- **Worked example:** Pendulums with heavy and light stones keep the same timing, and a pendulum is a stone falling along an arc. The steel ball and the drumstick from the mezzanine land almost together; the gap is the air.
- **Who / when:** Galileo Galilei, about 1590 to 1638
- **Limits / patched later:** The tower drop is probably a legend (see the Archive). The fact itself became the starting point of Einstein’s gravity in Chapter VI.
### 17. Aristotle: heavier falls faster  (DEPRECATED · Motion · id `aristotle-fall`)

- **Plain:** Aristotle taught that a body ten times heavier falls ten times faster.
- **Equation:** $v\;\propto\;W$
  - $v$: falling speed (m/s)
  - $W$: weight (newton (N))
- **Worked example:** Galileo’s thought test: tie a light stone to a heavy one. The light one should slow the heavy one down, yet together they are heavier and should go faster. Both cannot be true, so the rule is broken.
- **Who / when:** Aristotle, about 350 BC
- **Patched by:** Patched by Galileo: all bodies fall alike (this chapter). A feather falls slowly only because of air.
- **BONUS, NOT IN THE BOOK:** Aristotle wrote no equations; the formula is his rule in modern symbols.
### 18. The pendulum keeps time  (LAW · Motion · id `pendulum`)

- **Plain:** A pendulum takes the same time per swing whether the swing is big or small, and whatever the weight. Only the string length changes it.
- **Equation:** $T_{\text{big swing}}=T_{\text{small swing}}$
- **Full version (`eqFull`, hidden for now):** $T=2\pi\sqrt{\dfrac{L}{g}}$
  - $T$: period: time for one full swing (second (s))
  - $L$: length of the string (metre (m))
  - $g$: acceleration of gravity, 9.81 (m/s²)
- **Worked example:** The pulse timer: the swings die down, but each one still matches the same number of heartbeats. That is how Galileo could time a lamp in the cathedral with his own pulse.
- **Who / when:** Galileo Galilei, about 1583 onward
- **Limits / patched later:** True for small swings. Big swings are a little slower: the “almost” in the Archive’s swing-size cold case.
- **Full-version note:** BONUS, NOT IN THE BOOK: the full formula. A 1 m pendulum: T = 2π√(1/9.81) ≈ 2.0 s.

## II.3

### 19. Two motions at once: the parabola  (LAW · Motion · id `projectile`)

- **Plain:** A thrown body moves sideways at a steady speed and falls at the same time, as if the other motion did not exist. Together they trace a parabola.
- **Equation:** $x=v_x\,t,\qquad y=\tfrac12\,g\,t^2$
- **Full version (`eqFull`, hidden for now):** $y=\dfrac{g}{2v_x^2}\,x^2$
  - $x$: distance sideways (metre (m))
  - $v_x$: sideways speed (m/s)
  - $t$: time (second (s))
  - $y$: distance fallen (metre (m))
  - $g$: acceleration of gravity, 9.81 (m/s²)
- **Worked example:** Mail Drop: from 45 m the parcel falls for $t = \sqrt{2 \times 45 / 9.81} \approx 3.0$ s. Moving with the drone at 12 m/s it also travels $12 \times 3.0 \approx 36$ m forward before it lands. Release early by that much.
- **Who / when:** Galileo Galilei, published 1638
- **Limits / patched later:** Air drag bends real paths short of the parabola. For a cannonball that matters; for a parcel from a drone, a little.
### 20. Galileo’s relativity  (PROPOSITION · Motion · id `relativity`)

- **Plain:** Inside a ship moving smoothly in a straight line, everything happens exactly as if it were standing still. No experiment inside can tell you are moving.
- **Worked example:** Target Lock, mission 3: a stone dropped from the 20 m mast lands at the foot of the mast whether the ship does 3 or 6 m/s. It keeps the ship’s speed while it falls.
- **Who / when:** Galileo Galilei, in his Dialogue, 1632
- **Limits / patched later:** Einstein keeps the principle and fixes how speeds add when they get close to the speed of light: Chapter VI.

## II.4

### 21. Not everything circles the Earth  (PROPOSITION · Orbits · id `jupiter-moons`)

- **Plain:** Jupiter has moons orbiting it. So there is at least one centre of motion in the sky other than the Earth.
- **Worked example:** Night Shift at the Eyepiece: four dots that swing from side to side of Jupiter, with periods of about 1.8, 3.6, 7.2 and 16.7 days. Moons, not stars.
- **Who / when:** Galileo Galilei, January 1610
- **Limits / patched later:** Evidence, not proof, that the Earth goes round the Sun. It did take away the old argument that the Moon would be left behind by a moving Earth.
- **BONUS, NOT IN THE BOOK:** the moon periods are modern values. Kepler’s third law works for them too: $(26.4/5.9)^{1.5} \times 1.77 \approx 16.7$ days.
### 22. Venus goes around the Sun  (PROPOSITION · Orbits · id `venus-phases`)

- **Plain:** Venus shows a full set of phases, and looks small when nearly full and big as a crescent. That only works if Venus circles the Sun.
- **Worked example:** Toy mission 2: Venus on the far side of the Sun is small and nearly full; on the near side it is a big thin crescent. If it only hung between us and the Sun, you would only ever see crescents.
- **Who / when:** Galileo Galilei, 1610
- **Limits / patched later:** This rules out Ptolemy’s arrangement of Venus. It did not, on its own, rule out every Earth-centred system; Kepler’s laws and Newton finish the job.

## Sources and game numbers
- Physics: standard statements of each law, paraphrased; history from the Chapter I and II book notes (`docs/source-notes/ch1…ch2-gamow-notes.md`, paraphrased), plus the built story panels.
- Game numbers come from the built toys and Field Tests: monochord `F0 = 220 Hz` (I.1 toy.js); lever 6 kg vs 2 kg and pulley Job 1 (I.2 toys.js); crown tester 1,000 g, gold 19.3 and silver 10.5 g/mL (I.3); Ptolemy's table rows 40→29 and 60→40.5 (I.4); orbit e = 0.35, Rock X at 2.8 AU, Moon A 150,000 km / 2 days (II.1); drip 0.5 s, 122.6 cm, Cliff Rescue 3.2 drips and 60 kg sled at 2.6 per 10 (II.2); Mail Drop 45 m and 12 m/s, mast 20 m at 3 and 6 m/s (II.3); moon periods 1.769 / 3.551 / 7.155 / 16.689 d and swings 5.9 / 26.4 Jupiter radii (II.4, modern values, BONUS).
- BONUS items: full formulas in `eqFull` (string, Kepler 3 with G and M, pendulum, Snell), the sine-rule names (Ibn Sahl 984, Snell 1621, Descartes 1637), modern moon periods, modern notation for Aristotle's rules and for Stevinus.


## LITE / DEEP CODE switch (decided 2026-12-11, 4:35 PM ET; built in build-ch5 M1)
- `PW_SC_FULL_LABEL='DEEP CODE'`. A two-position switch (LITE | DEEP CODE) sits at the top of the vault and of every lesson SOURCE CODE tab. LITE is the default; the choice is stored in `localStorage['pw.scmode']` and shared.
- LITE shows `eq`. DEEP CODE shows `eqFull` when a card has one, with `symFull` legend entries, a `fullNote`, a BONUS badge (`deepBonus:true`) when the form goes beyond the book, and a plain-words SYMBOL KEY for operators. Cards without a deeper form say "Same in LITE and DEEP CODE".
- Operator macros for `eqFull`: `\Dd` (d), `\Dp` (∂), `\Dn` (∇), `\Ddiv` (∇·), `\Dcurl` (∇×), `\Di` (∫), `\Doi` (∮), `\Ddelta` (δ). Use them so the operator is tappable and appears in the symbol key.
- Deep forms are kept in `PW_SC_DEEP` at the end of `assets/js/sourcecode-data.js`. New chapters: write `eq` calculus-free; add `eqFull` only where a genuine deeper form exists (Chapter V: Maxwell's equations in ∇ form, Faraday's law as ε = −dΦ/dt, etc.). The story, toys and Field Tests stay calculus-free.

## Math tools are automatic (build-ch5 M1)
- The sin, cos, tan and ln/e pop-ups attach themselves to any card whose shown equation (LITE or DEEP) or legend contains `\sin`, `\cos`, `\tan`, `\ln`, `\log`, `\exp` or `e^`. No need to list `tools:[...]` per card any more (it still works for extras). Function names in equations are tappable.
- ln / e explainer: e^y = x ⇔ ln x = y (e ≈ 2.718), draggable mirror graph of ln x and e^x across y = x, key properties ln(ab) = ln a + ln b, ln(aⁿ) = n ln a, ln 1 = 0, ln e = 1.
