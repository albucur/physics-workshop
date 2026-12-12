# VERA ASKS · Chapter III checkride (design draft)

Design draft for the owner. Nothing is built; the live site (v17) is untouched. Page: https://cursor.com/canvas/store-099590a6-7252-4efc-ad5a-11abb7fab2c7/c0155bd0-de2c-46f4-af5f-45ef5551ea4c

## The idea
Vera is the examiner; the question is whether Avram can fly the suit solo. Each run is one liftoff: right answers add thrust, wrong ones cause turbulence and Vera explains; the run never ends early. Hints cost fuel. No timer. Numbers randomised within the ranges shown.

| Tier | Gravity | Tests | Size |
|---|---|---|---|
| Liftoff on Moon | 1/6 g | Recognise the law and use it once | 5 per run, pool 8 |
| Liftoff on Mars | 0.38 g | Combine two laws, or use one in steps | 4 per run, pool 6 |
| Liftoff on Earth | 1 g | Construct the missing step; spot where the law stops working | 3 per run, pool 5 |
| Jupiter (hidden) | 2.5 g | Vera argues back: defend or concede | 2–3 per run, pool 3 |

Universe: Spaceport Ferrum; villains Mister Slick (frictionless ice), Torque (strongman, tow cables), The Glare (light cannons). Calculus-free; beyond-the-book marked BONUS.

## The rookie
- Option 1 (pick): **Fenwick Pell, "Fen"**. Option 2: Ollie Brisk.
- Part-time lab intern, ~19, lab coat two sizes too big, goggles pushed up on his forehead and never over his eyes. Pockets full of sticky notes; labels everything confidently and wrongly. Kind, eager, apologises to equipment. His one little part (a line of maths, a mislabelled wire) is always what wrecks Avram's build.
- Running gag: Vera calls him "the Intern" and refuses to learn his name. The one time his line is right (M4, line 2) she has to admit it.


## Moon

### M1 · First hop off the Moon — PICK YOUR TOOLS

**Scenario.** Training run on the Moon (gravity 1.62 m/s²). The suit plus Avram has mass m. The boot thrusters push straight up with a steady thrust T. What is the suit's acceleration the moment it leaves the ground, and which way?

**Vera:** "One-sixth gravity. If you can't get off the ground here, we can stop pretending."

- **Tools / cards:** Newton's second law (net force, not thrust). Distractor cards that tempt: Universal gravitation, The law of falling.
- **Answer:** a = (T − m·1.62) / m, upward. Example m = 100 kg, T = 400 N: a = 2.38 m/s² up. Tolerance ±3 %; direction must be UP; units m/s².
- **Randomised:** m 90–120 kg (step 5) · T 250–500 N (step 10), always with T > m·1.62
- **Worked solution:**
  1. Two forces act on the suit: thrust T up, its Moon weight m·1.62 down.
  2. Net force = T − m·1.62 (example: 400 − 162 = 238 N, up).
  3. a = net force / m = 238 / 100 = 2.38 m/s² up.
- **Key insight:** F in F = ma is the NET force. Thrust alone is not the answer.
- **Wrong answer, Vera:** "You used the thrust and forgot the Moon is still pulling. It's small. It isn't zero."
- **Hint (costs fuel):** Draw the suit as a dot. Draw every arrow pushing or pulling it. — Vera: "A hint, on the Moon. Bold. That's 5 % of your fuel for a dot and two arrows."

### M2 · Shoving the armoured van — MULTIPLE CHOICE (+ assumption)

**Scenario.** Torque's getaway van (2 tonnes) is rolling toward the harbour railing. Avram in the suit (100 kg in total) braces and shoves it. During the shove, which push is bigger: the suit's on the van, or the van's on the suit?

**Vera:** "Two objects, one shove. Pick carefully: this is the law people get wrong for the rest of their lives."

**Options:**

| Option | Trap |
|---|---|
| They are exactly equal and opposite; the van just changes speed far less because it has 20× the mass. | CORRECT |
| They are equal and opposite, so they cancel and the van doesn't move. | Close, but no cigar: the two pushes act on DIFFERENT objects, so they never cancel each other. |
| The van has much more inertia than the suit. | True but irrelevant: true, but it answers 'who accelerates more', not 'whose push is bigger'. |
| They're equal only while both stand still; once the van is moving, the one doing the pushing pushes harder. | Special case violating the general law: the third law holds whatever the motion. |
| The van's. Vans are rude. | Goofy / Vera-dismissive. |

- **Tools / cards:** Newton's third law (and Newton's second law to explain who speeds up more).
- **Answer:** Equal in size, opposite in direction, always. The van changes speed less because its mass is 20 times bigger.
- **Randomised:** Van 1.5–3 t, suit 80–120 kg (only the wording changes).
- **Follow-up:** Which assumption makes your answer true? (a) the van isn't braking · (b) none: it holds for any push, moving or not ✓ · (c) the suit is heavier than the van.
- **Worked solution:**
  1. Third law: the suit pushes the van, the van pushes the suit back, same size.
  2. Second law: a = F/m. Same F, 20× the mass: the van's change in speed is 20× smaller.
  3. That's why it feels like you 'win': you don't push harder, it's just heavier.
- **Key insight:** Equal forces do not mean equal effects. Separate 'how big is the force' from 'what does it do'.
- **Wrong answer, Vera:** "If the forces cancelled, nothing would ever move. Including you. Look at you, moving."
- **Hint (costs fuel):** Ask what each push acts on. Write 'on the van' and 'on the suit' next to each arrow. — Vera: "I'm charging you fuel to read the question with you."

