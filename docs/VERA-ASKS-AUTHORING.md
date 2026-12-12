# VERA ASKS: authoring guide (how to write a chapter's checkride)

Written 2026-12-11 (evening, ET) for a bot with **zero prior knowledge**. Read `docs/HANDOVER.md` section 7 first for how the feature works mechanically; **this file is about writing the questions to the owner's taste**. It collects every rule, nuance, rejected option and lesson from the owner's messages of 2026-12-11 (t63u to t67u), the Chapter III draft and plan (`docs/plans/VERA-ASKS-ch3-draft.md`, `docs/plans/VERA-ASKS-ch3-plan.md`), the built question pool (`chapters/ch3/vera-data.js`) and the engine (`assets/js/vera-asks.js`, `vera-config.js`).

**How to read the labels.** **[OWNER]** = the owner said or approved it. **[REC]** = a recommendation from the bots that built Chapter III, not an owner decision; you may improve it, but say so. **[BUILT]** = how the v18 code behaves today. Book content is paraphrased throughout.

Contents
1. Why VERA ASKS exists (purpose, philosophy)
2. The owner's words (verbatim excerpts, the source of everything below)
3. Decisions, rejected options and why
4. The house rules (checklist form)
5. Tier definitions and tier-by-tier design heuristics
6. Combining chapters (Chapters I and II on the harder tiers)
7. The six formats and when to use each
8. Multiple choice: the four traps in detail
9. Limits, hidden assumptions and "where does the law break"
10. Universe, cast and voice (Spaceport Ferrum, villains, Vera, Fen)
11. Art rules
12. Numbers, units, randomisation and sanity
13. The item schema, field by field, with examples
14. Engine features a writer must know
15. Tuning knobs (`vera-config.js`)
16. Process: brainstorm, plan, approval, content, build, publish
17. Worked example: turning Chapter IV's lessons into a full tier plan
18. Testing checklist and known pitfalls
19. Checklist for adding a chapter
20. Open questions
21. Where the sources are

---

## 1. Why VERA ASKS exists

**[OWNER t63u]** The owner wanted "a quiz + problem set tab in each chapter", but packaged so it never looks like school or homework. His name for it: **"Vera Asks"**, with Vera challenging Avram, dryly and sceptically: "show me you're ready to fly solo the suit on your own".

**What it tests [OWNER]:** "I don't want to test memorization, but rather grasping the concepts - and how they connect AND apply. Same with problems, I don't want him to plug numbers, in F=m*a, but rather recognize a word problem (preferably real world of ... a comic-book superhero world, think from first principle, THEN apply correctly."

So every question should make Avram **(1) read a situation, (2) work out which physics is going on from first principles, (3) decide how the ideas connect, (4) apply them correctly, with units.** Plugging a given formula with given numbers is never the point. Recalling a definition is never the point.

**Difficulty as gravity [OWNER]:** the levels are flights from planets: "Liftoff on Moon", "Liftoff on Mars", "Liftoff on Earth", with a planet icon each. Gravity is the difficulty dial. (The owner invited "edgier alternatives"; the bots proposed the pilot term **checkride** and a fourth planet, **Jupiter**; both were accepted, t64u.)

**Framing [BUILT]:** Vera is the examiner; each run is one liftoff. Right answers add thrust; wrong ones cause turbulence but the run never ends early; hints cost fuel; there is no timer. Clearing Earth stamps the chapter's suit part **FLIGHT CERTIFIED** on the hub. It is a visible upgrade, not a grade.

**Current state:** VERA ASKS exists **only for Chapter III** (v18 live). Chapters IV to VIII do not have one yet. Chapter I would get only a short Moon run or none at all, since it has no Field Test either [REC, from the first structure reply; not decided by the owner].

## 2. The owner's words (verbatim excerpts)

These are the source texts. Where a rule below is marked [OWNER], it comes from here.

**t63u (the brief):**
> "A quiz + problem set tab in each chapter, but under our philosophy of this not appearing 'school/homework' like, we need to package it craftily. I'm thinking calling it 'Vera Asks' and have her challenge - with appropriate dryness/skepticism, ok, show me you're ready to fly solo the suit on your own - or such."
>
> "Now, I don't want to test memorization, but rather grasping the concepts - and how they connect AND apply. ... I don't want him to plug numbers, in F=m*a, but rather recognize a word problem (preferably real world of... a comic-book superhero world, think from first principle, THEN apply correctly."
>
> "I'm thinking of having 3 difficulty levels, one pretty close to straight recognition+application (basically reinforcing the learning by doing it in own hand). Then another one which require, say, combining two concepts/formulae, or applying one iteratively or both. Lastly, a level which might require a bit of creativity, the way say a geometry problem might require stuff like 'let AB be the bisecting segment etc' in a problem that doesn't have AB in it, ie he needs to construct it. Or sort of like solving an X,Y two equations system involving x^2 and y^2 requires coming up with 'let x+y be S and xy=P; solve for S, P; then go back to finding x and y'). and on the concept even spotting some limitations/boundaries of law in that context, hidden assumptions / simplifications etc."
>
> "On conceptual questions we could make a multiple choice, but in physics that approach often gives it away (easier to recognize a false explanation than to come up with one's own). IF we do that, for sure we want an answer that is really close, but no cigar, one that is true but irrelevant, one that requires an assumption/is a particular case that would thus violate the 'general' law and for sure one that is really goofy / Vera-like dismissive etc"
>
> "I'm thinking of having the difficulty be whether this flight test is on Moon (1/6 gravity to beat), Mars (4/10) or Earth, ie the subtabs for each be say 'Liftoff on Moon' (with Moon icon), 'Liftoff on Mars' etc. But as always feel free to offer edgier alternatives. For now let's brainstorm structurally then we might look at examples of Qs"

**t64u:**
> "Yes on all your suggestions, except talk into rival vs. lab rookie; we can make some (little) character, lab coat, kind of lost/absent minded, which would ruin Avram's work when he messes up his little part. Go ahead, draft Newton"

**t65u:**
> "We'll go with all your suggestions. Let's use decimals of G for gravity across board for consistency. Should we give Vera an... examiner look for this tab, like glasses, low on nose, appropriately skeptical or stern expression etc? No need to avoid flashes if they make sense, in general we are not big on guardrails/nanny-ing here. No need for a scratchpad, as it doesn't do anything within the game, and we want this to be proper independent work anyway. Stem at top of each of these checkrides should remind always provide the units. I think you should build the engine and this Chapter III that you started. But I'd like to see the Q you plan on the Q for each difficulty level before committing to generate actual built prompts WITH content. Remember we could test anything up to Chapter III (and probably SHOULD require some combining of concepts from I, II on the harder levels)"

**t66u:**
> "honestly I have no idea if Earth is too difficult, need to test it on... the guinea pig itself. So let's build it this way"

**t67u:**
> "not sure what the bubble-in-the-booster question is, but I'm sure is fine; in the second swatch you attached (Newton's Second Law), the buttons above that Vera's answer to wrong overlap it; I'd also label Jupiter as 'cloaked' instead of hidden"

**t73u (later, the reason for this guide):**
> "The rules for generating Vera Checkrides were in the handover or somewhere else where the other bot picked them up (all the nuances, answers with unnecessary assumptions, creativity paths for EArth difficulty etc etc)"

**t75u:** "be exhaustive".

## 3. Decisions, rejected options and why

