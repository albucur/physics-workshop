# CHAPTER FROM GAMOW: turning a chapter of the book into a finished chapter (authoring guide)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack, content unchanged except this note. Index: [`docs/OWNER-RULES-LEDGER.md`](../OWNER-RULES-LEDGER.md) · checkrides: [`docs/VERA-ASKS-AUTHORING.md`](../VERA-ASKS-AUTHORING.md).

**Audience:** a bot with zero knowledge. This is the end-to-end recipe for one chapter, in the owner's taste. It complements `docs/SCRIPT-PIPELINE.md` (Chapter I era method) and the finished scripts `docs/plans/ch2-script.md` to `ch8-script.md` (the best examples: copy their structure exactly). Where this guide and SCRIPT-PIPELINE disagree, this guide wins.

Tags: **[OWNER]** owner instruction (ids, times: `docs/OWNER-RULES-LEDGER.md`), **[BUILT]** done in Chapters I to V, **[REC]** my recommendation.

---

## 1. The ground rules [OWNER]

1. **Cover ALL the book's content** (physics ideas, history, biographies) in an **edgy, funny, memorable, never schoolish** voice. Keep Gamow's own wit, reframed (t23u: "Go with the author's tone/wit etc but feel free to reframe in our edgy, engaging, memorable etc style"). Anything that does not fit a suit part goes to the **Lab Archive**.
2. **Paraphrase the book. Never quote at length** (the repo is public; no pasted passages, not even letters or diary entries: summarise them). Notes and scripts are in our own words.
3. **Anything outside the book is marked `BONUS, NOT IN THE BOOK`** in the script, the UI and the archive (values: `BONUS DATA`). Keep it fact-checked.
4. **Do not forget Vera's character throughout** (t23u). Vera is a teen peer, dry, witty, never romantic or sexualised, smiles rarely, uses her full range of expressions. Avram has swagger and self-deprecation; analogies from drums, volleyball and games. The lab console ("n") is short and a little ironic.
5. **The owner feels free to be improved on** ("always feel free to improve on his lines"): sharpen jokes and names, but keep the intent.
6. **Brands are a soft rule:** no franchise or product names or look-alikes in text or art (HANDOVER rule 2); the suit chest is a smooth blank red plate.
7. **Usage-conscious owner:** one chapter at a time, one milestone at a time, no needless rebuilds (t55u: "conservatively tasking out what takes most tokens; but don't want to make dozens of useless little rebuilds").

## 2. The pipeline: script first, approval, then build [OWNER t23u, t25u, t55u, BUILT]

The owner's working order (his task card t23u, 2026-12-11 3:06 AM ET and later messages):
1. **Read the book chapter by chapter; take full paraphrased notes** (`docs/source-notes/chN-gamow-notes.md`, on the `book-notes` branch). Each chapter is a milestone: **push the notes before reading the next**. Decide per topic: suit part or LAB ARCHIVE; you may **adjust the system list** if the outline missed a topic that deserves a full lesson (that is how 8 systems became 14).
2. **Write the full content script per chapter** (scenes, narration, toys, Field Tests, source-code cards, patch notes, archive records, image prompts, build prompt): **no images, no app changes**; write it so the build needs no more writing. Back up after each sub-file. Output: `docs/plans/chN-script.md`.
3. **Owner approval of questions:** every script ends with `## 9. OPEN QUESTIONS (defaults used)`; each has a recommended default. Build with the defaults unless the owner changes one; record decisions in `STATUS.md` ("Decided").
4. **Build** the chapter as milestones (lessons 1 to 3, then the rest, art in sheets, tests) and **save each milestone as a numbered version**; **publish only when the chapter is complete** [OWNER t61u: "No need to republish partial milestones I just want you to build them one at a time and save them as versions"].
5. **Wrap** (section 9), docs, iPad test rows, publish with a backup branch.
Sub-file decisions are kept in the script's `## 0. CHAPTER-WIDE DECISIONS` table "(edit here, not in the files)" so they are easy to change.

## 3. Step A: reading notes
Format (from `docs/source-notes/ch1-gamow-notes.md`): header line (chapter, locations read, "paraphrase only"), numbered items, one per topic: who/what/when, the key idea, anecdotes and jokes in short paraphrase, concrete numbers (dates, ratios, tables), figures, and a last line on Gamow's tone. About 10 to 12 items for a big chapter. Mark doubtful facts "(check)" and **check the physics yourself** (the owner warned formula numbers in notes may be off, t-brief for Chapter VI). The book is on the owner's Kindle account; Amazon blocks automated password entry, so the owner must sign in by hand (never store credentials; see SCRIPT-PIPELINE A).

