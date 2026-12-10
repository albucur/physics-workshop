# SCRIPT PIPELINE: from the book to finished holo-files

A repeatable method to turn one chapter of Gamow's *The Great Physicists* into playable sub-files. Worked example at the end: Chapter I (done through I.1). Follow it in order; each step names its output file so work is resumable by any bot.

Goal restated: cover **ALL** the book's content (core physics ideas, history, biographies), in an **edgy, funny, teen-grabbing** voice that is not schoolish. Stay close to the book's facts and jokes, but paraphrase and sharpen. Stuff that doesn't map to a suit part goes to the **Lab Archive**. **Patch notes are a core recurring format** (the owner loves them).

## A. Get the source text (needs the owner)
1. The book is on the owner's Kindle account. Use **Kindle Cloud Reader (https://read.amazon.com)** in a browser.
2. Amazon **blocked automated password entry** last time (it accepted the email and silently ignored the saved password). So: ask the owner to sign in **by hand** (hand over the browser/screen), then a browser agent reads **page by page** (scroll/next page; Kindle locations are shown at the bottom). Do not try to bypass or re-enter the password.
3. Write **paraphrased reading notes**, never pasted text (public repo, copyright), to `docs/source-notes/chN-gamow-notes.md` in the format of `ch1-gamow-notes.md`: header line (chapter, locations read, "paraphrase only"), then numbered items, one per topic: who/what/when, the key idea, the anecdotes and jokes in short paraphrase, concrete numbers (dates, ratios, tables), figures (I-1...), and a last line on Gamow's tone. About 10 to 12 numbered items for a big chapter.
4. Output: `docs/source-notes/chN-gamow-notes.md`. If no Kindle access, plan from `SOURCE-OUTLINE.md` and mark everything "verify against the book".

