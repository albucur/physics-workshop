# STRETCH LESSON INDEX (audit of the 7 STRETCH lessons, 2026-12-11)

The seven STRETCH lessons are **already written in full inside the chapter scripts**; they were audited and fixed in place. No separate lesson files exist. Pre-edit copies of the four chapter scripts: `backup/stretch-pass/chN-script.before-stretch.md`.

Audited against the full format: story, toy (escalating missions, star rules), Field Test (one level up, no multiple choice), Patch Notes, Lab Archive records, image prompts, suit-part hook. All numbers in toys and Field Tests were re-checked in code.

## Sequence and unlocking
Each lesson sits between its chapter's CORE lessons and is unlocked with its chapter. As scripted, it counts in `REQ[n]`, so it is part of chapter completion. STRETCH-cut fallbacks are in each chapter's section 0: `REQ[3]=[1,2,3,5]`, `REQ[6]=[1,2,3,5]`, `REQ[7]=[1,3,4,5,6]`, `REQ[8]=[1,2,5,6,7]`.

**Judgment call for the owner:** if "optional" should mean "does not block chapter completion", make those fallbacks the default and keep the files visible as bonus cards. VIII.3 and VIII.4 are also CORE 3/7 and 4/7 system parts, and III.6 and VII.7 are chapter finales, so cutting them moves finale text (documented in each chapter script).

New optional Expert missions save to `ch[N].ex[k]=true`: a new nested boolean that merges true-wins in PWS1 and never gates `subs`, `chapterDone` or archive unlocks.

## The seven lessons

### 1. III.4 "Pressure Points" (ch3-script.md; lesson 4 of 6; 7 images p26–p32)
Fast things stop after pushing aside their own weight of medium; hydraulic jack; Bernoulli card. Toy Garage Jack: choose lever and piston sizes, then an impossible order solved by asking for more time.
**Verdict:** complete; M1 and M2 hard enough. **Changed:** added optional Expert M3 "Hold the Card" (three discs needing 9.0, 12.8 and 18.1 m/s; the trap is that half the area needs about 1.4 times the speed) and hook `card()`.

### 2. III.6 "Wave vs Bullet" (ch3-script.md; lesson 6 of 6, chapter finale; 8 images p41–p48)
Newton's rings, Huygens, Young, the Iceland crystal, Newton's later life. Toy Two-Hole Screen: put a sensor in a dark band, one control locked each round.
**Verdict:** complete and challenging, but a data bug. **Changed:** Field Test numbers fixed. Blue glint at 1,450 nm is 26% (script said 76%); at 870 nm it is 65% (was 64%). Part C's accepted range 1,145–1,175 nm let blue reach 15%; replaced by the true windows 1,151–1,189 nm and 1,421–1,434 nm.

### 3. VI.4 "The World of Four Dimensions" (ch6-script.md; lesson 4 of 5; 6 images p29–p34)
Events, light cones, Mercury lunch and Pluto party. Toy Cone Dispatcher.
**Verdict:** weak M3, multiple-choice Field Test, no archive record. **Changed:** M3 rebuilt as a six-pair "Flip Hunt" (flip speeds 0.22c, 0.80c, 0.875c; three pairs never flip, including a light signal). Field Test toggle replaced by two clock dials per card, with the stamp derived. New archive record `sizeOfNow` (reuses p34, no new image; the chapter's record total goes 11 to 12). Hooks updated.

### 4. VII.2 "Rays That Shouldn't Exist" (ch7-script.md; lesson 2 of 7; 7 images p9–p15)
X-rays, a crystal as a ruler, isotopes. Toy Crystal Shot: find three bright angles in six shots, shorter waves, read the parabola screen.
**Verdict:** complete; Field Test had multiple choice. **Changed:** verdict toggle and odd-one pick replaced by typed averages and x sliders with derived stamps. Added optional Expert M4 "Unknown Crystal" (hidden spacing 0.314 nm and 0.352 nm: type d, predict the second angle). Hooks updated.

### 5. VII.7 "Holes in Nothing" (ch7-script.md; lesson 7 of 7, chapter finale; 9 images p49–p55, a6, a7)
Dirac's sea, the positron, pair production. Toy Track Reader: 3:00 to label ten cloud-chamber photos, find four pairs, read a backwards track.
**Verdict:** complete; Field Test had multiple choice. **Changed:** the "goes to" choice replaced by a three-box numeric energy ledger (rest 1.022, motion, unaccounted 0.00; Source A shows a −0.36 MeV deficit). Stars and `PW_FT77` hook updated.

### 6. VIII.3 "The Ghost Particle" (ch8-script.md; lesson 3 of 7, also CORE 3/7; 9 images p16–p22, a2, a3)
The neutron, the missing beta energy, Pauli's ghost, the first catch. Toy Missing Energy.
**Verdict:** complete; M1 too easy, M2 had a two-way pick. **Changed:** M2 model pick replaced by a numeric ledger (0.67 missing, all of it unseen). Added optional Expert M4 "Close the Triangle" (momentum vectors: 3.61 at 213.7°, a zero trap, 2.60 at 300°). Field Test stars made independent; the only two clean builds inside the budget are documented (117 and 119 units).

### 7. VIII.4 "Smashing It on Purpose" (ch8-script.md; lesson 4 of 7, also CORE 4/7; 7 images p23–p29)
Rutherford, Cockcroft and Walton, the cyclotron. Toy Cyclotron Rhythm: tune the beat for protons and alphas, then size the machine.
**Verdict:** complete; Field Test had multiple choice; sheet error. **Changed:** reason chips replaced by numeric barrier and reaction-cost estimates. Added optional Expert M4 "Mystery Beam" (identify charge and mass from beat and kick: 7.6 MHz at 50 keV, 5.07 at 50, 10.13 at 100). **Image-sheet fix:** section 7 put 5 panels on sheet L6, but a 2x2 sheet holds 4, so p29 moved to L7 (now 4). Generation call count is unchanged (17).

## Totals
- **53 stretch images** (7 + 8 + 6 + 7 + 9 + 9 + 7), **0 new images** from this audit.
- Generation calls are unchanged. Of the sheets holding stretch panels, **8 are stretch-only** (ch3 H4, H6; ch6 L6; ch7 L9, L10; ch8 L5, H2, L6) and would be skipped if STRETCH were cut. The rest are shared with CORE panels.

## Continuity checks
- Geo (the Gamow hologram, speaker `g`) stays out of III.4, III.6, VI.4, VII.2 and VIII.3, because those lessons have no firsthand Gamow scene. He appears in VII.7 and VIII.4 (and from VII.3, with the kayak entrance, plus the finale). Not optional (owner, 2026-12-11).
- Ledger, Vera's smile count and the cold cases are untouched.
- Material outside Gamow's book is marked "BONUS, NOT IN THE BOOK" in every Expert mission and in the new archive record's figures.

## Judgment calls
1. Fixed in place; no new lesson files (per the steering).
2. Expert missions are optional rings and do not gate anything, so default completion and stars are as scripted.
3. Optional versus required: see "Sequence and unlocking".