### M3 · Mister Slick's ice — COMMIT, THEN SEE

**Scenario.** Mister Slick has frozen the plaza into perfectly frictionless ice. Avram glides across it at v, and then his boot thrusters cut out. Predict: what is his speed 3 s later, and how far has he glided?

**Vera:** "Engines off. Ice on. Lock in your prediction before I play the footage."

- **Tools / cards:** Newton's first law.
- **Answer:** Speed unchanged: v. Distance = 3·v. Example v = 6 m/s: 6 m/s and 18 m. Tolerance ±2 %. Commit options: slows to a stop · keeps going at the same speed ✓ · speeds up.
- **Randomised:** v 3–9 m/s (step 0.5); time 2–5 s.
- **Worked solution:**
  1. No friction and no thrust: no horizontal force.
  2. No force, no change in velocity (first law).
  3. So 6 m/s for 3 s: 6 × 3 = 18 m.
- **Key insight:** Motion doesn't need a force; CHANGING motion does. (The sim shows the suit sliding on, and a second ghost suit on normal concrete slowing down.)
- **Wrong answer, Vera:** "You predicted it slows down. That's what Aristotle thought. Aristotle didn't have this ice."
- **Hint (costs fuel):** List the horizontal forces on the suit. All of them. — Vera: "The list is short. Very short. Fuel deducted anyway."

### M4 · Fenwick's relay satellite — FIND THE BUG

**Scenario.** Avram's helmet relay needs a little satellite at 6,371 km above the ground (one Earth radius up). Fenwick worked out the pull of gravity up there so Avram could size the station-keeping thrusters. The thrusters came out half as strong as they should be, and burned out.

**Vera:** "The Intern did the maths. Find the line before he 'fixes' anything else."

**Fenwick's solution:**
    1. On the ground the pull is 9.81 m/s², at one Earth radius from the centre.
    2. One radius above the ground is two radii from the centre: the distance doubles.
    3. Twice as far, so half the pull: 9.81 / 2 = 4.9 m/s².
    4. So the thrusters must handle 4.9 m/s² worth of pull.

- **Tools / cards:** Universal gravitation (or the Moon test: inverse square).
- **Bug:** Line 3. Pick why: (a) gravity falls with the SQUARE of the distance: 1/2² = 1/4 ✓ · (b) he should measure from the ground, not the centre · (c) gravity doesn't reach that high.
- **Answer:** Faulty line: 3. Correct pull: 9.81 / 4 = 2.45 m/s² (a quarter, not a half).
- **Randomised:** Height 1 R or 2 R above the ground (distance from the centre 2 R or 3 R, so a quarter or a ninth).
- **Worked solution:**
  1. Line 2 is right: distances go from the centre.
  2. Inverse square: twice as far gives 1/2² = 1/4 of the pull.
  3. 9.81 / 4 = 2.45 m/s².
- **Key insight:** Inverse square, not inverse. And distances in gravity are measured from the centre.
- **Wrong answer, Vera:** "Line 2 is fine. The Intern got one thing right today; don't take it from him."
- **Hint (costs fuel):** Check what happens to the pull when the distance doubles: is it divided by 2, or by something else? — Vera: "You're asking me to check the Intern's work for you. Now I'm checking two people's work."

### M5 · The girder — PICK YOUR TOOLS

**Scenario.** A steel girder has fallen on a car in the parking garage. The suit's Hydraulic Boosters press a small piston (area A₁) with the glove; the big piston (area A₂) is under the girder. The girder needs a lifting force F₂. How hard must the glove push?

**Vera:** "Liquid in a pipe. No magic. Push smart, not hard."

- **Tools / cards:** Pascal's law (the hydraulic jack).
- **Answer:** F₁ = F₂·A₁/A₂. Example F₂ = 20,000 N, A₁ = 3 cm², A₂ = 150 cm²: F₁ = 400 N. Tolerance ±3 %, in newtons.
- **Randomised:** F₂ 12–30 kN · A₁ 2–5 cm² · A₂ 80–250 cm²
- **Worked solution:**
  1. The pressure is the same everywhere in the liquid: F₁/A₁ = F₂/A₂.
  2. F₁ = F₂ × A₁/A₂ = 20,000 × 3/150.
  3. F₁ = 400 N.
- **Key insight:** Same pressure, different areas: the big piston gets the big force.
- **Wrong answer, Vera:** "You multiplied by the area ratio the wrong way. The glove isn't supposed to be the strong one."
- **Hint (costs fuel):** Which piston should get the BIG force? Make sure your answer agrees. — Vera: "I'll answer that, but I'm writing it down."

### M6 · The Glare's white flash — MULTIPLE CHOICE (+ assumption)

**Scenario.** The Glare fires a blinding white flash. It passes through the edge of Avram's visor (a thick glass wedge) and comes out as a band of colours, violet bent the most and red the least. Why?

**Vera:** "Your visor just made a rainbow during a fight. Explain it, quickly, then we'll talk about the visor."

**Options:**

