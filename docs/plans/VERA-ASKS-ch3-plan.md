# VERA ASKS · Chapter III — Revised question plan (for approval)

Planning only. No full prompts or code yet. Page: https://cursor.com/canvas/store-099590a6-7252-4efc-ad5a-11abb7fab2c7/c0155bd0-de2c-46f4-af5f-45ef5551ea4c

## House rules (owner-approved)
- Gravity always in decimals of g: Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g.
- Stem on every checkride: Vera: "Give units with every answer. A number without units is not an answer."
- Pass: Moon 4/5, Mars 3/4, Earth 2/3; half credit after a hint. Perfect Earth unlocks Jupiter. Fenwick Pell is the rookie. BONUS items stay.
- No scratch pad, no timer; flashes and shakes are fine.
- Vera: examiner look (reading glasses low on the nose, clipboard, hair pinned up, sceptical/stern). At certification: glasses off, rare smile.
- Chapter tags: I, II, III. Mars/Earth/Jupiter draw heavily on I and II (Mars 5/6, Earth 4/5, Jupiter 3/3; Moon 4/8).
- Formats: PICK YOUR TOOLS 6, MC 3, COMMIT THEN SEE 4, FIND THE BUG 3, PLAN THE FLIGHT 3 (M5, R1, R5), VERA ARGUES BACK 3.

## Liftoff on Moon, 0.17 g (8, draw 5)

- **M1 · PICK YOUR TOOLS** — First hop: the suit lifts off the Moon with thrust T; find the acceleration, with direction.
  - Cards: newton2 [III], gravity/weight [III]
  - Insight / step: The F in F = ma is the NET force: thrust minus weight (m x 0.17 g).
  - Trap / limit: Using the thrust alone and forgetting the pull.
- **M2 · MULTIPLE CHOICE** — The suit shoves a 2-tonne van: whose push is bigger?
  - Cards: newton3 [III], newton2 [III]
  - Insight / step: Equal and opposite, on DIFFERENT bodies; the van just changes speed less.
  - Trap / limit: Close: they cancel. Irrelevant: the van has more inertia. Special case: equal only at rest. Goofy: vans are rude.
- **M3 · COMMIT, THEN SEE** — Thrusters cut while gliding on Mister Slick's frictionless ice: speed and distance after 3 s?
  - Cards: newton1 [III], aristotle-motion [I]
  - Insight / step: No force, no change in velocity: motion does not need a push.
  - Trap / limit: Aristotle's 'it slows down because nothing pushes it'.
- **M4 · FIND THE BUG** — Fenwick halves the pull at one Earth radius up (two radii from the centre).
  - Cards: gravity, moontest [III]
  - Insight / step: Inverse SQUARE, measured from the centre: a quarter, not a half.
  - Trap / limit: Inverse instead of inverse square; measuring from the ground.
- **M5 · PLAN THE FLIGHT** — A wrench slips off a 20 m ledge at 0.17 g: order the steps to find fall time and impact speed.
  - Cards: freefall [II], fall-alike [II]
  - Insight / step: Distance first (d = half g t squared) to get t, then v = g t.
  - Trap / limit: Decoys: using 1.00 g; treating the speed as distance / time.
- **M6 · PICK YOUR TOOLS** — Prying a jammed hatch with a bar: how hard must Avram push at the long end?
  - Cards: lever [I], pulley [I] (as a decoy)
  - Insight / step: Force x distance from the pivot balances; what you gain in force you pay in distance.
  - Trap / limit: Measuring from the wrong end; multiplying where you should divide.
- **M7 · PICK YOUR TOOLS** — The Glare's beam hits Avram's visor mirror; twist the mirror a few degrees: how far does the reflected beam swing?
  - Cards: reflection [I]
  - Insight / step: Angles are measured from the normal, so a twist of d swings the beam 2d.
  - Trap / limit: Measuring from the surface; forgetting the doubling.
- **M8 · FIND THE BUG** — Fenwick books the rescue drill for the biggest tide at half moon.
  - Cards: tides [III]
  - Insight / step: Spring tides come at full and new moon, when Sun and Moon line up.
  - Trap / limit: Phase mix-up; thinking half moon adds the tides.

## Liftoff on Mars, 0.38 g (6, draw 4)

- **R1 · PLAN THE FLIGHT** — Thrusters pull a rover up a smooth 30 degree ramp on Mars (0.38 g): order the steps to its acceleration.
  - Cards: slope [II], newton2 [III], gravity [III]
  - Insight / step: Only the part of the weight along the slope counts (weight x sin of the angle); then net force / mass.
  - Trap / limit: Decoys: using the whole weight; using cos; using 1.00 g.
- **R2 · PICK YOUR TOOLS** — Suit jammed on Slick's ice throws a crate: how far has Avram slid back after 4 s?
  - Cards: recoil [III], newton1 [III]
  - Insight / step: Use the swap twice: recoil sets his speed, then no force keeps it.
  - Trap / limit: Giving Avram the crate's speed; wrong direction.
- **R3 · FIND THE BUG** — Fenwick scraps Avram's wings after computing a tiny lift.
  - Cards: bernoulli [III], density [I] (air), pascal-style pressure x area [III]
  - Insight / step: Two chained steps: pressure difference from v1 squared minus v2 squared, then times wing area.
  - Trap / limit: (v1 minus v2) squared is not v1 squared minus v2 squared.
