# PATCH LIST: Build the Suit (Physics Workshop)

## v35 (2026-12-23 ET)
- **added** Unlocked Jupiter (`2.53 g`) Vera Asks tier across all 10 Core chapters (`unlock: 'earth'`) with gold **★ TEST PILOT** badge on completion screen, checkride home, chapter Vera tiles, `checkrides.html`, and Workshop hub.
- **content** Authored 50 Core Jupiter items (5/chapter across Ch II–IX + 3.5 & 5.5; 12 kept + 38 new, plus `C7J1` Booster bonus); dropped all 8 plug-and-chug / `heavy: 1` Jupiter items. Added optional `follow` support to `tools` format in `vera-asks.js`.
- **bumped** Service Worker `pw-v35`, `admin.js` `build v35`.


Running list of known bugs, polish and content gaps. This file ships in every build. Read it back to the owner when he asks.
Kinds: **bug** = something is wrong · **polish** = works, but could feel or look better · **content** = missing or imperfect material.
Last updated: 2026-12-11, 9:30 PM ET (v18 live; handover pass).

## v34 (2026-12-22 ET) — Option A Suit Boosters + Core Finale + 10-System Chapter IX Rebuild
- **done** Separated post-high-school frontier topics (VII.7 antimatter, VIII.7 particle zoo/parity/137, IX.5 unfinished blueprints) into the 3-file **Suit Boosters** Experimental Bay (`boosters/b1`, `b2`, `b3`) with automatic v33→v34 save migration.
- **done** Added the in-world `CORE SUIT | SUIT + BOOSTERS` hardware switch to the Workshop Suit Status bench, with amber Booster badges/filtering across Source Code, Lab Archive, Vera Asks, and Toys (`DEEP CODE` untouched).
- **done** Rewrote Core VII.6 & VIII.7 (*Full-Suit Diagnostics*) finales and fixed `markComplete()` to verify all 10 Core chapters.
- **done** Rebuilt Chapter IX for all 10 Core systems: ten-system hub & intro, IX.1 stages + 2 new *Kill One Law* breakers (`fail-spin-tumble.jpg`, `fail-doppler-optics.jpg`), IX.2 rulings 9.6 & 9.7 swapped to 3.5.2 & 5.5.3, IX.3 tech tree updated with 3.5/5.5 giants, and IX.4 ALL-UP TEST expanded with 6 cross-chapter 3.5 & 5.5 items.

## Handover note · Sun 2026-12-20 (ET)
- v31 and v32 are **live** (v32 published Sun 2026-12-13, 3:00 AM ET). The headings below that say "built locally, awaiting owner sign-off" are stale wording from before the publish.
- **open / bug** (logged Tue 2026-12-15, 12:33 PM ET) V.4 Field Test scenario text in `chapters/ch5/f4/index.html` has stray markdown asterisks (`*Scenario.** *The suit...`); still present in v32. Fix in the next patch.
- **planned feature** (logged Tue 2026-12-15, 7:55 PM ET; next rebuild) Learner name as one setting, default Avram, no prompt for now. See STATUS.

## v32 (2026-12-13 ET) (built locally, awaiting owner sign-off)
- **fixed** (t122u-t124u) Intro teaser swapped to the approved higher-bitrate 720p encode (15,968,160 bytes, ~609 kb/s) and shown in a centered window capped at its native 1280x720, so it never stretches above native resolution on big screens; the full-screen button is removed.
- **open / test on iPad:** confirm the 16 MB teaser starts quickly on real Safari over the iPad's connection.

## v31 (2026-12-13 ET) (built locally, awaiting owner sign-off)
- **fixed** (t119u/t120u) Intro teaser compressed to 720p / 7.4 MB with faststart; service worker never touches media or Range requests; MP4 never precached.
- **fixed** (t120u) Removed the big horizontal Jupiter "CLASSIFIED" box on the Checkride landing; the locked Jupiter tile on the tier bar is enough.
- **open / test on iPad:** teaser start-up time and scrubbing on real Safari over a slow connection; the 1080p master is on `main` at `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4` if 720p looks soft on the iPad Pro.

