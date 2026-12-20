# How "Build the Suit" builds its TOYS and FIELD TESTS

For a bot with zero context. Source: the game's repo (static site, no build step, no libraries), version v32. Paths below are relative to the repo root unless they start with `code/` or `samples/` (copies in this pack). Take the mechanics and code, restyle the look.

## 1. What they are, and where they sit

Each lesson ("holo-file") is one page with tabs, always in this order: **STORY** (6 to 12 comic panels with dialogue) → **TOY** → **SOURCE CODE** (the law, in a vault card) → **FIELD TEST** → **PATCH NOTES** (the suit part the player just built). Deep links: `#story #toy #code #field #patch`.

- **TOY** = the lesson's main interactive challenge. The player plays with one law and has to *hit a goal*. Winning marks the lesson done (the suit part comes ONLINE) and awards 1 to 3 stars.
- **FIELD TEST** = optional, one level up. Same law, new setting, less hand-holding, a messier number or two ideas combined. It never repeats the toy. Scored 0 to 3 stars; needed for the top score, never for progress. Formats rotate (CASE FILE, AUDIT, DEBUG, BUDGET BUILD, FORECAST, TRIAGE) so it never feels like a quiz. **No multiple choice, ever**: dials, drags, placements, "run it and see", typed numbers.
- Lessons open in any order. Nothing is gated by a star. Chapter I has no Field Test.

## 2. Design philosophy

1. **A challenge, not a demo.** Every toy has (a) a goal the player can fail, (b) a constraint (budget, time limit, noise, shots), (c) one hidden or derived quantity to work out, (d) a par score that decides stars, (e) a failure that teaches (a line from Vera, the sidekick) and never a game over. Several missions per toy (M1, M2, M3), escalating.
2. **iPad touch-first.** Pointer events only, 46 px targets, `touch-action:none` on drag areas, no text selection or callouts on hold controls, taps preferred over drags where reliability matters, no flashing above 3 Hz. Sound is off until the first tap and always has a visual twin. Portrait gets a "turn sideways" hint when a toy needs two thumbs.
3. **Calculus-free.** Sliders, taps, drags, measuring, ratios. The maths lives in the hidden physics model; the player discovers it.
4. **Hints and fail states.** Vera speaks on events (first miss, first win, a known wrong move). Readouts say *why* it failed ("Draining: out-stroke without FLIP"). One retry or a free restart, not a lockout.
5. **Stars.** 1 for finishing, extra for efficiency (fewer launches, no stall, faster time, on-beat percentage). Field Tests: one star per sub-goal.
6. **OVERDRIVE** (optional expert missions): a harder extra mission inside some toys, labelled "OVERDRIVE · OPTIONAL · BONUS", saved separately, never required. Seen in the stretch lessons (e.g. III.4 Garage Jack, III.6 Two-Hole Screen).
7. **Outside material is marked BONUS** (a badge in the UI, a word in the script) whenever a fact or constant is not from the source text.
8. Keep each toy under about 250 lines of JS, offline, one file.

## 3. Code structure

```
chapters/chN/
  chN.css  chNlib.js        shared per-chapter styles + helpers (copy of the previous chapter's, renamed)
  fK/index.html             one lesson: tab shell, sets window.CHN_K=K and window.CHN_CARD, mount points
  fK/story.js               window.CHN_FK_STORY = panel list
  fK/toys.js                the toy, renders into <div id="xxx-root">
  fK/field.js               the Field Test, renders into <div id="ft-root">
assets/js/store.js          PW_STORE: the one save model
```

**Shared lib (`chNlib.js`, about 40 lines, see `code/ch5/ch5lib.js`)** exports `window.CHN = {el, win, ft, slider, btn, canvas, missions, stars, page}`:
- `slider(parent,label,min,max,step,val,fmt,onChange)` builds a labelled range input and returns `{get,set,input}`.
- `btn`, `canvas(parent,w,h)` (fixed logical size, CSS-scaled), `el(tag,attrs,html)`.
- `missions(root,names,build)` builds the M1/M2/M3 tab bar; `build(i,body)` redraws the body per mission; `.mark(i)` ticks it.
- `win(stars)` = toy complete; `ft(stars)` = Field Test result; `page()` wires tabs, story panels, the part card ONLINE/OFFLINE state and the star badges.

