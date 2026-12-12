# ART AND CHARACTERS (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

How to make new art, video and character appearances that match what is already shipped. Companion to `docs/STYLE-FINGERPRINT.md` (Chapter I-era detail, palette, crop rules) and `docs/VERA-ASKS-AUTHORING.md` sections 10 and 11 (Spaceport Ferrum, Fen, Vera examiner art). Tags: **[OWNER]**, **[BUILT]**, **[REC]**.

## 1. Style [OWNER, BUILT]
- **"Holo Lab"**: anime / game-cinematic painted illustration; a **brighter dusk-lit** high-tech inventor's lab with a city skyline window; **cyan holograms with warm amber accents**; clean expressive faces; painterly lighting; medium-bright and readable. The owner **rejected an all-blue, too-dark look**: always a warm/cool contrast (warm lamp or sunset one side, cyan rim the other). Approved swatch: `refs/swatch-v2.jpg` (= `docs/style/holo-lab-swatch-v2-approved.jpg`).
- Frame story (lab: Avram, Vera, suit) alternates with historical scenes (warm sunlit period setting, same painterly look, a light cyan holographic edge showing it is a "memory").
- **No text, letters or numbers anywhere in images** (all words are HTML); no logos; no readable screens or books; no watermarks. Panels are 4:3, one clear action, characters mid-shot or closer so faces read at 300 px; leave the lower third calm.
- Palette: cyan `#3be3ff` / glow `#7ff0ff`, deep blue `#0c1730` / `#060b18`, amber `#ffb84a`, suit red `#b3392f`-ish with silver; UI bg `#060b18`, panel `#101e3c`, line `#23365f`, ok `#5dffb0`, danger `#ff6b7a`.
- Base prompt block (prepend to every image prompt): STYLE-FINGERPRINT section 2.

## 2. The suit [OWNER, BUILT]
- **Original red-and-silver modular armour, narrow cyan visor slit, asymmetric shoulder plates, exposed wiring at the joints.** **The chest is always a "smooth, blank red chest plate": no badge, no circle, no logo, no star, no mark.** (The early swatch had an X badge and a circle-like chest; flagged and removed.) Put the exact phrase "smooth, blank red chest plate" in every prompt that shows the suit.
- Each lesson's part sits on a hub zone (head, armL, armR, boots, back, wrist, helmet, spine): joints, gloves, visor, shoulders, back, never the chest (Coil Drive in elbows, knees and gloves; Radio Link in the helmet; Core on the spine).
- Later modules add detail to the same armour (forearm servo cuffs I.2; cyan ballast pods I.3; glowing visor and side lens I.4...).
- **Brands are a soft rule** [OWNER t56u: the brand ban "was more future proofing if we let it public later, but then we'll also change Avram's name etc. for now treat as soft rule"]: no franchise names, look-alike gear, logos or product brands in text, art or filenames. A test (`tools/test_vera.py`) keeps the word list. A later public release would rename brands and Avram's name.

## 3. Characters (locked) [OWNER, BUILT]
| Who | Look and rules | Refs to pass |
|---|---|---|
| **Avram** (14, the player) | lean face, tan-olive skin, dark brows, swept dark hair with a bright blue top, big grin; lab outfit black hoodie, dark jeans, sneakers; drumsticks. | **BOTH** canonical refs `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png` on **every lab image**, plus swatch, Vera sheet, Avram lab sheet `docs/style/characters/avram-lab-model-sheet.jpg`. **Never redraw his face from words.** If a tool cannot take refs, stop and ask the owner. Reject any image where the face drifts. |
| **Vera** (about 17) | long dark ponytail, big dark eyes, sharp brows, navy blazer, light-grey tee, dark trousers, glowing tablet; default face a deadpan "really?" with one eyebrow up. **Teen-appropriate always: never romantic, flirty or sexualised; no bedroom or intimate settings.** Smiles rarely. Uses her **full expression range** matched to each beat [OWNER t47u: "We are using all Vera's different expressions right in different situations/reactions as to not be monotonous"]. | `docs/style/characters/vera-model-sheet.jpg`. **Examiner look only on the VERA ASKS tab** [OWNER t65u]: reading glasses low on the nose, clipboard, hair pinned up, sceptical or stern; glasses off for the certification smile, in the lab. |
| **Fen (Fenwick Pell, "the Intern")** | about 19, oversized lab coat, goggles pushed up on the forehead, sticky notes; kind, absent-minded [OWNER t64u]. VERA ASKS only so far. Owner may want him older or younger. | `assets/art/vera/fen-*.jpg`, `tools/sheets/vera/fen.jpg` |
| **Geo** | see `GEO.md` | `tools/sheets/ch7-H0/geo-model.jpg` (to be made) |
| **Spaceport Ferrum villains** (VERA ASKS only) | **Mister Slick** (frictionless ice), **Torque** (strongman, cables), **The Glare** (light cannons). Comic-book-city tone, original names. | scenes in `assets/art/vera/s-*.jpg`; portraits `u-torque`, `u-slick`, `u-glare`, city `u-ferrum` (v20; sheet `tools/sheets/vera/universe.jpg`) |
| **Historical figures** | expressive, human, humorous, never statues. State the look in words and pass a good earlier panel as a ref for recurring figures (Archimedes: short white-grey hair and beard in all panels). | **historical-only** style crop |