| Option | Trap |
|---|---|
| White light is a mix; glass bends each colour by a slightly different amount, so the colours fan out. | CORRECT |
| Glass bends light, so the light comes out coloured. | Close, but no cigar: bending alone would shift the whole beam; it's the DIFFERENT amounts that spread it. |
| Light travels at about 300,000 km/s. | True but irrelevant. |
| The glass dyes the light; a second wedge would dye a red beam into other colours too. | Assumption that violates the law: Newton's second prism leaves a pure colour unchanged. |
| The flash got scared of the visor. | Goofy / Vera-dismissive. |

- **Tools / cards:** White light is a mix (dispersion).
- **Answer:** White light is a mix of colours, and glass bends each colour by a slightly different amount, so they fan out.
- **Randomised:** Wording only (flash colour, wedge angle).
- **Follow-up:** Which assumption makes your answer true? (a) the glass bends violet more than red (its index is higher for violet) ✓ · (b) the flash is sunlight · (c) the wedge is triangular.
- **Worked solution:**
  1. Newton's two-prism test: a pure colour going through a second prism stays the same colour.
  2. So the colours were in the white light all along.
  3. Glass bends violet more than red, so the mix fans out.
- **Key insight:** Prisms sort colours, they don't make them.
- **Wrong answer, Vera:** "If glass made colours, your bedroom window would be a disco. It isn't. I've seen it."
- **Hint (costs fuel):** What would happen if you sent just the red part through a second piece of glass? — Vera: "Newton paid for that experiment with his own prisms. You're paying with fuel. Fair."

### M7 · Calibrating the anti-glare coat — PICK YOUR TOOLS

**Scenario.** To test the visor's coating, Avram shines a green laser (wavelength λ) through two slits a distance d apart onto a wall at distance L. Fenwick needs the spacing between the bright bands so he can set the camera. What is it, in millimetres?

**Vera:** "Two slits, one wall, one number. Light is a wave, remember? Prove it."

- **Tools / cards:** Young's two holes: band spacing.
- **Answer:** Δy = λL/d. Example λ = 600 nm, L = 2.0 m, d = 0.30 mm: Δy = 4.0 mm. Tolerance ±3 %; unit mm.
- **Randomised:** λ 450–650 nm · L 1.0–3.0 m · d 0.2–0.6 mm
- **Worked solution:**
  1. Δy = λL/d.
  2. Convert: 600 nm = 600 × 10⁻⁹ m, 0.30 mm = 0.30 × 10⁻³ m.
  3. Δy = 600e-9 × 2.0 / 0.30e-3 = 4.0 × 10⁻³ m = 4.0 mm.
- **Key insight:** Smaller slit spacing, longer distance, redder light: wider bands. Units are the whole fight here.
- **Wrong answer, Vera:** "Your bands are a thousand times off. That's not physics, that's millimetres and metres having an argument."
- **Hint (costs fuel):** Put everything in metres first. Then convert the answer back to millimetres. — Vera: "Unit conversion. The suit's most powerful weapon, apparently."

### M8 · The beach rescue drill — FIND THE BUG

**Scenario.** The harbour patrol wants a rescue drill at the year's highest tide, so the suit can practise in deep water off the old pier. Fenwick wrote the plan. On the day, the water barely moved and the suit's flotation test happened in a puddle.

**Vera:** "He booked the ocean for the wrong day. Find where."

**Fenwick's solution:**
    1. The Moon raises a tide in the ocean.
    2. The Sun raises one too, about half as big as the Moon's.
    3. When the two tides add up we get the biggest tide: a spring tide.
    4. They add up at half moon, when the Moon is halfway round.
    5. So book the drill for the half moon on day 1.

- **Tools / cards:** Tides: spring and neap.
- **Bug:** Line 4. Pick why: (a) Sun and Moon line up at full and new moon; at half moon they pull at right angles and partly cancel ✓ · (b) the Sun's tide is bigger than the Moon's · (c) the Moon's phase has nothing to do with tides.
- **Answer:** Faulty line: 4. Spring tides come at full moon and new moon, when Sun, Moon and Earth line up.
- **Randomised:** Wording only (which phase he picks: first quarter or last quarter).
- **Worked solution:**
  1. Lines 1–3 are right.
  2. The tides add when Sun, Moon and Earth are in a line: new moon and full moon.
  3. At half moon they pull at right angles: the smallest (neap) tide. He booked the worst possible day.
- **Key insight:** The phase of the Moon tells you where the Moon is relative to the Sun.
- **Wrong answer, Vera:** "Line 2 is close enough: the Sun's tide is a bit under half the Moon's. The Intern isn't wrong about everything. Just about calendars."
- **Hint (costs fuel):** Where are the Sun and Moon in the sky at full moon? And at half moon? — Vera: "Look up. It's free. Unlike this hint."


## Mars

### R1 · Towing the rover — PLAN THE FLIGHT

**Scenario.** A rover is stranded on a frozen Martian lake (no friction). Avram's suit (mass m₁) tows it (mass m₂) with a cable, his thrusters pushing horizontally with force F. How hard does the cable pull on the rover?

**Vera:** "Before you touch a number, put the steps in order. Pilots plan. Passengers panic."

**Steps to order (incl. decoys):**
- 1. Treat suit + rover as one object: total mass m₁ + m₂.
- 2. Acceleration of both: a = F / (m₁ + m₂).
- 3. Now look at the rover alone.
- 4. The only horizontal force on the rover is the cable: T = m₂·a.
- DECOY: The cable tension equals the thrust, by the third law.
- DECOY: Multiply by Mars gravity, 3.71 m/s².