**Wiring.** A lesson page loads, in order: `store.js`, admin, KaTeX, the SOURCE CODE scripts (`sctab.js` must come before the tab logic: it inserts the SOURCE CODE tab), then an inline script setting `CHN_K` / `CHN_CARD`, then `chNlib.js`, `story.js`, `toys.js`, `field.js`, then `CHN.page()`. A toy file is one IIFE: destructure helpers from `CHN`, grab its root div, keep one `st` state object, draw on a canvas or SVG, and expose a test hook (below). See `code/ch5/f4/index.html`.

**Completion and stars.** `CHN.win(stars)` calls `PW_STORE.sub(n,k)` (lesson done) and `PW_STORE.best(n,'toy',k,stars)` (keeps the max); `CHN.ft(stars)` calls `PW_STORE.best(n,'ft',k,stars)`; OVERDRIVE goes to `ex`. Everything lives in one localStorage key `pw.v1`: `{"ch":{"5":{"subs":{"4":true},"toy":{"4":3},"ft":{"4":2},"ex":{}}}}`. The hub reads it to light the suit. A save code (`PWS1.<base64 JSON>.<crc>`) exports and imports it. Events `pw-built` and `pw-ft` refresh the badges.

**Test hooks and tests.** Every toy and Field Test ends with `window.PW_X = {...}`: functions that do what a finger does (`fire(v)`, `tap()`, `drag(x,t)`, `place(x,y)`, `audit(v)`) plus read-outs (`stars()`, `won()`, `state`). Headless Chrome via Playwright (`tools/test_*.py`, e.g. `test_ch5m2.py`, `test_ch5m3.py`, `test_v12.py`) runs each lesson at 1366×1024, 1024×768 and 768×1024 with touch on: it seeds `pw.v1` in localStorage to unlock lessons, opens `chapters/ch5/f4/index.html#toy`, drives the hook through every mission (pass AND fail paths), asserts stars and the saved state, takes screenshots and scans for overflow. Hooks let a test jump straight to a state, for example `PW_MOTOR.go(2);PW_MOTOR.start(2)` or `PW_FT32.extend(0);PW_FT32.place(...)`.

## 4. Examples (six, different mechanics)

Screenshots: `samples/NN-*.png` (1180×820 at 2×), light copies in `samples/small/`.

**A. The Lever, I.2** (toy). *Drag-to-balance.* Slide the pivot under a beam carrying a 6 kg and a 2 kg block until it levels. Interaction: one-finger horizontal drag on an SVG, beam tilts live, pivot snaps to the exact point when within 7 units. Win: |left torque − right torque| / total < 1.2% shows BALANCED. The readout shows "6 × 3.4" vs "2 × 6.6" so the player sees the rule. Older Chapter I layout: the lever itself is a free-explore warm-up with no stars; the scored challenge is the pulley toy beside it (three escalating jobs, a force limit, a short rope coil). No Field Test in Chapter I. Files: `chapters/ch1/f2/toys.js` (hook `PW_LEVER`), page `chapters/ch1/f2/index.html#toy`. Shot: `01-lever-I2`.

**B. Newton's Mountain, III.2** (toy). *Slider sim plus physics animation (orbit).* Fire a cannon sideways from a 300 km peak; slider sets speed (km/s). M1 find the circular-orbit speed, M2 an ellipse whose apogee hits a dashed ring, M3 fit a hidden drift curve with two dials. Judged from orbit maths (energy and eccentricity, not a pixel check): M1 no ground hit and e ≤ 0.02; M2 apogee 13,000 ± 300 km; M3 RMS error ≤ 12%. 8 launches shared; fixed-step integrator (velocity Verlet) so it plays the same on any frame rate; drawn in under 6 s with SKIP. Stars: 1 + (M1+M2 in ≤ 5 launches, no reload) + (M3 tight fit). Files: `chapters/ch3/f2/toys.js` (hook `PW_MOUNT`). Shot: `02-newtons-mountain-III2` (8.9 km/s ellipse against the target ring).

