# Image prompts used so far (exact text)

Tool: the bot's `GenerateImage` (1:1). Pattern: **one 2x2 sheet = 4 images per call**, then `tools/crop_sheet.py` crops and compresses.
Both sheets below are **exploration drafts, NOT approved and NOT used by the site**. They live in `tools/sheets/draft-unapproved/`.
Status: superseded by the approved "Holo Lab" direction (see bottom of this file).

## Shared style text (paste at the start of every prompt)
"Shared style: moody painterly concept art, chunky visible brush strokes, deep navy and teal shadows, warm amber lamp light, cyan holographic glow accents, a young inventor's garage workshop."
Always add: "no text, no letters, no numbers, no logos, no watermarks anywhere", and "original design" for armor/gadgets (never ask for any known superhero's look).

## Sheet A: hub (`sheet-hub.jpg`)
A 2x2 grid sheet of four separate painted digital illustrations, each in its own equal quadrant separated by thin dark gaps, no text, no letters, no numbers, no logos, no watermarks anywhere. Shared style: moody painterly concept art, chunky visible brush strokes, deep navy and teal shadows, warm amber lamp light, cyan holographic glow accents, a young inventor's private garage workshop, original design.
- TOP-LEFT: a wide view of an empty workshop wall in the dark: a pegboard with hanging tools, a large blank drafting board in the center lit by a warm lamp, a workbench in front, eight empty rectangular wall frames in two rows of four faintly glowing, a drum kit glimpsed in the far corner.
- TOP-RIGHT: a sleek armored suit torso mannequin standing on a stand in the middle of the workshop, mostly unfinished, panels missing, wires hanging, bright cyan light glowing from the chest cavity, dark teal and amber surroundings, original sci-fi armor design with no logos.
- BOTTOM-LEFT: a close-up of a blueprint drafting table, deep blue paper with white chalk-line technical drawings of abstract mechanical parts and compass arcs, a pencil and ruler, no readable writing, warm lamp glow.
- BOTTOM-RIGHT: a close-up painting of a compact futuristic wearable wrist sensor gauntlet with a small curved ear-shaped acoustic dish and thin cyan sound-wave rings rippling outward, resting on a workbench, amber and cyan lighting.

Result notes: good mood and palette; the suit torso came out busy (chains/wires), so for the real style swatch ask for cleaner shapes.

## Sheet B: toy (`sheet-toy.jpg`)
Same header/style as above, quadrants:
- TOP-LEFT: a long narrow wooden sound-box instrument (a monochord) lying flat on a workbench, seen from a slight angle, one single taut steel string stretched along its length over a small movable wooden bridge, no markings, warm amber lamp light, wood grain, dark teal background.
- TOP-RIGHT: a close-up of a snare drum seen from above at an angle, shiny chrome tuning lugs around the rim, a drum key tool resting on the head, warm stage-like amber glow, cyan reflections.
- BOTTOM-LEFT: an ancient Greek lyre resting on a workbench beside a modern electronic circuit board, soft candle and amber light, subtle cyan holographic sound waves floating above the strings.
- BOTTOM-RIGHT: a floating holographic blueprint projection in cyan light of a compact ear-shaped acoustic sensor module, rotating above a dark metal workbench pad, small particles of light, unlock-reward feeling, no readable text.

Result notes: very usable. The ear hologram (bottom-right) is a good "part unlocked" image; the monochord (top-left) a good toy header.

## Planned (not generated yet): chapter I story panels
8 panels, 2x2 sheets x2. Prompts to be written once (a) the style swatch is approved and (b) the real chapter text is available. Pattern: one character + one prop per panel, same palette, no text in art (captions are HTML).

## Approved direction: "Holo Lab" swatch (owner-decided 2026-12-10)
Reference image: `docs/style/holo-lab-swatch.jpg` (generated earlier by the previous bot from the owner's reference video; the exact prompt was not saved). Use it as a reference image (`reference_image_paths`) when generating new art, and ask for it "a little lighter than the reference". Style text to prepend is in `docs/HANDOVER.md` section 4. Sheets A and B above predate this decision (painterly workshop look) and are superseded.