- **Tools / cards:** Newton's second law (applied twice), Newton's third law.
- **Answer:** T = m₂·F/(m₁ + m₂). Example m₁ = 100 kg, m₂ = 300 kg, F = 800 N: a = 2.0 m/s², T = 600 N. Tolerance ±3 %, newtons.
- **Randomised:** m₁ 90–120 kg · m₂ 200–450 kg · F 500–1,200 N
- **Worked solution:**
  1. Whole train: a = 800 / 400 = 2.0 m/s².
  2. Rover alone: the cable is the only sideways force on it.
  3. T = 300 × 2.0 = 600 N, less than the thrust, because part of the thrust accelerates the suit itself.
- **Key insight:** Choose what counts as 'the object'. Same law, two different choices, two different questions answered.
- **Wrong answer, Vera:** "The cable doesn't carry all 800 N: some of your push goes into speeding up you. You're in the train too."
- **Hint (costs fuel):** Find the acceleration first. Who shares it? — Vera: "Mars gravity doesn't matter here, by the way. That one's free. The hint isn't."

### R2 · Crate throw on the ice — PICK YOUR TOOLS

**Scenario.** Back on Mister Slick's frictionless ice, the suit is jammed (no thrusters) and standing still. Avram (suit total m_A) hurls a crate (m_B) at the villain at speed v_B. How far has Avram slid backwards 4 s later?

**Vera:** "No engines. One crate. Use it twice: once as a weapon, once as a thruster."

- **Tools / cards:** Recoil (push apart, share the speed) + Newton's first law.
- **Answer:** v_A = m_B·v_B/m_A; distance = v_A × 4 s. Example m_A = 100 kg, m_B = 30 kg, v_B = 6 m/s: v_A = 1.8 m/s, 7.2 m backwards. Tolerance ±3 %, direction BACKWARDS.
- **Randomised:** m_A 90–120 kg · m_B 15–40 kg · v_B 4–9 m/s · time 3–6 s
- **Worked solution:**
  1. Before the throw: nothing moves.
  2. Recoil: m_A·v_A = m_B·v_B, so v_A = 30 × 6 / 100 = 1.8 m/s, opposite to the crate.
  3. Frictionless ice: that speed stays (first law). 1.8 × 4 = 7.2 m.
- **Key insight:** Throwing something is a way to move when you can't push on anything. Rockets do this all day.
- **Wrong answer, Vera:** "You gave Avram the crate's speed. He's three times heavier; he gets a third of it, the other way."
- **Hint (costs fuel):** What was moving before the throw? What has to stay balanced after it? — Vera: "You threw a crate and forgot you exist. Classic."

### R3 · Fenwick scraps the wings — FIND THE BUG

**Scenario.** Avram designed Wings Mk I. In the wind-tunnel test the air rushes over the top at v_top and under the bottom at v_bottom; wing area A; air density 1.2 kg/m³. Fenwick ran the lift numbers, decided the wings were useless, and threw Avram's prototype in the scrap bin.

**Vera:** "Your wings are in a bin because of one line. Find it, then go get your wings."

**Fenwick's solution:**
    1. Along the flow, p + ½ρv² stays the same.
    2. So the pressure difference is Δp = ½ρ(v_top − v_bottom)².
    3. Δp = ½ × 1.2 × (40 − 30)² = 60 Pa.
    4. Lift = Δp × A = 60 × 1.5 = 90 N. Less than the suit's weight. Useless.

