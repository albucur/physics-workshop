## v32 (2026-12-13 ET): higher-bitrate 720p intro teaser in a window capped at native 1280x720 (owner t123u/t124u) - built locally, awaiting sign-off
- **Teaser video** assets/video/build-the-suit-teaser.mp4 replaced with the owner-approved higher-bitrate encode: **1280x720 H.264 Main L3.1, ~609 kb/s video, AAC LC stereo 96 kb/s, 15,968,160 bytes (~16.0 MB)**, faststart (moov before mdat). Replaces the v31 7.4 MB / ~227 kb/s encode, which looked soft. The 1080p master stays archived in the store, not in the repo.
- **Native-size window** (assets/css/teaser.css): the theater frame and the control bar are now min(100vw, (100dvh - 86px) * 16/9, 1280px) with max-width: min(100%, 1280px), max-height: 720px, margin: 0 auto; the video also has max-width: 1280px; max-height: 720px; object-fit: contain. On large monitors the window sits centered at its native 1280x720 and never upscales; on iPad/phone it still scales down to fit (iPad landscape 1024x768 renders the video at 1022x574 inside a full-width 1024x576 frame).
- **No full-screen stretch**: the custom full-screen button (#tfs) and its handler are removed from the teaser controls; the video carries controlslist="nofullscreen" disablepictureinpicture (it has no native controls, so these are a guard only).
- sw pw-v32, PW_BUILD build v32. Tests: test_v31 now expects 15,968,160 bytes and ~609 kb/s and adds rendered-size checks at 1920x1080 and 1024x768 (video box <= 1280x720, 16:9, centered, no overflow, no full-screen button); test_teaser/test_v30/test_v28/test_ch9 bumped to v32.
- Not pushed or published yet.

## v31 (2026-12-13 ET): compressed 720p intro teaser, Safari streaming guard, Jupiter banner removed (owner t119u/t120u)
- **Teaser video** assets/video/build-the-suit-teaser.mp4 re-encoded: 1920x1080 High L4.1 20.6 MB (~921 kb/s) -> **1280x720 H.264 Main L3.1, yuv420p, AAC LC stereo 96 kb/s, 7.4 MB (~333 kb/s)**, same 178.7 s, -movflags +faststart (moov before mdat, verified). ffmpeg: scale=1280:-2, libx264 -preset slow -crf 28 -maxrate 260k -bufsize 520k. The 1080p master is archived in the store (backups/v31-video/build-the-suit-teaser-1080p-master.mp4), not in the repo.
- **sw.js** (pw-v31): the fetch handler now returns early for any Range request, any media URL by extension (.mp4 .m4v .mov .mp3 .m4a .webm) and /audio/ /video/ paths; the MP4 was already (and stays) out of the precache list, so installing the service worker never pulls the video.
- **video tag** (assets/js/teaser.js): already playsinline + webkit-playsinline + preload="metadata" + poster; verified live (only the header comment changed). Poster shows immediately in a 16:9 frame, no overflow on iPad landscape.
- **VERA ASKS landing**: the big horizontal "JUPITER - CLASSIFIED" banner (#va-lockmsg) is deleted (JS, CSS and the tap handler). The locked Jupiter tile on the tier bar (padlock, LOCKED, aria-disabled, aria-label/title with the message) is the only signal; tapping it does nothing and no run can start. lockMsg() stays as a no-op that clears any stale banner.
- sw pw-v31, PW_BUILD build v31. Tests: new tools/test_v31.py (video spec, faststart, sw/video attrs, Range 206, banner gone); test_v30 asserts the banner is gone; test_teaser expects 1280x720; test_v28/test_ch9 bumped to v31.

## v30 (2026-12-13 ET): PREFLIGHT CHECK tier, Jupiter LOCKED (owner t115u/t116u)
- New first tier on every VERA ASKS checkride: **PREFLIGHT · Preflight Check** (concepts only, no numeric answers). Holds the 29 conceptual items that used to sit in the Jupiter pool (Ch II 4, III 4, IV 6, V 6, VI 2, VII 2, VIII 3, IX 2), content, explanations and heavy/heavyNote flags untouched; ids keep their J numbers so the review PDFs still match. Draws up to 4, pass mark 75% of the questions drawn, rounded to the nearest half (ch with 2 items: 1.5 of 2). Items are generated with Jupiter's g (tiers[].gTier) so every number stays the same as before.
- Preflight and Moon are both playable as soon as the chapter files are done (Preflight is badged START HERE); Mars and Earth unlock as before; Earth still certifies.
- **Jupiter is LOCKED (classified)**: padlock tile, muted dashed styling, never playable (student, Professor and Demo Mode). Tapping it shows "JUPITER · CLASSIFIED — Coming in a future mission. Complete Preflight through Earth first." The 14 numeric Jupiter items stay banked in the data files with tier 'jupiter' (vera-config.js tiers[jupiter].locked); a perfect Earth no longer uncloaks it while locked.
- Preflight Check splash (grav-splash.js, key 'preflight'): the suit on the Spaceport Ferrum launch pad under its gantry, searchlights, a self-ticking checklist and Vera: "Let’s make sure you’re grounded before we light the engines." Same SKIP / tap / Space / Enter / Escape / reduced-motion behaviour as the planet splashes.
- All Checkrides hub: per-chapter PREFLIGHT · n pill, Moon/Mars/Earth pills, JUPITER 🔒 LOCKED pill, and an "x / 4 active tiers cleared" progress bar (only Preflight, Moon, Mars, Earth count, so 100% is reachable). Chapter page tile and IX.4 card list Preflight and Jupiter 🔒.
- sw pw-v30, PW_BUILD build v30. Tests: new tools/test_v30.py; test_v28/test_ch9/test_teaser bumped to v30 (test_v28 skips the locked Jupiter splash and follows the now-locked toys Field Test link by href).

## v29 (2026-12-12 ET): Chapter IX bug-fix pass, return links, banner docking, vector/math helpers, gravity-well splash
- IX.1 (owner t91u): law chips open Source Code with ?from=ch9f1; closing the card (X, Esc, backdrop or Back) returns to IX.1 on the stage you left (source/index.html now routes ?from=ch9f1..5 like VERA ASKS). FLY IT (guided) auto-play removed: static how-to copy above the clock, PREV/NEXT STAGE stay; nothing moves by itself.
- IX.2: ruling thumbnails open the original file with ?from=ch9f2; its Back button reads "Back to IX.2" and returns to the rulings tab with your calls kept (sessionStorage) and scrolled to that ruling.
- Shared return links (admin.js returnLink, works in student/Professor/Demo mode, any depth): ?from=toys -> "All Toys & Field Tests", ?from=checkrides -> "All Checkrides", ?from=ch9f2 -> "Back to IX.2". toys.html / checkrides.html links carry the param.
- IX.3: "Pick another breaker ↑" button after each domino run (smooth scroll to the breaker cards, unstamped ones pulse). Amazon restored in the tea-clipper joke. Undo-token step reworked (Option A): "VERA HANDS YOU 3 UNDO TOKENS", live token counter, 4 big lever cards (zones + giants), 1ST/2ND/3RD · RESTORED badges, STAYS BANNED on the 4th, tap a restored lever to refund and renumber, FILE IT disabled until 3 levers + a sentence. PW_KOS.undo(i) still works (now toggles).
- Professor/Demo banner (owner): admin.js measures the banner and sets --pw-banner-h (0px with no banner) + html.pw-has-banner; body padding, every sticky top bar (.tabs on all chapters, .va-side) and the Source Code overlays dock below it (admin.css).
- Fix 9: the Vector explainer (chip and symbol link) now needs real vector use (vec/hat/mathbf/nabla notation, or a legend/prose that says direction, arrow, pointing, vector). It no longer fires on bare words like force, velocity, field, pull, acceleration. See PATCH-LIST for the cards changed. Newton’s second law (newton2) keeps the Vector explainer in LITE too (owner t99u: swinging a ball changes only the direction of the velocity).
- Fix 10: Toys & Field Tests get the same sin / cos / tan / ln-e explainer pop-ups as Source Code: small tappable f-button after sin, cos, tan, ln, log, exp and e^ (sctab.js, CSS glyph so no text changes). Present today in I.4 Refraction Rig, VI.5 Field Test, VIII.7; appears automatically wherever the text shows up.
- Feature 11: VERA ASKS planet tiles play a ~2.6 s skippable gravity-well splash (assets/js/grav-splash.js, lazy-loaded; funnel depth scales with g; Jupiter is a banded planet with the Great Red Spot). SKIP button, tap anywhere, Space/Enter/Escape; prefers-reduced-motion shows one still frame ~1 s. PW_VERA.start() is unchanged (tests call it directly); the home screen calls PW_VERA.launch().
- sw pw-v29 (precaches grav-splash.js). PW_BUILD build v29. Tests: test_ch9.py, test_v28.py (new v29 sections), test_teaser.py.

## v28 (2026-12-12 ET): Professor/Demo answers, Demo Mode, Workshop shortcuts, chapter Lab Archive cards
- Professor/Demo Mode SHOW ANSWERS (owner t83u): new assets/js/prof-answers.js, loaded by admin.js only in Professor/Demo Mode on lesson pages with a Toy or Field Test. The ribbon shows SHOW ANSWERS whenever a Toy or Field Test tab is open (follows the active mission tab); the pop-up lists the winning values/steps with CLOSE and PLUG THEM IN (fills sliders/inputs/selects with input+change events, or calls the page's own test hook for canvas/multi-step toys, then closes). Ch I-V: hand-written per-file specs; Ch VI-VIII: generic, read straight from each CHn.quiz mission spec (chNlib.js now registers window.PW_QZ); Ch IX: solveAll hooks (Kill One Law, Referee Rulings, Kill One System) + blueprint/closer steps.
- Demo Mode (owner t85u-t87u): second accepted SHA-256 hash (parent demo passcode; plaintext never stored), DEMO MODE button in the Workshop header (window.PW_DEMO_BTN = true at the top of admin.js: flip to false to hide it), ?demo=<passcode> magic link (pure-JS SHA-256 so it works before the page builds and without crypto.subtle; passcode stripped from the URL with history.replaceState; intro gate skipped). Ribbon reads DEMO MODE (demo passcode) or PROFESSOR / DEMO MODE (personal password); demo hides CONSOLE and WRITES (always read-only). Personal password hash unchanged.
- Heavy-math cautions (owner t84u): removed from every rendered checkride title/stem (Ch VI-IX); kept in source as heavy:1 + heavyNote:'...' (and header comments) for the master PDF.
- Workshop hub (owner t84u): ALL TOYS & FIELD TESTS (toys.html, data assets/js/toys-index.js) and ALL CHECKRIDES (checkrides.html) buttons between Suit Status and Source Code; links land on #toy / #field tabs.
- Chapter pickers I-VIII (owner t84u): LAB ARCHIVES half-size cards (thumbnail, type, title; sealed until the unlocking file is done, open in Professor/Demo Mode) under the file cards (assets/js/arch-thumbs.js, archive/list.js now shared with archive/index.html). Cards open archive/record.html?id=<id>&from=chN; its Back links return to that chapter.
- Fix: VI.3 Speed Adder and VI.4 Cone Dispatcher threw a ReferenceError when their slider missions opened (helper used before definition); now hoisted.
- sw pw-v28 precaches the new files; /video/ and /audio/ still never intercepted. PW_BUILD build v28.
- Tests: new tools/test_v28.py (4 viewports); test_teaser.py and test_ch9.py updated for pw-v28/build v28.

## v27 (2026-12-12 ET): Chapter IX · INTEGRATION: THE WHOLE MACHINE
- New chapter: chapters/ch9/ (picker + IX.1 f1, IX.2 f2, IX.3 f3, IX.4 vera.html ALL-UP TEST, IX.5 f5), ch9lib.js (CH9 helpers, speakers n/a/v/f/g), ch9.css (ch8.css + Ch IX components).
- Art: 34 JPEGs in assets/art/ch9 (33 approved PNGs + the ascent swatch as ascent-hero.jpg), 1280x720 progressive q76-80, 63-177 KB each, 4.7 MB total.
- IX.1 8 Minutes to Orbit: scrubbable T+0:00..T+8:30 clock, six overlapping lanes in stage order, FLY IT guided mode, SYSTEM CHECK chips to Source Code cards. Toy KILL ONE LAW: 9 law breakers + deprecated ARISTOTLE, 3-option prediction before every flip, animated flight profile vs the nominal curve, grounded failure stills with CSS overlays (radio dead screen, nav pins drift, Core fade, heat glow), Failure Log cards, 9/9 Vera stamp; stars from predictions.
- IX.2 Nature Is the Ultimate Referee: Referee Rulings v9.1-v9.8 in Patch Notes format; call the hidden assumption (3 options) to reveal assumption / scope limit / ruling; tap-back thumbnails to the original files; Geo glitch laugh on v9.6; Ledger 15-2 unchanged; FULL-STACK DIAGNOSTICS Mk I part card.
- IX.3 Kill One System (Missing Century + Censor's Desk merged): 4 institutional breakers, zone prediction, DENIED stamp, 3 dominoes (giants gray out on the tech tree, suit zones go dark, split-world wipe card + workshop gag), Fen's vibe pitch on breaker 2, all-four candlelit Geo scene, 3 undo tokens + one-sentence defence. OPEN-SOURCE LICENCE Mk I part card.
- IX.4 ALL-UP TEST: chapters/ch9/vera.html + vera-data.js on the shared VERA ASKS engine (20 items: Moon 5 / Mars 4 / Earth 6 / Jupiter 5; tools, mc, bug, plan, argue). HEAVIER MATH flagged in item titles: C9R1 (F1 log), C9E1 (F4 pi), C9E2 (F3 sci. notation), C9E6 (F2 multi-step), C9J2 (F5 square root), C9J5 (F6 sci. notation). Unlocks after IX.1-IX.3 (store REQ 9:[1,2,3]).
- IX.5 The Unfinished Blueprints: 4 BONUS frontier blueprints (QUANTUM GRAVITY, DARK MATTER, ARROW OF TIME, COLD FUSION) with OPEN / UNDECRYPTED stamps; Geo's zoom-out sign-off; Avram's closer: pick a problem, first-swing toy (zoom ladder / halo tuner / reverse-the-movie / barrier tricks), word tiles, STAMP. Card titled with the problem, signed AVRAM, saved as pw.v1 ch[9].card {pick,a,b,sw,t} (numbers only, travels in the save code). Last frame STILL OPEN.
- Hub: full-width Chapter IX tile under the eight blueprints (INTEGRATED when IX.1-3 + IX.5 are done; FLIGHT CERTIFIED stamp from the ALL-UP TEST). Finale links to Chapter IX. chapters.js PW_CH9; save.js accepts chapter 9 (IX.k file names); vera-asks ROM gets IX.
- sw pw-v27 precaches all Ch IX HTML/JS/CSS + 34 images; /video/ and /audio/ still never intercepted. PW_BUILD build v27.
- Tests: new tools/test_ch9.py (iPad 1024x768, 1180x820, 768x1024 portrait, desktop 1440x900). tools/test_teaser.py updated for 9 hub tiles + pw-v27. tools/test_ch8.py unchanged. Results in STATUS.md v27.

## v26 (2026-12-12 ET): the teaser becomes the intro
- New: assets/video/build-the-suit-teaser.mp4 (1920x1080, 30 fps, H.264 High + AAC stereo 48 kHz, faststart, 178.7 s, 20.6 MB, about -14 LUFS) and assets/video/teaser-poster.jpg (frame 0 title card, 1920x1080). Re-encoded from the final 2560x1440 teaser with 2-pass 780k video + 128k audio.
- New: assets/js/teaser.js + assets/css/teaser.css = the teaser theater (poster, PLAY INTRO beside SKIP TO WORKSHOP, play/pause, scrub bar, mute, full screen; Esc skips). window.PW_TEASER.open({autoplay,fallback,onclose}).
- Intro gate: now shows the teaser poster; primary button WATCH THE TEASER (its tap is the gesture that starts the video with sound), secondary SKIP TO WORKSHOP. End, skip and Esc fade into the Workshop (PW_INTRO_DONE teaser / teaser-skip / jump). If the MP4 cannot load (offline first visit) the old coded 40 s intro runs as the fallback (intro.js untouched otherwise; PATCH-LIST #17 still open).
- Seen state: pw.ui.v1.teaserSeen set on first play, skip, close or end; a returning visitor goes straight to the Workshop (?intro=on forces the gate). Players who only saw the old intro still get the teaser once.
- Hub: WATCH INTRO button in the header (left of SAVE / RESTORE) opens the theater armed on the poster.
- sw pw-v26: teaser.js, teaser.css and the poster are precached; /video/ (like /audio/) is never intercepted, the MP4 is not precached, so install and offline boot stay light.
- Tests: new tools/test_teaser.py (+ tools/rangeserver.py, a Range-capable static server because python's http.server cannot seek video); test_v22 gate flow now forces ?intro=on and calls PW_INTRO.engage() for the coded intro; version strings pw-v26 / build v26.

## v25 (2026-12-12 ET, local)
- Chapter VIII (final): chapters/ch8/ (picker + f1–f7), ch8lib.js (CH8 engine, win flips game.complete), ch8.css; 59 images in assets/art/ch8 (sheets tools/sheets/ch8-*, prompts tools/prompts-ch8; Geo model ch7-H0 reused).
- Toys: real canvas sims for VIII.1–VIII.7 (dice tray, barrier gambler, missing energy, cyclotron, rod bank, magnetic bottle, mirror test); Field Tests FT81–FT87.
- Suit Finale: chapters/finale/ (p53 painted on first frame, SUIT COMPLETE / NEXT: you. as HTML). VIII.7 win and chapter-done link to it.
- Archive: 18 Ch VIII records + rows (old teaser rows replaced), cross-links to V, VI, VII. SOURCE CODE: 16 Ch VIII cards, topic Nucleus, PW_SC_VERA 8.1–8.7 (deck 135, tabs I–VIII).
- store REQ 8 + game.complete, chapters.js VIII open, Professor Mode BUILT I–VIII (ONSITE 8:7, VIII titles), sw pw-v25, PW_BUILD build v25; Ch VII finale links File VIII.
- VERA ASKS Ch VIII (final checkride): 30 items, sims halving/decaywalk/chain/ironpeak; HEAVIER MATH C8E6, C8J4; tools/test_ch8.py, tools/test_vera_ch8.py.

## v24 (2026-12-12 ET, local)
- Chapter VII: chapters/ch7/ (picker + f1–f7), ch7lib.js (CH7 engine + speaker g / Geo glitch), ch7.css; 67 images in assets/art/ch7 (sheets tools/sheets/ch7-*, prompts tools/prompts-ch7, Geo model ch7-H0).
- Toys: real canvas sims for VII.1–VII.7; Field Tests FT71–FT77 on the mission engine.
- Archive: 16 Ch VII records + rows (FIELD NOTE FROM GAMOW type, Geo lines). SOURCE CODE: 15 Ch VII cards, topic Quantum, PW_SC_VERA 7.1–7.7.
- store REQ 7, chapters.js VII open, admin ONSITE 7:7, sw pw-v24, PW_BUILD build v24; Ch VI finale links File VII.
- VERA ASKS Ch VII: 30 items, sims photogate/bohrjump/uncert/pair; tools/test_ch7.py, tools/test_vera_ch7.py.

## v23 (2026-12-12 ET, local)
- Ch VI toys: real canvas sims for VI.1–VI.5 (sim fields feed the mission engine); FT64 light-delay dial; FT64 request E answer fixed to 498 min; Archive cross-links III mercury ↔ VI.5 closed, V gravity ↔ VI.5 reopened.
- Chapter VI: chapters/ch6/ (picker + f1–f5), ch6lib.js with CH6.quiz mission engine, ch6.css; 49 images in assets/art/ch6 (sheets tools/sheets/ch6-*, prompts tools/prompts-ch6).
- Archive: 12 Ch VI records + rows. SOURCE CODE: 14 Ch VI cards, topic Relativity, PW_SC_VERA 6.1–6.5.
- store REQ 6, chapters.js VI open, admin ONSITE 5/6, sw pw-v23 precache Ch VI, PW_BUILD build v23.
- Tests: new tools/test_ch6.py (235/235 over 3 sizes); all core suites green.
- VERA ASKS Ch VI: 30 items, 4 sims (lightclock, veladd, elevator, emc2), tile, Jupiter ending; tools/test_vera_ch6.py 372/372.
- Pending: bespoke canvas sims for the five toys; archive cross-links; 4 art flaws.

# CHANGES: build-ch5 (Chapter V complete: v17) + VERA ASKS (v18)

Built on the box in `/workspace/build-ch5/site`; v17 and v18 are now LIVE (v18 = `main` `09aaabf`; v15 was `main` `7ef2f41`). Owner rule (5:10 PM ET): milestones are saved as numbered versions, not published. v16 (unpublished milestone) = M2. **v17 = Chapter V complete** (cache `pw-v17`, `PW_BUILD='build v17'`), to be published live by the bot after this save. Live is v15 until then.


## v22 = Milestone 1 patch rebuild (2026-12-12, ~3:45 AM ET), base v21; LOCAL milestone (store archive only, not published, owner t33u)
- **PICK YOUR TOOLS picker:** one chapter at a time with chapter tabs (amber badge = cards picked in that chapter) + topic tabs (ALL TOPICS / per topic); a TOOLBELT row lists every pick across chapters (tap a pill to drop it). After LOCK IT IN the tabs fold away and the chosen + needed cards from all chapters show together.
- **Double scrollbar fixed:** the deck no longer has its own max-height/overflow scroller; the page is the only vertical scroller (desktop and iPad).
- **Workshop line:** "Eight systems. Twenty-six giants of physics. Stand on their shoulders to build the suit." (26 = distinct names on the eight tiles; Maxwell counted once). Intro tag now "EIGHT SYSTEMS. 26 GIANTS."
- **Workshop tiles:** numeral + system name + people sit at the TOP of each tile; the icon fills the space below and can't cut into text. Portrait tiles grow with their label (min-height) instead of shrinking the icon.
- **Old outside-the-book label removed everywhere** (app, archive, data, docs, tests): the label is just "BONUS". Three card bonus lines reworded so they don't read "BONUS: ... is BONUS".
- **Static intro gate:** the intro opens still with **ENGAGE (intro, sound on)** and **JUMP TO WORKSHOP**. ENGAGE uses that tap to unlock Web Audio and starts with sound ON; SKIP shows and works during playback. PW_INTRO.engage() added.
- **Drag cues** (yellow LIVE line) on every live MATH TOOL: sin/cos/tan (white dot at the ladder tip), ln/e (orange/blue dots), VECTOR (white rings at the arrow tips), ELLIPSE.
- **VECTOR chip:** the vector math-tool chip on Law cards reads **VECTOR** (the pop-up still labels its arrow v).
- **ELLIPSE math tool:** new live pop-up on Kepler 1 (r1 + r2 = 2a, e = c/a): drag the planet round the orbit (sum stays 2.00 = 2a), drag the empty focus or the slider to change e.
- **LITE one-card DEEP CODE preview:** LITE cards with a deeper form get a **SEE THIS CARD IN DEEP CODE** button; the preview shows a DEEP CODE PREVIEW bar with **BACK TO LITE CARD**; close / Escape / backdrop first return to the LITE card; the global switch never changes.
- Version: sw pw-v22, PW_BUILD 'build v22'. New test tools/test_v22.py.

## v20 = Chapter IV VERA ASKS + owner t15u–t23u patches (2026-12-12, ~1:45 AM ET), base v19; LOCAL until the Cloud Agent publish
- **Milestone 1 (owner t17u–t23u):** Law card opened from REVIEW THESE CARDS closes back to the checkride (`source/index.html?from=vera-chN`); Professor Mode **SHOW ANSWER** in the ribbon (answer key in `#va-fb`, nothing scored; BACK TO QUESTION / NEXT QUESTION / toggle); Jupiter's own ending line (`D.topLine`); briefing "Good pilots follow checklists:" + "Good pilots ignore distractions…"; crew & Spaceport Ferrum strip (Vera, Fen, Torque, Mister Slick, The Glare, Spaceport Ferrum; art `assets/art/vera/u-*.jpg`); gravity-sets-difficulty pun at the top of Vera's intro; **Port → Spaceport Ferrum** everywhere; Ch V card id `lines` → `fieldlines`; chapter tile copy "Think from first principles." (no "no timer", no units line); stale Ch IV banner removed.
- **Milestone 2: Chapter IV checkride** (tests Chapters I–IV; part **Heat Management**): `chapters/ch4/vera.html`, `chapters/ch4/vera-data.js`, 30 items (Moon C4M1–C4M8, Mars C4R1–C4R8, Earth C4E1–C4E8 each with a BUILT STEP + limits, Jupiter C4J1–C4J6 CLOAKED). Owner t17u: all 30 kept; powers of 2/3/4 kept (C4R8, C4J5); C4R5 gives √(T/273) in the stem; C4E1 air buoyancy "remember, gases are fluids too". Heavier-math items (flagged in the plan): C4R5, C4R8, C4J4 (log rule), C4J5 (T⁴ + r²).
- **4 new sims** in `assets/js/vera-asks.js`: `plateau` (C4M3 melt plateau), `echo` (C4R5 ghost vs real echo), `walk` (C4E4 30 seeded walkers, rings 1 : 2 : 3), `fringes` (C4E5 sodium vs unknown band spacing).
- **Wiring:** VERA ASKS tile on File IV (`PW_VERA_TILE(4,'IV',5,…)`); hub stamps Heat Management FLIGHT CERTIFIED (generic hub code); sw `pw-v20` precaches `chapters/ch4/vera.html` + `chapters/ch4/vera-data.js`; `PW_BUILD='build v20'`.
- **Tests (headless, 1366×1024 / 1024×768 / 768×1024):** new `test_vera_ch4` 280/280 (all 30 items right + wrong at 3 sizes, card ids, SHOW ANSWER + SKIP on all 30, 4 sims, tile/hub stamp, Jupiter ending, Law-card return, 200-seed sanity, precache paths exist); new `test_v20m1` 178/178; `test_vera_ch2` 378/378; `test_vera` 346/346; `test_v18` 726/726; `test_toggle` 183/183; `test_ch5m2` 202/202; `test_ch5m3` 217/217. 0 overflow, 0 page/console errors. Secret grep (HANDOVER 15.1) clean.

## v19 = Chapter II VERA ASKS + owner t14u patches (2026-12-11, `11:15 PM ET), base v18 + authoring-pack docs; LOCAL ONLY (not committed, not pushed)
- **Chapter II checkride** (tests Chapters I + II; part **Targeting & Trajectory**): `chapters/ch2/vera.html`, `chapters/ch2/vera-data.js`, 23 items (Moon C2M1–C2M8, Mars C2R1–C2R6, Earth C2E1–C2E5, Jupiter C2J1–C2J4, CLOAKED). Owner t12u: C2E4 = crown alloy (helper V_g and V − V_g), C2M8 = FIND THE BUG only (no inverse sine), trig/ellipse arithmetic light, later-chapter distractor cards kept. New sims `drips` (C2M6), `canshot` (C2E2), `mirror` (C2E3). Tile on File II, hub stamp (generic).
- **t14u (1)** Professor Mode **SKIP QUESTION ▶▶** in the top ribbon during a run (`PW_ADMIN_API.ribbon` in `admin.js`; `PW_VERA.skip()`; skipped = 0 credit, counted on the results line; stale sim callbacks ignored).
- **t14u (2)** START CHECKRIDE no longer covers the planets: shared `assets/js/vera-tile.js` (planet chip row, button block below), used by File II and File III.
- **t14u (3)** **PRE-FLIGHT BRIEFING** on the planet screen: Meet Fen "the Intern" (portrait + spiel), Altitude = Liftoff (THRUST/partial/TURBULENCE, pass rules per planet from the config, cloaked planet unnamed), Fuel & hints, Certification. Open until the first flight, then collapsed.
- **t14u (4)** Stem: units + "show your work on scratch paper, go step by step, and check your answer before you lock it in".
- **t14u (5)** Vera/Fen portraits and scene art open a 480 px lightbox (tap/click/Enter; closes on ✕, tap outside, Escape); hover glow + zoom-in cursor on desktop.
- **Version:** cache `pw-v19`, `PW_BUILD='build v19'`; sw precaches `chapters/ch2/vera.html`, `chapters/ch2/vera-data.js`, `assets/js/vera-tile.js`.
- **Tests (headless, 1366×1024 / 1024×768 / 768×1024):** new `test_vera_ch2` 378/378; `test_vera` 346/346; `test_v18` 726/726 (admin-password check skipped: PW_ADMIN_PASSWORD unset); `test_toggle` 183/183; `test_ch5m2` 202/202; `test_ch5m3` 217/217. 0 overflow, 0 page errors.

## v18 = VERA ASKS · Chapter III checkride (2026-12-11, ~8:15 PM ET), base v17; LIVE since the v18 publish (`main` `09aaabf`)
- **Engine** `assets/js/vera-asks.js` (reusable: a chapter adds `vera.html` + `vera-data.js`), **one tuning object** `assets/js/vera-config.js` (tiers, g, draw size, pass credit, fuel, hint cost/cap, tolerance, flash, the units stem), styles `assets/css/vera-asks.css`.
- **Formats:** PICK YOUR TOOLS (whole I–III deck + unlocked later cards; then number + unit + direction, unit conversion where sensible), MULTIPLE CHOICE (shuffled; traps labelled after locking; assumption follow-up), COMMIT, THEN SEE (mini sims: glide, orbit, cable, filters), FIND THE BUG (Fen's lines → why), PLAN THE FLIGHT (tap in, drag ⋮⋮ to reorder, decoys), VERA ARGUES BACK (stance → her push-back → hold or switch).
- **Game feel:** ALT bar vs the gravity line (vertical; horizontal in portrait), turbulence = shake + white flash + suit dip, run never ends early, hints cost 25 fuel and cap credit at ½, no timer, no scratch pad, seeded random numbers, pool draws (Moon 5/8, Mars 4/6, Earth 3/5, Jupiter 3/3).
- **Unlocks/progress:** tile on File III locked until all six files are done; Moon → Mars → Earth; Jupiter cloaked until a perfect Earth run; Professor Mode opens all tiers. `PW_STORE` ch3 `.vera`. Earth clear stamps **FLIGHT CERTIFIED** on the results, the File III tile and the hub's Thrust & Flight tile; first time only Vera takes off her glasses and smiles.
- **Content:** 22 questions from `content-scripts/VERA-ASKS-ch3-plan.md` (Moon M1–M8, Mars R1–R6, Earth E1–E5 each with a named BUILT STEP, Jupiter J1–J4), Chapters I–II pulled in on the harder tiers, BONUS marked.
- **Art:** `assets/art/vera/` 12 images (480 px, ~40 KB each): Vera examiner stern / sceptical / facepalm / tick / glasses-off smile / argue, Fen eager / sheepish / confused / sorry, suit liftoff / turbulence (sheets in `tools/sheets/vera/`).
- **Version:** cache `pw-v18`, `PW_BUILD='build v18'`; sw precaches the new files. Tests: new `tools/test_vera.py`; regression `test_v18` (= v17 suite, version strings bumped), `test_toggle`, `test_ch5m2`, `test_ch5m3` (version strings bumped).

### v18 fixes before publish (2026-12-11, ~8:30 PM ET)
- **Certification portrait redone:** Vera's glasses-off smile is now in the lab (cool lab-blue, cyan monitors and workbench); the first version had a bedroom background.
- **PICK YOUR TOOLS deck:** bordered scroller with bottom padding and a fade while more cards are below; after the tools are locked, the deck collapses to the chosen + correct cards, so Vera's verdict sits cleanly below it.
- **Portrait:** the ALT bar is no longer sticky, so it can't cover the question when the page scrolls.
- **Jupiter label:** “hidden” → **CLOAKED** (tier select, code comment, docs).
- **New J4 · The bubble in the boosters** (VERA ARGUES BACK, Ch I + III: pascal + pulley): the force ratio still holds once things are still, but the air squashes, so each stroke moves less; split verdict. Jupiter pool 4, draw 3.

## v17 = Chapter V complete (2026-12-11, ~6:10 PM ET): V.4, V.5, the chapter wrap, VECTOR tool
- **V.4 The Bookbinder** (part REGEN CHARGER Mk I, new icon `regen`). Story, patch notes and records from the script (Vera's first personal line as scripted; Ledger Avram 11). TOY **Shake the Magnet**: two-thumb multi-touch (`pointerId` tracking): drag a bar magnet through a coil while holding FLIP on the out-strokes. Charge rate = 0.25·g·s·|v| (finger speed capped at 60 cm/s; s = +1 for IN without FLIP or OUT with FLIP); a still magnet gives nothing, shaking without FLIP nets ≈ 0 (NET arrow). M1: fill in 20 s (g = 1). M2 Faraday's Rewire: TEST one long coil (×0.35), eight joined at the ends (×1.5), one helix (×0.3), then fill in 12 s: only the parallel winding makes it (rates from a simple coil-and-load model, BONUS). Stars: 1 + M1 ≤ 15 s + M2 in ≤ 2 tests. Rotate hint in portrait; keyboard F = FLIP. FIELD TEST **Plating Shop** (one level up): use Faraday's two laws on unknown metals (X: 58.7 → 29.35 g ⇒ charge 2; Y: 52.0 → 17.3 g ⇒ 3), then set the timer for 2.0 g at 2 A (54.8 min, ±5 %); 26.8 A·h = 96,500 C is BONUS DATA; Vera's “two amps, not one” hint.
- **V.5 The Field Becomes a Wave** (part RADIO LINK Mk I, new icon `radio`; chapter finale, Vera's one smile is in the script art). TOY **Tune the Station**: vintage dial with a one-finger circular drag (outer ring coarse, inner knob fine, ± buttons); resonance A(f) with Q = 60, stations 0.920 / 1.000 / 1.070 MHz, the voice station random each run; 60 s receiver battery; lock = within ±0.004 MHz for 2 s; the message is shown as text and read aloud only with SOUND on. M2 Two Spheres: pick C and L so T = 2π√(LC) = 2.0 µs ± 3 % (BONUS DATA formula); big coils leak (decay ∝ coil size); best pair 1.25 mH + 80 pF. Stars: 1 + ≥ 30 s battery left + lowest-loss pair. FIELD TEST **Moon Ping**: forecast the echo (2 × 384,400 / 299,792 = 2.564 s, both numbers BONUS DATA), drag a listening gate (≤ 0.10 s wide for the star), identify three pulses by speed (radio/light 300,000 km/s; sound 0.341 km/s; cable-slowed wave 200,000 km/s, BONUS).
- **Chapter wrap:** V.5 shows the **CHAPTER V COMPLETE** box (POWER SYSTEMS + COIL DRIVE + RADIO LINK ONLINE, “◀ Back to the suit”) once all five files are done; `chapterDone(5)` lights the hub's right-arm zone (`armR`); picker shows all five files.
- **Archive:** 6 new records (diary, gravityCold, coinBattery · maxwellSchool, smasherTeaser, units5) → 13 Chapter V records; the old “Faraday, the self-taught genius” placeholder row is replaced by the script's rows.
- **SOURCE CODE: 10 new cards** (90 total; 24 in Chapter V): V.4 electrolysis1, electrolysis2, faradaylaw (LITE Δ form; DEEP ℰ = −dΦ/dt and ∮E·dl = −dΦ/dt, BONUS), faradayeffect, lines · V.5 field, maxwell (LITE in words; DEEP the four equations with ∇· and ∇×, BONUS), emwave (DEEP c = 1/√(μ₀ε₀), BONUS), oscillator (T = 2π√(LC), BONUS DATA), hertz. 31 cards now have a DEEP CODE form. Calculus only in DEEP CODE.
- **VECTOR math tool** (owner patch, 5:48 PM ET): see PATCH-LIST #33. `\vec` / `\hat` render through macros so they are tappable; the ∇ / ∇· / ∇× symbol-key lines point to it. Fix on the way: KaTeX arrows inside math-tool pop-ups were hidden by a generic `#sc-tool svg` rule (`#sc-tool .katex svg{height:inherit}`).
- **Fix:** V.2 Brown-Out Triage copper-total mismatch (PATCH-LIST #34).
- **Service worker** `pw-v17` precaches all five Chapter V files.
- **Tests:** `tools/test_v17.py` (the v16 suite with v17 expectations), `tools/test_toggle.py`, `tools/test_ch5m2.py` (picker now expects 5 playable files), new `tools/test_ch5m3.py` (3 sizes: V.4/V.5 tabs, art, locked → unlocked cards, every toy and Field Test path incl. zero net charge without FLIP and the hum station, hologram, part cards, chapter-done box, `chapterDone(5)`, hub right arm, 13 records, V.2 cap fix, the VECTOR tool in LITE and DEEP incl. drags, overflow, page errors). Results: 727/727 · 183/183 · 202/202 · 217/217, no overflow, no page errors. Screenshots `tools/shots/ch5m3/`.

## v16 (unpublished milestone) = Milestone 2 (2026-12-11, ~5:40 PM ET): lessons V.1–V.3
- **Chapter V shell:** picker `chapters/ch5/index.html` (“File V — The Age of Electricity”; V.1–V.3 playable, V.4–V.5 “IN THE NEXT BUILD”), `ch5.css` (ch4 styles + `.tapzone`), `ch5lib.js` (`CH5` helpers). Hub: Chapter V tile open (Power, Coils & Radio; icon `coil`; zone `armR`; 5 subs). New icons `charge`, `power`. Deviation: the script's per-lesson `fN.css`/`fN.js` replaced by the Chapter IV layout (PATCH-LIST #32).
- **V.1 Sparks & Fluids** (part card icon `charge`). Story from the script. TOY **Coulomb's Balance**: M1 measure twist vs distance (θ = 40·(5/d)², ±0.5° noise, 3 readings, RECHARGE +3) and lock the exponent (n 1.8–2.2 and a good fit); M2 predict the twist at 4 cm and 12 cm (±10 %); M3 charge an electroscope by induction without touching (max 6 actions). Stars: 1 + M1 with no recharge + both predictions within ±5 %. FIELD TEST **Levitation Contract** (one level up): set the gap that levitates three balls (0.080 / 0.005 / 0.045 N → 2.00 / 8.00 / 2.67 cm, ±0.1 cm), plus an unscored induction sandbox.
- **V.2 Frog Legs & the Pile** (icon `power`). TOY **Build the Pile**: stack cells (+/− or drag from the tray), pick a wire gauge (0.10 / 0.25 / 0.50 mm²), light the lamp (0.30–0.35 A LIT, below DIM, above BURNOUT); M2 hidden-resistor bench (6 Ω, ±2 % noise, 3 readings, ±5 % to pass, ±2 % for the star) and predict the current at 1.0 Ω. FIELD TEST **Brown-Out Triage**: share 3.6 m·mm² of copper between three limbs so each gets ≥ 2.85 A (forecast first; 3 tests per run).
- **V.3 The Compass Twitch** (icon `coil`). TOY **Motor Rhythm**: you are the commutator; tap to flip the current every half-turn (±60 ms on beat, ±150 ms half credit, three misses = STALL); 60 / 120 / 180 rpm, the last with no marker (brush spark is the visual twin of the click; SOUND off by default; Space bar too). FIELD TEST **Hidden Cable**: up to 4 compass readings along a 10 m strip, find the buried cable and its current direction (needle 21.8° straight above, BONUS right-hand grip hint).
- **SOURCE CODE: 14 new cards** (80 total; topics Electricity, Magnetism): V.1 earthmagnet, magplanets, twokinds, induction, coulomb · V.2 galvani, pile, volt, ohm, resist · V.3 oersted, ampere, tinycurrents, motor. DEEP CODE forms: coulomb (vector + ∇·E = ρ/ε₀, BONUS), volt (∫E·dl, BONUS), ohm (J = σE, BONUS), oersted (B = μ₀I/2πr, ∮B·dl = μ₀I, BONUS), ampere (μ₀I₁I₂/2πd, BONUS); motor τ = NIAB sin θ marked BONUS (gets the sin tool). Calculus only in DEEP CODE.
- **Lab Archive: 7 records** (cavendish, backwards, overreach · stolen · boredLecture, absent1, gadgets), unlocked by V.1/V.2/V.3; the old “Faraday, the self-taught genius” placeholder row stays for M3.
- **Service worker** `pw-v16` precaches the Chapter V pages and all 49 Chapter V images.
- **Fixes during testing:** V.1 Field Test crashed on load (readout used before it was created); `PW_MOTOR.start()` hook now also starts the animation loop.
- **Tests:** `tools/test_v16.py` (test_v15 with v16 expectations) 727/727; `tools/test_toggle.py` 183/183 (sweeps all 80 cards; the DEEP-tag check now counts unlocked cards: 23 of the 28 DEEP forms are visible before Chapter V is played); new `tools/test_ch5m2.py` 202/202 (3 sizes: picker, tab order, story art, cards locked → unlocked, all toys and Field Tests through their hooks, a robot drummer plays all three motor tempos, stall, 7 records, vault filter, DEEP oersted, motor sin tool, precache files, build label; zero overflow, zero page errors). Screenshots `tools/shots/ch5m2/`.

## Milestone 1 (2026-12-11, ~5:00 PM ET)
- **LITE / DEEP CODE switch** (owner decision, 4:35 PM ET): `PW_SC_FULL_LABEL='DEEP CODE'`. Two-position switch (`PW_SCX.modeSwitch()`) at the top of the SOURCE CODE vault (above the topic filters) and of each lesson SOURCE CODE tab (under the heading). Default LITE; stored in `localStorage['pw.scmode']`, shared by vault and tabs; a `pw-scmode` event re-renders card lists and any open card.
  - LITE: unchanged (simple `eq`). DEEP CODE: `eqFull` where a card has one (amber DEEP tag on the card; amber note with `fullNote`, a BONUS badge where the form goes beyond the book, and the LITE form for comparison), legend built from the symbols the deep form actually uses (`symFull` over `sym`), and a **SYMBOL KEY** row explaining operators in plain words (d, ∂, ∇, ∇·, ∇×, ∫, ∮, δ). Operators are KaTeX macros (`\Dd \Dp \Dn \Ddiv \Dcurl \Di \Doi \Ddelta`), tappable in the equation like symbols. Cards without a deeper form show “Same in LITE and DEEP CODE”; in LITE, cards with one say a DEEP CODE form exists.
  - DEEP CODE forms live in `PW_SC_DEEP` at the end of `assets/js/sourcecode-data.js` (merged into the cards on load). **New (17):** pitch (string wave equation + Mersenne, BONUS) · freefall (v = dd/dt, g = dv/dt) · kepler2 (dA/dt = L/2m, BONUS) · newton1 (dv/dt = 0) · newton2 (F = dp/dt = m d²x/dt²) · recoil (d/dt of total momentum = 0) · rocket (M dv = −u dM, BONUS) · gravity (field g = −GM r̂/r² and ∇·g = −4πGρ, BONUS) · escape (½v² = ∫GM/s² ds) · precession (τ = dL/dt) · firstlaw (dU = δQ − p dV) · secondlaw (dS ≥ δQ/T, ∮δQ/T ≤ 0) · entropy (S = k_B ln W) · kinetic (½m⟨v²⟩ = 3/2 k_B T, BONUS) · soundT (v = √(γRT/M), BONUS) · wien (λ_peak T = hc/4.965k_B ≈ 2.9×10⁶ nm K, BONUS) · stefan (j = π∫B_λ dλ = σT⁴ with σ from Planck, BONUS; replaces the old ratio form). **Already had a full form, now shown (6):** refraction, kepler3, pendulum, projectile, equipart, randomwalk (symFull/fullNote added where needed).
  - Card equations shrink to fit their tile (`PW_SCX.fitEq`, refit after KaTeX fonts load and on resize); detail equations scroll sideways with extra vertical room so tall fractions are never clipped. Offline: vendored KaTeX only (test saw zero non-local requests).
  - Test: `tools/test_toggle.py` (183 checks over 3 sizes incl. KaTeX error sweep of all 66 cards in both modes, every symbol has a chip, symbol-key taps, persistence vault ↔ tab, re-render of an open card, overflow). Screenshots `tools/shots/m1/`.
- **Math tools on every card** (owner patch, 4:53 PM ET; refined 4:54 PM): tools are now detected automatically from the equation actually shown (LITE or DEEP) plus the legend (sin, cos, tan, ln/log/exp, e^), so every card using the function gets the tappable chip, and the function name inside the equation opens it too (KaTeX macros wrap `\sin \cos \tan \ln \log \exp`). New **cos** and **tan** tools reuse the right-triangle drag (relevant sides highlighted, the other dimmed). New **ln / e** explainer: inverse of the exponent (e^y = x ⇔ ln x = y, e ≈ 2.718), draggable SVG of ln x and e^x mirrored across y = x, and key properties ln(ab) = ln a + ln b, ln(a^n) = n ln a, ln 1 = 0, ln e = 1. PATCH-LIST #29. Tested in `tools/test_toggle.py` (shots `tool-cos/tan/ln-*.png`).
- **Hub: SOURCE CODE button moved above LAB ARCHIVE** (owner patch, 4:37 PM ET); spacing kept. Checked at 3 sizes (`tools/shots/m1/hub-buttons-*.png`).
- **Chapter V art:** 49 images in `assets/art/ch5/` (p1–p43, a1–a6; 17 generation calls: 14 sheets, 1 sheet reroll, 2 singles). Contact sheet `tools/sheets/ch5-contact.jpg`, review `tools/sheets/ch5-ART-REVIEW.md`, prompts `tools/prompts-ch5/`. Kept flaws: PATCH-LIST #28.

---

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

## v21 (2026-12-12 ET)
- VERA ASKS · Chapter V checkride (Power, Coils & Radio): 30 questions (8 Moon / 8 Mars / 8 Earth / 6 cloaked Jupiter), four new mini-sims (compass, race, coilmag, slosh), VERA tile on the Chapter V page, hub FLIGHT CERTIFIED stamp, Ch V Jupiter ending line.
- Owner patch t25u: the STANDING ORDER banner no longer repeats at the top of every question.
- Chapter V cleanups: Vera unlock lines for 5.1–5.5, distinct "Charge induction" / "Magnetic induction" card titles, dead code removed.
- sw.js pw-v21; build v21.
