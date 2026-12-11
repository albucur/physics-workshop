# CHANGES: build-ch4b, v15 (on top of build-ch4a v14, live at main 54ecd09)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`; screenshots are in `shots-v15.tar.gz`). Includes everything in v14 (notes below).
Cache `pw-v15`, build label `build v15`. Admin hash unchanged. **Chapter IV is complete** (IV.1–IV.5): HEAT MANAGEMENT + SPECTRAL SCANNER ONLINE.

## What's new in v15
- **Hub zone moved to `back`** (owner decision on question 10): Chapter IV now lights a new `back` zone on the hub suit (two back-pack panels either side of the torso) instead of `waist`.
- **IV.4 "Crowd Physics"** (story p27–p35, patches v4.10–v4.13, part ACOUSTIC SENSORS Mk II + FLOW GOVERNOR).
  - Toy **Shutter Duty** (`#demon-root`, hook `PW_DEMON`): live 2D gas (60 molecules, Maxwell speeds, red/blue by speed, motion trails), press-and-hold door (no iOS callout, `touch-action:none`), wall leaks the gap back (20 s), 2 newcomers per second.
    M1 Demon: gap ≥ 40 % within 60 s (Vera tip after two misses). M2 Tiny Demon: 0–250 ms door lag, 20 % colour flicker, random door jiggles; gap ≥ 15 %, auto-completes after 2 failed runs with the explanation card. M3 Smell Clock: 1 m and 30 m dials (hours or days, ±10 %) plus the ear recalibration (303 K → 349 m/s; 331 m/s at 273 K is BONUS DATA). Sim pauses when the tab is hidden or you leave the mission.
  - Field Test **Corridor Sniffer** (`PW_FT44`): distance slider, typed forecast in hours, DEPLOY with fast-forward; 120 cm in the 8 h shift, heavy gas 85 cm.