## 4. Step B: the chapter plan
- **Systems and sub-lessons.** Group topics into lessons ("holo-files") of about 5 to 8 minutes of story, each with a **story spine of 6 to 12 panels** (about 40 words per panel; 300 to 400 words of story per file at the Chapter I scale, larger later), **one toy**, a Field Test, SOURCE CODE cards, patch notes and archive records. `docs/plans/SUIT-PLAN.md` holds the 14 systems and 43 sub-lessons.
- **Each lesson ends with a suit part going ONLINE** with a funny line (part card text: online and offline versions).
- **Lessons open in any order inside an open chapter** [OWNER t25u: "Each lesson within a chapter should be open selection, not locked for the sequence"]. Never write a lesson that needs another lesson's toy result; callbacks are fine (they are flavour), prerequisites are not.
- **STRETCH lessons.** The owner approved stretch lessons ("Good as scripted", t35u): harder, optional-feeling extras (7 exist: III.4, III.6, VI.4, VII.2, VII.7, VIII.3, VIII.4). **They remain required for chapter completion** (`REQ`). If a lesson proves too hard in playtesting it moves to the planned optional section **"Suit Boosters"** (working name; alternatives Hyper Features; avoid "Weapons") [OWNER t35u: "if something is too difficult we're going to move it into a section called something along the lines of suit booster / hyper features / weapons"]. Not built yet.
- **Chapter-wide decisions table** (copy the Chapter V one): systems, STRETCH, patch numbering, Field Test rule, Vera's smile, the Ledger state, the duck, running threads, hand-off to the next chapter, the **file map** (`chapters/chN/f1..fK/ index.html fK.css fK.js story.js toys.js field.js`; `assets/art/chN/p1..pM.jpg`, archive `a1..`; `tools/sheets/chN-*`, `tools/PROMPTS_CHN.md`) and the storage keys (`ch["N"].subs[k]`, `.toy[k]`, `.ft[k]` 0–3 best stars, `.ex[k]` OVERDRIVE).

## 5. Step C: the story (STORY tab) [BUILT format]