**C. Ghost Mass, III.2** (**Field Test**, CASE FILE). *Drag-and-triangulate plus a predict.* Two probes read gravity from a hidden mass. Tap each probe arrow to extend its line, drag the marker to where the lines cross, then set the mass (log slider) and predict probe 3's reading using the inverse-square law. One level up from the toy: the player now *finds* the unknown instead of tuning a known one. Win: position within 50 km, mass within ±10%, reading 3 within ±8% (one star each). Files: `chapters/ch3/f2/field.js` (hook `PW_FT32`). Shot: `03-ghost-mass-FT-III2`.

**D. Motor Rhythm, V.3** (toy). *Timing / rhythm.* You are the commutator: tap TAP TO FLIP (or Space) exactly when the coil lines up with the field. Three levels: 60, 120 and 180 rpm, the last with the marker hidden. Judged per tap: within ±60 ms = full torque, ±60 to 150 ms = half, a miss reverses torque and brakes; three misses in a row = STALL (free restart). Pass = keep rpm in the green zone for 10 to 15 s. Stars: 1 + (level 3 with no stall) + (≥ 85% on beat). Uses `performance.now()`. Files: `chapters/ch5/f3/toys.js` (hook `PW_MOTOR`, which tests auto-tap with `nextFlipIn()`). Shot: `04-motor-rhythm-V3` (ON BEAT, 69 rpm, hold 4.8 / 15 s).

**E. Shake the Magnet, V.4** (toy, two-thumb). *Multi-touch.* One finger drags a bar magnet in and out of a coil; the other thumb holds a FLIP pad during out-strokes. Charge rate = 0.25 × coil factor × speed, positive for in-stroke with FLIP off or out-stroke with FLIP on, negative otherwise; a still magnet gives nothing. M1 fill the battery in 20 s; M2 choose among three coil windings, TEST each (5 s run), then fill in 12 s (only the parallel winding can). Two pointers tracked by `pointerId` on one canvas; keyboard F = FLIP. Stars: 1 + (M1 ≤ 15 s) + (M2 picked in ≤ 2 tests). Files: `chapters/ch5/f4/toys.js` (hook `PW_INDUCT`; copy in `code/ch5/f4/`). Shot: `05-shake-magnet-V4` (57% charged, FLIP held, net +14.7/s).

**F. Investor Pitch Audit, IV.3** (**Field Test**, AUDIT). *Tap-to-reveal state machine plus a dial.* Three fake investor pitches, each claiming an impossible efficiency. Tap probe buttons (DAM, STATION, ...) to reveal only the numbers you ask for into a WORKSPACE notebook, set a slider to the maximum efficiency the laws allow, press STAMP. States: pitch 1 → 2 → 3 → done; one retry per pitch, then the true limit is shown. Win: each answer within its tolerance (±1%, exact 0%, ±0.3%); one star per approved pitch. Files: `chapters/ch4/f3/field.js` (hook `PW_FT43`: `probe(k)`, `audit(x)`). Shot: `06-pitch-audit-FT-IV3`.

Also worth copying: V.5 Tune the Station (coarse and fine dial rings), VI.4 Cone Dispatcher (drag tokens into bins), V.4's Field Test "Plating Shop" (numeric build).

## 5. Pack contents

- `samples/` six PNGs (1180×820 at 2×, shot in headless Chrome with real UI clicks, drags or hook calls) and `samples/small/` JPGs (1180 px wide, quality 78, under 100 KB each). `shoot.py` re-creates them against a local server.
- `code/`: `store.js` (save model), `ch5/ch5lib.js` (shared lib), `ch5/f4/{index.html,toys.js,field.js}` (a full lesson's toy and Field Test pair, plus its page shell).