- **IV.5 "Rainbow Fingerprints"** (story p36–p43, patches v4.14–v4.16, part SPECTRAL SCANNER Mk I, CHAPTER FINALE; Vera's only smile is p43).
  - Toy **Spectrum Doctor** (`#spec-root`, `PW_SPEC`): Four Flames (tap library cards to overlay their lines; green = match, red dashed = no match; 2 checks per flame; flame C is a sodium + potassium mix; flame D is lithium, which is NOT in the library: tag NOT IN LIBRARY to unlock a lithium card); Read the Glow (fit a model curve to noisy data, ±50 K steppers; 3000/5000/7500 K); How Much Brighter (16×, then 5.06×; linear guesses get Vera's fourth-power line).
  - Field Test **Alien Star Survey** (`PW_FT45`): three dark-line star spectra (SIMULATED STARS); set temperatures, tag two gases each, dock; only star C gives ≥ 10× power.
  - **Chapter IV wrap:** `#chapter-done` box on IV.5 "CHAPTER IV COMPLETE ✓ · HEAT MANAGEMENT + SPECTRAL SCANNER ONLINE" with a "◀ Back to the suit" button; shown only when all five files are done.
- **SOURCE CODE:** 10 new cards (66 in total): IV.4 heat is molecules moving, equal energy at one temperature, random walk, entropy is probability, DEPRECATED Maxwell's demon, sound speed ∝ √T; IV.5 Wien, Stefan T⁴, line fingerprints, absorption lines. Vera lines for 4.4 and 4.5.
- **Lab Archive:** 3 more records (robotDemon, lootOdds, shock): all 7 Chapter IV records are in; the old "Maxwell's sorting demon" placeholder row is gone.
- **Picker:** IV.4 and IV.5 are playable (no more IN THE NEXT BUILD). Professor Mode jump links IV.1–IV.5.
- Story alt texts adjusted to match the art (p27, p29, p31, p36, p42; see ART-REVIEW).
- Offline: `sw.js` precaches f1–f5.
- Tests: `tools/test_v15.py` (v14 suite + IV.4, IV.5, wrap, hub zone, archive), 3 sizes, shots in `tools/shots/v15`.

# Earlier: build-ch4a, v14 (on top of build-ch3d v13)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`; screenshots are in `shots-v14.tar.gz`). Includes everything in v13 (notes below).
Cache `pw-v14`, build label `build v14`. Admin hash unchanged. **Chapter IV opens** with files IV.1–IV.3; IV.4 and IV.5 show IN THE NEXT BUILD.

## What's new in v14
- **Chapter IV "Heat as Energy" opens** (hub tile IV, zone `waist`; `REQ[4]=[1..5]`, so the chapter completes only after IV.4 and IV.5). Picker `chapters/ch4/index.html` with 5 cards, IV.4/IV.5 dashed "IN THE NEXT BUILD". Shared `ch4lib.js` / `ch4.css` (copies of the Chapter III pattern).
- **Art:** all 47 Chapter IV images (Milestone 1) in `assets/art/ch4/`, review `tools/sheets/ch4-ART-REVIEW.md`. Two story alt texts adjusted to match the art (p7, p16).
- **IV.1 "Hot or Not"** (story p1–p9, patches v4.0–v4.3, part THERMAL SENSORS Mk I).
  - Toy **Find Absolute Zero** (`#zero-root`, hook `PW_ZERO`): noisy gauge, 3 readings per bulb, drag two handles to lay your own line (no auto-fit), LOCK within ±8 °C of −273; ghost best-fit line after a miss; Cold Mercury pour (50 ± 2 °C, mercury value BONUS DATA); Melt Plateau demo (tap on the flat part).
  - Field Test **Coolant Swap** (`PW_FT41`): three stock-capped sliders (ice/water/oil), typed forecast (numeric keypad), 3 dunks per run; ice and steel values BONUS DATA.
- **IV.2 "The Cannon Borer"** (story p10–p17, patches v4.4–v4.7, part ENERGY LEDGER Mk I).
  - Toy **Paddle Wheel Rig** (`#joule-root`, `PW_JOULE`): 40-drop budget, friction 0–4 % per drop, thermometer noise 0.02 °F, notebook; dial the exchange rate (pass 734–811); Exactly Five one-shot run; Blunt vs Sharp borer race with a never-ending HEAT OUT counter (horse/bronze/calorie values BONUS DATA).
  - Field Test **Brake Heat** (`PW_FT42`): forecast then choose the lightest safe water and oil reservoirs (first test drop is the answer).
- **IV.3 "The Engine Law"** (story p18–p28, patches v4.8–v4.9, part COOLING LOOP Mk I).
  - Toy **Engine Room** (`#engine-root`, `PW_ENGINE`): Hill House valve (20 % and 25 %), Exactly 100 engine with a red ceiling line the needle can never pass (toy engine = 70 % of ceiling, BONUS), Perpetual Loop (tap parts into a loop; three different loops must stall; sea-heat module = "no cold side").
  - Field Test **Investor Pitch Audit** (`PW_FT43`): three pitches, probe tools reveal only the numbers you tap, slider answer, one retry each.
- **SOURCE CODE:** 13 new cards (topic **Heat**): IV.1 Boyle, Charles/Gay-Lussac, kelvins, heat capacity, latent heat, DEPRECATED caloric; IV.2 heat is motion, the exchange rate, first law; IV.3 Carnot ceiling, second law, hill pump, DEPRECATED perpetual motion. Vera lines for 4.1–4.3. Vault total 56.
- **Lab Archive:** 4 Chapter IV records (thermoscope, rumford, bellJar, duckSea); the old Rumford placeholder row is replaced.
- **Professor Mode:** console knows Chapter IV titles; jump links for IV.1–IV.3.
- **Expert missions renamed OVERDRIVE** (owner, 3:44 PM ET): `PW_EXPERT_LABEL='OVERDRIVE'` in `store.js`; every former "EXPERT" label in the UI (III.4/III.6 mission tabs, badges, readouts, RESET button, admin console column) reads it. Chapter IV has no stretch lessons, so no new OVERDRIVE missions.
- Offline: `sw.js` precaches the Chapter IV picker, lib, three files and all 47 images.
- Tests: `tools/test_v14.py` (v13 suite + Chapter IV), 3 sizes, shots in `tools/shots/v14`.

# Earlier: build-ch3d, v13 (on top of build-ch3c v12)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`; screenshots are in `shots-v13.tar.gz`). Includes everything in v12 (notes below).
Cache `pw-v13`, build label `build v13`. Admin hash unchanged. **Chapter III is complete** (PATCH-LIST #9 resolved).

## What's new in v13
- **III.5 "White Light, Hidden Palette"** (story p33–p40, patch notes v3.8–v3.9, part card PRISM FILTERS Mk I).
  - Toy **Rebuild the Rainbow** (`#prism-root`, hook `PW_PRISM`): toy colour model (band weights ours), six 80-px band zones on the mask rail with a dead strip between bands, up to 3 masks, lens in/out, sRGB hex swatches. M1 Three Cards (pinkish white, warm yellow, ice cyan; channel hints), M2 Bow over the Tower (primary 42°, secondary 50°; angles BONUS DATA; 111 m / 84 m ±4).
  - Field Test **Telescope Triage** (hook `PW_FT35`): drag (or tap) parts into the scope bay, 10-credit budget, crown/flint sliders, TEST ON STAR with fringes scaled to Δf; mirror route and two-glass route.
  - Lab Archive: The candle. SOURCE CODE: dispersion, the rainbow angle, fixing colour fringes.
- **III.6 "Wave vs Bullet"** (STRETCH, chapter finale; story p41–p48 with Vera's smile on p48, patch notes v3.10–v3.14, part card ANTI-GLARE COAT + POLARIZER Mk I, CHAPTER III COMPLETE box).
  - Toy **Two-Hole Screen** (`#young-root`, hook `PW_YOUNG`): live band screen (pixel canvas) and brightness curve, sensor at +3 mm read only on MEASURE, readability rule (bands ≥ 0.3 mm), three rounds each with a locked control (🔒, disabled).
  - **EXPERT · Mystery Lamp** (optional, BONUS; our design because the script has none, see PATCH-LIST #19): gap 0.50 mm, hidden 610 nm lamp; measure band spacing, dial the wavelength (±10 nm). ✦ solved, ✦✦ with ≤ 2 measures and ≤ 2 answers; saved as `ch[3].ex[6]`, ring on the toy tab, never gates progress.
  - Field Test **Null the Glint** (hook `PW_FT36`): gap slider, yellow test, locked blue prediction, both-colours test (corrected script numbers).
  - Lab Archive: The Iceland crystal, Newton's later life (the "MORE RECORDS" placeholder for Chapter III is gone). SOURCE CODE: Young's band spacing, thin gaps, polarisation (Malus BONUS).
- **Same-page tab links**: lesson pages in Chapters I–III now listen for `hashchange`, so `#field`, `#toy`, `#code` (and `#sourcecode`) work when the hash changes on an open page.
- Picker: all six Chapter III files playable. Professor Mode console links III.1–III.6. Offline cache includes f1–f6.

## Files (v13)
New: `chapters/ch3/f5/*`, `chapters/ch3/f6/*`, `tools/test_v13.py`. Changed: `chapters/ch3/{index.html,ch3.css}`, `chapters/ch3/ch3lib.js`, `chapters/ch2/ch2lib.js`, `chapters/ch1/f1–f4/fN.js` (hashchange), `assets/js/{sourcecode-data.js,admin.js,admin-console.js}`, `archive/{index.html,records.js}`, `sw.js`, `PATCH-LIST.md`, `STATUS.md`, `CHANGES.md`.
Judgment calls: canvas instead of SVG (as before); Telescope Triage parts can be tapped as well as dragged; Null the Glint Part A ignores gaps under 100 nm and the both-colours test unlocks only after the blue prediction, so the prediction can't be peeked; the chapter-done text follows the III.6 script.

---

## v12 notes (build-ch3c)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`). Includes everything in v11 (v11 notes kept below).
Script: `content-scripts/ch3-script.md`. Cache `pw-v12`, build label `build v12`. Admin hash unchanged.

## What's new in v12
- **III.2 "The Apple Question"** (8-panel story p10–p17, patch notes v3.2–v3.3, part card ORBITAL GUIDANCE Mk I).
  - Toy **Newton's Mountain** (`#mount-root`, hook `PW_MOUNT`): velocity-Verlet orbit (dt 10 s, fixed steps), drawn in ≤ 6 s with SKIP; speed slider 0–11 km/s with ◀ ▶. M1 Skim the Peaks (e ≤ 0.02), M2 Ellipse on Order (apogee 13,000 ± 300 km), 8 launches shared + RELOAD (star lost), crash/escape/ellipse texts and Vera lines as scripted. M3 Paper Planet: drag the ghost round the outer ring (or the angle slider) + mass slider, live drift line (throttled to animation frames), pass at RMS ≤ 12%, POINT TELESCOPE reveals Neptune. Stars as scripted.
  - Field Test **Ghost Mass** (numeric; hook `PW_FT32`): tap probe arrows to extend them, drag the marker to the crossing, log-scale mass dial, probe-3 prediction; G marked BONUS DATA. 3 stars as scripted.
  - Lab Archive: The apple (MYTH BUSTED), Paper Planet, Mercury's orbit (COLD CASE, a3).
  - SOURCE CODE: universal gravitation (G value BONUS), the Moon test, circular orbit speed (BONUS formula), escape speed (BONUS).
- **III.3 "Gravity's Receipts"** (8-panel story p18–p25 with the green CASE CLOSED stamp, patch notes v3.4, part card GYRO STABILIZER Mk I).
  - Toy **Harbour Master** (`#tide-root`, hook `PW_TIDE`): toy tide model labelled BONUS; day picker with Moon phases, day-1 gauge strip, 10-minute time dial, harbour section + tide curve with pilot slots and the 1.30 m line. M1 SAIL (fee day per fail; scrape / pilot texts), M2 Best Margin (≥ 1.42 m), M3 30-day calendar (next neap 15.3, next spring 22.4, ±1 day). Sandbox (drag the Moon: bulges add or fight), side game Top and Planet (tilt, spin, EARTH MODE, ONE LAP = 26,000 YEARS), duck easter egg when the water is high. Stars as scripted.
  - Field Test **Tide Forensics** (hook `PW_FT33`): 30 tappable bars (30 px each at full size), SPRING/NEAP/FLAG AS STORM modes, forecast dial 30–40. 3 stars as scripted.
  - Lab Archive: CASE CLOSED: the 26,000-year wobble, The Lapland expedition. The Chapter I wobble card shows a green `CLOSED IN III.3 ›` link once III.3 is done (its text is untouched).
  - SOURCE CODE: tides (spring/neap), a spinning Earth is squashed, precession.
- **III.4 "Pressure Points" (STRETCH)** (story p26–p32, STRETCH chip in header and picker, patch notes v3.5–v3.7, part card HYDRAULIC BOOSTERS + WINGS Mk I).
  - Toy **Garage Jack** (`#jack-root`, hook `PW_JACK`): lever and piston tap-selectors, HOLD TO PUMP (one stroke a second while held, pauses on release; iOS callout/selection off), force gauge, rise ruler, timer ring. M1 Lift It (TOO HEAVY / TIME'S UP), M2 New Order (THIS CAN'T WORK form after two tries, pass 50–55 s). Side demo Blow Card (unscored).
  - **EXPERT M3 Hold the Card** (optional, BONUS, toy model): discs A/B/C, gentlest holding blow, 3 tries per disc, too-hard tries not counted; ✦ A+B, ✦✦ all three, saved as `ch[3].ex[4]` and shown as a ring on the toy tab. Never gates `subs`, `chapterDone` or archive unlocks.
  - Field Test **Dive Dart** (hook `PW_FT34`): 9 rod tiles (mass shown, depth hidden), 3 rounds incl. sea water, a star per round on the first shot; densities marked BONUS DATA.
  - Lab Archive: The armour lab. SOURCE CODE: Pascal's law, Newton's penetration rule (densities BONUS), Bernoulli (formula BONUS).
- **Ice Rink label overlap fixed** (III.1): "SUIT 60 kg" and "CRATE ? kg" now sit above the carts, offset apart, so they no longer run into each other or the spring.
- Picker: III.2, III.3 and III.4 playable; III.5 and III.6 still IN THE NEXT BUILD. Professor Mode console links III.1–III.4. Offline cache includes f2–f4.
- `gen3.py`: header regex accepts both script header styles.

## Files (v12)
New: `chapters/ch3/f2/*`, `chapters/ch3/f3/*`, `chapters/ch3/f4/*`, `tools/test_v12.py`. Changed: `chapters/ch3/{index.html,ch3.css,ch3lib.js (expert ring),f1/toys.js}`, `assets/js/{sourcecode-data.js,admin.js,admin-console.js}`, `archive/{index.html,records.js}`, `sw.js`, `PATCH-LIST.md`, `STATUS.md`, `CHANGES.md`.
Deviations from the script: canvas instead of SVG for both toys and Field Tests (as III.1); orbit animation capped at 6 s instead of 60x speed / 30 s, with SKIP; the Ghost Mass and Tide Forensics forecast use dials beside the canvas; Tide Forensics bars are 30 px on a 900-wide canvas (scaled on smaller screens).

---

## v11 notes (build-ch3b) (on top of build-source v10)

Built locally, NOT pushed. Replace the repo tree with `site-final.tar.gz` (top folder `site/`). Includes everything in v10.
Script: `content-scripts/ch3-script.md` (sha 90e24fd2…). Cache `pw-v11`, build label `build v11`. Admin hash unchanged.

## What's new
- **Chapter III opens** on the hub (Thrust & Flight). Picker `chapters/ch3/index.html` with 6 files; III.4 and III.6 carry a STRETCH chip; III.2–III.6 show IN THE NEXT BUILD (not links yet).
- **III.1 "Three Laws and a Bad Roommate"**, built exactly from the script: 9-panel story, patch notes v3.0–v3.1, part card THRUSTERS Mk I.
  - Toy **Ice Rink Recoil** (`#ice-root`, hook `PW_ICE`): M1 No Scale (weigh a 15/24/40 kg crate from the 1 s ghosts, ±5%), M2 Payload Launch (3.0 ± 0.15 m/s, WALL HIT above 1.0 m/s), M3 Fuel Share (rocket equation, BONUS chip; 2.5 and 5.0 km/s, then MAX 5.99 · NOT ENOUGH, EVER). RUNS LEFT 6 shared by M1+M2, REFILL. Stars as scripted. Vera lines as scripted.
  - Field Test **Float Off** (hook `PW_FT31`): drag tools into a 3-slot throw queue (pointer events, works with touch), direction toggle and speed per throw, GO; 3 stars as scripted.
  - Lab Archive: **Newton vs everyone** (RIVALRY FILE, art a1 + reused p5) and **The units desk** (HOLO-RECORD, a2), unlock with III.1.
  - SOURCE CODE: 5 cards for III.1 (Newton 1, 2, 3; recoil m_A v_A = m_B v_B; rocket rule, BONUS). LAW DECRYPTED fires on the III.1 win.
- **All 51 Chapter III images** (p1–p48, a1–a3) at 576 px, plus sheets/singles in `tools/sheets/ch3-*` and `tools/sheets/ch3-ART-REVIEW.md`. Vera's expression is written per panel and varies (owner t47u).
- **Fonts one size up (+14%)** (owner t48u): every CSS font size converted px → rem (vw parts of clamp() ×1.14); one line in `shared.css` (`html{font-size:114%}`) scales the whole site. Hub tile boxes unchanged.
- **Intro plays only on a fresh load or refresh** (owner t49u): `navigation.type` reload → play; navigate with no same-origin referrer → play; in-game links, Back links, history back/forward and bfcache restores → no intro. `?intro=on` forces it, `?intro=off` skips it.
- **SOURCE CODE tab on every lesson page**, Chapters I–III (owner t53u): `assets/js/sctab.js`. Tab order Ch I: STORY · TOY · SOURCE CODE · PATCH NOTES; Ch II/III: STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES. `data-s` ids unchanged, so `#story/#toy/#field/#patch` links still work; `#code` (alias `#sourcecode`) opens the new tab. Cards ENCRYPTED until the file is done and unlock live on the win; Professor Mode shows all. "Open the full vault" goes to `source/index.html?from=chN/fK`, whose Back returns to that lesson's SOURCE CODE tab (no param: Back to the hub). The hologram's OPEN SOURCE CODE link carries the same return; FILE IT stays on the lesson.
- **SOURCE CODE pop-ups scroll only where needed** (owner t51u/t52u): card detail and LAW DECRYPTED max 88vh/88dvh, title + close pinned, body scrolls inside (touch momentum, overscroll contained, page behind locked), "MORE BELOW ▾" fade only when content overflows (JS toggles `.more`), wide equations scroll sideways only when wider than their box.
- **Portrait kept**: the five tabs fit one row at 768 px (stars and ✓ become a corner badge; tighter letter-spacing on narrow screens).
- `store.js`: `chapterDone(n)` uses a required-files list `REQ={2:[1,2,3,4],3:[1,2,3,4,5,6]}` (STRETCH cut: 3:[1,2,3,5]).
- Professor Mode: console covers Chapter III (titles, counts 0–6, jump links to the built files only); build label v11.

## Files
New: `chapters/ch3/{index.html,ch3.css,ch3lib.js}`, `chapters/ch3/f1/{index.html,story.js,toys.js,field.js}`, `assets/js/sctab.js`, `assets/art/ch3/*` (52 incl. spare), `docs/style/ref-swatch-suit.jpg`, `tools/sheets/ch3-*`, `tools/prompts-ch3/used/*`, `tools/test_v11.py`, `tools/overflow.js`.
Changed: `assets/css/*.css`, `admin/admin.css`, every page's inline font sizes (px → rem), `assets/js/{store.js,chapters.js,intro.js,sourcecode.js,sourcecode-data.js,admin.js,admin-console.js}`, `archive/{index.html,records.js}`, `source/index.html`, `chapters/ch1/f1–f4/{index.html,fN.js}`, `chapters/ch2/{ch2lib.js,f1–f4/index.html}`, `sw.js` (pw-v11 + Chapter III files), `PATCH-LIST.md`, `STATUS.md`.
Deviation from the script: III.1 uses the shared `ch3lib.js` + `ch3.css` (as Chapter II does) instead of separate `f1.css`/`f1.js`, and the toy draws on a canvas instead of an SVG.
