# Style fingerprint: "Holo Lab" (APPROVED by the owner, 2026-12-10)

> **Note (handover v3, 2026-12-11):** this file was written in the Chapter I era and is kept as method/history. Chapters II to V are now built and live; scripts for II to VIII are in `docs/plans/`. Where it disagrees with `docs/HANDOVER.md` or `STATUS.md`, trust those.

Goal: any bot, in any account, can produce new art that matches what is already in `assets/art/` and `docs/style/`.

## 1. Reference files (use them every time)
| File | Use |
|------|-----|
| `docs/style/holo-lab-swatch-v2-approved.jpg` | THE style reference (brighter dusk city lab, cyan holograms with amber accents, anime/game-cinematic). Pass it as a reference image for every lab scene. Known flaws to NOT copy: the suit has an "X" badge on the chest (remove), Vera's expression is too friendly (should be a dry "really?"). |
| `docs/style/characters/vera-model-sheet.jpg` | Vera's face, outfit, expressions (deadpan, eye-roll, rare smile). |
| `docs/style/characters/avram-lab-model-sheet.jpg` | Avram in lab outfit + expressions (smug, wince, excited). |
| `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png` (in `refs/` in the public repo; kept on every publish, see HANDOVER rule 6 and section 13) | The two CANONICAL Avram likeness refs locked by the owner. **Always pass both** when Avram appears. If they are missing, STOP and ask the owner for them; never invent his face from a description. |
| `docs/style/ref-hist-pythagoras.jpg` | THE style reference for **historical-only sheets** (a crop of the approved Pythagoras panel). Pass ONLY this (never the Avram canonicals) for ancient scenes. |
| `docs/style/holo-lab-swatch.jpg` | Older swatch (v1, rejected: too dark, an old workshop look). History only. |
| `tools/sheets/ch1-I1/` .. `ch1-I4/`, `ch1-archive/` | All approved story sheets (finished look; each folder holds its lab and historical sheets). Exact prompts: `tools/PROMPTS_V2.md` (I.1) and `tools/PROMPTS_V3.md` (I.2 to I.4 and archive; I.2/I.3 lab and I.3 hist A are reconstructed). |

## 2. Base style prompt block (prepend to every image prompt)
> Anime / game-cinematic illustration, matching the reference lab swatch exactly: a brighter dusk-lit high-tech inventor's lab with a city skyline window, cyan holograms with warm amber accents, clean expressive faces, painterly lighting, medium-bright and readable (not too dark). Absolutely no text, no letters, no numbers, no logos, no badges, no watermarks anywhere, and no readable writing on screens or books.

Add for any scene with the suit: "The suit is an original red-and-silver modular armor mannequin with a narrow cyan visor slit, asymmetric shoulder plates, exposed wiring at the joints, and a completely PLAIN chest with no badge, logo, symbol or circle."
Add for scenes with Vera: "VERA (17-ish girl, long dark ponytail, navy blazer over light-grey tee, dry deadpan look, as in the Vera model sheet)".
Add for scenes with Avram: "AVRAM (14-year-old, black hoodie, swept dark hair with a bright blue top, same face as the canonical references and the model sheet)".

## 3. Palette (art and UI should feel related)
- Cyan hologram: `#3be3ff` (glow `#7ff0ff`), deep blue shadows `#0c1730` / `#060b18`.
- Warm amber accents: `#ffb84a` (lamp, forge sparks, one highlighted hologram per scene).
- Dusk sky: purple-to-orange gradient, city lights.
- Suit: red `#b3392f`-ish plates and silver/steel; **no gold-titanium Iron-Man palette, no glowing chest circle**.
- UI: bg `#060b18`, panel `#101e3c`, line `#23365f`, ok-green `#5dffb0`, danger `#ff6b7a`.

