# Chapter plans (all 8)

> **Note (handover v3, 2026-12-11):** this file was written in the Chapter I era and is kept as method/history. Chapters II to V are now built and live; scripts for II to VIII are in `docs/plans/`. Where it disagrees with `docs/HANDOVER.md` or `STATUS.md`, trust those.

Format for every holo-file: **(1) Story** (6 to 10 painted panels, short captions in OUR words, Gamow's playful tone), **(2) ONE toy**, **(3) Patch notes** (gamer changelog), plus optional bonus cards.
Sources: Chapter I is planned from the real reading notes (`source-notes/ch1-gamow-notes.md`). Chapters II to IV from `SOURCE-OUTLINE.md` (secondary). Chapters V to VIII are from the chapter titles and general physics history: **verify against the book before writing final text**.
Content rule: public repo, paraphrase only, no long quotes, no brand names.
Direction (see HANDOVER 4b): stay close to the book but make it gripping for a teen; frame story = the inventor + a witty assistant in the Holo Lab, books on the shelf project the physicists as hologram portraits; each file opens with a problem the suit has and ends with the part going online with a funny line. The beats below are the book content; add the frame-story banter when writing captions.
Tone: Gamow is chatty and jokey, uses modern analogies (barber shop, radar, amusement park) and exam jokes. Keep that spirit, aimed at a 14-year-old gamer/drummer. Never preachy, never "lesson".

---
## Chapter I: The Dawn of Physics (suit part: Acoustic Sensors, plus foundation modules)

The real chapter is much broader than Pythagoras. It covers: origin legends (magnet from a shepherd's staff, "electric" from amber), Pythagoras' string law, Democritus' atoms, Aristotle, Archimedes (lever law, pulleys, the crown, the screw, the siege of Syracuse, his death), and the Alexandrian school (Euclid, Hipparchus, Heron's steam sphere and clever mirrors, Ptolemy's refraction table and the sine law he missed, the end with Hypatia and the lost libraries).

### Proposal: split holo-file I into 4 sub-files (I.1 to I.4)
Each sub-file keeps the recipe (short story, ONE toy, patch notes) and takes about 5 to 8 minutes. The hub's slot I opens a small "sub-file picker" with 4 pips. Suggested rule: **the Acoustic Sensors part comes online when I.1 is complete**; I.2 to I.4 each add a pip and a "module" badge (servos, flotation test rig, optics visor). OWNER DECISION NEEDED: this keeps the pilot's mapping (I = sound) but turns I into a foundations chapter; the alternative is to rename chapter I "Foundation systems" with four modules (ears, servos, buoyancy, visor). Default if not decided: first option.

**Build order:** **All four files (I.1 to I.4) are BUILT and live; Chapter I is complete.** Its two Lab Archive records are also built (see below). Next: Chapter II (needs the book text).
**Decision (2026-12-10):** Acoustic Sensors comes online when the I.1 toy is complete; I.2 to I.4 add modules. Lab Archive items for chapter I: Hipparchus and the 26,000-year wobble (a "cold case" filed for Newton), Hypatia and the end of the old libraries (a deleted scene). Both BUILT. Eratosthenes was DROPPED because he is not in Gamow's chapter.

#### I.1 "Strings & Atoms" (Pythagoras, Democritus, origin legends)
- Story beats (6 to 8 panels): (1) the workshop is silent, the suit has no ears; (2) physics as a great river fed by many springs, most of them Greek; joke about Greek gods living only a short climb up Olympus, so the Greeks stayed practical; (3) the shepherd whose iron-tipped staff stuck to a stone gives "magnet"; amber rubbed on wool gives "electric" (the Greek word for amber); (4) Pythagoras and the monochord, hanging weights, notes that blend; (5) the ratios 2:1, 3:2, 4:3 and the first law of physics written as a number; (6) overreach: the planets as a seven-string lyre, the first "too much theory" moment; (7) Democritus: everything is built from indivisible atoms, no experiments, pure imagination; (8) his four atom kinds and why you would fail chemistry with them, yet "few kinds of building block make all substances" is the seed of chemistry; 2,200 years until Dalton.
- Toy (BUILT, shipped): the monochord with explore + lock-in challenge (`chapters/ch1/toy.js`). Optional extra: "Which sounds nicer?" A/B pluck of 3:2 versus an ugly ratio.
- Drum tie-in: tension and size change drum pitch; tuning toms by interval. (In the pilot already.)
- Patch notes: v0.0 "Numbers have entered the chat" (magnet and amber legends); v0.1 Pythagoras: math applies to the physical world, 2:1 octave, 3:2 fifth, 4:3 fourth; known issue: "planets play lyre music" (rolled back); v0.2 Democritus: atoms (concept only, no hardware), "four atom types" deprecated, "few building blocks make everything" kept.
- Facts to include: pitch is inversely proportional to string length; the book shows strings at 240/48/36/32-ish vibration numbers (do not copy the figure; make our own).

#### I.2 "The Old Rulebook & the Lever" (Aristotle, Archimedes part 1)
- Story beats: (1) Aristotle: born 384 BC in Stagira, doctor's son, Plato's Academy at 17, tutor to Alexander, founds the Lyceum; gave physics its name (from the Greek for nature) but was not a mathematician; his motion ideas held science back for ~2,000 years until Galileo shook them off; (2) cut to Syracuse: Archimedes, astronomer's son, the sphere-in-cylinder he wanted on his tomb; (3) the Sand Reckoner: a number system big enough to count grains of sand filling the Earth; (4) the lever law: weights balance when distances are inversely proportional to weights; the "give me another world to stand on and I'll move this one" boast; (5) the king's challenge: Archimedes moves a loaded ship single-handedly with compound pulleys, sitting down; (6) work = force x distance: a crowbar at 3:1 trades force for distance (a piano up three floors = three pianos up one floor); (7) pulleys: one wheel redirects, two halve the force and double the rope, a six-rope setup gives one sixth force.
- Toy: **Lever + Pulley lab**. The lever balance is ALREADY BUILT as the pilot's bonus (`ch1.js`, "lever-root"); promote it to this file and add a pulley rig: choose 1, 2 or 3 pulley pairs, drag the rope; show force needed vs rope pulled (work stays the same). Challenge: lift the "ship" (a given weight) with a given max pull.
- Patch notes: v0.3 Aristotle: full theory of nature, known bugs (heavier falls faster, motion needs constant force); status: "ran unchallenged for ~2000 years, patch v2.0 by Galileo". v0.4 Archimedes: lever law, pulleys, work = force x distance, mathematical physics unlocked.
- Greek math note: they had geometry, not algebra (that came later via the Arabs).

#### I.3 "Eureka! & the War Machines" (Archimedes part 2)
- Story beats: (1) the king suspects his goldsmith swapped silver for gold in the crown; (2) Archimedes in the bath, water overflows, the idea hits, he runs home shouting; (3) the test: equal-weight lumps of gold and silver in a brim-full vessel; the crown spills more than gold and less than silver: fraud exposed; (4) modern version: a 7 lb iron ball loses 1 lb in water, exactly the weight of the water it pushes aside; (5) the screw: water lifted uphill for farms and mines; (6) the siege of Syracuse by Marcellus: stone throwers, claws that lift ships by the bow and drop them, stones of ten talents, the "sambuca" siege ship, short-range scorpions for night; (7) Romans panic whenever a rope or beam shows over the wall; Marcellus' grumpy "geometrical monster" line (paraphrase); (8) 212 BC: killed by a soldier while drawing circles in the sand; Cicero later finds the overgrown tomb by the sphere-and-cylinder marker.
- Toy: **The Crown Test**. Three lumps (gold, silver, crown) of equal weight and a brim-full tank; drag each into the tank and watch the overflow cup fill; the crown fills between gold and silver, so it is fake. Then a second round: "float or sink?" with the displaced-weight rule (a ball loses the weight of water it pushes aside). Draw overflow with canvas/SVG; no physics engine needed (volume = weight / density).
- Patch notes: v0.5 Archimedes: buoyancy principle (a body loses the weight of the water it displaces); crown-fraud detector installed; v0.6 Screw: new water-lifting module; v0.7 Defense update: claws and catapults; "legacy: the Romans still talk about it"; v0.7.1 Archimedes disconnected 212 BC (hotfix: tomb marker found by Cicero).
- Safety/taste: the death is shown calmly, no gore.

#### I.4 "Alexandria Mirror Lab" (Euclid, Hipparchus, Heron, Ptolemy, the end)
- Story beats: (1) Alexandria founded 332 BC, a boom city with a university and a giant library; (2) Euclid and young Archimedes study there; (3) Hipparchus: 1,080-star catalogue and the slow 26,000-year wobble of Earth's axis (precession; explained much later by Newton); (4) Heron the gadget engineer: pulleys, gears, siphon and the steam sphere (like a lawn sprinkler, ancestor of jet engines); (5) mirror tricks: corner mirrors that show you un-flipped, see your own back like at a barber's, a house hall of mirrors; they believed eyes shoot rays and light is infinitely fast; (6) Ptolemy (the astronomer, not the kings): the Almagest, and a book on optics; (7) the coin-in-a-bowl trick: refraction; his measured table of angles (10 to 80 degrees in air against the angle in water); (8) he even had a sine table but never compared them: missed the law (Snell's, ~1,400 years later); (9) the end: libraries burn or decay; Hypatia, the last great teacher, killed by a mob in AD 415; physics sleeps for a thousand years, hand-off to chapter II.
- Toy: **Refraction rig (find the law)**. A beam of light hits water; drag the incoming angle; the readout shows Ptolemy's measured refracted angles (10 to 8, 20 to 15.5, 30 to 22.5, 40 to 29, 50 to 35, 60 to 40.5, 70 to 45.5, 80 to 50). Challenge: "predict the next one", then reveal that sin(in)/sin(out) is about constant (about 1.33 for water). The player finds what Ptolemy missed. Optional bonus: corner-mirror toy (two mirrors at right angles flip back).
- Patch notes: v0.8 Hipparchus: star catalogue, precession discovered; v0.9 Heron: steam sphere prototype (nobody builds on it); v0.95 Ptolemy: refraction data logged, **bug: no formula derived** (fixed 14 centuries later by Snell); v0.99 Servers shutting down: libraries lost, Hypatia, outage begins. Next: Chapter II.
- Data note: Ptolemy's table is historical data; publishing the numbers is fine. Check them against the book's table when possible (the reading notes record them).

#### Chapter I coverage checklist (every item of `source-notes/ch1-gamow-notes.md`)
- [x] 1 Opening: river of physics, Greek gods on Olympus joke, Magnes, amber/elektron: I.1 story p2, p3
- [x] 2 Pythagoras: strings, ratios, inverse length, pleasure/displeasure joke, planets on a lyre: I.1 story p4 to p6, toy, patch notes
- [x] 3 Democritus: atoms, four kinds, gold-by-fire joke, F grade, 22 centuries to Dalton: I.1 story p7, p8, patch notes
- [x] 4 Aristotle (bio, Lyceum, name "physics", bad motion ideas): I.2 story p2, p3, patch notes
- [x] 5 Archimedes lever: Syracuse, sand reckoner, 7 postulates joke, lever law, ship and pulleys, work = force x distance, pulleys 1/2/6: I.2 story p4 to p7, lever toy + pulley toy, patch notes
- [x] 6 Floating bodies: crown, Eureka, gold/silver test, 7 lb iron ball: I.3 story panels 2 to 5 (p19-p22), crown-fraud tester toy, patch notes v0.8
- [x] 7 Military consultant: screw, siege machines, death in 212 BC, Cicero finds the tomb: I.3 story panels 6 to 10 (p23-p27), patch notes v0.9 and v0.10
- [x] 8 Alexandrian school: Euclid, Hipparchus (precession: archive), Heron (steam sphere, mirrors), Ptolemy (refraction table, missed Snell), Hypatia (archive), decline: I.4 story p30-p35, refraction-rig toy, patch notes v0.12-v0.15 (the archive records for Hipparchus and Hypatia are still sealed placeholders)

#### Chapter I status
- I.1, I.2, I.3 and I.4 done and live. All four sub-files of Chapter I are built; `preview.html?f=2..4` redirect to the real files. The lever toy lives in `chapters/ch1/f2/toys.js` (`chapters/ch1/lever.js` was deleted).
- Patch-note numbering is ONE continuous sequence across files: I.1 v0.1-v0.3, I.2 v0.4-v0.7, I.3 v0.8-v0.11. I.4 continues at v0.12 (the version numbers in the I.3/I.4 plan paragraphs above are older plan numbers, superseded).

---
## Chapter II: The Dark Ages and the Renaissance (Targeting & Trajectory): Kepler, Galileo
- Beats: the long pause and the Arab world keeping the lights on; Copernicus puts the Sun in the middle; Tycho's island observatory and Kepler grinding through Mars data; ellipses (and the day the circle died); Galileo: the cathedral lamp and the pendulum; the Leaning Tower (legend, say so); inclined planes slow motion enough to measure; inertia; projectiles; the telescope (Moon mountains, Jupiter's four moons, Venus phases); the Church trial, the recantation, "still moves" legend; blind Galileo finishing his last book.
- Toy: **Target lock**: pick launch angle and speed; the shot splits into sideways (constant) and fall (accelerating); parabola trace; hit moving targets. Bonus: drop a heavy and light ball together (same time); Kepler's equal-area sweep toy optional.
- Patch notes: v2.0 Galileo: heavy objects no longer fall faster. Aristotle's physics deprecated. v2.1 inertia added; v2.2 telescope firmware: Moon has mountains, Jupiter has moons; v2.3 Kepler: orbits are ellipses (circles removed); Copernicus mode enabled (age-restricted by the Church, hotfix: house arrest).

## Chapter III: "God Said, 'Let Newton Be!'" (Thrust & Flight): Newton, Huygens
- Beats: born the year Galileo died; the fatherless model-maker; the plague years at home (calculus, prisms, gravity ideas); the apple and the real question about the Moon; Halley's visit and the Principia; the Hooke feud; three laws; Kepler's laws fall out of gravity; prism: white light is a colour mix; Huygens vs the particle idea of light; Master of the Mint; the Leibniz fight; Westminster Abbey.
- Toy: **Newton's cannon**: slider for muzzle speed on a tall mountain; low speed falls, higher goes farther, at the magic speed it never lands (orbit), higher still escapes. Bonus: action-reaction rocket.
- Patch notes: v3.0 Newton: gravity is universal (apples and Moons, same code); three laws shipped; v3.1 Opticks: white light is a bundle of colours; known conflict: Huygens (wave) vs Newton (particle), unresolved until quantum.

## Chapter IV: Heat as Energy (Heat Management): Rumford, Joule, Kelvin, Boltzmann
- Beats: caloric fluid vs jiggling particles; Rumford at the Munich arsenal, boring cannons gives endless heat (and his wild life story); Carnot's limits; Joule's paddle wheel and the exchange rate between work and heat; Helmholtz: energy is conserved; Kelvin's absolute zero; Clausius' entropy; Maxwell's demon; Boltzmann: entropy as counting arrangements.
- Toy: **The perpetual-motion reactor that always fails**: build a loop of parts (motor, generator, flywheel, heat sink); the energy ledger bars show a heat leak every cycle, so it stalls. Slider for hot/cold temperatures shows the Carnot efficiency cap.
- Patch notes: v4.0 Rumford: heat is not a fluid (caloric deprecated); v4.1 Joule: work and heat convert at a fixed rate; v4.2 first law: energy can't be created or destroyed; v4.3 second law: you can't win, you can't break even (entropy); v4.4 Boltzmann: the second law is statistics. **Perpetual motion: WONTFIX.**
- Verify against the book (outline said Gamow's treatment of perpetual motion is uncertain).

## Chapter V: The Age of Electricity (Repulsors): Faraday, Maxwell  *(verify against the book)*
- Beats: static electricity and the lodestone callbacks to chapter I; Faraday the bookbinder's apprentice turned lab genius, little maths; the magnet and coil that make current; the field-line picture; Maxwell turns it into four equations; the prediction that light is an electromagnetic wave; Hertz confirms later (check).
- Toy: **Magnet and coil**: drag a magnet through a coil; the lamp brightens with speed and flips with direction; toggle to a motor (current in, motion out): the repulsor spins up.
- Patch notes: v5.0 Faraday: magnets can make electricity, and electricity makes motion; v5.1 Maxwell: electricity, magnetism and light are one system.

## Chapter VI: Relativistic Revolution (Clocks & Navigation): Einstein  *(verify against the book)*
- Beats: the puzzle of light's speed and the ether; the patent clerk; light's speed is the same for everyone, time stretches; E = mc^2 (keep it simple); gravity as curved space; test (starlight bending in the 1919 eclipse; check the book's choice).
- Toy: **GPS drift**: a satellite navigation screen; toggle "relativity corrections" off and watch the position error grow by about 10 km per day (satellite clocks tick about 38 microseconds a day fast: roughly +45 from weaker gravity, -7 from speed).
- Patch notes: v6.0 Einstein: time is not universal, light speed is fixed, mass and energy are interchangeable; v6.1 gravity is geometry; hotfix: GPS needs the update or you end up in the wrong city.

## Chapter VII: The Law of Quantum (Quantum Chips): Planck, Bohr, Heisenberg  *(verify against the book)*
- Beats: hot glowing things and the ultraviolet problem; Planck's reluctant "energy comes in packets"; Einstein and the photoelectric effect (check); Bohr's atom with jumping electrons; Heisenberg's uncertainty (the more you pin down where, the less you know how fast).
- Toy: **Electron stairs**: pick the photon colour (energy) to hop an electron up the levels; wrong colour: nothing; a jump down emits that colour. Bonus: tunnelling slider (a transistor leak).
- Patch notes: v7.0 Planck: energy is quantised; v7.1 Bohr: atoms have levels; v7.2 Heisenberg: uncertainty is a feature; chips: transistors only work because of all of this.

## Chapter VIII: The Atomic Nucleus and Elementary Particles (Chest Reactor): Rutherford, Fermi, others  *(verify against the book)*
- Beats: radioactivity; Rutherford's alpha particles on gold foil, most go straight through but a few bounce back ("like firing a shell at tissue paper and it comes back"); the tiny dense nucleus; neutron discovery; Fermi in Rome slowing neutrons, fission, the first controlled chain reaction in Chicago; the particle zoo and what comes next.
- Toy: **Chain-reaction control**: neutron-multiplier slider with control rods; keep the reactor at exactly one (steady), under one dies, over one runs away. Bonus: gold-foil scattering shooter.
- Patch notes: v8.0 Rutherford: atoms are mostly empty space with a tiny nucleus; v8.1 Fermi: controlled chain reaction; the suit's chest reactor goes online (final unlock: full suit).


---
## Lab Archive plan (all content that doesn't map to a suit part) and coverage notes
The Lab Archive (`archive/index.html`, array `R`) lists sealed records, each a short holo-record, rivalry file or deleted scene (1 to 3 panels with Vera/Avram banter, no toy, optional patch-note entry). Unlock rule suggestion: a chapter's records unlock when that chapter's suit part is online. All items below are **verify against the book**, except chapter I.
- **Chapter I (BUILT, 2 records, unlock when all four files are done):** `COLD CASE` "The 26,000-year wobble" (Hipparchus, 1,080 stars, precession; filed for Newton, status OPEN, due Chapter III; `archive/records.js` id `wobble`) and `DELETED SCENE` "The last teacher of Alexandria" (Hypatia, AD 415, the lamps going out; the emotional close of Chapter I; id `hypatia`). Eratosthenes was dropped (not in the book).
- **Rule for outside-the-book extras:** if any Archive record or panel is NOT from Gamow's chapter, it must be clearly marked "BONUS, NOT IN THE BOOK" in its type label and in these plans. Default: don't add them.
- **Archive hooks to pay off later:** the wobble case is closed in Chapter III (Newton): add a patch-note line or a one-panel callback there ("CASE CLOSED").
- **Chapter II:** Galileo vs the Inquisition (trial, recantation, the muttered-line legend); Tycho's island and the new star of 1572; Roger Bacon and Leonardo in the long pause; Stevin and the inclined plane; the Leaning Tower (probably a legend: say so); Copernicus' circles; Arab science preserving the Greek heritage (check how much Gamow covers); Galileo's pendulum-in-the-cathedral story; Kepler's other laws (equal areas, period-distance) as holo-records if not in the toy.
- **Chapter III:** Newton vs Hooke (who had the inverse-square idea); Newton vs Leibniz (calculus fight); Huygens vs Newton (wave vs particle light), plus Huygens' pendulum clock and Saturn's rings; Romer's speed of light (maybe); Halley who made the Principia happen; Newton's later life (Mint, knighthood, Westminster Abbey); the plague years; tides and comets.
- **Chapter IV:** Count Rumford's wild life; Carnot's engine limit; Mayer vs Joule; Helmholtz and conservation of energy; Kelvin's absolute zero; Maxwell's sorting demon; Clausius and entropy (maybe the toy); Boltzmann's tragic end (handle with care, teen-appropriate, brief and respectful if in the book).
- **Chapter V:** Faraday the self-taught bookbinder (rivalry-free "underdog file"); lodestone and amber callbacks to chapter I (static electricity, Volta, Oersted, Ampere: check which Gamow covers); Maxwell's equations and the prediction of radio and light waves; Hertz (check).
- **Chapter VI:** the ether and the Michelson-Morley null result; the patent clerk Einstein; time dilation and twins; E = mc^2; the 1919 eclipse test; general relativity (gravity as curved space); Einstein vs the world rivalry file.
- **Chapter VII:** Planck's reluctant quanta; Einstein and the photoelectric effect (check); Bohr's atom; Heisenberg's uncertainty; Einstein vs Bohr debates; Schrodinger/de Broglie (check).
- **Chapter VIII:** Rutherford's gold-foil surprise; radioactivity; neutron and positron discoveries (check); Fermi's slow neutrons and first chain reaction; the particle zoo; the ending thoughts of the book.
**Coverage rule:** before a chapter is declared done, every numbered item of its `source-notes/chN-gamow-notes.md` must appear on a checklist line like chapter I's above (sub-file story, toy, patch note or archive record). Do not skip people or anecdotes because they are awkward fits; put them in the Archive.