## B. Notes to beat sheet (the coverage map)
1. Read the notes. Split the chapter into **sub-files** of roughly 5 to 8 minutes each, grouped by theme (e.g. 2 to 4 per chapter). Give each a punchy title and a one-line Vera teaser.
2. For each sub-file decide: **suit part** (it unlocks/contributes to the chapter's part) or **Lab Archive** (rivalry file, deleted scene, holo-record). Not everything fits the suit; that is fine.
3. Create the **coverage checklist** in `docs/CHAPTER-PLANS.md` under the chapter: every core idea, person, anecdote, number from the notes gets a line with a target ("I.1 story p4", "I.3 toy", "Archive: Hypatia"). Nothing from the notes may be unassigned. Tick lines as built (`[x]`).
4. Each sub-file gets a **hook** (a problem the suit/lab has), a **story spine** (6 to 10 panels), **one toy**, and **patch notes**.
Output: updated CHAPTER-PLANS.md (beat sheet + checklist).

## C. Beat sheet to script (captions and dialogue)
Per panel, write 2 to 4 short lines in `chapters/chN/fK/story.js` (`lines:[['n'|'a'|'v', text]]`; n = narrator/lab console, a = Avram, v = Vera). Rules:
- **Frame story:** lab scenes (Avram + Vera + suit) alternate with historical scenes. A book hologram "opens" and the history plays; then back to the lab for banter and the toy.
- **Voice:** Vera = dry, deadpan, competent, roasts Avram, secretly proud. Avram = swagger + self-deprecation + drummer/volleyball/gamer analogies. Narrator = lab console, short, a little ironic. (Samples in HANDOVER "Cast and voice guide".)
- **Joke budget:** at most 1 joke per panel, at most 2 in a row, and every joke must carry a fact or a feeling (no filler). Keep the book's own jokes (paraphrased) wherever they exist. Never invent false history to be funny; a joke must be obviously a joke.
- **Length:** 40 words per panel, 300 to 400 words per sub-file for the story.
- **Accuracy lines:** a fact in a caption must trace to the notes; dates and numbers copied carefully. Mark uncertain items in the notes with "(check)" and keep them out of captions.
- **Hook and payoff:** panel 1 states the problem, the last panel flips Vera to a rare smile.
- **Never:** quote the book at length; use brand names; mention Iron Man/Stark/Marvel/Pepper/Jarvis; be preachy; sexualise Vera.
Output: `story.js` with 8 to 10 panels (art file names filled in step F).

## D. One toy per sub-file (spec template)
Copy this block into CHAPTER-PLANS.md for each toy:
```
TOY: <name>            Sub-file: <chN.K>      Idea taught: <one sentence>
Controls: <what the finger does: drag / slide / tap>   (touch-first; 46 px targets; pointer events; touch-action:none)
Feedback: <what changes live: sound, numbers, picture>
Win state: <"lock it in" challenge: 1 to 3 missions, a tolerance, stars>   Sets: PW_STORE.set(N,{built:true,stars})
Fail state: <friendly hint, never a game over>
Data: <numbers from the notes>        Asset needs: <none (SVG/canvas) | art>
Tie-in line: <drum / volleyball / gaming analogy>   Test hook: window.PW_TOY = {...}
Size: <= 250 lines of JS, no libraries, offline
```
Reuse patterns in `chapters/ch1/f1/toy.js` (WebAudio, SVG board, challenge missions) and `chapters/ch1/lever.js` (small SVG toy).

## E. Patch-notes template (core format; keep it consistent)
One block per person/idea, versioned by chapter (chapter I = v0.x, II = v2.x? Use: I v0.x, II v2.x, III v3.x, ... so Galileo's "v2.0" joke works; keep sub-versions for sub-files).
```
vX.Y — PERSON (date)
  NEW FEATURE   what they added, as a product feature.
  THE NUMBERS   key numbers/laws.
  DEPRECATED / KNOWN BUGS   what turned out wrong. 
  KEPT / FIX    what survived.
  SIDE EFFECT   unintended consequences (history, fame, feuds).
  STATUS / NEXT who patches it later.
  (optional) <i>(Vera: "...")</i> or <i>(Avram: "...")</i> one-liner.
```
Tag classes in CSS: `.new .fix .dep .note`. Always end the sub-file's notes with the **suit part card** ("ACOUSTIC SENSORS Mk I: ONLINE") and a NEXT line.

## F. Art (see `docs/STYLE-FINGERPRINT.md`)
1. List the panels: for each, one sentence of picture + who is in it. Mark **lab panels** (Avram/Vera/suit) vs **historical panels**.
2. Make **two kinds of sheets**: lab sheets (pass the 2 Avram canonicals + swatch + Vera sheet + Avram sheet) and **historical-only sheets** (pass ONLY a historical style ref; add "NO modern people, NO blue hair, NO hoodies"). Never mix them (leakage).
3. 4:3, 2x2 per call; prompts built from the base style block; exact text to `tools/PROMPTS_V2.md`.
4. Crop (`tools/crop_sheet.py ... --w 576`), look at every panel, reject faulty ones (move to `tools/sheets/rejected/` with a reason), regenerate only the missing quadrants in a new sheet.
5. QA checklist per panel: face matches canonical (Avram); Vera deadpan not smiling (except the final panel); no text anywhere; no chest badge on the suit; history accurate (clothes, setting); focal action clear at 300 px.
Output: `assets/art/chN/pK.jpg`, sheets in `tools/sheets/`.

## G. Build, test, deploy
1. Copy the nearest existing sub-file folder (`chapters/ch1/f1/`) to `chapters/chN/fK/`; edit the page text, `story.js`, `toy.js`, patch notes. Create `chapters/chN/index.html` (picker) by copying `chapters/ch1/index.html`.
2. Register the chapter: `assets/js/chapters.js` `status:'open'`. Add new files to `sw.js` `PRE` and bump `CACHE`.
3. Update `tools/test_headless.py` (add the new pages and asserts), run it, **open the screenshots and look**.
4. `git add -A && git commit && git push`; wait ~1 minute; check the live URL; send the owner a couple of screenshots.
5. Update `docs/HANDOVER.md` status + decisions log, tick the coverage checklist.

## Worked example: Chapter I, end to end
**A. Source.** The owner signed in to Kindle by hand; notes for locations 64 to 441 were written to `docs/source-notes/ch1-gamow-notes.md` (12 numbered items: opening legends, Pythagoras' strings, Democritus, Aristotle, Archimedes' lever and pulleys, the crown, military consultant and death, Alexandria with Hipparchus, Heron, Ptolemy's optics, Hypatia).
**B. Beat sheet.** Items grouped into 4 sub-files: I.1 Strings & Atoms (items 1 to 3), I.2 The Old Rulebook & the Lever (items 4 and 5), I.3 Eureka! & the War Machines (items 6 and 7), I.4 Alexandria Mirror Lab (item 8). Suit mapping: I.1 = Acoustic Sensors (the part comes online when I.1's toy is done); I.2 to I.4 add modules (servos, flotation rig, optics visor) and archive items (Eratosthenes, Hipparchus' wobble, Hypatia go to the Lab Archive). Coverage checklist is in CHAPTER-PLANS.md.
**C. Script (I.1).** Hook: "Your suit has no ears." Nine panels: (1) lab opener (Vera roasts the suit), (2) Magnes' staff, (3) amber on wool, (4) Pythagoras' string, (5) the ratios as double-time (Avram) plus the pleasant/ugly ratios joke (Vera), (6) planets on a lyre as the first "pathological" theory, (7) Democritus and the uncuttable, (8) the four atoms, "gold = more fire atoms", the F-grade joke, 22 centuries to Dalton, (9) sensor online, Vera's rare smile. Each panel has a book fact and at most one joke. See `chapters/ch1/f1/story.js`.
**D. Toy (I.1).** The monochord: drag the bridge; ratios snap at 2:1, 3:2, 4:3; challenge = three "lock it in" missions with no labels. (`toy.js`, spec fields: control = drag, win = 3 missions within 1.5% of string length, stars by accuracy, tie-in = drum/tom tuning.)
**E. Patch notes (I.1).** v0.0 legends, v0.1 Pythagoras, v0.1.1 planets-on-a-lyre rollback, v0.2 Democritus (four atoms deprecated, "few building blocks" kept, waiting for Dalton), v0.3 suit part.
**F. Art (I.1).** Lab sheet A and B (Avram + Vera + suit), historical sheet C (shepherd, amber, Democritus). Two lab quadrants were rejected, one historical quadrant leaked Avram's face (lesson written into the style guide). 9 panels cropped to 576 px.
**G. Build/test/deploy.** `chapters/ch1/index.html` = picker (I.1 playable; I.2 to I.4 "coming next" via `preview.html?f=N`, with the finished lever toy as a sneak peek in I.2); I.1 = `chapters/ch1/f1/`. Headless test passes at 1024x768 and 768x1024; pushed to GitHub Pages.
**Next in this example:** build I.2 (lever and pulley toy, Aristotle and Archimedes script), I.3 (crown test toy), I.4 (refraction toy), then Chapter II.