## 4. Two kinds of sheets (never mix) [OWNER, rule 4]
- **Lab sheets** (Avram, Vera, suit): both Avram canonicals + swatch + Vera sheet + Avram lab sheet.
- **Historical-only sheets:** only `refs/ref-hist-pythagoras.jpg` (plus the figure's model sheet if any), and write "NO modern people, NO teenagers, NO blue hair, NO hoodies". Avram's face leaked onto Democritus once.

## 5. Generation workflow (what worked) [BUILT]
- One image call at 4:3 gives a **2×2 sheet**. Wording: "panel one (upper left) ... panel four (lower right)", "Absolutely NO labels, NO captions, NO words, NO text anywhere" (the tool printed "TOP-LEFT:" once). "A person, not an animal" when a human must appear.
- **Model sheets first** (H0) for recurring figures (and Geo): 4 panels at different ages; reference only.
- **Crop:** `python3 tools/crop_sheet.py SHEET.jpg OUTDIR name1..name4 --w 576` (trim gutters, 576 px, JPEG q80, about 40 KB; Vera art 480 px). **Look at every panel**; expect to keep about 8 of 12 quadrants. Reroll only real defects, as one quadrant of a new sheet with a good panel as ref; log kept flaws in `tools/sheets/chN-ART-REVIEW.md` (the owner watches image usage).
- **Contact sheet:** after each batch make one (for example `tools/sheets/ch4-contact.jpg`) and look before moving on; send the owner only chat-sized screenshots (about 1024 px wide), one or two per milestone.
- Save sheets in `tools/sheets/<name>/`, rejected quadrants in `rejected/` with a reason in the filename, exact prompts in `tools/PROMPTS*.md` or `tools/prompts-chN/`.
- Teen-safety: no gore, no weapons aimed at people, no mobs, no nudity.

## 6. Video and audio [OWNER standing rules]
- **Every video opens with an actual title card on the very first frame** (even a fraction of a second) so the thumbnail is never blank.
- **Videos shared through Messages on the iPad stay under about 50 MB**, compressed **without losing resolution**.
- Teaser (BTS-2): about 109 s; first frame the title card; Chapter I panels 3.4 s, roadmap 6 s, close held 2 extra seconds, music a plain loop with a fade. The in-game intro follows the same title-card-first rule (`UI-AND-PLATFORM.md`).
- Voices: a text-to-speech tool, Vera en-US-AvaNeural (rate −4%, pitch −2 Hz), Avram en-US-AndrewNeural (+6%, +2 Hz). The generator scripts are not in the repo; the finished clips are in `assets/audio/intro/`.

## 7. Sizes and caching
Panels about 576×428 JPEG; intro art about 1280×720 under ~250 KB; every new file goes into `sw.js` `PRE`. Intro audio is deliberately not cached.

## 8. Checklist for a new image batch
- [ ] Style block, character lock text, "smooth, blank red chest plate" if the suit shows, negative list (no text, logos, badges, brands).
- [ ] Right refs for the sheet type; model sheet for recurring figures.
- [ ] Every panel looked at: Avram's face matches; Vera deadpan unless a smile is scripted; chest blank; history plausible; no text in the image.
- [ ] Cropped, named `pK.jpg`, listed in the script; flaws logged; sheets and prompts saved.
