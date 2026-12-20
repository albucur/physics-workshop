# Chapter 5.5 art, Batch 5: Lesson 5.5.5 (9 panels), completing 74/74 story panels

Status: generated and visually QA'd locally. NOT pushed to GitHub from this run; main / live v32 untouched.
Overlay this archive onto the ch3.5-5.5-staging branch: it adds only new files (assets/art/ch11/p33-p41, contact/batch5-5.5.5-contact.png, prompts/batch5, raw/batch5, this log, ART-STATUS.md) and does not replace any Batch 1-4 panel.

## Format (same as Batches 1-4)
- Flat folder `assets/art/ch11/pNN.jpg`: 5.5.5 = p33-p41.
- 576x576 JPEG, quality 80, optimize (centre-cropped square from 1024x1024 generations, LANCZOS).

## References used
- Lab panels with Avi (p33, p36, p37, p39, p40, p41): BOTH canonical Avi refs (a1.png, a2.png) + Vera model sheet (v.jpg).
- Historical-only panels (p34, p35 Chladni; p38 Helmholtz resonators): NO Avi refs.

## Final panel sources
| File | Lesson panel | Source |
|---|---|---|
| p33 | 5.5.5 p1 lab: suit helmet on stand humming beside engine test rig, vibration rings, dust trembling; Avi covers ears; Vera watches rig | J1-555-p1 |
| p34 | 5.5.5 p2 hist: Chladni, Wittenberg 1787, bow at the edge of a square plate, star-like sand pattern | O2-555-p2 |
| p35 | 5.5.5 p3 hist: same plate touched at another point, different concentric-ring/arc sand pattern, Chladni watches | K3-555-p3 |
| p36 | 5.5.5 p4 lab: cyan hologram of monochord standing wave in halves, still points (nodes) marked; Avi points at a node; Vera with tablet | J4-555-p4 |
| p37 | 5.5.5 p5 lab: hologram of open pipe (antinodes both ends, node middle) and closed pipe (node at closed bottom); Avi compares; Vera points | L5-555-p5 + retouch |
| p38 | 5.5.5 p6 hist: 19th-century acoustics lab, brass Helmholtz resonators and organ pipes, scientist holds a resonator to his ear | H6-555-p6 |
| p39 | 5.5.5 p7 lab: Chladni plate bench with sand + shaker, signal generator, clear tube with piston and speaker, oscilloscope; Avi turns dial | J7-555-p7 + retouch |
| p40 | 5.5.5 p8 lab: helmet cutaway with damping insert inside, spectrum trace with peaks outside a shaded band; Avi holds insert; Vera watches trace | J8-555-p8 + retouch |
| p41 | 5.5.5 p9 lab finale: suit complete in bay, comms/optics holograms, radio console; Avi beside suit; Vera, tablet lowered, rare small smile | H9-555-p9 |

## Generation history / rerolls
- Round H: first single-panel pass for all 9.
- Round J: rerolls. p1 had shown a full suited body instead of the detached helmet on a stand; p2 bow not at plate edge and a violin in play; p3 pattern not distinct from p2; p4 not a clear standing wave; p7/p8 alternates.
- Round K: p2 bow moved toward the outer rim; p3 pattern made different (rings/arcs); p5 pipe waves.
- Rounds L, M: p5 pipe standing-wave envelopes.
- Rounds N, O: p2 bow position; O2 puts the bow at the left outer edge of the plate, clear of the sand pattern.

## Retouches (local pixel work, no regeneration)
- p37: pipe interiors cleaned of blob-like glow and redrawn as thin glowing sine-shaped standing-wave envelopes: open pipe hourglass (wide at both open ends = antinodes, pinched at the middle = node); closed pipe tapering to the closed bottom (node) and widest at the open top (antinode).
- p39: small tick/label-like marks removed from the oscilloscope sidebar and lower display edges.
- p40: small tick/number-like marks removed below the spectrum axis.
- Discarded experiment: a redraw of p37's left pipe as a non-crossing hourglass (qa/L5-fixed4.png) was rejected because a smooth envelope pinching to a node reads as an X at panel size; the crossing envelope is kept.

## QA notes
- Every final panel inspected individually at full size and in zooms: no text, letters, digits, speech bubbles or gibberish. Screens, tablets and holograms show only shapes, lines, curves and waveforms.
- Vera: dry/deadpan in p33, p36, p37, p39, p40; p41 shows the rare small smile the script pack calls for in the finale. Canonical ponytail and navy blazer; lab settings only.
- Suit (p36, p37, p39, p40, p41): red and silver, smooth blank red chest plate, closed helmet, cyan visor slit; no badge, emblem or reactor.
- p33: only the detached helmet on its stand (rest of suit not shown), with vibration rings around it and the rig.
- p34/p35/p38: historical only, no Avi.

## Chapter extras check
- Live ch3, ch5, ch8 contain only story panels pN.jpg plus LAB ARCHIVE images aN.jpg (archive records, per lesson). ch9 (integration chapter) adds scene-specific images incl. ch9-intro-card.jpg (its hub tile) and avram-closer.jpg.
- Neither script pack (3.5 or 5.5) calls for a chapter opener, closer, hero or suit-badge image. No chapter-level extras were generated for ch10/ch11.
- Open question for Alex: the LAB ARCHIVE records (2 per lesson, "1 panel" each: 8 for 3.5, 10 for 5.5) would be aN.jpg files like the live chapters, and have not been generated.