| Topic | Decision | Status | Why / notes |
|---|---|---|---|
| Name | **VERA ASKS** (tile: "VERA ASKS · CHECKRIDE") | [OWNER t63u] | Crafty packaging so it is not school-like. |
| Level metaphor | Planets: Moon, Mars, Earth; "Liftoff on X" with a planet icon | [OWNER t63u] | Gravity is the difficulty dial. |
| Fourth level | **Jupiter**, bonus, opens only after a **perfect** Earth run | Proposed by the bot, accepted t64u/t65u ("all your suggestions") | Optional bragging rights; never blocks progress. |
| Jupiter label | **"CLOAKED"**, never "hidden" | [OWNER t67u] | Shown as a dashed "?" planet with CLOAKED underneath until unlocked. |
| Gravity notation | **Decimals of g**: Moon 0.17 g, Mars 0.38 g, Earth 1.00 g, Jupiter 2.53 g | [OWNER t65u] | Consistency across the board; the draft had mixed 1/6, 0.38, 1, 2.5. Never write "1/6 g" again. |
| Scratch pad | **None** | [OWNER t65u] | "it doesn't do anything within the game, and we want this to be proper independent work anyway." The first draft had one. |
| Units reminder | A **stem** at the top of every checkride: "Give units with every answer. A number without units is not an answer." | [OWNER t65u] | Lives in `vera-config.js` as `stem`. |
| Flashes | **Allowed** where they make sense | [OWNER t65u] | "we are not big on guardrails/nanny-ing here." Turbulence uses a white flash plus a shake. |
| Vera's look in this tab | **Examiner look**: reading glasses low on the nose, clipboard, hair pinned up, sceptical or stern; at certification she takes the glasses off and gives a rare smile | [OWNER t65u] suggested it; accepted as built | Only on the VERA ASKS tab. |
| FIND THE BUG character | **Absent-minded lab-coat intern**, not a cocky rival | [OWNER t64u] | The bot had offered rival vs rookie and leaned rival; the owner chose a little, lost, absent-minded lab-coat character "which would ruin Avram's work when he messes up his little part". Name: **Fenwick "Fen" Pell** (the other option was Ollie Brisk); accepted t65u. |
| Pass rule | Moon 4/5, Mars 3/4, Earth 2/3, with half credit after a hint | Bot suggestion, accepted t65u | Owner is unsure about Earth difficulty (t66u): tune later. |
| BONUS items | Kept (E5, J1, J3, later J4's Ch I link is not BONUS; large-swing note in J2 is BONUS) | Accepted t65u | Mark anything beyond the book. |
| Plan approval | Owner sees the **per-tier question plan** before full content is written | [OWNER t65u] | See section 16. |
| Chapter scope | Questions may test anything up to the current chapter; **harder tiers should combine I and II** with III | [OWNER t65u] | See section 6. |
| Earth difficulty | **Unknown**; test on Avram ("the guinea pig") | [OWNER t66u] | Keep all tuning in one config object. |
| Bubble in the boosters | Moved to the reserve pool in the plan, then **added back as J4** with the owner's OK | [OWNER t67u] ("not sure what ... is, but I'm sure is fine") | Jupiter pool is 4 items, 3 drawn. |
| Deck overlap | Card chips must not be overlapped by Vera's verdict | [OWNER t67u] | Fixed: deck collapses after locking (section 18). |
| Timer | None | Proposed, accepted t64u | Thinking is the point. |
| Score | Thrust / altitude, best saved; not a school grade | Proposed, accepted t64u | |
| Chapter I | Only a short Moon run, or none | [REC] | Not decided. |

## 4. The house rules (checklist form)

Apply all of these to every item and every chapter:

1. **[OWNER] No memorisation, no plug-and-chug.** Test concepts, how they connect and how they apply. A word problem must need a first-principles step.
2. **[OWNER] Not school-like.** Comic-hero world, dry Vera, flight framing.
3. **[OWNER] Own universe** with original names (Spaceport Ferrum; villains Mister Slick, Torque, The Glare). No comic-book superhero brands or character names (brands are a soft rule; keep them out).
4. **[OWNER] Calculus-free**, like the story, toys and Field Tests. (Calculus belongs only in DEEP CODE.)
5. **[OWNER] Paraphrase the book, never quote it.** Mark anything beyond the book **BONUS, NOT IN THE BOOK** (or BONUS DATA for values).
6. **[OWNER] Multiple choice is rare**, and when used always has exactly the four traps (section 8).
7. **[OWNER] Earth needs creativity**: a constructed quantity or trick that is not in the problem, and limits / hidden assumptions.
8. **[OWNER] Harder tiers combine earlier chapters** with the current one.
9. **[OWNER] Gravity in decimals of g.**
10. **[OWNER] No scratch pad.**
11. **[OWNER] Units stem** on every checkride; numeric answers are checked with units (and direction where it matters).
12. **[OWNER] Flashes OK.**
13. **[OWNER] Jupiter is CLOAKED.**
14. **[OWNER] Plan first, approval, then content.**
15. **[OWNER] Vera** is teen-appropriate, witty and dry, never romantic, smiles rarely, uses her full range of expressions matched to the beat; examiner look on this tab.
16. **One hint per question**, costing fuel, capping that question's credit at half. (Proposed in the structure, accepted t65u.)
17. **[REC] Every wrong answer gets Vera's explanation** that names the specific mistake, not "wrong".
18. **[REC] Numbers are randomised** within stated ranges and each run draws from a pool larger than the run, so a retry is a fresh flight, not a memory test.
19. **[REC] Sanity-check every numeric answer** over many seeds (the test does this over 200 seeds per item): finite, positive where it should be, in a believable range, consistent units.
20. **[REC] Every claim in a worked solution must be physically true**; if it goes beyond the book, mark it BONUS.

## 5. Tier definitions and tier-by-tier design heuristics

| Tier | Gravity | Owner's definition | Per run | Pool (Ch III) | Pass |
|---|---|---|---|---|---|
| **Moon**, "Liftoff on Moon" | 0.17 g | "pretty close to straight recognition+application (basically reinforcing the learning by doing it in own hand)" | 5 | 8 (M1–M8) | 4 |
| **Mars**, "Liftoff on Mars" | 0.38 g | "combining two concepts/formulae, or applying one iteratively or both" | 4 | 6 (R1–R6) | 3 |
| **Earth**, "Liftoff on Earth" | 1.00 g | "a bit of creativity", like an auxiliary bisecting segment, or the S = x+y, P = xy substitution; plus "spotting some limitations/boundaries of law ... hidden assumptions / simplifications" | 3 | 5 (E1–E5) | 2 |
| **Jupiter** (CLOAKED until a perfect Earth run) | 2.53 g | Bot-proposed, accepted: limits-of-law questions where **Vera argues back** and he defends or concedes | 3 | 4 (J1–J4) | 2 |

Pools are about 1.5 to 2 times the run size [REC, from the design brief], so a retry is a new draw.

### 5.1 Moon: recognition and application
- **Goal:** Avram spots which law applies to a real situation and uses it **once, by his own hand**. It reinforces learning; it is not trivia.
- **Heuristics [REC]:**
  - One law, one application, but never with the formula handed over. The best Moon items hide the obvious second ingredient: M1 asks for the lift-off acceleration, and the trap is using the thrust alone and forgetting the Moon still pulls (the F in F = ma is the NET force).
  - Use situations where a common misconception is the natural first guess: M3, thrusters cut on frictionless ice, speed after 3 s (Aristotle's "it slows because nothing pushes it").
  - Put earlier chapters in where they fit naturally: M5 (falling wrench on the Moon, Chapter II fall laws), M6 (prying a jammed hatch with a bar, Chapter I lever), M7 (mirror twist doubles the reflected beam swing, Chapter I reflection). In Chapter III, 4 of 8 Moon items draw on Chapters I or II.
  - FIND THE BUG suits Moon well: Fen's mistake is a single wrong step (M4 inverse instead of inverse square; M8 big tide booked for half moon instead of full or new).
- **Avoid:** items answerable by remembering a sentence from the lesson; items whose only work is arithmetic.

### 5.2 Mars: combining or iterating
- **Goal:** combine **two** laws or concepts, or apply **one** in steps (the output of one step is the input of the next), or both [OWNER].
- **Heuristics [REC]:**
  - **Chaining:** R3, Fen scraps the wings: Bernoulli gives a pressure difference from the two speeds, then pressure difference times area gives the lift (and the bug is (v₁ − v₂)² instead of v₁² − v₂²). R2, throw a crate on ice: recoil sets his speed, then the first law keeps it.
  - **Iterating one law:** the draft's R6 "double visor" applies the polarisation rule twice (the first layer halves unpolarised light, the second applies cos²); it went to the reserve pool in the revised plan.
  - **Combining across chapters:** R1 rover up a smooth ramp (Chapter II slope component of weight, then Chapter III second law); R4 drone moved to twice the orbital radius (orbit speed from Chapter III plus Kepler 3 from Chapter II: two laws agree, and "higher means faster" is wrong); R5 package dropped from a flying drone (Chapter II projectile and relativity of motion).
  - **PLAN THE FLIGHT** fits Mars (and Moon M5): order the steps before solving; decoys test whether he can reject a wrong route (using the whole weight, using cos instead of sin, using 1.00 g).
- **Mars should be clearly harder than Moon but not need a constructed trick.** If an item needs a quantity the problem never mentions, it belongs on Earth.

### 5.3 Earth: creative construction, plus limits
- **Goal [OWNER]:** "a bit of creativity": introduce something that is not in the problem, as in geometry ("let AB be the bisecting segment") or algebra ("let x+y be S and xy=P"), and also spot limits, hidden assumptions and simplifications.
- **[OWNER t12u, 2026-12-11] Earth does NOT have to be all BUILT STEP.** A valid Earth item may instead **combine two concepts** (e.g. Archimedes feeding Stevinus) or **apply a law iteratively over a couple of steps**. Use a `built` text when there is a constructed step; otherwise make the combination or the iteration the point of the item.
- **[OWNER t12u] Keep trigonometry light:** above Avram's level but introduced at a basic level, so it may be used, not featured. Prefer rise ÷ length ratios; **no inverse trig** (no arcsin steps). **Keep numerical ellipse maths light** too (no degenerate-orbit tricks; give any cube roots needed).
- **Owner balance note (t12u):** the Chapter II set is a tad heavy on numbers vs concept testing; acceptable for now; tune after the guinea-pig playtest.
- **Earth items usually name their constructed step** (the rule below predates t12u) (the plan called it "BUILT STEP"; the built items carry a `built` text shown after the answer). If you cannot name one, the item is not an Earth item.
- **Creativity paths used in Chapter III** (all [BUILT], good templates):
  - **Introduce an unknown and a complement** (the S = x + y idea): E1, Avram and Mister Slick haul one rope on frictionless ice; let x = Avram's slide, then Slick's is D − x; equal forces give masses times distances in balance; the meeting point is the centre of mass, which never moves. Trap: splitting it 50/50.
  - **Introduce a reference case so an unknown constant cancels:** E2, weigh a hidden asteroid base from a probe's orbit with no G given; use the Moon as a reference orbit and divide the two orbit laws.
  - **Replace something by an imaginary equivalent:** E3, Torque and Avram each pull 5,000 N on a cable rated 8,000 N; replace Avram with an imaginary wall: the tension is 5,000 N, not 10,000. Limit: light cable, nothing accelerating.
  - **Add an element in between:** E4, two crossed polarising layers block all light; put a third filter BETWEEN them at 45°: 1/8 gets through. Trap: putting it in front.
  - **Introduce two points that are not mentioned:** E5, the Sun pulls about 180 times harder than the Moon but its tide is only about 0.46 of the Moon's; compare the near and far side of the Earth: tides are the DIFFERENCE in pull (BONUS).
  - **Other paths [REC]:** a symmetry argument; a clever choice of reference frame or of what counts as "the object"; an auxiliary construction (a drawn line, a ghost body, a comparison case); working backwards from the answer; looking for what stays fixed (a ratio, a conserved quantity).
- **Limits on Earth:** E3 and E5 carry a limits/assumption follow-up. At least 2 "where does the law break" items were required in the draft set; on Jupiter this becomes the whole tier.
- **Difficulty is unknown [OWNER t66u]:** do not water Earth down in advance. Tune in `vera-config.js` after Avram's playtest (section 15).

### 5.4 Jupiter: Vera argues back
- **Goal:** limits of laws. Vera makes a confident claim that misuses a law; Avram must **defend** it, **concede** it, or give a **split verdict**. Vera pushes back once, and he then holds or switches.
- **Heuristics [REC]:**
  - J1: keep thrusting and F = ma takes you past light speed; concede that it is a low-speed law (BONUS preview of Chapter VI).
  - J2: Vera claims a pendulum keeps the same time whatever the swing, the weight and the planet; the weight truly does not matter, but g does, and "same for any swing" holds only for small swings.
  - J3: Vera claims inverse square means infinite gravity at the Earth's centre; the point-mass shortcut only works outside the ball, and inside gravity falls to zero (BONUS).
  - J4: bubble in the boosters; the force ratio still holds once things are still, but the air squashes, so each stroke moves less: a **split verdict** (one law, two claims, two different hidden assumptions).
  - A good Jupiter item offers a **dodge**: a statement that is true but irrelevant (the fuel runs out first; the tunnel would melt). Vera's retort closes the dodge ("Magic battery. Now what?").
- **Verdicts to offer:** defend all, concede all, split (partly defend, partly concede), dodge, goofy. The correct one is often the split.

## 6. Combining chapters (Chapters I and II on the harder tiers)

**[OWNER t65u]** "Remember we could test anything up to Chapter III (and probably SHOULD require some combining of concepts from I, II on the harder levels)."

- For a checkride of chapter N, questions may use any lesson of chapters 1 to N [OWNER]. **Mars, Earth and Jupiter should mostly combine earlier chapters with chapter N** [OWNER "probably SHOULD"].
- **Chapter III balance in the approved plan:** Mars 5 of 6, Earth 4 of 5, Jupiter 3 of 3 items draw on Chapters I or II; Moon 4 of 8. [BUILT/plan] Use this as the target ratio [REC].
- Each item carries a **chapter tag** (`tags:'Ch II + III'`) so the mix can be checked.
- Chapter I/II material used in Chapter III: Aristotle's motion idea, levers and pulleys, buoyancy and density, reflection, the slope, falling laws, projectiles, relativity of uniform motion, Kepler 3, the pendulum.
- The **PICK YOUR TOOLS deck** shows every SOURCE CODE card of chapters 1 to N, plus any later card he has already unlocked [BUILT]. For Chapter III that is up to about 90 cards; whether that is too big is an open question (deck size).
- **Later chapters:** a Chapter V checkride may combine I to V; the point is connection across chapters, not only within one.

## 7. The six formats and when to use each

Format codes in the data are `tools`, `mc`, `commit`, `bug`, `plan`, `argue`. Chapter III format counts in the approved plan: PICK YOUR TOOLS 6, MC 3, COMMIT THEN SEE 4, FIND THE BUG 3, PLAN THE FLIGHT 3, VERA ARGUES BACK 3 (then 4 with J4). Every format should appear at least once in a chapter's pool, and PLAN THE FLIGHT at least twice [design brief].

### 7.1 PICK YOUR TOOLS (`tools`)
- **What:** he picks which law card(s) apply **from his whole SOURCE CODE deck**, not from four options. That checks recognition without handing him the formula [structure reply, accepted]. Then he enters a **numeric answer with a unit picker, and a direction picker where direction matters**, checked against a tolerance (default ±3 %).
- **Use when** the hard part is choosing the right law(s) and applying them, and the answer is a number. It is the workhorse: Moon M1, M6, M7; Mars R2; Earth E1, E2.
- **Rules [REC]:** list the needed cards in `cards`; allow accepted alternatives with `cardsAlt` (for example a card that states the same law); one extra unneeded card is tolerated (`toolsExtra:1`); picking far too many fails ("You emptied the toolbox on the floor."). The deck includes tempting distractor cards.
- **No scratch pad** (owner): the old design had one after the card pick; it was removed.
- **UI [BUILT]:** the deck is a bordered scroller with bottom padding and a fade while more cards are below; after locking it **collapses to the chosen and correct cards** so Vera's verdict sits cleanly below (owner t67u overlap).

### 7.2 MULTIPLE CHOICE (`mc`)
- **Owner:** multiple choice "often gives it away (easier to recognize a false explanation than to come up with one's own)". So use it **sparingly**, only for conceptual questions where the reasoning itself is the answer, and never as the main format.
- Always the four traps (section 8) plus the correct option (five options), shuffled.
- Always followed by **"which assumption makes your answer true"** (`follow`), so recognising the right option is not enough.
- Chapter III: M2 (van shove), R6 (raft on Mars), E5 (Sun's tide). Three of 23.

### 7.3 COMMIT, THEN SEE (`commit`)
- **What:** he locks in a **prediction** (a few options), a **mini simulation** plays what really happens, then a numeric part follows (and sometimes a follow-up).
- **Use when** intuition is the thing being tested and seeing the outcome teaches: M3 (glide on ice, sim `glide`), R4 (orbit, sim `orbit`), E3 (cable tension, sim `cable`), E4 (filters, sim `filters`).
- **Rules [REC]:** the prediction options should include the intuitive-but-wrong guess; the sim must show the truth, not the prediction; the caption (`predict.reveal`) states what was seen.
- Existing sims: `glide`, `orbit`, `cable`, `filters`. A new chapter may need a new sim (a small SVG animation in `vera-asks.js`, `SIMS`), or reuse one.

### 7.4 FIND THE BUG (`bug`), with Fen the Intern
- **What:** Fen's worked solution is shown as numbered lines; Avram **taps the faulty line**, then picks **why** it is wrong (a short pick), and often then computes the corrected value (`ask`).
- **Why this format:** spotting the flawed step means producing the reasoning himself, much harder to guess than multiple choice [structure reply].
- **Fen's role [OWNER t64u]:** a lost, absent-minded lab-coat character whose botched little part (a line of maths, a mislabelled wire) ruins Avram's work. Each bug scenario should show the damage: thrusters that came out wrong, wings thrown in the scrap bin, a rescue drill on the wrong day.
- **Rules [REC]:** exactly one wrong line; the lines before it are right (so a wrong tap is a real mistake); the "why" choices include the real reason and two plausible misreadings; Fen is never mocked cruelly, and once in a while one of his lines is right (the draft's M4: line 2 is correct, and Vera admits it).
- Chapter III: M4, M8, R3.

### 7.5 PLAN THE FLIGHT (`plan`)
- **What:** he taps steps into a plan, drags the ⋮⋮ grip to reorder, removes with ✕. **Decoy steps** sit in the pool and must be left out. Then a numeric part follows (and sometimes a follow-up).
- **Use when** the method has a natural order and the order is the insight: M5 (fall: distance to time, then time to speed), R1 (ramp: whole-slope component, then second law), R5 (drone drop).
- **Rules [REC]:** 3 to 4 real steps; 2 decoys that are typical mistakes (using 1.00 g on the Moon, speed = distance ÷ time, using the whole weight); the plan is right only if exactly the right steps are in the right order.

### 7.6 VERA ARGUES BACK (`argue`), Jupiter
- **What:** Vera states a claim. He picks a stance (defend / concede / split / dodge / goofy). **Vera pushes back once** (`push` line on the chosen option; "Examiners argue with right answers too"), then he gives a **final answer**: hold or switch.
- **Scoring [BUILT]:** full credit if the final answer is right; half if only the first stance was right; otherwise zero. A hint caps it at half.
- **Use when** the point is the limit of a law and the answer is a judgement, not a number.

### 7.7 Choosing a format [REC]
| If the item is about... | Prefer |
|---|---|
| choosing the right law and computing | PICK YOUR TOOLS |
| a conceptual claim where the reasoning is the answer | MULTIPLE CHOICE (rare) + assumption follow-up |
| an intuition that a simulation can confirm or refute | COMMIT, THEN SEE |
| a specific mistake in a worked solution | FIND THE BUG (Fen) |
| the order of a multi-step method | PLAN THE FLIGHT |
| the limits of a law, defending a judgement | VERA ARGUES BACK |

## 8. Multiple choice: the four traps in detail

**[OWNER t63u]** "for sure we want an answer that is really close, but no cigar, one that is true but irrelevant, one that requires an assumption/is a particular case that would thus violate the 'general' law and for sure one that is really goofy / Vera-like dismissive etc"

Every MC item has **exactly five options**: the correct one and these **four traps**, each labelled in the data with its `trap` explanation, which is shown under the option after locking:

1. **Close, but no cigar.** Nearly right, wrong in one decisive way. It is the answer a careful student gives when missing one point.
2. **True but irrelevant.** A true statement that does not answer the question.
3. **A special case or unnecessary/hidden assumption** that is passed off as the general law, and so violates it.
4. **Goofy / Vera-dismissive.** Absurd, and Vera dismisses it dryly.

**Built examples (paraphrased):**

*M2, the suit shoves Torque's van: whose push is bigger?*
- Correct: exactly equal and opposite; the van changes speed far less because its mass is much bigger.
- Close: they are equal and opposite, so they cancel and the van doesn't move. (They act on different objects, so they never cancel.)
- True but irrelevant: the van has much more inertia. (True, but it answers "who speeds up more".)
- Special case: equal only while both stand still; once moving, the pusher pushes harder. (The third law holds whatever the motion.)
- Goofy: "The van's. Vans are rude." Vera: "Noted for your file."

*R6, the raft on Mars:*
- Correct: same depth; weight and the water's push both shrink to 0.38.
- Close: higher, because everything weighs less. (The water it pushes aside is lighter too.)
- True but irrelevant: Mars has a thin atmosphere.
- Special case: with no gravity things would float best. (No gravity, no buoyancy, no "up".)
- Goofy: "Lower: Mars is red, so it's angry."

*E5, the Sun's tide (BONUS):*
- Correct: tides come from the difference between the pull on the near and far side of the Earth; the far Sun's difference is small.
- Close: the Sun's pull is spread over the whole Earth, so it cancels out. (It pulls everything almost equally, which moves the whole Earth instead of stretching it.)
- True but irrelevant: the Sun is about 390 times farther away than the Moon.
- Special case: inverse square works for moons but not stars.
- Goofy: "The Sun only works days."

**The follow-up [structure reply, accepted]:** "Which assumption makes your answer true?" with three choices, one right. Examples: M2 "None: it holds for any push, moving or not"; R6 "Same water (same density)"; E5 "the whole Earth falls freely toward the Sun and Moon, so only the differences in pull show up as tides". For M2 the right follow-up is that there is **no** hidden assumption: the law has no fine print. Use that when it fits.

**Writing rules for traps [REC]:**
- Each trap must be clearly wrong for a nameable reason; write that reason into `trap`.
- The "close" trap should be the most tempting; do not make it absurd.
- The "true but irrelevant" trap must really be true.
- The special-case trap should state a real restriction or hidden assumption as if it were general.
- The goofy one is short, silly, in-world, never mean to a real person.
- Shuffle the order (the engine does).
- Do not let the correct option be the longest or the only one with a number, if that gives it away.

## 9. Limits, hidden assumptions and "where does the law break"

**[OWNER t63u]** The hardest level should include "spotting some limitations/boundaries of law in that context, hidden assumptions / simplifications etc."

Ways to test it, from Chapter III:
- **Assumption follow-ups** after MC or other items ("which assumption makes your answer true?"): tests whether he knows the fine print.
- **Limits follow-up** (`follow` on E3): "which hidden assumption is in the answer?" (the cable's own weight is negligible and it isn't accelerating).
- **Out-of-range use:** J1, F = ma near light speed.
- **Forgotten condition:** J2, "same period for any swing" holds only for small swings; weight does not matter but g does.
- **Formula used where its model fails:** J3, inverse square inside the Earth.
- **Hidden idealisation:** J4, Pascal's jack assumes the liquid does not squash; air in the line breaks the stroke count but not the force ratio.
- **Wrong quantity:** E5, the tide depends on how much the pull changes across the Earth, not on the pull itself.

**Rule [REC]:** name the assumption in plain words in the worked solution, and say what would happen if it failed. Mark anything beyond the book BONUS.

## 10. Universe, cast and voice

### 10.1 Spaceport Ferrum and the villains
- **Setting:** the hero world is **Spaceport Ferrum**, a comic-book city with labs, harbours, plazas, drones and rescue drills. It has a comic-book superhero feel but original names [OWNER: "real world of... a comic-book superhero world"; brands soft-avoided].
- **Villains of the week [BUILT]:**
  - **Mister Slick**: frictionless ice; freezes the plaza.
  - **Torque**: strongman; tow cables, getaway van, tug of war.
  - **The Glare**: light cannons, blinding flashes, beams on the visor.
- Also usable: lab disasters, rescues, harbour patrol, relay drones, asteroids. Keep stakes light and funny; no gore.

### 10.2 Vera
- **Voice [OWNER, standing rules]:** witty, dry, teen-appropriate, never romantic, flirty or sexualised; smiles rarely; uses her full range of expressions matched to each beat (stern, sceptical, facepalm, tick of approval, smug, arguing). She is the examiner: sceptical or stern, "appropriate dryness/skepticism".
- **Setup lines** are short and dry: "Low gravity. If you can't get off the ground here, we can stop pretending." "He's half right. Which is the dangerous kind of right."
- **Wrong-answer lines** name the mistake: "You used the thrust and forgot the Moon is still pulling. It's small. It isn't zero."
- **Hint lines are sarcastic** (`snark`): "A hint, on the Moon. Bold." Hints cost fuel, and she says so.
- **Certification line [BUILT]:** "Glasses off. That was flying. Don't let it go to your head; it's already big enough."
- **Home line [BUILT]:** "I'm the examiner. You're the pilot, allegedly. Chapter III: Newton, plus anything from Chapters I and II I feel like. Pick a planet."
- **Smile:** only at the first certification (clearing Earth), glasses off, in the **lab**. Never a bedroom or romantic setting (a first version of the smile portrait had a bed in the background and was rerolled into the lab).
- The owner said feel free to improve his lines; the same goes for Vera's.

### 10.3 Fen (Fenwick Pell, "the Intern")
- **[OWNER t64u]** A little character, lab coat, lost and absent-minded, who ruins Avram's work when he messes up his little part.
- **[BUILT/draft]** Part-time lab intern, about 19, lab coat two sizes too big, goggles pushed up on his forehead and never over his eyes, pockets full of sticky notes, labels everything confidently and wrongly. Kind, eager, apologises to equipment. His one little part is always what wrecks Avram's build.
- **Running gag:** Vera calls him "the Intern" and refuses to learn his name. The one time his line is right she has to admit it.
- Appears in FIND THE BUG items, and as a question-asker in E5 ("For once, the Intern asked a good question.") and J4 (he left the bubble in the line).
- Owner may want Fen younger or older (open question in STATUS).

### 10.4 Avram
The player, 14. Scenarios put him in the suit doing the job. Use both canonical Avram refs if he appears in new art (standing rule).

## 11. Art rules

- **Vera examiner look [OWNER t65u]:** reading glasses low on the nose, clipboard, hair pinned up (bun), sceptical or stern. Built portraits in `assets/art/vera/`: `v-stern`, `v-sceptic`, `v-facepalm`, `v-tick`, `v-argue`, and `v-smile` (glasses off, in the lab). Model sheet: `docs/style/characters/vera-model-sheet.jpg`.
- **Fen:** `fen-eager`, `fen-sheepish`, `fen-confused`, `fen-sorry`; sheets in `tools/sheets/vera/` (`fen.jpg`, `vera-exam.jpg`, `scenes.jpg`).
- **Scenes:** `s-liftoff`, `s-turbulence` (suit; smooth, blank red chest plate, no badge, no circle; no brands).
- All 12 images are 480 px JPEG, about 40 KB each, and are in the service-worker precache list.
- **Backgrounds:** lab, cool lab-blue palette with cyan monitors and workbench for Vera. **No bedroom, no bed, nothing romantic.**
- Lab art with Avram always passes both canonical Avram refs (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`).
- Look at every generated image yourself before using it; regenerate only for real defects (owner is usage-conscious).

## 12. Numbers, units, randomisation and sanity

- **Gravity [OWNER]:** decimals of g everywhere: 0.17, 0.38, 1.00, 2.53. In the data, `gen(R,g)` receives the planet's g in m/s² (tier g × 9.81, `gEarth` in the config). Show both forms when useful: "0.17 g, so g = 1.67 m/s²".
- **Units [OWNER]:** the stem reminds him; a numeric answer needs a number **and** a unit from a picker that includes distractor units (for example m/s², m/s, N, kg, m). A missing unit is refused ("Units. Vera is watching."). Where the answer is a speed in different units, `ask.alt` can accept conversions [BUILT].
- **Direction:** add `dir` and `dirOk` when direction matters (up/down, toward/away, backwards).
- **Tolerance:** default ±3 % (`tolDefault`); some items use ±2 % or ±5 %.
- **Randomised numbers [REC, accepted]:** `gen(R,g)` draws values with `R.step(min,max,step)`, `R.int`, `R.pick`. Give ranges that keep answers sensible (for M1 always T > m·g so it lifts).
- **Seeded RNG [BUILT]:** a run has a seed; the same seed replays the same draw and numbers, which makes tests deterministic.
- **Sanity [REC]:** the test recomputes every item's numbers over 200 seeds: no NaN or infinity, plausible magnitudes, right unit. Do the same for new items, and check edge values of each range by hand.

## 13. The item schema, field by field, with examples

Every item in `chapters/chN/vera-data.js` is an object in the `items` array. Fields:

| Field | Type | Used by | Meaning / example |
|---|---|---|---|
| `id` | string | all | Unique. Chapter III uses M1–M8 (Moon), R1–R6 (Mars), E1–E5 (Earth), J1–J4 (Jupiter). [REC] For a new chapter use a prefix that includes the chapter, e.g. `C4M1`, to avoid clashes in tests. |
| `tier` | `'moon'`,`'mars'`,`'earth'`,`'jupiter'` | all | Which pool. |
| `fmt` | `'tools'`,`'mc'`,`'commit'`,`'bug'`,`'plan'`,`'argue'` | all | The format (section 7). |
| `title` | string | all | Short in-world title, e.g. "First hop off the Moon". |
| `tags` | string | all | Chapter tags, e.g. `'Ch I + III'`; used to check the chapter mix. |
| `bonus` | 1 | optional | Marks an item that goes beyond the book (E5, J1, J2, J3). Show BONUS in the text where relevant. |
| `gen(R,g)` | function → params `p` | all | Draws the randomised numbers from the seeded RNG `R`; `g` is the planet's gravity in m/s². Example: `(R,g)=>({m:R.step(90,120,5),T:R.step(250,500,10),g})`. |
| `text(p)` | function → string | all | The scenario, a word problem in the hero world. Plain text with unicode symbols (·, ², −); the engine escapes it. |
| `vera` | string | all | Vera's dry setup line. |
| `cards` | array of card ids | `tools` | The SOURCE CODE cards he must pick, e.g. `['newton2']`. |
| `cardsAlt` | object | `tools` | Accepted alternative cards per required card, e.g. `{}` if none. |
| `review` | array of card ids | all | Cards offered for review on the results screen if the item was missed; defaults to `cards`. |
| `ask` | object | items with a numeric part | `{q, val(p), unit, units:[...], dir?, dirOk?, dp?, tol?, alt?}`. `q` may be a function of `p`. `units` is the picker's list including distractors. |
| `opts` | array | `mc`, `argue` | MC: `{t, ok?, trap, vera?}`; the correct one has `ok:1, trap:'CORRECT'`. Argue: `{t, ok?, push}` where `push` is Vera's retort. |
| `follow` | object | `mc`, others | `{q, opts:[{t, ok?}], why}`; the assumption / limits follow-up. |
| `predict` | object | `commit` | `{q, opts:[{t, ok?}], reveal}`; `reveal` is the caption after the sim. |
| `sim` | string | `commit` | Name of the mini sim: `glide`, `orbit`, `cable`, `filters`. |
| `lines(p)` | function → array | `bug` | Fen's numbered worked solution. |
| `bad` | integer (0-based) | `bug` | Index of the faulty line. |
| `why` | array | `bug` | Reasons to pick from: `{t, ok?}`. |
| `steps(p)` | function → array | `plan` | The correct steps in order. |
| `decoys(p)` | function → array | `plan` | Steps that must be left out. |
| `built` | string | Earth items | The named constructed step, shown after the answer as "BUILT STEP". |
| `sol(p)` | function → array of strings | all | Worked solution, 3 or so steps. |
| `insight` | string | all | The key insight being tested, one or two sentences. |
| `wrong` | string or function | all | Vera's explanation after a miss; names the specific mistake. |
| `hint` | string | all | The hint (costs fuel). |
| `snark` | string | all | Vera's sarcastic line with the hint. |

The file ends with `window.PW_VERA_DATA={ch:3, part:'Thrust & Flight', items, homeLine, certLine};`. `ch` selects the chapter (deck scope, tile, progress key), `part` is the suit part name used in the FLIGHT CERTIFIED stamp.

**Stage order per format [BUILT]:** `tools`: deck → num · `mc`: mc → follow · `commit`: predict → num → follow · `bug`: line → why → num · `plan`: order → num → follow · `argue`: stance → hold. A stage is skipped if its field is missing (`num` needs `ask`, `follow` needs `follow`).

**Scoring [BUILT]:** credit 1 if every part is right; otherwise, for `argue`, half if the first stance or the final answer was right; for others, half if the main (first) part is right and at least half of the parts are right; else 0. A used hint caps credit at 0.5 (`hintCredit`). Pass if the run's total credit reaches the tier's `pass`.

**Minimal example (M1, PICK YOUR TOOLS, abridged):**
```js
{id:'M1',tier:'moon',fmt:'tools',title:'First hop off the Moon',tags:'Ch III',
 gen:(R,g)=>({m:R.step(90,120,5),T:R.step(250,500,10),g}),
 text:p=>`Training run on the Moon (0.17 g, so g = ${F(p.g,2)} m/s²). Suit plus Avram: ${p.m} kg. ...`,
 vera:'Low gravity. If you can\'t get off the ground here, we can stop pretending.',
 cards:['newton2'],cardsAlt:{},review:['newton2','gravity'],
 ask:{q:'Acceleration of the suit (size, unit, direction):',val:p=>(p.T-p.m*p.g)/p.m,unit:'m/s²',units:ACC,dir:['up','down'],dirOk:'up',dp:2},
 sol:p=>[...], insight:'The F in F = ma is the NET force. Thrust alone is not the answer.',
 wrong:'You used the thrust and forgot the Moon is still pulling. It\'s small. It isn\'t zero.',
 hint:'Draw the suit as a dot. Draw every arrow pushing or pulling it.',snark:'A hint, on the Moon. Bold. ...'}
```
(`F` and `N` are small formatting helpers at the top of the data file; `ACC`, `SPD`, `FORCE` are unit lists.)

## 14. Engine features a writer must know

- **Files:** engine `assets/js/vera-asks.js`; tuning `assets/js/vera-config.js`; styles `assets/css/vera-asks.css`; page `chapters/ch3/vera.html`; data `chapters/ch3/vera-data.js`; art `assets/art/vera/`. The page loads the data file, then calls `PW_VERA_BOOT()`.
- **Tile [BUILT]:** on the chapter picker page (`chapters/ch3/index.html`), "VERA ASKS · CHECKRIDE"; locked until all lessons of the chapter are done (Vera: "Finish the files. Then we'll see."); shows FLIGHT CERTIFIED once earned.
- **Tier select [BUILT]:** planet buttons with gravity labels 0.17 g / 0.38 g / 1.00 g; Moon opens when the chapter is done, Mars after Moon is cleared, Earth after Mars; Jupiter is a dashed "?" planet labelled **CLOAKED** until a **perfect** Earth run, then shows 2.53 g. Professor Mode opens all tiers.
- **Flight bar [BUILT]:** the suit's altitude against the gravity line to beat (the pass threshold); vertical on the left in landscape, horizontal on top in portrait (not sticky, so it cannot cover the question).
- **Fuel and hints [BUILT]:** fuel starts at 100; one hint per question costs 25 and caps that question's credit at 0.5; the hint button disables when fuel is short or already used.
- **Turbulence [BUILT]:** a wrong part shakes the screen, flashes white and dips the suit on the bar; the run continues; Vera explains.
- **No timer, no scratch pad.**
- **Units stem** at the top of the checkride and runs.
- **Direction picker** appears only when the item defines `dir`.
- **Deck collapse** after locking PICK YOUR TOOLS (section 7.1).
- **Seeded RNG** and **pool draws** (shuffled pool, first `draw` items). Test hook: `PW_VERA.start(tier,seed,ids)` can force a seed and specific item ids; `PW_VERA.autoPart`, `PW_VERA.state`.
- **Mini sims:** `glide`, `orbit`, `cable`, `filters`.
- **Feedback after each question:** Vera's portrait for the beat (tick / sceptical / facepalm; Fen sorry / confused on bug items), verdict THRUST +1 / PARTIAL THRUST / TURBULENCE, Vera's line, BUILT STEP for Earth items, a worked solution, the KEY insight.
- **Results:** LIFTOFF or NOT TODAY, score like "x / n thrust · needed p on Earth (1.00 g)", scene art, **REVIEW THESE CARDS** links for missed items, PLANETS and FLY AGAIN buttons.
- **Certification flow [BUILT]:** clearing Earth stamps **FLIGHT CERTIFIED** on the results, the chapter tile and the hub tile of the chapter's suit part; the first time only, Vera takes her glasses off and smiles (`v-smile`, lab). A perfect Earth run reveals Jupiter, with the line "Perfect run. Something big just showed up on the planet list."
- **Progress [BUILT]:** `PW_STORE` chapter entry `vera:{tiers:{key:{runs,best,cleared,perfect}},cert}`; included in the save code.
- **Offline:** all Vera files are in the `sw.js` precache list; add new ones.

## 14a. Engine/UI features added in v19 (owner t14u, 2026-12-11)
- **Professor Mode SKIP QUESTION:** while Professor Mode is on and a checkride run is in progress, a `SKIP QUESTION ▶▶` button appears in the **top Professor Mode ribbon** (never in the question panel). It advances one question (or to the results after the last); a skipped question scores 0 and the results line says how many were skipped. Hidden on the planet screen and on results. Plumbing: `PW_ADMIN_API.ribbon(id,label,onclick,show)` in `assets/js/admin.js` (any page can add a ribbon tool); the engine calls it from `renderRun()` / `home()` / `results()`; `PW_VERA.skip()`. Sim callbacks from a skipped question are ignored (run/question token).
- **Pre-flight briefing** on the planet screen (`briefing()` in the engine): a collapsible PRE-FLIGHT BRIEFING, open until the first flight, then collapsed. Four panels in Vera's voice: **Meet Fen · "the Intern"** (Fen portrait; per-chapter override `D.fenLine`), **Altitude = Liftoff** (THRUST +1 / +0.5 / TURBULENCE; pass rules per planet read from `vera-config.js`; the cloaked planet shows only as "Cloaked planet · 2 of 3"), **Fuel & hints** (fuelStart, hintCost, hintCredit from the config), **Certification** (clear the certifying tier → FLIGHT CERTIFIED on the hub; a perfect run uncloaks one more planet). The metaphor is **altitude** (matches the ALT bar), not escape velocity.
- **Stem** (`vera-config.js` `stem`): units rule plus good habits: show your work on scratch paper, go step by step, check before you lock it in. (Paper only: the app still has no scratch pad.)
- **Portrait pop-up:** every Vera/Fen portrait (and the liftoff/turbulence scene) inside `#vera-root` is tappable: a lightbox shows the 480 px art with a caption; closes on ✕, a tap outside, or Escape; Enter/Space opens from the keyboard. Desktop hover: zoom-in cursor and a soft glow. `PW_VERA.zoom(name)`.
- **Chapter tile:** shared `assets/js/vera-tile.js` (`PW_VERA_TILE(ch, roman, nFiles, slotId)`); the planets sit in their own chip row and START CHECKRIDE is a block below them (the old inline button covered the planets).

## 14b. Engine/UI features added in v20 Milestone 1 (owner t17u–t23u, 2026-12-12)
- **Spaceport Ferrum:** the city is now **Spaceport Ferrum** everywhere (renamed in v20, owner t19u).
- **Professor Mode SHOW ANSWER:** a ribbon button beside SKIP QUESTION (run only; hidden on planets/results and outside Professor Mode). It opens an answer-key preview (`#va-peek`) inside `#va-fb`: the exact answer, cards, right option, wrong line or plan, BUILT STEP, worked solution and KEY. Nothing is scored or locked. **BACK TO QUESTION** closes it and scrolls to the question; **NEXT QUESTION ▶** skips on (same as SKIP); the ribbon button toggles (label HIDE ANSWER while open). Plumbing: `ansBtn()`, `keyLines()`, `showAnswer()`, `hideAnswer()`.
- **Law cards from VERA ASKS:** REVIEW THESE CARDS links use `source/index.html?from=vera-chN#id`; the card's ✕ / Escape / tap-outside returns to `chapters/chN/vera.html` (history back when it came from there). Direct Source Code browsing is unchanged.
- **Jupiter ending:** clearing the heaviest planet says "Cleared Jupiter. There isn’t a heavier planet in this system. Take the bow; just don’t expect me to clap." (override `D.topLine`).
- **Intro gravity pun** (t21u: top of Vera's intro, not in Certification): "RULE ONE · Difficulty here is a matter of gravity. Same as real rocketry: the deeper the well, the more thrust it takes to climb out…", built from the visible tiers (cloaked planets stay unnamed); override `D.punLine`.
- **Briefing:** PILOT’S CHECKLIST panel ("Good pilots follow checklists:" from `CFG.checklist`; "Good pilots ignore distractions…" from `CFG.distract`) and a **CREW & SPACEPORT FERRUM** strip: 56 px tappable thumbnails + one punchy line each (Vera, Fen, Torque, Mister Slick, The Glare, Spaceport Ferrum; override `D.crew`). Art: `assets/art/vera/u-torque|u-slick|u-glare|u-ferrum.jpg` (480 px).
- **Stem** now opens "Good pilots follow checklists:". **Chapter tile copy** (t22u/t23u): "Moon, then Mars, then Earth. Think from first principles." (shared `vera-tile.js`, so Ch II, III and IV all get it).
- **Card id:** Ch V.4 "Lines of force" is now `fieldlines` (Ch IV.5 keeps `lines`). Test: `tools/test_v20m1.py`.

## 15. Tuning knobs (`assets/js/vera-config.js`)

The ONE place to tune; the engine and every chapter's data read it. [OWNER t66u] made tunability a requirement because Earth difficulty is unknown.

| Knob | v18 value | Meaning |
|---|---|---|
| `tiers[].g` | 0.17, 0.38, 1.00, 2.53 | Gravity label and the g passed to `gen`. |
| `tiers[].draw` | 5, 4, 3, 3 | Questions per run. |
| `tiers[].pass` | 4, 3, 2, 2 | Credit needed to lift off. |
| `tiers[].unlock` | `chapter`, `moon`, `mars`, `perfect:earth` | Unlock chain. |
| `tiers[].hidden` | Jupiter `true` | Shows as CLOAKED until unlocked. |
| `tiers[].certifies` | Earth `true` | Clearing it stamps FLIGHT CERTIFIED. |
| `gEarth` | 9.81 | m/s² per 1 g. |
| `fuelStart` | 100 | Fuel per run. |
| `hintCost` | 25 | Fuel per hint. |
| `hintCredit` | 0.5 | Credit cap after a hint. |
| `partCredit` | 0.5 | Credit for a partly right item. |
| `toolsExtra` | 1 | Extra unneeded cards allowed in PICK YOUR TOOLS. |
| `tolDefault` | 0.03 | Numeric tolerance. |
| `flash` | true | White flash on turbulence (owner: flashes fine). |
| `stem` | "Give units with every answer. A number without units is not an answer." | The units stem. |

**Earth difficulty advice [REC, STATUS open question 6]:** let Avram fly Earth 2 or 3 times before changing anything; if he fails it twice, lower Earth to 1.5/3 rather than cutting questions.

**Config scope caveat [REC]:** the config is one global object shared by all chapters. If a later chapter needs different pass rules, add per-chapter overrides rather than changing Chapter III's values silently.

## 16. Process: brainstorm, plan, approval, content, build, publish

1. **Brainstorm structure** with the owner (done for Chapter III).
2. **Draft** a sample set if asked (Chapter III draft: `docs/plans/VERA-ASKS-ch3-draft.md`).
3. **Question PLAN for approval [OWNER t65u]:** "I'd like to see the Q you plan on the Q for each difficulty level before committing to generate actual built prompts WITH content." The plan is compact: per tier, one entry per question with id, format, a one-line scenario, the concepts/cards with chapter tags, the key insight or constructed step, and the trap or limit tested. **Do not write full content before the owner approves the plan.**
4. **Revise the plan** from feedback (Chapter III: 7 items replaced, Chapter I/II links added).
5. **Owner approves** (Chapter III: 7:33 PM ET, 2026-12-11, as-is).
6. **Write full content** into `vera-data.js`: scenario, lines, options, solutions, hints, Vera's lines.
7. **Build and test** in milestones; save numbered versions; publish only when the feature is complete (standing milestone rule).
8. **Update** STATUS (iPad checklist, open questions), PATCH-LIST, CHANGES.

## 17. Worked example: turning Chapter IV's lessons into a full tier plan

This is a **[REC] template**, not approved content. Chapter IV is "Heat as Energy" (lessons IV.1 Hot or Not, IV.2 The Cannon Borer, IV.3 The Engine Law, IV.4 Crowd Physics, IV.5 Rainbow Fingerprints). Nothing here has been reviewed by the owner.

**Step 1. Inventory the concepts.** List what Chapters I to IV teach, from the SOURCE CODE cards (`assets/js/sourcecode-data.js`, filter by `ch`) and the lesson scripts (`docs/plans/ch4-script.md`). Chapter IV gives: temperature and thermometers, absolute zero, gas laws, heat as motion (Rumford), the mechanical equivalent of heat (Joule), heat engines and efficiency limits (Carnot), entropy and probability, kinetic theory, Maxwell's demon, Brownian motion, speed of sound and temperature, glowing hot bodies and spectra (BONUS where beyond the book). Earlier chapters give levers, buoyancy, falling, projectiles, Newton's laws, gravity, pressure, waves.

**Step 2. Find the misconceptions and limits.** For each concept note the natural wrong guess and the hidden assumptions (for example: temperature is not heat; a heat engine cannot turn all heat into work; "absolute zero" is a limit; ideal-gas assumptions).

**Step 3. Draft Moon (8 items, draw 5): recognition and application.** One law, used once, in a Spaceport Ferrum job. Example sketches:
- C4M1 tools: a villain's heat ray warms a tank; how much energy to raise it by a given amount (heat and temperature, not just "hot"). Trap: confusing temperature with energy.
- C4M2 bug: Fen converts a thermometer reading with the wrong offset. 
- C4M3 commit: which way does heat flow between a hot suit plate and cold water (sim to add).
- Mix in earlier chapters where natural (pressure from Chapter III).

**Step 4. Draft Mars (6, draw 4): combining or iterating, mostly with earlier chapters.**
- C4R1 plan: a falling weight drives a paddle (Joule, Chapter IV) and the drop uses Chapter II falling laws: order the steps.
- C4R2 tools: gas law plus Chapter III pressure, find a new volume.
- Chapter I/II links in about 5 of 6.

**Step 5. Draft Earth (5, draw 3): each with a named constructed step.**
- Introduce a reference case: compare two engines through a ratio so an unknown cancels.
- Introduce an imagined split: divide a gas into parts to see why temperature is an average.
- Limits: where the ideal-gas picture fails (BONUS if beyond the book).
- Name the BUILT STEP for each.

**Step 6. Draft Jupiter (3 to 4, draw 3): Vera argues back.** Limits: a perpetual motion claim (argue), an engine that turns all heat into work, an "absolute zero reached" claim. Include a true-but-irrelevant dodge with Vera's retort, and allow split verdicts.

**Step 7. Balance check.** Formats: every format at least once, PLAN THE FLIGHT at least twice, MC at most about 3 and each with the four traps and a follow-up. Chapter mix per section 6. Every numeric item has units; gravity in decimals of g if gravity appears.

**Step 8. Write the plan in the format of `docs/plans/VERA-ASKS-ch3-plan.md`** and give it to the owner for approval. Only then write full content.

**Step 9. Build:** copy `chapters/ch3/vera.html` to `chapters/ch4/vera.html`, adjust paths and titles, create `chapters/ch4/vera-data.js` with `ch:4`, add the tile to `chapters/ch4/index.html`, the hub certificate for Chapter IV, precache entries in `sw.js`, and extend `tools/test_vera.py`. Engine caveat: check that the engine reads `ch` from the data for the deck scope, tile and progress (it does: `D.ch`), and that the hub stamp code handles the chapter.

## 18. Testing checklist and known pitfalls

**Automated (`tools/test_vera.py`, 346 checks in v18; run from the site root with Playwright and Chrome):** tile lock; tier select and unlock chain; every item answered right (credit 1) and wrong (credit 0 plus turbulence); hint cap; units and direction checks; plan drag; sims; results; FLIGHT CERTIFIED (hub stamp, glasses-off smile once); Jupiter CLOAKED until a perfect Earth run; Professor Mode unlock; number sanity over 200 seeds per item; overflow at 3 sizes (1366×1024, 1024×768, 768×1024). Then run the full regression (`test_v18`, `test_toggle`, `test_ch5m2`, `test_ch5m3`).

**Manual / visual checks:**
- Every format at all 3 sizes: nothing overlapping, nothing cut off.
- Portrait: the ALT bar on top must not cover the question; the deck scrolls inside its box.
- Deck: after locking PICK YOUR TOOLS the card list collapses to chosen + correct cards and Vera's line sits cleanly below.
- Jupiter label reads CLOAKED.
- Certification image: lab background, no bed.
- iPad: number keyboard, drag-to-reorder with a finger, flashes; see STATUS rows 36 to 42.

**Known pitfalls (already hit once):**
- **Button overlap [OWNER t67u]:** "the buttons above that Vera's answer to wrong overlap it" (PICK YOUR TOOLS deck vs Vera's verdict). Fix: bottom padding and fade on the deck scroller; collapse the deck after locking.
- **Label:** "hidden" must be **CLOAKED** everywhere in the UI and docs.
- **Smile portrait background:** the first `v-smile.jpg` had a bedroom; reroll in the lab.
- **Drag reorder bug:** when moving a step down, the splice index shifts (`if(to>j0)to--`).
- **Flight bar clipped** by `overflow:hidden` on its container.
- **Gravity-label test** counted the CLOAKED tier; restrict such checks to open and locked tiers.
- **Strict-mode locator**: `.va-deck` matched two elements; use `.va-deckwrap > .va-deck`.
- **Screenshot timeouts:** wrap screenshots in try/except.
- **Portrait ALT bar** was sticky and covered the question; it is no longer sticky.
- Hard-coded paths in the test (`/workspace/build-vera3/shots`, `/usr/bin/google-chrome`).
- Old test docstring still says "Jupiter J1-J3" and "hidden"; harmless.

## 19. Checklist for adding a chapter

(v19: also add the tile with `PW_VERA_TILE(...)` and the `vera-asks.css` link on the chapter page; precache `vera.html` and `vera-data.js` in `sw.js`. Chapter II is the reference for a checkride that tests Chapters I–II only: `tools/test_vera_ch2.py`.)


- [ ] Read this guide, HANDOVER section 7, the Chapter III plan and data file.
- [ ] Inventory concepts of chapters 1 to N and list SOURCE CODE card ids.
- [ ] Draft the tier plan (section 17) with chapter tags, formats, constructed steps, traps.
- [ ] **Get the owner's approval of the plan.**
- [ ] Write full content in `chapters/chN/vera-data.js` (`ch:N`, `part`, `homeLine`, `certLine`).
- [ ] Check every MC item: five options, the four traps labelled, a follow-up.
- [ ] Check every Earth item names its constructed step (`built`).
- [ ] Check the chapter mix on Mars, Earth, Jupiter.
- [ ] Units on every numeric answer; decimals of g; BONUS marked; calculus-free; paraphrased.
- [ ] Copy `vera.html`, add the tile to the chapter picker, hub certificate, precache list.
- [ ] Add or reuse sims; add art only if needed (examiner look, lab backgrounds).
- [ ] Extend `tools/test_vera.py`; run it and the full regression at 3 sizes; look at screenshots.
- [ ] Update STATUS (iPad rows, open questions), PATCH-LIST, CHANGES.
- [ ] Save a numbered version; publish only when complete and approved.

## 20. Open questions

- **Earth difficulty** (owner t66u): unknown until Avram plays it. Tune in `vera-config.js`.
- **Deck size:** PICK YOUR TOOLS shows every unlocked card up to about 90; keep, or group by topic if it feels like a haystack.
- **Fen's look:** younger or older?
- **Chapter I checkride:** short Moon run or none [REC: undecided].
- **Which later chapters get a checkride, and in what order:** not decided; the plan-approval step applies to each.

## 21. Where the sources are

- `docs/plans/VERA-ASKS-ch3-plan.md`: the owner-approved per-tier plan (the format to copy).
- `docs/plans/VERA-ASKS-ch3-draft.md`: the full first draft with every item written out (worked solutions, trap tables, Vera lines); superseded where the plan changed it.
- `chapters/ch3/vera-data.js`: the built 23 items.
- `assets/js/vera-asks.js`, `assets/js/vera-config.js`, `assets/css/vera-asks.css`, `chapters/ch3/vera.html`.
- `tools/test_vera.py`; `CHANGES.md` (v18 section); `STATUS.md` (iPad rows 36 to 42, open questions 6 to 9); `PATCH-LIST.md` #36, #37.
- Design Page (plan and earlier drafts): https://cursor.com/canvas/store-099590a6-7252-4efc-ad5a-11abb7fab2c7/c0155bd0-de2c-46f4-af5f-45ef5551ea4c

## 14c. v21 notes (Chapter V)
- No per-question STANDING ORDER banner (owner t25u): the stem shows only on the checkride home; the checklist lives in the Pre-Flight Briefing.
- Chapter V data file uses plain string concatenation (no template literals); same item schema.
- New sims: compass, race, coilmag, slosh. Sim callbacks clamp u to >= 0 (the first animation frame can carry a timestamp slightly before performance.now(), which made negative SVG radii).
- Formulas not on a card (P = V·I, I²R, T ∝ √(LC)) are marked bonus:1 and derived in the BUILT STEP / steps as "BONUS, NOT IN THE BOOK".