- **R4 · COMMIT, THEN SEE** — Relay drone moved to twice the orbital radius: faster or slower, and what happens to its period?
  - Cards: orbitv [III], gravity [III], kepler3 [II]
  - Insight / step: Speed falls as 1/sqrt(r), period rises by 2.83 (Kepler 3): two laws agree.
  - Trap / limit: 'Higher means faster'.
- **R5 · PLAN THE FLIGHT** — A drone flying level at speed v and height h on Mars drops a package: where does it land, and what does the drone see?
  - Cards: projectile [II], freefall [II], relativity [II]
  - Insight / step: Two independent motions; from the drone's own frame the package falls straight down.
  - Trap / limit: Decoys: package drops straight below the release point; using 1.00 g.
- **R6 · MULTIPLE CHOICE** — A rescue raft with a crew is moved to Mars: does it float higher, lower or the same?
  - Cards: buoyancy [I], density [I], weight [III]
  - Insight / step: Weight and buoyancy both scale with g, so g cancels: same depth.
  - Trap / limit: Close: lighter so it rides higher. Irrelevant: thin air. Special case: no gravity means nothing floats. Goofy.

## Liftoff on Earth, 1.00 g (5, draw 3)

- **E1 · PICK YOUR TOOLS** — Avram and Slick haul one rope on frictionless ice from D apart: where do they meet?
  - Cards: newton3 [III], newton2 [III], lever [I] (same balance idea)
  - Insight / step: Construct x = Avram's slide and D minus x for Slick; equal forces mean masses times distances balance (the centre of mass stays put).
  - Trap / limit: Splitting it 50/50.
- **E2 · PICK YOUR TOOLS** — Weigh a hidden asteroid base from a probe's orbit, no G given, the Moon as the only reference.
  - Cards: kepler3 [II], gravity/orbitv [III]
  - Insight / step: Construct a reference orbit and divide the two orbit laws so the unknown constant cancels.
  - Trap / limit: Plugging in G or Earth's numbers.
- **E3 · COMMIT, THEN SEE (+ limits)** — Torque and Avram each pull 5,000 N on a cable rated 8,000 N: does it snap?
  - Cards: newton3 [III], newton1 [III], pulley [I] (counting strands)
  - Insight / step: Replace Avram with an imaginary wall: tension is 5,000 N, not 10,000. Limit: light cable, nothing accelerating.
  - Trap / limit: Adding the two ends.
- **E4 · COMMIT, THEN SEE** — A crossed visor blocks all light: can a third filter let some through, and where?
  - Cards: polar [III]
  - Insight / step: Construct a middle filter at 45 degrees: 1/8 gets through.
  - Trap / limit: Putting it in front; 'more filters is darker'.
- **E5 · MULTIPLE CHOICE (+ limits)** — The Sun pulls about 180 times harder than the Moon, yet its tide is only 0.46 of the Moon's: why?
  - Cards: tides, gravity [III], freefall [II] (Earth falls too)
  - Insight / step: Construct the near and far side of the Earth: tides are the DIFFERENCE in pull. BONUS.
  - Trap / limit: Close: it cancels. Irrelevant: the Sun is far. Special case: gravity differs for stars. Goofy.

## Jupiter, 2.53 g, hidden (3, draw 2-3)

- **J1 · VERA ARGUES BACK** — 1,000 N on 100 kg for 347 days gives speeds above light's: defend F = ma or concede?
  - Cards: newton2 [III], relativity [II] (speeds just add); BONUS preview of Ch VI
  - Insight / step: F = ma is a low-speed law; Galileo's adding of speeds also stops near light.
  - Trap / limit: Over-trust; the 'magic battery' dodge.
- **J2 · VERA ARGUES BACK** — At 2.53 g Vera says: a pendulum keeps the same time whatever the swing, the weight and, so, the planet. Defend or concede?
  - Cards: pendulum [II], fall-alike [II], gravity [III]
  - Insight / step: Weight truly does not matter, but g does (period shrinks by 1.59), and the 'same for any swing' only holds for small swings (BONUS: 90 degrees is 18 % slower).
  - Trap / limit: Defending all of it; conceding all of it.
- **J3 · VERA ARGUES BACK** — Vera: inverse square means infinite gravity at the Earth's centre, so the tunnel crushes the suit. Defend or concede?
  - Cards: gravity [III], freefall [II] (the drop time); BONUS shell result
  - Insight / step: The point-mass trick holds only outside a ball; inside, gravity falls to zero at the centre.
  - Trap / limit: Trusting a fraction with zero at the bottom; the 'tunnel would melt' dodge.

## Reserve pool
- Bubble in the boosters (pascal III, pulley I): was J2; say if you want it back instead of the pendulum.
- Old tow-the-rover, mass vs weight on Mars (MC), Young's slits, girder jack, prism MC, double visor: spare pool, not drawn by default.

## Changes from the first draft
7 replaced (M5, M6, M7, R1, R5, R6, J2); Ch I/II links added to M3, R4, E3, E5, J1, J3. Full earlier drafts: VERA-ASKS-ch3-draft.md (superseded where marked on the Page).
