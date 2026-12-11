# PATCH LIST: Build the Suit (Physics Workshop)

Running list of known bugs, polish and content gaps. This file ships in every build. Read it back to the owner when he asks.
Kinds: **bug** = something is wrong · **polish** = works, but could feel or look better · **content** = missing or imperfect material.
Last updated: 2026-12-11 (build-ch4a, v14).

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
| 12 | polish | Pulley toy (I.2) rebuilt as three jobs | Done in build-ch3. Needs a playtest: is Job 3 (one coil, two ships, only 4 + 8 strands works) hard but fair? Pulley friction stays off (BONUS, NOT IN THE BOOK). |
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