## v30 (2026-12-13 ET)
- **content** (t116u) Jupiter tier locked for now; its 14 numeric items are banked. A notched-up Jupiter batch is a future milestone.
- **polish** Preflight items keep their original ids (C2J1 …) on screen; rename later if Gerry wants.

## v29 (2026-12-12 ET)
- **fixed** (t91u) IX.1 law card closes back to IX.1; IX.2 ruling links return to IX.2; IX.3 Pick another breaker button; Amazon restored; undo-token UI reworked (Option A); Back from ALL TOYS / ALL CHECKRIDES returns there; FLY IT removed.
- **fixed** Professor/Demo banner no longer covers sticky tab bars / overlays.
- **fixed** spurious Vector explainer removed from scalar cards. LITE and DEEP: pitch(DEEP), lever, pulley, buoyancy, kepler2(DEEP), slope, freefall, projectile (II.3 parabola), moontest, pascal, earthmagnet, magplanets, ampere, tinycurrents, fieldlines, field, emc2(DEEP), curvedspace(DEEP), electron, debroglie, uncertainty, cyclotron, strongforce, gyroradius, parity. LITE only (DEEP keeps it, vectors shown): recoil, gravity, precession, coulomb, oersted, faradaylaw, maxwell. Kept: newton1, newton2 (owner t99u: kept in LITE too, since swinging a ball changes only the direction of the velocity), newton3, motor, volt, ohm, massgrowth (+ DEEP of the LITE-only list).
- **added** math explainer button (f) in Toys & Field Tests; VERA ASKS gravity-well splash (Jupiter now a real banded planet with the Great Red Spot).
- **open:** square roots (sqrt) in IV.4 and V.5 toys have no explainer pop-up (none exists yet); say if you want one.
- **open / test on iPad:** the gravity-well splash frame rate and the SKIP tap on real Safari; the Option A lever cards in portrait.

## v28 (2026-12-12 ET)
- **added** (t83u) Professor/Demo Mode SHOW ANSWERS + PLUG THEM IN on every Toy and Field Test (I-IX).
- **added** (t85u-t87u) Demo Mode: hub DEMO MODE button (PW_DEMO_BTN), parent passcode, ?demo= magic link.
- **added** (t84u) Hub buttons ALL TOYS & FIELD TESTS / ALL CHECKRIDES; chapter-picker LAB ARCHIVES half-size cards; heavy-math cautions removed from the UI (kept in source).
- **fixed** VI.3 / VI.4 toy ReferenceError on mission open (pre-existing since v23).
- **open / test on iPad:** PLUG THEM IN on real-time toys: Motor Rhythm (V.3) and Shake the Magnet M1 (V.4) are rhythm/drag skills, so the pop-up explains the timing but has nothing to plug; Shutter Duty (IV.4) M1/M2 plug completes the run; III.4 expert card, III.6 rounds, IV.1 M1 line, IV.2 M2/M3, IV.5 toy and V.1 M3 show the answer text only (no plug). Some hook-based plugs (II.2 M1 flags, II.4, III.3 M3, V.4 FT etc.) set internal state without moving every on-screen control; press the toy's own CHECK/FIRE after plugging.
- **open:** Gerry's master PDF of all checkride questions, toys and Field Tests (heavy-math flags preserved in vera-data.js as heavy:1 + heavyNote).