- **Tools / cards:** Bernoulli (fast air, low pressure), then force = pressure difference × area.
- **Bug:** Line 2. Pick why: (a) Bernoulli squares each speed separately, then subtracts: ½ρ(v_top² − v_bottom²) ✓ · (b) the speeds should be added · (c) the density of air is wrong.
- **Answer:** Correct lift = ½ × 1.2 × (40² − 30²) × 1.5 = 630 N (seven times Fenwick's 90 N). Tolerance ±3 %.
- **Randomised:** v_top 30–50 m/s · v_bottom 20–40 m/s (v_bottom < v_top) · A 1.0–2.5 m²
- **Worked solution:**
  1. (40² − 30²) = 1,600 − 900 = 700, not (40 − 30)² = 100.
  2. Δp = ½ × 1.2 × 700 = 420 Pa.
  3. Lift = 420 × 1.5 = 630 N. Not useless at all.
- **Key insight:** Two laws chained: Bernoulli gives a pressure difference, pressure times area gives a force. And (a − b)² is not a² − b².
- **Wrong answer, Vera:** "Line 4 is fine: pressure times area IS the force. The damage was done before that."
- **Hint (costs fuel):** Try line 2 with v_bottom = 0. Does it still make sense? Now try it with both speeds equal to 100. — Vera: "Algebra. The Intern's natural enemy, and apparently yours."

### R4 · Moving the relay drone up — COMMIT, THEN SEE

**Scenario.** The relay drone circles the Earth at 400 km up (6,771 km from the centre) at 7.67 km/s. Fenwick wants it twice as far from the centre (13,542 km) for better coverage. To stay on a circle up there, does it need to go faster, slower, or the same? Then: how fast?

**Vera:** "Lock it in. Most people get this one backwards, and they're very confident about it."

- **Tools / cards:** Universal gravitation + Newton's mountain: circular orbit speed.
- **Answer:** Slower: v = 7.67/√2 = 5.43 km/s. Tolerance ±2 %. The sim shows both orbits side by side; the outer drone lags behind.
- **Randomised:** Altitude 300–800 km; new distance ×2, ×3 or ×4 from the centre (speed ÷√2, ÷√3, ÷2).
- **Worked solution:**
  1. Circular orbit speed: v = √(GM/r).
  2. r doubles, so v shrinks by √2.
  3. 7.67 / 1.414 = 5.43 km/s.
- **Key insight:** Higher orbits are SLOWER. Gravity is weaker up there, so less speed is enough to keep missing the Earth.
- **Wrong answer, Vera:** "Faster? Further out the pull is weaker. A weaker pull needs less speed to curve you round. You'd fling it into space."
- **Hint (costs fuel):** Which gets weaker as you go up: the pull, or the need for speed? Both. Which wins? — Vera: "Orbits are just falling and missing. You're good at the falling part."

### R5 · Mars: lighter, but heavier? — MULTIPLE CHOICE (+ assumption)

**Scenario.** On Mars (0.38 g) Avram says: 'I weigh less here, so every thruster job needs only 0.38 of the Earth thrust.' Which statement is right?

**Vera:** "He's half right. Which is the dangerous kind of right."

**Options:**

| Option | Trap |
|---|---|
| Hovering needs 0.38 of the Earth thrust; speeding up sideways needs the same force as on Earth, because the mass is the same. | CORRECT |
| Everything needs 0.38 of the thrust, because you weigh 0.38 as much. | Close, but no cigar: right for hovering, wrong for accelerating; weight changed, mass didn't. |
| Mars has a thin atmosphere, so there's less air drag. | True but irrelevant (the problem has no drag in it). |
| Mass shrinks with gravity, so in deep space with no gravity you could speed up with no force at all. | Special case violating the general law: F = ma needs force to change motion anywhere. |
| Mars is red, and red things go faster. | Goofy / Vera-dismissive. |

- **Tools / cards:** Newton's second law + weight (gravity).
- **Answer:** Hovering needs 0.38 of the Earth thrust (it fights weight), but speeding up sideways by the same amount needs exactly the same force as on Earth (mass hasn't changed).
- **Randomised:** Planet varies: Mars 0.38 g or Moon 0.17 g.
- **Follow-up:** Which assumption makes your answer true? (a) no friction and no air drag ✓ · (b) the suit is on the ground · (c) Mars has no atmosphere at all.
- **Worked solution:**
  1. Hover: thrust = weight = m·g_Mars, which is 0.38 of the Earth thrust.
  2. Sideways: F = m·a; m is the same on every planet.
  3. So a sideways 2 m/s² costs the same newtons on Mars and on Earth.
- **Key insight:** Weight is how hard a planet pulls you. Mass is how hard you are to shove. Different numbers, different jobs.
- **Wrong answer, Vera:** "Try shoving a parked truck on the Moon. It's still a truck."
- **Hint (costs fuel):** Split the job in two: holding the suit up, and getting it moving. — Vera: "I'll split it for you. That's 5 % fuel per half."

### R6 · Double visor — PICK YOUR TOOLS

**Scenario.** The Glare's beam hits the visor with intensity I₀ (ordinary, unpolarised light). The visor has two polarising layers; the second is turned at angle θ to the first. How much intensity reaches Avram's eyes?

**Vera:** "Two filters. Use the rule twice, and remember the first filter has nothing to line up with."

- **Tools / cards:** Light is a sideways wave (polarisation), applied twice.
- **Answer:** I = ½·I₀·cos²θ. Example I₀ = 1,600 W/m², θ = 60°: 800 × 0.25 = 200 W/m². Tolerance ±3 %.
- **Randomised:** I₀ 1,000–2,400 W/m² · θ 20°–70° (step 5°)
- **Worked solution:**
  1. First layer: ordinary light has every direction mixed, so half gets through: 800 W/m².
  2. Second layer at 60°: I = 800 × cos²60° = 800 × 0.25.
  3. I = 200 W/m².
- **Key insight:** Iterate the law: the output of one filter is the input of the next. The first one halves unpolarised light.
- **Wrong answer, Vera:** "You applied cos² to the raw beam. The first filter already halved it."
- **Hint (costs fuel):** What comes out of the FIRST layer? Start there. — Vera: "Two layers. You checked one. That's a 50 % visor."


## Earth

### E1 · Tug of war on the ice — PICK YOUR TOOLS

**Scenario.** Mister Slick (mass m_S) and Avram in the suit (m_A) stand still on frictionless ice, a distance D apart, holding opposite ends of a rope. Both haul the rope in, hand over hand, as hard as they like, and they meet. How far from his starting point does Avram meet him?

**Vera:** "You don't know the forces. You don't know the time. You don't need either. Find the trick."

- **Tools / cards:** Newton's third law + Newton's second law (or Recoil).
- **Constructed step:** Introduce the unknown x = Avram's distance, so Slick's is D − x (like setting S = x + y). Equal forces at every moment give a_A/a_S = m_S/m_A, so the distances keep the same ratio: m_A·x = m_S·(D − x). Equivalent trick: the meeting point is the centre of mass, which never moves.
- **Answer:** x = D·m_S/(m_A + m_S). Example m_A = 100 kg, m_S = 80 kg, D = 18 m: x = 8.0 m. Tolerance ±3 %.
- **Randomised:** m_A 90–120 kg · m_S 60–110 kg · D 10–30 m
- **Worked solution:**
  1. Whatever the pulls, the rope pulls both ends equally (third law), at every instant.
  2. Same force, so accelerations, speeds and distances are all in the ratio of the inverse masses.
  3. 100·x = 80·(18 − x) → 180x = 1,440 → x = 8.0 m. Slick slides 10 m.
- **Key insight:** When the details are unknown, look for what stays fixed: the ratio, or the centre of mass.
- **Wrong answer, Vera:** "You split it 9 and 9. That only works if Slick weighs exactly what you do, and he skips leg day."
- **Hint (costs fuel):** Call Avram's distance x. What's Slick's? Now: who has the bigger acceleration, and by how much? — Vera: "I gave you the variable. Next you'll want me to pull the rope."

### E2 · Weighing the hidden asteroid base — PICK YOUR TOOLS

**Scenario.** A villain's base is hidden inside an asteroid. Avram's probe circles it at r = 2,000 km from its centre and takes T = 3.0 hours per orbit. How heavy is the asteroid, as a fraction of the Earth's mass? You don't get G. You do know the Moon: 384,400 km from Earth's centre, 27.3 days per orbit.

**Vera:** "No G, no scale, no problem. Newton weighed the Sun without either. Your move."

- **Tools / cards:** Universal gravitation + Kepler 3 (Chapter II) or circular orbit speed.
- **Constructed step:** Introduce a REFERENCE orbit (the Moon round the Earth) and divide one orbit law by the other, so the unknown G cancels: M_base / M_Earth = (r³/T²)_probe / (r³/T²)_Moon.
- **Answer:** About 0.0067 Earth masses (≈ 4 × 10²² kg, roughly half the Moon's mass). Tolerance ±5 %.
- **Randomised:** r 1,500–4,000 km · T 2–8 h
- **Worked solution:**
  1. For any circular orbit, r³/T² is proportional to the central mass (GM/4π², BONUS form).
  2. Probe: 2,000³ / (0.125 d)² = 5.12 × 10¹¹; Moon: 384,400³ / 27.3² = 7.6 × 10¹³ (km³/day²).
  3. Ratio: 5.12 × 10¹¹ / 7.6 × 10¹³ = 0.0067 Earth masses.
- **Key insight:** Ratios kill unknown constants. The Moon is a free calibration weight hanging in the sky.
- **Wrong answer, Vera:** "You plugged in a G you don't have. I took it away on purpose. Look up."
- **Hint (costs fuel):** What else do you know that orbits something you know? — Vera: "It's up there every night. Big. Round. You've met."

### E3 · Torque's cable trick — COMMIT, THEN SEE (+ limits)

**Scenario.** Torque and Avram pull opposite ends of a cable, each with 5,000 N, and nothing moves. The cable is rated to 8,000 N. Torque grins: 'Together we're putting 10,000 N on it. It'll snap, and your suit goes flying.' Commit: does it snap? What is the tension?

**Vera:** "He's very sure. That's usually a good sign. For you."

- **Tools / cards:** Newton's third law + Newton's first law (balance).
- **Constructed step:** Replace Avram with an imaginary wall bolted to the cable end. The wall must pull back 5,000 N to keep Torque's end still, exactly what Avram does: same situation, tension 5,000 N.
- **Answer:** It holds. Tension = 5,000 N (< 8,000 N). The sim shows the cable holding, then a swap to Torque pulling against a wall: same reading on the cable's force meter.
- **Randomised:** Each pull 3,000–6,000 N; rating between one pull and twice it.
- **Follow-up:** LIMITS (second tap): which hidden assumption is in the answer? (a) the cable's own weight is negligible and it isn't accelerating ✓ (a heavy or accelerating cable has different tension along its length) · (b) the cable is steel · (c) Torque is lying.
- **Worked solution:**
  1. Cut the cable anywhere in your head: each piece is pulled 5,000 N left and 5,000 N right.
  2. Tension is the pull through the cable, not the sum of the two ends.
  3. 5,000 N < 8,000 N: it holds.
- **Key insight:** Tension is one number through the whole cable. The second puller isn't extra; he's the reason the first one doesn't just drag the cable away.
- **Wrong answer, Vera:** "10,000 N? Then a cable tied to a wall would carry half the load of the same cable held by a person. Walls aren't that lazy."
- **Hint (costs fuel):** What if Avram were a wall? Would the wall pull more or less than Avram? — Vera: "You'd make a very loyal wall. Fuel deducted."

### E4 · Light through a closed door — COMMIT, THEN SEE

**Scenario.** Avram's visor has two polarising layers crossed at 90°: totally black. He needs to see through it NOW, and his only spare is a third polarising film. He can't remove either layer. Can the third film let any light through? Where should it go, at what angle, and how much gets through?

**Vera:** "Two crossed filters block everything. Adding more filter makes it darker. Obviously. Right?"

- **Tools / cards:** Light is a sideways wave (polarisation), applied three times.
- **Constructed step:** Introduce a middle filter at angle θ between the two crossed ones. Then the light is turned in two steps: I = ½I₀·cos²θ·cos²(90° − θ) = ½I₀·cos²θ·sin²θ, largest at θ = 45°.
- **Answer:** Yes. Put it BETWEEN the layers at 45°: I = I₀/8 (12.5 % of the unpolarised beam). Tolerance: angle 45° ± 3°, fraction 12.5 % ± 0.5 %. In front of or behind the pair: still black.
- **Randomised:** Optional variant: the film is stuck at θ = 30° or 60°: I = ½·cos²θ·sin²θ = 9.4 %.
- **Worked solution:**
  1. First layer: half of the unpolarised light passes.
  2. Middle at 45°: cos²45° = ½ of that passes.
  3. Last layer, 45° further: another ½. Total ½ × ½ × ½ = 1/8.
- **Key insight:** A filter doesn't just block, it re-aims the light. Two small turns get through where one big turn can't. (This is one of the strangest true results in the chapter.)
- **Wrong answer, Vera:** "You put it in front. The crossed pair still meets at 90° behind it. Still a closed door."
- **Hint (costs fuel):** A filter passes the part of the light lined up with it, and the light comes out lined up with the filter. — Vera: "I'd draw it for you but you'd need to see."

### E5 · Fenwick's tsunami warning — MULTIPLE CHOICE (+ assumption, limits)

**Scenario.** Fenwick runs into the lab: 'The Sun pulls the Earth about 180 times harder than the Moon does. So the Sun's tides must be 180 times bigger than the Moon's. Why aren't we all underwater at noon?' Which answer is right?

**Vera:** "For once, the Intern asked a good question. Don't waste it."

**Options:**

| Option | Trap |
|---|---|
| Tides come from the difference between the pull on the near side and the far side of the Earth; the Sun is so far away that this difference is small. | CORRECT |
| The Sun's pull is bigger, but it's spread over the whole Earth, so it cancels out. | Close, but no cigar: it doesn't cancel; it pulls everything almost EQUALLY, which moves the whole Earth instead of stretching it. |
| The Sun is about 390 times farther away than the Moon. | True but irrelevant on its own: it's the fact the answer needs, not the reason. |
| The inverse-square law works for moons but not for stars; stars pull differently. | Special case violating the general law: gravity is universal. |
| The Sun only works days. | Goofy / Vera-dismissive. |

- **Tools / cards:** Universal gravitation + Tides (spring and neap); BONUS: tides come from the difference in pull across the Earth.
- **Constructed step:** Introduce two points that aren't in the question: the near side and the far side of the Earth. Compare the pull at each. The tide is the DIFFERENCE between them, and for a body far away that difference is tiny even if the pull is huge.
- **Answer:** Tides come from how much the pull changes across the Earth's width, not from the pull itself. The Sun is ~390 times farther than the Moon, so its pull barely changes across the Earth: its tide ends up about 0.46 of the Moon's.
- **Randomised:** Wording only.
- **Follow-up:** Which assumption makes your answer true? (a) the whole Earth falls freely toward the Sun and Moon, so only the DIFFERENCES in pull show up as tides ✓ (BONUS) · (b) the Earth stands still · (c) the oceans are deeper on the Moon side.
- **Worked solution:**
  1. The whole Earth is already falling around the Sun, oceans and all.
  2. What's left over is how much stronger the pull is on the near side than on the far side.
  3. That difference falls off much faster with distance (BONUS: as 1/r³), so the far-away Sun's share is about 0.46 of the Moon's.
- **Key insight:** Use the right quantity: not 'how strong is the pull' but 'how much does it change across the object'. A limit of the simple picture.
- **Wrong answer, Vera:** "If the pull itself made tides, the Sun would drown us twice a day. I checked this morning. Dry."
- **Hint (costs fuel):** Compare the pull on the side of Earth facing the Sun with the side facing away. — Vera: "Both sides of the Earth. You've been on at least one."


## Jupiter

### J1 · F = ma, forever — VERA ARGUES BACK

**Scenario.** Vera: 'F = ma. Your thrusters give the suit (100 kg) a steady 1,000 N in deep space. So a = 10 m/s², and after about 347 days you're going faster than light. Pack a lunch.' Defend F = ma, or concede?

**Vera:** "Defend your favourite law. Or admit it has a bedtime."

**Options:**

| Option | Trap |
|---|---|
| Defend: nothing in F = ma stops you, so yes, faster than light. | Over-trust: applying the law outside where it was tested. |
| Concede: F = ma works at everyday speeds; near light speed it breaks, and the speed never reaches light's. | CORRECT |
| Dodge: the fuel runs out first. | True but irrelevant. Vera: 'Magic battery. Now what?' |
| Defend: the suit is red, red shifts... something. | Goofy. |

- **Tools / cards:** Newton's second law; Chapter VI preview (BONUS, NOT IN THE BOOK).
- **Answer:** CONCEDE (partly): F = ma is a low-speed law. As speed approaches light's, the same force gives less and less extra speed, and you never reach it (Chapter VI). Accept also: 'defend it for everyday speeds, concede near light speed'.
- **Randomised:** Thrust 500–2,000 N; Vera's day count 3e8/a s.
- **Worked solution:**
  1. 3 × 10⁸ m/s ÷ 10 m/s² = 3 × 10⁷ s ≈ 347 days: the arithmetic is right.
  2. Newton's law was tested on cannonballs and planets, all far slower than light.
  3. Every law has a range where it was tested. Outside it, it's a guess.
- **Key insight:** A law is a tool with a working range. Knowing the range is part of knowing the law.
- **Wrong answer, Vera:** "Defended it to the death. Congratulations, you're now travelling at 1.2 light speeds. Physics would like a word."
- **Hint (costs fuel):** What speeds did Newton ever test his laws on? — Vera: "Hint: cannonballs, not starlight."

### J2 · The bubble in the boosters — VERA ARGUES BACK

**Scenario.** Fenwick topped up the Hydraulic Boosters and left a big air bubble in the line. Vera: 'Pascal's law says pressure is the same everywhere in the fluid. Bubble or no bubble, same force on the girder, same number of pumps. Right?'

**Vera:** "I'm agreeing with the Intern. That should frighten you."

**Options:**

| Option | Trap |
|---|---|
| Defend all of it: Pascal says same pressure, so same force and same strokes. | Over-trust: ignores the hidden 'incompressible' assumption. |
| Concede all of it: with air in the line Pascal's law stops working. | Over-concede: pressure still spreads evenly once it's still. |
| Split: the force ratio still holds when it's still, but the number of strokes goes up because the air squashes. | CORRECT |
| Bubbles make it stronger. Like fizzy drinks. | Goofy. |

- **Tools / cards:** Pascal's law (the hydraulic jack); hidden assumption: the liquid doesn't squash.
- **Answer:** Split verdict: DEFEND the force ratio (once everything is still, the pressure is the same everywhere, so F₂/F₁ = A₂/A₁ still holds), CONCEDE the pump count (the air squashes, so each stroke first compresses the bubble: far more strokes, and the boosters feel spongy).
- **Randomised:** Bubble 10–50 % of the small cylinder's volume.
- **Worked solution:**
  1. Pressure balance (force ratio) needs only a fluid at rest.
  2. The stroke count comes from 'volume pushed in = volume moved out', which assumes the liquid doesn't squash.
  3. Air squashes easily, so part of every stroke is wasted shrinking the bubble.
- **Key insight:** One law, two claims, two different hidden assumptions. Pull them apart.
- **Wrong answer, Vera:** "You threw out the whole law because one assumption cracked. That's not physics, that's a tantrum."
- **Hint (costs fuel):** Which part of the jack's promise is about force, and which is about distance? — Vera: "Two parts. I counted them for you. Charged for both."

### J3 · The tunnel to the centre — VERA ARGUES BACK

**Scenario.** Vera: 'Inverse square. Go down a tunnel toward the Earth's centre and r gets smaller and smaller, so gravity gets bigger and bigger. At the centre, r = 0: infinite gravity. The suit gets crushed into a dot. Defend the plan or concede the law?'

**Vera:** "Pick a side. The dot is waiting."

**Options:**

| Option | Trap |
|---|---|
| Defend: r → 0, so gravity → infinity. Crushed. | Using a law outside its assumption (point mass). |
| Concede: the point-mass trick only works outside the Earth; inside, less and less mass pulls you in, so gravity falls to zero at the centre. | CORRECT |
| Dodge: the tunnel would melt first. | True but irrelevant. Vera: 'Imaginary cold tunnel. Go on.' |
| Gravity switches off underground. That's why basements are cosy. | Goofy. |

- **Tools / cards:** Universal gravitation; BONUS, NOT IN THE BOOK: inside a ball only the mass beneath you pulls you in.
- **Answer:** CONCEDE the way she used it: GMm/r² treats the whole Earth as a point at its centre, which only works OUTSIDE it. Going down, the shell above you pulls you every way at once and its pulls cancel (BONUS), so gravity gets WEAKER, reaching zero at the centre.
- **Randomised:** None (concept).
- **Worked solution:**
  1. Newton's 'treat the planet as a point' result holds for points outside a ball.
  2. Inside, the matter above you pulls in all directions and cancels out (BONUS).
  3. At the centre all the pull cancels: you'd float.
- **Key insight:** Check what the r in a formula means and where the formula was derived for. r = 0 is a red flag, not an answer.
- **Wrong answer, Vera:** "You trusted a fraction with zero at the bottom. Never trust a fraction with zero at the bottom."
- **Hint (costs fuel):** Halfway down, is there more Earth below you or around you? — Vera: "Think of a doughnut. No, not to eat."

## Screens
1. **Tile:** on the File III page under the lessons: VERA ASKS · CHECKRIDE, three planet badges that light as cleared. Locked until all Chapter III lessons are done ("Finish the files. Then we'll see.").
2. **Tier select:** big Moon / Mars / Earth buttons with gravity underneath; Mars after Moon, Earth after Mars. After a perfect Earth run a dimmed Jupiter (2.5 g, "optional, for bragging rights") slides in.
3. **In flight:** suit on the planet surface, dashed gravity line to beat. Right answer fires thrusters and climbs; wrong answer gently shakes (no flashing), drops a bit, Vera's explanation card. Fuel gauge pays for hints. No timer.
4. **Question card:** format tag, Vera's setup line, the format's controls (SOURCE CODE deck pick-list + scratch pad + number field with unit and direction; tappable lines; drag-to-order; lock-in + mini sim; MC).
5. **Results:** above the line = LIFTOFF; below = "Not today" with links to the cards to review. Best altitude saved, not a grade.
6. **Certification:** clearing Earth stamps the hub tile THRUST & FLIGHT · FLIGHT CERTIFIED and badges the suit drawing. Perfect Jupiter adds a small extra mark and, rarely, Vera's smile.

Suggested pass rule: 4/5 Moon, 3/4 Mars, 2/3 Earth; half credit after a hint. A perfect Earth run needs the constructed step and the limits follow-ups.

## Open choices
- Rookie name: Fenwick Pell (pick) or Ollie Brisk.
- Pass thresholds: as above, or 3/3 for Earth?
- Scratch pad: free, never graded?
- BONUS items (E5, J1, J3) beyond the book: keep?
- Next: draft Chapter II the same way, then build the shared engine.
