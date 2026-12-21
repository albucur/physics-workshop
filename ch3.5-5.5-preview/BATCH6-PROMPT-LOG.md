# BATCH 6 PROMPT LOG: Lab Archive art (ch10 = Chapter 3.5, ch11 = Chapter 5.5)

Date: Sunday, Dec 20, 2026, about 8:10 PM ET.

## Record count
- ch3.5-script-pack-v1.md, sections 1.6, 2.6, 3.6, 4.6: 10 Lab Archive records (summary table: "Lab Archive records | 10").
- ch5.5-script-pack-v1.md, sections 1.6-5.6: 10 Lab Archive records (summary table: "Lab Archive records | 10").
- One new aN.jpg per record, so 20 archive panels. Some 3.5 records are marked "2 panels" in the script pack (15 viewer pages in all). In the live app the later pages of a multi-page record often reuse story panels (for example ch3 newtonvs uses ch3/a1.jpg then ch3/p5.jpg), so the extra pages can reuse story panels when the archive is coded. If Alex wants a separate new image for every viewer page, 5 more 3.5 images would be needed.

## Live conventions matched
- Filenames a1.jpg ... a10.jpg (no zero padding), one folder per chapter.
- 576x576 RGB JPEG, quality 80, the same as live ch3, ch4, ch5 and ch6 (ch1, ch2, ch7 and ch8 are 576x428).
- Referenced from archive/records.js as '../assets/art/chN/aN.jpg'.
- Style: painterly anime / game-cinematic historical scenes, warm candlelight with a hint of cyan edge glow.

## Final source per file (raw/batch6/<source>.jpg)
| File | Record | Source | Avi refs |
|---|---|---|---|
| ch10/a1 | RIVALRY FILE "mv or mv²?" | A01-35-a1 | no |
| ch10/a2 | FIELD NOTE "The countess and the Principia" | A02-35-a2 | no |
| ch10/a3 | DELETED SCENE "Where the ½ came from" | C03-35-a3 (reroll) | no |
| ch10/a4 | RIVALRY FILE "Huygens, Newton and light" | A04-35-a4 | no |
| ch10/a5 | FIELD NOTE "Centrifugal or centripetal?" | D05-35-a5 (reroll: arrow toward inside of bend) | no |
| ch10/a6 | RIVALRY FILE "Hooke v. Newton" | A06-35-a6 | no |
| ch10/a7 | FIELD NOTE "The balance spring" | C07-35-a7 (reroll) | no |
| ch10/a8 | FIELD NOTE "Euler, writing in the dark" | C08-35-a8 (reroll) | no |
| ch10/a9 | HOLO-RECORD "Wheels that turn spacecraft" | A09-35-a9 | no (lab holo, no Avi) |
| ch10/a10 | DELETED SCENE "The falling cat" | C10-35-a10 (reroll) | no |
| ch11/a1 | FIELD NOTE "Franklin's kite, safely" | B01-55-a1 | no |
| ch11/a2 | DELETED SCENE "The shocking party" | B02-55-a2 | no |
| ch11/a3 | FIELD NOTE "Wheatstone's bridge" | C03-55-a3 (reroll) | no |
| ch11/a4 | DELETED SCENE "Internal resistance" | D04-55-a4 (reroll: meter removed) | no |
| ch11/a5 | FIELD NOTE "Doppler and starlight" | C05-55-a5 (reroll) | no |
| ch11/a6 | DELETED SCENE "The sonic boom" | C06-55-a6 (reroll) | no |
| ch11/a7 | FIELD NOTE "Leeuwenhoek's tiny lenses" | C07-55-a7 (reroll) | no |
| ch11/a8 | DELETED SCENE "The eye as a lens" | B08-55-a8 | no |
| ch11/a9 | FIELD NOTE "Helmholtz resonators" | B09-55-a9 | no |
| ch11/a10 | DELETED SCENE "Napoleon hears Chladni" | D10-55-a10 (reroll: bow on plate edge) | no |

No suit appears in any archive panel. Historical panels did not use Avi refs.

## p40 fix (bundled, requested by Alex)
- 5.5.5 Panel 8, assets/art/ch11/p40.jpg, was regenerated because it repeated Panel 7's expressions.
- Source: prompts/batch6/P40-reroll2.txt, candidate p40fix/P40-r3.jpg, downscaled to 576x576 q80.
- Vera: arms folded with her tablet, chin slightly lifted, skeptical side-glance, not smiling.
- Avi: eyes open, looking down at the damping pad he is fitting, focused.
- Chest plate blank; the monitor shows only a spectrum curve with plain tick marks.
- The Batch 5 original is kept in p40fix/p40-batch5-original.jpg. contact/batch5-5.5.5-contact.png was rebuilt with the new p40 in the Panel 8 tile; the original sheet is kept as p40fix/batch5-5.5.5-contact-original.png.
