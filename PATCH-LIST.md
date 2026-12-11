# PATCH LIST: Build the Suit (Physics Workshop)

Running list of known bugs, polish and content gaps. This file ships in every build. Read it back to the owner when he asks.
Kinds: **bug** = something is wrong · **polish** = works, but could feel or look better · **content** = missing or imperfect material.
Last updated: 2026-12-11 (build-source, v10).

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
| 9 | content | Chapter III not built yet | Blocked in build-ch3: the image tool could not read the reference images (Avram refs, style swatch, model sheets), so the lab art could not be made under the two-Avram-refs rule. The Newton model sheet (H0) was made and is kept in tools/sheets/ch3-H0. Prompts for all 14 sheets are ready. Retry the art, then build the chapter. |
| 10 | content | Chapter I Field Tests are designed but not built | SUIT-PLAN has one per file: I.1 "Cut the Chord", I.2 "Dock Contract", I.3 "The Counterfeit Shelf", I.4 "Coin in the Pool". Chapter I pages still have three tabs. |
| 11 | polish | Hub tiles: icons now dominate | Done in build-ch3; check on a real iPad in both orientations that the icons read well, especially the locked (dim) ones. |
| 12 | polish | Pulley toy (I.2) rebuilt as three jobs | Done in build-ch3. Needs a playtest: is Job 3 (one coil, two ships, only 4 + 8 strands works) hard but fair? Pulley friction stays off (BONUS, NOT IN THE BOOK). |
| 13 | polish | Chapter II Field Test scoring repeats `ft()` on every attempt | Harmless (best score kept), but the tab stars can appear after a 0-point try. |
| 15 | polish | SOURCE CODE vault and MATH TOOL: check on a real iPad | Built in build-source (v10), tested headless only. Check: LAW DECRYPTED hologram after finishing a lesson, FILE IT animation, vault in both orientations, tapping symbols and the 44 px legend chips, the sine triangle drag with a finger, KaTeX fonts offline (Home Screen app). |

## Done
- 2026-12-11 build-ch3: the I.2 pulley-ship toy now has a force limit, a rope coil, a locked rig and 3 escalating jobs with stars (owner: "far too trivial").
- 2026-12-11 build-ch3: hub tiles, icon large and Roman numeral small (owner request).
- 2026-12-11 build-admin: Professor Mode (admin): 3-second long-press on the hub's build label, SHA-256 password check, free navigation, write guard, read-only save-code viewer, Exit (owner request, t36u/t38u).
- 2026-12-11 build-source: #14 admin password changed to the owner's standard one (hash regenerated from `PW_ADMIN_PASSWORD`; password never in files).
- 2026-12-11 build-source: SOURCE CODE, the vault of 22 real physics laws for Chapters I and II: LAW DECRYPTED hologram, tap-a-symbol legend, KaTeX offline, MATH TOOL: sine (owner t41u/t42u/t43u).
