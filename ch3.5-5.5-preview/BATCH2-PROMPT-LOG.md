# Chapter 3.5 art, Batch 2: Lessons 3.5.3 + 3.5.4 (17 panels)

Status: generated and visually QA'd locally. NOT on GitHub yet; main / live v32 untouched. Overlay this archive onto the ch3.5-5.5-staging branch: it adds only new files (p17-p33, batch2 contact sheets, batch2 prompts/raw, this log) and does not replace any Batch 1 file.

## Format (same as Batch 1)
- Flat folder `assets/art/ch10/pN.jpg`, numbered across the chapter: 3.5.3 = p17-p24, 3.5.4 = p25-p33.
- 576x576 JPEG, quality 80, optimize.
- Method: 2x2 sheets cropped per quadrant with gutter trim (tools/crop_sheet.py logic), plus single-panel generations where a sheet quadrant failed QA.

## References used
- Lab panels with Avi: BOTH canonical Avi refs (refs/avram-arena-drums.png + refs/avram-bunk-stretch.png = a1.png, a2.png), plus docs/style/characters/avram-lab-model-sheet.jpg, docs/style/characters/vera-model-sheet.jpg, refs/swatch-v2.jpg.
- Historical-only panels (p18, p20 Hooke; p27 Euler; p29 gyroscope demonstrator): historical style ref only, NO Avi refs.
- Fen (p23): matched to Batch 1 Fen (messy light-brown hair, goggles on forehead, oversized white lab coat, sticky notes).
- Torque (p30): assets/art/vera/u-torque.jpg.

## Final panel sources
| File | Lesson panel | Source |
|---|---|---|
| p17 | 3.5.3 p1 lab: suit walks, leg springs bounce, blurry camera | V2-353-p1 (single, empty-armour reroll) |
| p18 | 3.5.3 p2 hist: Hooke with sealed note | V1-353-p2 (single) |
| p19 | 3.5.3 p3 lab: letter tiles on tablet | U2-353-p3 (single) |
| p20 | 3.5.3 p4 hist: Hooke spring + weights + scale | H1-353-hist TR |
| p21 | 3.5.3 p5 lab: bouncing spring + strip chart | U3-353-p5 (single) |
| p22 | 3.5.3 p6 lab: big vs small swings, peaks align | U4-353-p6 (single) + local chart retouch |
| p23 | 3.5.3 p7 lab: spring bench + Fen | T2-353-bench TL |
| p24 | 3.5.3 p8 lab: spring cartridges, steady camera | V4-353-p8 (single) |
| p25 | 3.5.4 p1 lab: free-fall rig, suit adrift | U6-354-p1 (single) |
| p26 | 3.5.4 p2 lab: lever hologram callback | T3-354-lab TR |
| p27 | 3.5.4 p3 hist: Euler + spinning tops | H2b-354-hist TL |
| p28 | 3.5.4 p4 lab: rim-heavy vs hub-heavy wheels | T3-354-lab BL |
| p29 | 3.5.4 p5 hist: gimbal gyroscope | H2b-354-hist TR |
| p30 | 3.5.4 p6 Ferrum: Torque + locked hatch, Vera inset | T4-354-finale TL |
| p31 | 3.5.4 p7 lab: Gyro & Flywheel bench | T3-354-lab BR |
| p32 | 3.5.4 p8 lab: waist reaction wheel | V3-354-p8 (single, upright reroll) |
| p33 | 3.5.4 p9 lab finale: Vera rare smile | T4-354-finale BL |

## Generation history / rerolls
- Round T sheets: T1-353-lab, T2-353-bench, T3-354-lab, T4-354-finale first failed with the full reference set; succeeded with a reduced lab reference set (T1b, T2, T3, T4).
- Round H historical sheets: H1/H2 had clock faces with numerals / a spoked wheel; rerolled as H1b/H2b ("no clock faces or dials", "plain smooth disc"). H1 quadrant used for p20; H2b for p27, p29.
- Round U/V singles for panels whose sheet versions failed: p17 first showed a face inside the suit helmet, rerolled as V2 with an empty closed helmet; p24 monitor feed unclear, rerolled as V4 with a steady sharp feed; p32 suit tilted, rerolled as V3 upright in the harness.
- p22 (3.5.3 p6): generated versions (U4, W1, W2) drew the lower trace with a different wavelength and slanted guide lines. Fixed by local retouch of U4: lower trace replaced by a smaller-amplitude trace with the same wavelength and aligned peaks as the upper trace; stray stroke left of the chart removed. No text introduced.

## QA notes
- No text, letters or speech bubbles in any final panel (tablets, holograms, papers and scales show abstract shapes, sketches or tick marks only).
- Vera unsmiling in 3.5.3; her one rare small smile in Chapter 3.5 is p33 (3.5.4 finale), tablet lowered.
- Suit: red and silver, smooth blank red chest plate, no badge/circle/emblem.
- p33 shows spring-stack legs, spring cartridges and the cyan gyro ring at the waist (Reaction Wheel Mk I).
- p32: waist reaction wheel with cyan spin arrows; suit upright.
- p17: Avi rubs his eyes beside the walking suit (camera blur beat); acceptable.
- p25: suit hangs upright in the harness rig; Avi floats beside it on a line.