```js
window.CH5_F1_STORY=[
 {img:'../../../assets/art/ch5/p1.jpg', alt:'<one sentence of the picture, who is in it>', lines:[
   ['n','LAB STATUS: SUIT REBOOTING. CAUSE: AVRAM.'],
   ['a','OW. It bit me.'],
   ['v','You shuffled across a rug in socks and handed the suit a spark.']]},
 ...]
```
Speakers: `n` lab console / narrator, `a` Avram, `v` Vera, `g` Geo (see GEO.md). 2 to 4 short lines per panel.
- **Frame story:** lab scenes (Avram, Vera, suit) alternate with historical scenes. A hologram "opens" and the history plays; then back to the lab for banter and the toy. Lab panels: both Avram refs; historical panels: historical sheets only (ART guide).
- **Hook and payoff:** panel 1 states the problem the suit/lab has ("Your suit has no ears."); the last panel pays it off (part online, Vera's tell or rare smile).
- **Joke budget:** at most one joke per panel, at most two in a row, and every joke carries a fact or a feeling. Keep the book's own jokes (paraphrased). **Never invent false history to be funny;** a joke must be obviously a joke. Historical figures are expressive and human, never statues.
- **Accuracy:** each caption fact traces to the notes; dates and numbers copied carefully; uncertain items kept out of captions or hedged ("about").
- **Teen-safety:** deaths and battles without gore or weapons drawn at people; no mob scenes; dangerous experiments carry an explicit "never try this" (Franklin's kite); no Hypatia violence; no nudity (Archimedes' run is bare shoulders behind a barrel lid).
- **Callbacks** are written deliberately: setups planted in one chapter, payoffs later (precession in III closes the Chapter I wobble case; the radio delay and the Mercury cold case in V pay off in VI). Keep a list in section 8 of the script.
- **Voice reference:** `docs/STYLE-FINGERPRINT.md` (voice and art), Vera lines throughout the chapter scripts. Vera's arc is in `SUIT-PLAN.md` section 4: from always-right gatekeeper to "I don't know"; first personal line in V.4; first "...Huh." in VI; the one full smile in the last panel of VIII.

### 5.1 Running continuity (track these in the script's section 0 and section 8)
- **Vera's smile budget** [OWNER t25u "yes we can make Vera smile"]: Chapter I a rare half-smile per file; afterwards about **one file in three, always on a chapter's last file**; otherwise a **tell** (eyebrow drop, looks away, pushes the tablet over). One full smile in the whole book (final panel). Running count is in each script (5 smiles in 20 files after Chapter V).
- **The Ledger** (Wrong-Counter on Vera's tablet): Avram's wrong calls climb; Vera's stays 0 until her first entry in Chapter VI; patch notes may print the total. A separate "Avram effect" log in VII.
- **The duck:** once per chapter (sometimes a rare appearance, e.g. only once in V), a callback to Marcellus's ship.
- **Stamps:** LEGEND / CONFIRMED / UNSURE for myths; CASE CLOSED / OPEN for cold cases (type `OPEN CASE` archive records).
- **Avram's refrain** ("The first prototype only exploded a little") once per chapter at most.
- **Overreach thread** (V): a running joke about theories that over-reached.

## 6. Step D: toys (TOY tab) [OWNER]
- **Toys must be challenging** [OWNER t18u: "perhaps a bit more challenging, for instance pulling the ship was too trivial, you just pull all way to the end"; t28u "fix the ship toy"; rule 10]. SUIT-PLAN toy rule: (1) a real **goal the player can fail**, (2) a **constraint** (budget, limit, noise, time or shots), (3) one **hidden or derived quantity** to work out, (4) a **par score** for stars, (5) a **failure that teaches**, never a game over. Explore mode may exist, but the lock-in challenge is the game. Several missions per toy (M1, M2, M3), escalating.
- **Calculus-free** [OWNER t57u]: use sliders, taps, drags, measuring and simple ratios.
- **Controls are touch-first:** 46 px targets, pointer events, `touch-action:none` on drag areas, no text selection or iOS callouts on hold controls, taps preferred over drag-and-drop where reliability matters (IV.3, IV.5, V.1 use tap), sound only after a first tap with a visual twin, no flashing above 3 Hz.
- **Spec template per toy** (in the script): name and root id; idea taught; physics (the formula with hidden constants and noise); missions with exact pass tolerances; stars rule; on-screen text strings; Vera lines per event (start, miss, win); difficulty knobs (easier/harder); SVG layout size; test hook `window.PW_X={...}`; the **Drummer's tie-in** (a one-line drum, volleyball or gaming analogy, labelled BONUS when outside the book).
- **Win sets `ch[N].subs[k]`** (via `PW_STORE.sub`) and stars via `PW_STORE.best(n,'toy',k,stars)`.
- **Optional OVERDRIVE missions** [OWNER t56u "overdrive is good"; `PW_EXPERT_LABEL`]: a harder optional mission, labelled `OVERDRIVE · OPTIONAL · BONUS, NOT IN THE BOOK`, saved to `ch[N].ex[k]`, never required. The owner first floated a pun name ("MacroHard", t55u); **rejected** in favour of OVERDRIVE.
- **Judge by playtesting** [OWNER t25u: "any toy we just have to see how it tests"]. Put tuning risks in STATUS open questions; the owner relays Avram's feedback.
- Keep each toy to ≤ 250 lines of JS, offline, no libraries.

## 7. Step E: Field Tests (FIELD TEST tab) [OWNER]
Owner words: t18u (2026-12-10/11): "I'd like to add a Quiz 4th tab/section, but I'm thinking to test APPLYING the concept instead of testing the concept - and again has to be engaging not school." t19u: "I think Field Test works, we just don't want to duplicate the toy; basically should be next level up of using the concepts."
Rules:
- **One level up from the toy**, in a **new setting**, less hand-holding, a messier number or two ideas combined. **Never duplicates the toy.**
- **Not school-like. No multiple choice, ever** (dials, drags, placements, builds, plans, "run it and see", typed numbers). (The seven stretch lessons had five MC Field Tests; the owner-era audit rebuilt them as numeric.) *Vera Asks has its own rule (rare MC with four traps); that is a different tab.*
- **Chapter I has none** (and the tab is absent there); Chapters II onward have one per lesson.
- About **3 to 5 minutes**, scored **0 to 3 stars**, **optional for completion but needed for 3 stars** (default P5; STATUS lists it as pending owner confirmation).
- **Rotate formats** so it never feels like one quiz: DEBUG, BUDGET BUILD, FORECAST, CASE FILE, TRIAGE, AUDIT (definitions in SUIT-PLAN section 0).
- Script block: scenario in italics, "One level up" sentence (what changed from the toy), physics with the exact numbers, inputs, stars rule, text strings, Vera lines. Check numbers in code (the stretch audit found wrong numbers in III.6: always recompute).

## 8. Step F: patch notes (PATCH NOTES tab), archive and part cards
See `docs/authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md` (the owner loves patch notes; format, numbering `vN.x`, tags, archive record types).

## 9. Step G: art and prompts
See `docs/authoring/ART-AND-CHARACTERS.md`. In the script, list the image sheets (H0 model sheets, lab sheets L1.., historical sheets H1..) and the exact prompts, so the build only copies them to the image tool. About 45 to 67 images per chapter; 2×2 sheets; expect to use about 8 of 12 quadrants.

## 10. Step H: the chapter-level build prompt (copy ch5-script section 6)
1. `chapters.js` row (`n, roman, part, people, status:'open', icon, zone, subs`); new hub icon and zone if needed (`zone` options: head, armL, armR, boots, back, wrist, helmet, spine); hub label short.
2. `store.js` `REQ[n]=[...]`; re-run earlier chapters' completion checks.
3. `chapters/chN/index.html` picker (copy the previous one): title, system badges, `SUBS` with hook text (a question to tempt the click), cover image.
4. Archive: add records to `archive/records.js`; replace placeholder rows in `archive/index.html`.
5. `sw.js`: add every new file to `PRE`; bump `CACHE` (`pw-vNN`) and `PW_BUILD` together at release.
6. SOURCE CODE cards (SOURCE-CODE-CARDS.md) and math tools (MATH-POPUPS.md).
7. Tests: hooks for each toy and Field Test; assert `chapterDone(N)` after all lessons; save-string round trip with `ch["N"]`; run the full regression at 1366×1024, 1024×768, 768×1024.
8. **iPad full-chapter test list (T1 to T10):** hub tile; four/five tabs and hash restore; no page scroll or zoom during drags; portrait and landscape; sounds only after a tap with visual twins; no flashing; finish all lessons then the chapter COMPLETE box and hub zone lit; archive rows; offline reload of every page; save string round trip.
9. One commit per lesson plus one for the shell (when a bot may push).

## 11. The chapter wrap [BUILT]
- The **last lesson's page shows a "Chapter N COMPLETE" box** (`#chapter-done`) once `chapterDone(N)` is true; the hub's zone lights; the segment bar counts it; the archive records tied to chapter completion open.
- **Hand-off line** to the next chapter (a setup planted in the finale: V.5 ends on a "late" radio message).
- **VERA ASKS** (the checkride tab) so far exists only for Chapter III; see `docs/VERA-ASKS-AUTHORING.md` for the tier plan for each later chapter. Clearing Earth stamps the part **FLIGHT CERTIFIED**.

## 12. Milestone and publish rhythm [OWNER]
- Milestones per chapter: e.g. M1 = shell, art, lessons 1 to 3; M2 = the rest; M3 = wrap. **Save each as a numbered version** (tarball with sha256, optionally a `milestone/vNN` branch), **publish live only when the chapter or feature is complete**.
- Report after each milestone, but **no progress ping more often than about every 10 to 20 minutes** unless something new happened (owner is usage-conscious; see `docs/authoring/OWNER-WORKING-STYLE.md`).
- Before each publish: `backup/main-<sha>`; keep only the previous one or two backups [OWNER t70u].
- Update STATUS ("★ OWNER: PLEASE TEST ON iPAD", "★ OPEN QUESTIONS"), PATCH-LIST, CHANGES.

## 13. Checklist for a finished chapter
- [ ] Notes paraphrased and pushed; script written with all sections 0 to 9; open questions with defaults.
- [ ] Every lesson: story (hook and payoff), challenging toy, Field Test (one level up, no MC), SOURCE CODE cards (LITE calculus-free; DEEP form if real), patch notes (continuous numbering, part card), archive records.
- [ ] BONUS items marked everywhere; brand-free; paraphrased; teen-safe; Vera/Avram voice; one duck; Ledger and smile budget tracked.
- [ ] Lessons open in any order; stretch lessons counted in `REQ`.
- [ ] Hub, picker, `sw.js`, `REQ`, save-string round trip, tests green at 3 sizes, screenshots looked at.
- [ ] Docs and owner test rows updated; numbered save; publish only when complete.
