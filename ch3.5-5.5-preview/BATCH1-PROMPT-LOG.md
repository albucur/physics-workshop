# Chapter 3.5 art, Batch 1: Lessons 3.5.1 + 3.5.2 (16 panels)

Status: generated and visually QA'd locally. NOT on GitHub yet; main / live v32 untouched.

## Format (matches live assets/art/ch3 and ch5)
- Flat folder `assets/art/ch10/pN.jpg`, numbered across the chapter: 3.5.1 = p1-p8, 3.5.2 = p9-p16 (as ch5 f1 = p1-p9, f2 = p10-p18).
- 576x576 JPEG, quality 80, optimize (ch3/ch4/ch5/ch6 panel size).
- Method per HANDOVER section 14: 2x2 sheets, cropped per quadrant with ~6 px gutter trim (tools/crop_sheet.py logic), plus single-panel generations where a sheet quadrant failed QA.

## References used
- Lab panels with Avi: BOTH canonical Avi refs `refs/avram-arena-drums.png` + `refs/avram-bunk-stretch.png` (= /workspace/refs-avram/a1.png, a2.png), plus `docs/style/characters/avram-lab-model-sheet.jpg`, `docs/style/characters/vera-model-sheet.jpg`, `refs/swatch-v2.jpg`; suit panels also `docs/style/ref-swatch-suit.jpg` where accepted.
- Historical-only panels (p2-p5, p10, p11): `refs/ref-hist-pythagoras.jpg` style ref only; NO Avi refs.
- Fen: canonical Fen art `assets/art/vera/fen-*.jpg` checked (messy light-brown hair, goggles on forehead, oversized lab coat, sticky notes); p7 matches.
- Torque: `assets/art/vera/u-torque.jpg`.

## Final panel sources
| File | Lesson panel | Source | Refs |
|---|---|---|---|
| p1 | 3.5.1 p1 suit drop collapses | Q10-351-p1 (single) | lab + both Avi |
| p2 | 3.5.1 p2 Descartes | R2-351-hist TL | historical |
| p3 | 3.5.1 p3 Leibniz + letters | R2-351-hist TR | historical |
| p4 | 3.5.1 p4 's Gravesande clay drop | R2-351-hist BL | historical |
| p5 | 3.5.1 p5 du Chatelet | R2-351-hist BR | historical |
| p6 | 3.5.1 p6 momentum arrow vs energy block | Q1-351-p6 (single) | lab + both Avi |
| p7 | 3.5.1 p7 drop tower + Fen + duck | R1-351-lab BL | lab + both Avi |
| p8 | 3.5.1 p8 spring-stack legs | Q2-351-p8 (single) | lab + both Avi |
| p9 | 3.5.2 p1 Ferrum plaza, Torque swings | Q9-352-p1 (single) | lab + both Avi + Torque |
| p10 | 3.5.2 p2 Huygens whirls stone | R4-352-hist BL | historical |
| p11 | 3.5.2 p3 clock + sealed envelope | R4-352-hist TR | historical |
| p12 | 3.5.2 p4 circle, inward arrow, tangent | S3-352-lab BL | lab + both Avi |
| p13 | 3.5.2 p5 Earth-Moon callback | S3-352-lab TR | lab + both Avi |
| p14 | 3.5.2 p6 cable snaps, ball to sand | Q7-352-p6 (single) | Torque |
| p15 | 3.5.2 p7 whirling-bung bench | Q4-352-p7 (single), text panel removed | lab + both Avi |
| p16 | 3.5.2 p8 suit on banked ramp | R3-352-lab BL | lab + both Avi |

## Generation history / rerolls
- Round S (S1-S4): first 2x2 sheets. Issues: Avi hair too dark/not blue in places; S4 mixed a historical Huygens sheet with lab figures.
- Round R (R1-R5): re-prompted with "BRIGHT BLUE hair" and separated historical sheets. R1, R2, R3, R4 kept as sources for several panels.
- Round Q singles: Q1 (3.5.1 p6: sheet version had Fen instead of Avi), Q2 (3.5.1 p8), Q3 (3.5.2 p1: duplicated Avi, rejected), Q4 (3.5.2 p7: good scene but a holographic panel top-left carried gibberish text).
- Q5 (3.5.1 p1 retry: Avi still grinning, suit kneeling, rejected). Q6 (3.5.2 p1) failed to generate twice.
- Q7 (3.5.2 p6), Q9 (3.5.2 p1, clean single-Avi version), Q10 (3.5.1 p1, Avi wincing; first attempt failed, retry OK).
- p15 retouch: the gibberish holo panel in the top-left corner of Q4 was removed by local inpainting (diffusion fill from surrounding pixels, raw kept as Q4-352-p7.jpg). No regeneration needed.

## QA notes
- No text, letters or speech bubbles in any final panel (tablets/holograms show abstract shapes only).
- Vera unsmiling in every panel she appears in (3.5.1 and 3.5.2), as scripted.
- Suit chest plates smooth blank red; no badge/circle/emblem.
- p1: the suit lies collapsed on the floor in a heap with dust (brief: knees buckle); reads clearly as a failed landing.
- p9: Torque swings the ball on a rope held overhead (not a long cable), grin; suit clings to a cable on the banked ramp; Vera on balcony.
- p15: bung whirls with motion ring; hanging slotted weights read as a cluster of disc weights.
- p16: suit leans into the banked curve with cyan arc on the floor.