## 4. Lighting and composition rules
- Key light: warm lamp or sunset window from one side; cool cyan rim from holograms on the other. Always a warm/cool contrast; never "everything one blue" (the failure of the reference video).
- Brightness: "a little less dark" than the first swatch. Dusk, not night. Readable midtones.
- Every hologram shows something relevant to the panel's topic (a string, a lyre of planets, four atom colours) and is **text-free** (waveforms, diagrams, silhouettes).
- Panels are 4:3. One clear focal action per panel; characters mid-shot or closer so faces read at 300 px wide. Leave the lower third calm when possible (captions sit under the image in HTML, not on it).
- Frame story (lab: Avram + Vera + suit) alternates with historical scenes (warm sunlit period setting, same painterly anime look, light cyan holographic edge to show it's a "memory").
- Historical figures: expressive, humorous, human; no statues.

## 5. Character lock rules
- Avram: 14, lean face, tan-olive skin, dark brows, swept dark hair with a bright blue top, big grin. Lab outfit: black hoodie, dark jeans, dark sneakers. Props: drumsticks.
- Vera: ~17, warm tan skin, long dark brown ponytail, big dark eyes, sharp brows, navy blazer, light-grey tee, dark trousers and belt, a glowing tablet. Default face: deadpan "really?" with one eyebrow up. Smiles are RARE.
- **Leakage warning:** when Avram refs are passed in a prompt that also has a historical figure, the model paints Avram's blue hair on the historical figure (it happened to Democritus). Make historical-only sheets with ONLY a style reference (a crop of an approved historical panel) and the words "NO modern people, NO teenagers, NO blue hair, NO hoodies".
- Check every Avram image against the two canonicals; reject and regenerate if the face drifts.
- **Recurring historical figures:** state the look in words and pass a good panel as a ref. Archimedes = short WHITE-GREY hair and beard in ALL panels (p16 was redone for this). Hypatia ~40, dark wavy hair, white robe + blue shawl. Hipparchus dark beard, white robe. Cicero clean-shaven middle-aged in a toga. Marcellus red-crested helmet and red cloak (the duck on his ship in p25 stays).
- **Label-printing bug (I.3):** the model printed "TOP-LEFT:"-style words onto the sheet. Describe quadrants as "panel one (upper left) / two / three / four" and add "NO labels, NO captions, NO text". If it still happens, crop it off (44 px from the top of each quadrant, trimming width to keep 4:3).
- **Crop rules:** gutter trim = max(6, W//170) px, resize to 576 wide, JPEG q80; always LOOK at every panel; use about 8 of 12 quadrants; keep spares (they are listed in PROMPTS_V3).
- **Regenerate only real defects:** if one panel is off, make it a quadrant of a new sheet with a good panel as a reference (this is how Archimedes' hair was fixed), never a full redo.
- **Teen-safe:** the "Archimedes runs home" gag = barrel lid and amphora held in front, bare shoulders only; deaths and Hypatia: no gore, no weapons, no mob drawn.
- **Suit:** plain chest always; later modules add details to the same original red-and-silver armor (forearm servo cuffs in I.2; cyan ballast pods in I.3; a glowing cyan visor and a small side lens in I.4).

## 6. Negative list (always)
No text, letters or numbers anywhere (all words are HTML); no logos; no badges on the suit (no X, no circle on the chest, no star); no Iron Man / Marvel likeness (no gold-red faceplate-with-arc-reactor clone); no readable screens; no gore; no sexualised depictions (Vera is a teen-appropriate peer character); no real-brand products.

## 7. Sizes and the 2x2 sheet method
- One `GenerateImage` call at 4:3 gives a 2x2 sheet (1152x864): four 576x432 panels. This is the cheapest way to get 4 images for one call.
- Crop with `python3 tools/crop_sheet.py SHEET.jpg OUTDIR name1 name2 name3 name4 --w 576` (order TL, TR, BL, BR; trims the gutters; JPEG q80, about 40 KB each).
- On-screen size is small: 480 to 720 px wide is enough. Do not upscale. Do not generate bigger.
- Budget: about 8 to 10 panels per sub-file, i.e. 2 to 3 sheets, plus retries (expect to lose 1 to 2 quadrants per sheet).
- Keep the original sheets in `tools/sheets/<file>/`, rejected quadrants in `tools/sheets/rejected/` with a reason in the filename, and the exact prompts in `tools/PROMPTS_V2.md` / `PROMPTS_V3.md` (V3 holds I.2 to I.4 and the archive).
- Model sheets (16:9) for new characters: left two-thirds = front + 3/4 full body; right third = 3 expression busts.

## 8. Approved examples (look at these)
- `tools/sheets/ch1-I1/ch1-sheet-a.jpg` (lab opener p1, Pythagoras p4, ratios p5): approved. p4 is the model historical scene.
- `tools/sheets/ch1-I1/ch1-sheet-b.jpg`: lyre-of-planets (p6), atoms (p8), suit online (p9): approved.
- `tools/sheets/ch1-I1/ch1-sheet-c.jpg`: historical sheet (shepherd, amber, Democritus): approved; the best-looking set.
- `docs/style/characters/*`: approved model sheets.

## 9. Rejected examples and why
- `tools/sheets/rejected/a-tr-dog-no-shepherd.jpg`: the prompt asked for a shepherd; the image shows a dog. Lesson: when a human must appear, say "a young Greek shepherd (a person, not an animal)" and put the person first in the sentence.
- `tools/sheets/rejected/b-tr-democritus-has-avram-face.jpg`: Avram's face and hoodie leaked onto the philosopher. Lesson: see "Leakage warning".
- `tools/sheets/draft-unapproved/*`: the first "painterly workshop" sheets, superseded. Too dark, wrong mood, and the suit torso was a mess of chains.
- `docs/style/holo-lab-swatch.jpg` (v1): too dark; the robot has an arc-reactor-like chest look, to be avoided.
- Swatch v2 itself: the "X" badge on the suit's chest is a no-go; Vera smiles too warmly.
- I.2 to I.4 and archive sheets (`tools/sheets/ch1-I2` .. `ch1-archive`): approved; ~8 of every 12 quadrants used. Notes: p12 the philosopher hologram is slightly ghostly (fine); the Hypatia 'lamps going out' panel (a2) is still mostly lit (the caption carries it).
- Known minor imperfections accepted in the shipped panels: p1 Avram looks sulky instead of smug; p5 has no string hologram (glowing drumsticks instead). Regenerate if a better pass is wanted.