## v27 (2026-12-12 ET)
- **added** (t81u) Chapter IX · INTEGRATION: THE WHOLE MACHINE (IX.1-IX.5, Kill One Law, Kill One System, ALL-UP TEST, Unfinished Blueprints + Avram's card).
- **open / test on iPad:** Kill One Law flip animation and overlays; Kill One System split-image wipe; ALL-UP TEST difficulty and the six HEAVIER MATH items; first-swing toys in portrait; Avram card title plate over the closer art for non-default picks.
- **open:** Failure Log cards live in IX.1 (not yet filed as Lab Archive FIELD NOTE records); Avram's card is not yet shown as the Source Code vault's last tile.

## v26 (2026-12-12 ET)
- **added** (t67u) Teaser video is the app intro: gate poster, WATCH THE TEASER / SKIP TO WORKSHOP, seen state, hub WATCH INTRO replay. Coded 40 s intro stays as offline fallback.
- **open / test on iPad:** teaser starts with sound on the ENGAGE tap (Safari); landscape and portrait controls; full-screen button (iOS uses the native player); scrub bar; the video needs a connection (not cached offline).

## v20 (local, 2026-12-12): fixed / added
- **fixed** (t18u) Law card opened from VERA ASKS closed to the Source Code page; now returns to the checkride.
- **added** (t18u/t19u) Professor Mode SHOW ANSWER with BACK TO QUESTION / NEXT QUESTION; Jupiter ending line; checklist + distractions briefing copy; crew & Spaceport Ferrum art strip; gravity pun at the top of Vera's intro; Spaceport Ferrum rename; `fieldlines` card id; tile copy "Think from first principles."
- **added** Chapter IV VERA ASKS (30 items, sims plateau / echo / walk / fringes).
- **open / test on iPad:** Chapter IV difficulty (owner t17u: the underlying thermodynamics may be heavy for end of middle school; tune after the guinea-pig run); heavier-math items C4R5, C4R8, C4J4, C4J5; walk/fringes sims legible in portrait.

## v19 (local, 2026-12-11): fixed / added
- **fixed** (t14u) START CHECKRIDE covered the planets on the File III tile (the inline button's padding overlapped the planet row). Now a block below a planet chip row; shared `assets/js/vera-tile.js`; bounding-box test.
- **added** (t14u) Professor Mode SKIP QUESTION (top ribbon), pre-flight briefing (Fen, altitude/pass rules, fuel, certification), good-habits stem, tap-to-enlarge Vera/Fen portraits.
- **added** Chapter II VERA ASKS (23 items, sims drips / canshot / mirror).
- **open / test on iPad:** lightbox on iPad Safari (tap outside closes, no scroll jump); briefing length in portrait; Chapter II difficulty and numbers-vs-concepts balance (owner t12u: tune after the guinea-pig playtest via `vera-config.js` / item swaps).

## Open

| # | Kind | Item | Note |
|---|---|---|---|
| 1 | polish | Chapter II toys use sliders, taps and dropdowns instead of the scripted drag-and-dial controls | Numbers and win rules are as scripted. Upgrade to direct drag (orbit pins and pencil, ramp flags, launcher, Field Test dials) after an iPad playtest. |
| 2 | content | Chapter II image imperfections | p9 no forearm close-up · p27 shows the orbit, not the hit · p17 iron ball on a chain · p14 doctor wears a cross · p18 and p28 have no Avram. Re-roll when image budget allows. |
| 3 | bug | II.1 toy stars count every attempt | Brute-forcing the forecast slider burns attempts, so the stars drop to 1. Count only committed checks, or reset per mission. |
| 4 | polish | Intro audio isn't cached for offline | Kept out of the service worker on purpose (iPad Safari needs real range responses for media). Offline, the intro plays silent. A fix is a range-aware cache handler. |
| 5 | content | "Repulsors" wording is still in old docs | docs/CHAPTER-PLANS.md, docs/SCRIPT-PIPELINE.md, docs/SOURCE-OUTLINE.md, docs/HANDOVER.md icon list. The app no longer uses it. Clean up the docs. |
| 6 | content | INTRO-AND-SAVE.md example save codes are out of date | The save code now carries a timestamp (`t`), so the doc's test vectors no longer match. The checksum method is unchanged. |
| 7 | bug | No real-iPad test yet | Check: COPY SAVE CODE / paste / SHARE…, sound starting on the first tap and the mute toggle, toy drags without page scroll, the new pulley jobs. |
| 8 | content | Avram's intro line was cut | "So I just aim where it isn't yet" was dropped by the owner. Slot a2 (about 19.6 to 22.3 s, shot 5) is free if a better line comes up. |
| 10 | content | Chapter I Field Tests are designed but not built | SUIT-PLAN has one per file: I.1 "Cut the Chord", I.2 "Dock Contract", I.3 "The Counterfeit Shelf", I.4 "Coin in the Pool". Chapter I pages still have three tabs. |
| 11 | polish | Hub tiles: icons now dominate | Done in build-ch3; check on a real iPad in both orientations that the icons read well, especially the locked (dim) ones. |
| 12 | polish | Pulley toy (I.2) rebuilt as three jobs | Done in build-ch3. Needs a playtest: is Job 3 (one coil, two ships, only 4 + 8 strands works) hard but fair? Pulley friction stays off (BONUS). |
| 13 | polish | Chapter II Field Test scoring repeats `ft()` on every attempt | Harmless (best score kept), but the tab stars can appear after a 0-point try. |
| 16 | content | Chapter III art: minor flaws kept | p8 Avram's backwards slide reads only loosely · p40 Vera looks at Avram, not the rainbow · p41 Avram's eyes not crossed · p32 Vera's sideways look, not a full eye-roll · p48 Avram not copying the suit's pose · p5 Newton (28) greyish hair, should be brown · p12 two drumsticks · p13 split image inside its frame. Re-roll when image budget allows. |
| 17 | content | Intro needs more work | Owner, 2026-12-11. Details to come from the owner. (Already fixed in v11: it plays only on a fresh load or refresh.) |
| 18 | polish | v11–v13 checks on a real iPad | Intro from the Home Screen icon (should play), and not when coming back to the hub · bigger fonts on the hub tiles and toy panels · the five lesson tabs in portrait · SOURCE CODE pop-ups scrolling with a finger, the page behind staying still · vault Back returning to the lesson tab. |
| 15 | polish | SOURCE CODE vault and MATH TOOL: check on a real iPad | Built in build-source (v10), tested headless only. Check: LAW DECRYPTED hologram after finishing a lesson, FILE IT animation, vault in both orientations, tapping symbols and the 44 px legend chips, the sine triangle drag with a finger, KaTeX fonts offline (Home Screen app). |
| 19 | content | III.6 Expert mission was designed by the bot | The script gives III.6 no Expert mission, so v13 adds **EXPERT · Mystery Lamp** (shown as **OVERDRIVE · Mystery Lamp** since v14) (our design, BONUS): gap fixed at 0.50 mm, hidden 610 nm lamp; measure the band spacing, dial in the wavelength (±10 nm); ✦ solved, ✦✦ with ≤ 2 measures and ≤ 2 answers. Owner to confirm or replace. |
| 20 | content | Chapter IV art: minor flaws kept | See `tools/sheets/ch4-ART-REVIEW.md`: p7 Avram missing · p29 hologram shows a hammer · p25 liner looks a bit like a famous early-1900s ship · p16/p26/p27 loose beats · p36 lights on · p42 no dark-line spectrum · a1 faint Vera smile · a2 water not risen. Re-roll in one pass later. |
| 21 | polish | IV.3 Perpetual Loop uses tap-to-add, not drag-and-drop | Script asked for drag-and-drop parts; tap is more reliable on iPad. Upgrade if the owner wants drag. |
| 22 | polish | Chapter IV checks on a real iPad (v14) | IV.1 line handles with a thumb (no page scroll), forecast boxes open the number keypad, IV.2 notebook scrolls, IV.3 sliders and the gauge needle. |
| 23 | polish | IV.4 / IV.5 checks on a real iPad (v15) | IV.4 hold-to-open door responds instantly with no text selection or callout, the gas sim stays smooth on the oldest iPad, sim pauses on tab switch; IV.5 sodium yellow vs copper green readable, ±50 K steppers, chapter-done box after all five. |
| 24 | content | IV.4 Shutter Duty tuning | Script values kept for targets (40 % / 15 %), door lag and jiggle; our tuning so the numbers are fair: gas speeds and door size, the gap is smoothed over 1.5 s, both chambers start at exactly the same temperature, newcomers arrive at the average temperature (otherwise random noise alone could pass M2). A perfect robot demon reaches 44–60 %, a careless one 21–31 %; please playtest M1. |
| 25 | polish | IV.5 library cards use tap-to-overlay, not drag-and-drop | Same call as #21: tap is reliable on iPad; matching lines light green, misses red dashed. |
| 26 | polish | LITE / DEEP CODE switch: check on a real iPad (build-ch5 M1) | Two-position switch at the top of the vault and the lesson SOURCE CODE tab (`.sc-mode`, `pw.scmode` in localStorage, default LITE, `pw-scmode` event re-renders lists and an open card). DEEP CODE swaps `eq` for `eqFull` on 23 cards, legend from `symFull`, plain-word SYMBOL KEY for d, ∂, ∇, ∇·, ∇×, ∫, ∮, δ (tappable chips and tappable operators in the equation). Card equations shrink to fit (`fitEq`, refit after fonts load); detail equations scroll sideways. Headless: `tools/test_toggle.py` 183/183 over 3 sizes, no overflow, no network requests. |
| 27 | polish | Hub: SOURCE CODE button above LAB ARCHIVE (owner, 2026-12-11) | Done in build-ch5 M1 (`index.html`; spacing kept: first button 14 px gap, second 10 px). Checked at 1366×1024, 1024×768, 768×1024. Ships with v16. |
| 28 | content | Chapter V image imperfections (kept) | p6 electroscope drawn like a plant · p7 smoke plume, jar label blurred · p10 Avram not visible · p13 discs look like biscuits · p16 Avram laughing · p17 blackboard blurred · p18 Vera faintly pleasant · p22 newspaper blurred · p23 and a1 outdoors (a1 with telescope) · p24 cab chalk blurred · p25 snare drum · p27 soldering · p32 Faraday looks ~25 · p33 meter instead of magnet · p36 filings on a table. Details: `tools/sheets/ch5-ART-REVIEW.md`. Fix in the later reroll pass with #16. |
| 29 | polish | Math tools on every card (owner, 2026-12-11) | Done in build-ch5 M1. The sin/cos/tan/ln pop-ups are attached automatically to every card whose shown equation (LITE or DEEP) or legend contains sin, cos, tan, ln, log, exp or e^ (`PW_SCX.toolsOf`), not just the first card that introduced them; the function names inside equations are tappable too. New: **cos** and **tan** (same draggable right triangle, the two sides used are bright, the third dimmed; tan stops at 80°) and a full **ln / e** explainer: e^y = x ⇔ ln x = y (e ≈ 2.718), a draggable graph of y = ln x and y = e^x mirrored across y = x (drag either point, its twin follows), and KEY PROPERTIES ln(ab) = ln a + ln b, ln(a^n) = n ln a, ln 1 = 0, ln e = 1. Cards now with tools: slope, refraction, thinfilm (sin) · polar (cos) · rainbow (tan) · rocket, entropy (ln). Check on iPad: iPad test 24. |
| 30 | polish | V.1–V.3 checks on a real iPad (v16 milestone, not live) | iPad tests 25–28. V.3 Motor Rhythm tap timing (FULL ±60 ms, HALF ±150 ms) is the main risk: touch latency on an older iPad may need a wider window. V.2 cell drag from the tray must not scroll the page. |
| 31 | content | V.1 electroscope is a tap state machine | M3 uses NEAR / GROUND / OFF / AWAY buttons (max 6 actions) instead of free dragging of the rod and finger; reliable on iPad. Upgrade to drag later if wanted. |
| 32 | polish | Chapter V file layout | The script's file map names per-lesson `fN.css` / `fN.js`; built the Chapter IV way instead (`chapters/ch5/ch5.css` + `ch5lib.js`, per lesson `story.js`, `toys.js`, `field.js`). Same behaviour, one shared stylesheet. |
| 33 | polish | VECTOR explainer pop-up (owner patch, 2026-12-11) | Done in v17. Same style as the ln tool: a vector = size + direction (scalar vs vector: temperature vs wind); drag the arrow tip (live size, angle, x and y parts with dimmed legs, the triangle style); second picture adds two arrows tip-to-tail (drag A or B, green resultant); notation (bold or arrow-on-top letters, |F| for the size, r̂ = unit vector). In DEEP CODE it adds a note linking ∇· and ∇× to vector fields, and the ∇ symbol key mentions it. Attached automatically to every card with \vec/\hat in the shown equation or legend, a force / velocity / momentum / field / torque symbol, or a force/field/momentum title (21 cards); `\vec` and `\hat` are tappable in equations, and a vector symbol's line offers “a vector ›”. Scalar cards (voltage, resistance, entropy …) don't get it. iPad test 34. |
| 34 | bug | V.2 Field Test: copper total looked wrong after a slider hit the budget | Fixed in v17: the capped slider now shows its real value, the header says BUDGET FULL, and the last test result dims until you TEST again. |
| 35 | polish | V.4 / V.5 checks on a real iPad (v17) | iPad tests 29–33: two-thumb multi-touch in V.4, the circular dial drag in V.5, the Moon Ping gate drag, the chapter-done box and the hub right arm. |
| 36 | feature | VERA ASKS checkride engine + Chapter III pool (owner t63u–t66u) | Done in v18: `assets/js/vera-asks.js` + `vera-config.js` (all tuning) + `chapters/ch3/vera-data.js` (23 questions: Moon M1–M8, Mars R1–R6, Earth E1–E5, Jupiter J1–J4). Other chapters: add `chapters/chN/vera.html` + `vera-data.js`. |
| 37 | polish | VERA ASKS on a real iPad (v18) | iPad tests 36–41: number keyboard, drag-to-order, flashes, portrait bar, Earth difficulty with Avram. |

## Done
- 2026-12-11 build-ch4b (v15): **Chapter IV complete.** IV.4 "Crowd Physics" (Shutter Duty, Corridor Sniffer, 6 cards, 3 archive records) and IV.5 "Rainbow Fingerprints" (Spectrum Doctor, Alien Star Survey, 4 cards, CHAPTER IV COMPLETE box); hub zone moved to `back` (owner decision); the Maxwell placeholder archive row removed.
- 2026-12-11 build-ch3d (v13): **#9 resolved: Chapter III complete.** III.5 "White Light, Hidden Palette" (Rebuild the Rainbow, Telescope Triage, candle record, 3 cards) and III.6 "Wave vs Bullet" (STRETCH finale: Two-Hole Screen with locked controls, EXPERT Mystery Lamp, Null the Glint, 2 records, 3 cards, CHAPTER III COMPLETE box).
- 2026-12-11 build-ch3d (v13): **#field / #toy / #code links now also work from the same page** (lesson pages listen for `hashchange`; Chapters I–III).
- 2026-12-11 build-ch3c (v12): **III.4 "Pressure Points" (STRETCH)** built (Garage Jack with hold-to-pump, New Order form, Blow Card demo and the optional **EXPERT Hold the Card** mission saved as `ch[3].ex[4]` with a ✦ ring on the toy tab; Dive Dart Field Test; 3 SOURCE CODE cards; archive: The armour lab).
- 2026-12-11 build-ch3c (v12): **III.3 "Gravity's Receipts"** built (Harbour Master toy with sandbox, Top and Planet side game and duck; Tide Forensics Field Test; 3 SOURCE CODE cards; archive: wobble CASE CLOSED + Lapland; green CLOSED IN III.3 link on the Chapter I wobble card).
- 2026-12-11 build-ch3c (v12): **III.2 "The Apple Question"** built (Newton's Mountain toy with SKIP, Ghost Mass numeric Field Test, 4 SOURCE CODE cards incl. 2 BONUS, archive: The apple, Paper Planet, Mercury's orbit).
- 2026-12-11 build-ch3c (v12): **Ice Rink label overlap fixed**: "SUIT 60 kg" and "CRATE ? kg" now sit above the carts, offset apart.
- 2026-12-11 build-ch3b (v11): **all fonts one size up** (+14%): every font size is now in rem and one root line in shared.css scales the site (hub, chapters, archive, SOURCE CODE, admin, intro captions). Hub tile boxes unchanged; checked for clipping and overflow at 1366x1024, 1024x768 and 768x1024 (owner t48u).
- 2026-12-11 build-ch3b (v11): **intro plays only on a fresh load or refresh**, not when coming back to the Workshop from inside the game, not on history back, not on a bfcache restore (owner t49u).
- 2026-12-11 build-ch3b (v11): **SOURCE CODE tab on every lesson** (Ch I: STORY · TOY · SOURCE CODE · PATCH NOTES; Ch II/III: STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES), ENCRYPTED until the file is done, unlocks live; "Open the full vault" with a Back that returns to the lesson tab (owner t53u). Portrait kept: the five tabs fit on one row at 768 px.
- 2026-12-11 build-ch3b (v11): **SOURCE CODE pop-ups scroll only where needed** (card detail and LAW DECRYPTED): max 88% of the screen, title and close pinned, body scrolls inside, "MORE BELOW" hint only when it overflows, wide equations scroll sideways only when too wide, page behind stays still (owner t51u/t52u).
- 2026-12-11 build-ch3b (v11): Chapter III art (51 images) with Vera's full range of expressions, matched per panel (owner t47u).
- 2026-12-11 build-ch3: the I.2 pulley-ship toy now has a force limit, a rope coil, a locked rig and 3 escalating jobs with stars (owner: "far too trivial").
- 2026-12-11 build-ch3: hub tiles, icon large and Roman numeral small (owner request).
- 2026-12-11 build-admin: Professor Mode (admin): 3-second long-press on the hub's build label, SHA-256 password check, free navigation, write guard, read-only save-code viewer, Exit (owner request, t36u/t38u).
- 2026-12-11 build-source: #14 admin password changed to the owner's standard one (hash regenerated from `PW_ADMIN_PASSWORD`; password never in files).
- 2026-12-11 build-source: SOURCE CODE, the vault of 22 real physics laws for Chapters I and II: LAW DECRYPTED hologram, tap-a-symbol legend, KaTeX offline, MATH TOOL: sine (owner t41u/t42u/t43u).
- 2026-12-11 build-ch4a (v14): Chapter IV opens with IV.1–IV.3 (toys, Field Tests, 13 SOURCE CODE cards, 4 archive records); all 47 Chapter IV images; PW_EXPERT_LABEL constant set to OVERDRIVE (owner, 3:44 PM ET); joule-eq card equation shortened to fit (J/cal).

## v21
- DONE: VERA ASKS Chapter V (30 items, sims compass/race/coilmag/slosh, tile + hub stamp Power, Coils & Radio).
- DONE (t25u): per-question STANDING ORDER banner removed.
- DONE: PW_SC_VERA unlock lines for 5.1–5.5; card titles "Charge induction…" / "Magnetic induction…" (ids unchanged); dead IN THE NEXT BUILD branch removed from chapters/ch5/index.html; stale build-ch5 comment fixed.
- OPEN: 90-card PICK YOUR TOOLS deck: owner to judge scroll speed; fallback = subject jump buttons or a two-level picker.
- OPEN: VERA ASKS Chapter V iPad check.

## v22
- DONE: PICK YOUR TOOLS chapter/topic tabs + cross-chapter TOOLBELT (closes the v21 OPEN 90-card deck item).
- DONE: double scrollbar on PICK YOUR TOOLS (inner deck scroller removed).
- DONE: Workshop line with 26 giants + "stand on their shoulders" pun; tile labels on top.
- DONE: old outside-the-book wording removed everywhere; BONUS kept.
- DONE: static intro gate (ENGAGE with sound on / JUMP TO WORKSHOP); SKIP during playback.
- DONE: drag cues on all live math pop-ups; VECTOR chip label; ELLIPSE math tool on Kepler 1; LITE in-card DEEP CODE preview with return.
- OPEN: v22 iPad check (gate audio on first tap, tab sizes, ellipse drag, DEEP preview button).

## v33
- DONE: Chapters 3.5 (*Applied Newton*, `ch10`, 4 lessons, 43 panels) and 5.5 (*Wires, Waves & Lenses*, `ch11`, 5 lessons, 51 panels), Workshop hub order (`I, II, III, 3.5, IV, V, 5.5, VI, VII, VIII` + `IX`), Suit schematic modules (Reaction Wheel Mk I, Pulse Bank Mk I, Zoom Visor Mk II), global learner-name setting (`PW_LEARNER`, default Avi), `BONUS` stripped, and Lab Archive index (`archive/index.html`) script-tag fix bundled.
- OPEN: Chapter IX intro/card, trailer copy ("eight chapters / eight systems / 26 giants"), and propagating the remaining cross-chapter updates needed by adding the new `.5` chapters — address together as one rebuild.
