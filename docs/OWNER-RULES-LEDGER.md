# BUILD THE SUIT: AUTHORING PACK (copy/paste handover)

> **Filed in the repo** on Fri 2026-12-11 (ET) from the owner's authoring pack (725 lines), unedited except for this filing note, the filing note in `docs/authoring/OWNER-WORKING-STYLE.md`, and the fixed stale docs it names (see STATUS.md). Paths in these guides are relative to the repo root. This file is the ledger; the guides are in `docs/authoring/`.

Project: "Build the Suit" / Physics Workshop, a static iPad-Safari game for Avram (14) built on Gamow's *The Great Physicists from Galileo to Einstein*. Live: https://albucur.github.io/physics-workshop/index.html (v18). Repo: https://github.com/albucur/physics-workshop. Written 2026-12-11 (ET) so a bot with zero knowledge can continue every part of the project in the owner's taste. Paths below are relative to the repo root; the guides will also be filed as `docs/authoring/*.md` and `docs/OWNER-RULES-LEDGER.md` when the owner approves a push.

Tags used throughout: **[OWNER]** an owner instruction or taste call (ids `tNNu` as in the ledger), **[BUILT]** what v18 does, **[REC]** the bot's recommendation (not yet approved).

**The Vera Asks (checkride) guide is not repeated here; it is already in the repo:** https://github.com/albucur/physics-workshop/blob/main/docs/VERA-ASKS-AUTHORING.md

## Table of contents
- 1. Owner rules ledger
- 2. Math pop-ups
- 3. SOURCE CODE cards
- 4. Chapter from Gamow
- 5. Geo (Gamow hologram)
- 6. Art and characters
- 7. UI and platform
- 8. Lab Archive and patch notes
- 9. Working with the owner
- 10. Gaps found by the audit
- 11. Pointer to the Vera Asks guide



---

# OWNER RULES LEDGER

Every owner instruction, preference, correction, approval and rejection that was recoverable, with status and where it is documented. A zero-knowledge bot should be able to rebuild the owner's taste from this table plus the linked guides.

**How to read:** `id` = the owner message id in the project chat (`tNNu`; `pt` ids are the same messages as cited by the parent). **Time** = when the message reached the build bot (America/New_York, ET; the owner's own send time can be a few minutes earlier). Dates are 2026-12-11 unless stated. **Status:** BUILT (in the live game or repo), PENDING (decided, not built), REJECTED, STANDING (a rule, always on), QUESTION (open). Quotes are the owner's words, lightly shortened; brand names in his words are replaced by neutral wording.

**Coverage caveat (honest):** messages **t1 to t16** (the project's first day, 2026-12-10, and early 12-11) are *not* in the chat record the audit could read; they survive only as summaries in the repo docs (HANDOVER, STYLE-FINGERPRINT, SCRIPT-PIPELINE, CHAPTER-PLANS). They are listed as `t1–t16 (summarised)` rows. t17 to t78 are recovered from the chat record. t50u is missing from the record (probably a reaction).

Guides: M = `authoring/MATH-POPUPS.md`, S = `authoring/SOURCE-CODE-CARDS.md`, C = `authoring/CHAPTER-FROM-GAMOW.md`, G = `authoring/GEO.md`, A = `authoring/ART-AND-CHARACTERS.md`, U = `authoring/UI-AND-PLATFORM.md`, L = `authoring/LAB-ARCHIVE-AND-PATCH-NOTES.md`, W = `authoring/OWNER-WORKING-STYLE.md`, V = `VERA-ASKS-AUTHORING.md`, H = `HANDOVER.md`.

## 1. Early project (summarised; ids t1–t16)

| id | Time | Instruction (paraphrase) | Status | Documented in |
|---|---|---|---|---|
| t1–t16 (summarised) | 2026-12-10 | Build a game for Avram (14) from Gamow's *The Great Physicists*: each chapter unlocks a suit part; the lab assistant is Vera; **cover ALL the book's content**, edgy and funny, not schoolish; leftovers go to the Lab Archive. | STANDING / BUILT | H §1, C §1 |
| t1–t16 | 12-10 | Art style "Holo Lab": brighter dusk lab, cyan holograms, amber accents; the first all-blue, too-dark swatch was rejected. | BUILT | A §1, STYLE-FINGERPRINT |
| t1–t16 | 12-10 | Avram has two canonical likeness refs; always pass both on lab art; historical-only sheets must not use them. | STANDING | A §3–4, H rule 4 |
| t1–t16 | 12-10 | Vera: dry, witty teen peer, never romantic, rare smile; patch notes are a core, loved format; story/toy/patch-note structure of Chapter I is the model. | STANDING | H rule 3, L §1, C §5 |
| t1–t16 | 12-10 | Suit is original red and silver; no badge or circle on the chest; avoid franchise names. | STANDING | A §2, H rule 2 |
| t1–t16 | 12-10 | Teaser video: first frame is an actual title card; Chapter I panels 3.4 s, roadmap 6 s, hold the close 2 extra seconds, music a simple loop with fade. | BUILT | A §6 |
| t1–t16 | 12-10 | Paraphrase the book, never quote at length (public repo); keep `refs/` in the repo; no credentials in files. | STANDING | H rules 1, 6, 7 |

## 2. Recovered messages (t17 to t78)

| id | Time (ET) | Instruction / reaction (paraphrase, key words quoted) | Status | Documented in |
|---|---|---|---|---|
| t17u | 12-10/11 night | Compress the teaser video **without losing resolution**, target under 50 MB "so that Messages on iPad doesn't puke it out". 👍 on the result. | BUILT / STANDING | A §6 |
| t18u | 12-10/11 | Chapter I's story, toy and patch-note structure and tone "VERY good"; toys a bit **more challenging** (the pulley ship was "too trivial, you just pull all the way to the end"). Add a **4th tab** to test **applying** the concept, "engaging not school". | BUILT | C §6–7, L §1 |
| t19u | 12-10/11 | "Field Test" works; must **not duplicate the toy**; "next level up of using the concepts"; go down this path. | BUILT | C §7 |
| t20u | 12-10/11 | Maybe fix the ship in the rebuild; **remind me when we're doing patches**. | BUILT (ship redone as 3 harbour jobs) | W §6, PATCH-LIST |
| t21u | 12-10/11 | "standby" (stop the mock-up). | n/a | – |
| t22u | 12-10/11 | He is giving a design-and-content task list to work overnight; implement tomorrow. | n/a | – |
| t23u | 03:06 | **Overnight task card:** check Vercel is connected; (1) read the whole book, full notes, decide suit vs Lab Archive, adjust the "8 systems" if needed, keep the author's tone reframed edgy, Vera's character throughout; (2) milestone saves + GitHub backups, always keep the previous run, each chapter a milestone; (3) full content scripts per chapter (scenes, narration, toys, field test, archive), **no visuals, no rebuilds**; (4) generate Chapter II, rebuild, publish; (5) intro/splash script (skippable, recycle teaser) and a copy/paste save/restore. | BUILT (8 systems → 14) | C §2, W §1, SUIT-PLAN |
| t24u | 03:06 | Keep republishing on GitHub Pages; "no idea which is better" than Vercel. | STANDING | U §1 |
| t25u | 09:43 | Yes, Vera can smile. **Each lesson in a chapter is open selection, not locked in sequence.** Toys: "we just have to see how it tests". Go build Chapter II. | BUILT | C §4–5, H rule 9 |
| t26u | 09:44 | "And intro and save code" (also build them). | BUILT | U §3–4 |
| t27u | 09:49 | Intro: "just a skip button", repeat visits start with it; **include the timestamp** in the save code; **sound on, with a mute**; **leave Avram's line out**, maybe find something better. | BUILT (intro rework #17 pending) | U §3–4 |
| t28u | 10:47 | Keep building; **save each build as a backup for rollback** (ancient ones deleted later); keep a running patch/polish list; **fix the ship toy; build Chapter III**. | BUILT | W §2, §6 |
| t29u | 10:50 | Hub: **system icons bigger, Roman numerals smaller**, same box size. | BUILT | U §2 |
| t30u/t31u | 11:39 | Asked about "RESET?" on the bot platform; only saw one dialog on that device. (Led to the rule: never suggest Reset Computer; only Update Bot's Computer.) | STANDING | W §7 |
| t32u | 11:39 | While paused, script everything for the **stretch lessons** the bot had suggested as defaults. | BUILT (7 scripted) | C §4 |
| t33u | 11:56 | "I think you expected 7 stretch lessons?" (check count). | BUILT | STRETCH-INDEX |
| t34u | 12:10 | "Stuck? I thought they were done." Create a **status file** with storage pointers, what is prepared vs built-not-validated, all questions with recommendations, open patches. | BUILT (`STATUS.md`) | W §6 |
| t35u | 12:12 | Stretch lessons **"Good as scripted"**; any too difficult later moves to a section like **suit booster / hyper features / weapons**. | BUILT (required); PENDING (Suit Boosters section) | C §4, H rule 13 |
| t36u | 12:26 | Yes, Gamow's hologram appears; edgier name than "Professor Gamow"; fix his boring-academic look. Add a password **Professor/admin mode**: free navigation + load a save code to review Avram's progress; keep it simple. | BUILT (admin); PENDING (Geo) | G §1, U §5 |
| t37u | 12:35 | "**Outstanding. All approved.**" (name **Geo**, look, kayak escape as his splash intro); script it, file under "to build". | PENDING (scripted, not built) | G, plans/GEO.md |
| t38u | 12:37 | Build the admin code and whatever else for the immediate next build. | BUILT | U §5 |
| t39u | 12:55 | The admin password "is no big secret", happy to put it in chat to test. (Handled by env value only; never printed.) | STANDING (hash only) | U §5 |
| t40u | 13:25 | On the next rebuild **redo the password** to his standard one; put it in the patch list. | BUILT (v10) | U §5 |
| t41u | 13:25 | Feature: a **handbook-style recap of the real formulae and laws**, concise, unlocked per lesson, shown after each lesson, real math symbols with notation explained; maybe toggle simplified vs real later; propose first, then build into Chapters I and II. | BUILT (SOURCE CODE) | S §1 |
| t42u | 13:25 | "All approved, build it. We might relabel 'full version' later with something more catchy." | BUILT | S §5 |
| t43u | 13:28 | When we use sin(), add its definition (above middle-school); a short ratio diagram "would be a nice touch". | BUILT | M §1, §3.1 |
| t44u | 13:52 | Is everything backed up, documented and pushed? He is trying "Update Computer". | STANDING | W §7 |
| t45u | 13:52 | Tried on iPad: no active button, just a dialog (attached screenshot). | n/a | W §7 |
| t46u | 13:53 | "Small test first" (before the big build); also answered "Yes, build Chapter III". | BUILT | W §4 |
| t47u | 13:55 | Use **all of Vera's different expressions** in the right situations so it is not monotonous (reference image attached). | STANDING | A §3 |
| t48u | 14:08 | **Fonts up one size**, too small on iPad; it will just scroll. | BUILT (+14%) | U §2 |
| t49u | 14:10 | Intro needs work (add to patch list, #17); **play only on first load/refresh**, not when navigating back to the Workshop page. | BUILT / PENDING (rework) | U §3 |
| t51u | 14:13 | "Source Code panels I meant" (the scroll rule applies to them). | BUILT | S §4 |
| t52u | 14:14 | "Only where scroll needed obviously." | BUILT | S §4, H rule 18 |
| t53u | 14:16 | A **Source Code tab** at the top of each lesson (Story/Toy/Source Code/Patch Notes); make sure navigating back works. | BUILT | S §1, U §2 |
| t54u | 14:17 | If portrait causes complications you can drop it for now. | STANDING (portrait kept) | U §1 |
| t55u | 15:18 | Put what he should test and the bot's open questions in STATUS; naming the expert mission a pun ("MacroHard"); **build Chapter IV in several milestones**, conservative with tokens, no dozens of tiny rebuilds. | BUILT; name REJECTED | W §4, C §6 |
| t56u | 15:44 | "**OVERDRIVE is good.**" Brand avoidance was future-proofing for a public release; "for now treat as **soft rule**". | BUILT | C §6, A §2 |
| t57u | 16:35 | Can the story be told without calculus? Source Code may need calculus → a **toggle between the real thing and a Lite version**; answered "Yes, but call it **LITE / DEEP CODE**" (build in Chapter V). | BUILT | S §5 |
| t58u | 16:37 | Put the **Source Code button above the Lab Archive** on the Workshop page. | BUILT | U §2 |
| t59u | 16:53 | Patch the **pop-up explanations for sin, tan, cos and ln()**; they appear in several laws and were explained only on first encounter. | BUILT (auto-attach) | M §4 |
| t60u | 16:54 | cos/tan/ln: "explanation + diagram the way we did for sine. Inverse of exponent, a graph and its property." | BUILT | M §3 |
| t61u | 17:10 | **Do not republish partial milestones**; build one at a time and save them as versions. | STANDING | C §12, W §3 |
| t62u | 17:48 | Add a pop-up for **vector** ("a number with the direction"), or follow the ln() style. | BUILT (v17) | M §3.3 |
| t63u | 18:56 | New tab **"Vera Asks"** (quiz + problem set dressed as a flight checkride): concepts and connections not memorisation; word problems in a comic-book-universe setting, think from first principles then apply; 3 tiers (recognise+apply; combine/iterate; creative construction and spotting limits/hidden assumptions); rare MC with four trap types; difficulty = Moon / Mars / Earth. | BUILT (Chapter III) | V |
| t64u | 18:56 | Yes to all suggestions except the rival; use a **lab-rookie** character (lab coat, lost, ruins Avram's work) → Fen. "Go ahead, draft Newton." | BUILT | V §10, A §3 |
| t65u | 19:18 | All suggestions; **gravity as decimals of g**; Vera gets an **examiner look** (glasses low on the nose, stern); flashes are fine, "not big on nanny-ing"; **no scratch pad**; stem always reminds him to give **units**; build the engine and Chapter III but **show the question plan per tier before content**; harder tiers combine Chapters I and II. | BUILT | V, U §1, A §3 |
| t66u | 19:33 | "No idea if Earth is too difficult, need to test it on the guinea pig itself. So let's build it this way." | BUILT (tuning open) | V |
| t67u | 20:14 | The bubble-in-the-booster question is fine; buttons above Vera's wrong answer **overlap** it (fix); label Jupiter **"cloaked"**, not hidden. | BUILT (v18) | U §2, V |
| t68u | 21:00 | "still working?!" | n/a | W §4 |
| t69u | 21:00 | **Housecleaning:** push everything up to date; handover and status current; README and Handover must hold **everything a zero-knowledge bot needs**. | BUILT | H, README |
| t70u | 21:31 | Clean up older backups: **just the previous rebuild (or one before)** is enough. | STANDING | W §2 |
| t71u | 21:31 | Asked if another bot's chat followed our build method. | n/a | W §10 |
| t72u | 21:31 | Wants a copy/paste message of **structural change requests** for the other bot: all future work done "the way we did here". | DONE (delivered in chat) | W §10 |
| t73u | 21:31 | The rules for generating Vera checkrides (all the nuances, answers with unnecessary assumptions, creativity paths for Earth difficulty) were in the handover somewhere; document them. | BUILT | V |
| t74u | 21:32 | "and send me the link to point it out." | DONE | – |
| t75u | 21:32 | "be exhaustive." | STANDING | V |
| pt76u | 21:4x | "Anything else we might have missed? The pop-up explanations instructions for higher-level math / symbols? Further down the road Gamow / Geo instructions we already covered?" | BUILT (this pack) | M, G, this file |
| t77u | 21:5x | Copy/paste file in chat for now, include the guides already identified. | THIS PACK | – |
| t78u | 21:55 | The Vera guide is already done: do not duplicate it. | THIS PACK | link below |

## 3. Standing rules that came with summaries (ids not recoverable)

| Rule | Status | Documented in |
|---|---|---|
| Never print the admin password; only its SHA-256 hash is in code. | STANDING | U §5, H rule 7 |
| Brand-free repo; suit chest is a "smooth, blank red chest plate". | STANDING | A §2 |
| Anything outside the book is marked BONUS. | STANDING | C §1, S §2 |
| Keep PATCH-LIST and STATUS current after every step; owner-test and open-question sections on top. | STANDING | W §6 |
| Calculus only in DEEP CODE; story, toys, Field Tests calculus-free. | STANDING | S §5, C §6 |
| Cards encrypted until the lesson is done. | BUILT | S §4 |
| Field Tests one level up, no MC; none in Chapter I; toys challenging. | STANDING | C §6–7 |
| Videos: title card first frame; Messages-friendly under 50 MB. | STANDING | A §6 |
| Feel free to improve on the owner's lines. | STANDING | C §1 |
| Report times in America/New_York. | STANDING | W §9 |
| Vera Asks: gravity decimals, Jupiter CLOAKED, no scratch pad, units reminder, plan approved before content, MC with four traps, examiner look, test Earth with Avram. | BUILT | V |
| Pass rules for Vera Asks (Moon 4/5, Mars 3/4, Earth 2/3, Jupiter 2/3). | QUESTION (tune after Avram flies Earth) | STATUS |

## 4. Open or pending owner items (from STATUS, for completeness)
Intro rework details (#17); "Suit Boosters" final name; Geo build (Chapter VII); replacement for Avram's cut intro line; Chapter III art reroll pass; Fen's age; Vera Asks tuning; plan questions P3, P5, P8 to P12; owner iPad tests (list in STATUS).

## 5. Pointer
The Vera Asks authoring guide is already in the repo: https://github.com/albucur/physics-workshop/blob/main/docs/VERA-ASKS-AUTHORING.md

---

# Appendix: 10. Gaps found by the audit (what was missing or only implicit before)

1. **No math pop-up guide.** The rules lived in code comments, PATCH-LIST #26/#29/#33 and one HANDOVER line. The owner's auto-attach rule (t59u) and "above middle school" taste (t43u) were not written down. Now: section 2.
2. **No SOURCE CODE card authoring guide.** The card schema was only in a code comment; LITE/DEEP rules, DEPRECATED cards, tone, the Vera "decrypted" line, scroll rules and the unlock logic were scattered. Now: section 3. Also: `docs/plans/SOURCE-CODE.md` says "generated from the data file" but **no generator exists in the repo**.
3. **Chapter-from-book method was Chapter I-era.** SCRIPT-PIPELINE predates Field Tests, stretch lessons, OVERDRIVE, the Ledger, the smile budget, the duck, chapter wraps, the script→defaults→approval pipeline and LITE/DEEP. Now: section 4.
4. **Geo had a design doc but no extension rules** (when he may appear, prompt prefix, glitch spec, build checklist). Also the brief's "location features" wording does not match anything in the project; "Geo" is the hologram. Now: section 5.
5. **Art rules were spread over three docs** (STYLE-FINGERPRINT, HANDOVER §13, the Vera guide) and the **video rules (title-card first frame, under 50 MB) existed only as standing rules**, not in the repo. The "smooth, blank red chest plate" phrase, two-sheet-type rule and contact-sheet habit are now together: section 6.
6. **UI rules were implicit**: portrait-may-be-dropped (t54u), fonts/scroll reasoning (t48u), hub tile change (t29u), Source Code above Archive (t58u), overlap precedent, "CLOAKED" label, intro rules and the do-not-touch #17, save-code timestamp, Professor Mode intent. Now: section 7.
7. **Patch-note and Lab Archive authoring** only existed as a template in SCRIPT-PIPELINE (v0.x numbering, no type list, no unlock rules). Now: section 8.
8. **Working-style rules were only in chat**: never suggest Reset Computer (only Update Bot's Computer), progress pings no more than every 10 to 20 minutes, no partial publishes (t61u), backup pruning (t70u), status-file contents (t34u). Now: section 9. `HANDOVER.md` §12 still says "Never delete older tarballs", which conflicts with the owner's later pruning rule (rule 23): fix when editing the repo.
9. **Early messages t1 to t16 are not recoverable** from the chat record; only summaries survive. The ledger flags this honestly.
10. **Brand words still appear in repo files** as ban lists: `docs/HANDOVER.md` rule 2, `docs/SCRIPT-PIPELINE.md`, `docs/STYLE-FINGERPRINT.md`, brand-check lines in `docs/plans/ch6-script.md` and `ch7-script.md`, and the word list in `tools/test_vera.py` (needed for the test). This pack uses neutral wording; the repo edits are held until the owner approves a push.
11. **Stale or open details found:** STYLE-FINGERPRINT says the Avram refs are "not in the public repo" (they now are); Suit Boosters section not built; Geo not built; the owner's t63u wording mentioned a franchise universe (recorded neutrally as "comic-book universe").
12. **Not yet documented anywhere** (needs the owner or later work): what bothers him about the intro (#17); Fen's age; final "Suit Boosters" name; Vera Asks plans for Chapters IV to VIII (covered by the Vera guide's worked example).

# 11. Pointer to the Vera Asks guide
https://github.com/albucur/physics-workshop/blob/main/docs/VERA-ASKS-AUTHORING.md

**Status of these gaps after filing (2026-12-11):** items 1 to 7 are covered by the filed guides. Item 8: `docs/HANDOVER.md` §12 now follows the pruning rule (fixed). Item 11: `docs/STYLE-FINGERPRINT.md` (and `tools/PROMPTS_V2.md`) now say the Avram refs are in `refs/` in the public repo (fixed). Items 2 (no generator for `docs/plans/SOURCE-CODE.md`), 9, 10 (brand words in ban lists; held until the owner approves) and 12 stay open; they are listed in `STATUS.md`.


# 12. Same-day additions (2026-12-11, v19)

| id | Time | Instruction (paraphrase) | Status | Documented in |
|---|---|---|---|---|
| t12u | 12-11, 10:29 PM ET | Chapter II VERA ASKS plan approved. A tad thin on concept testing / heavy on numbers: fine for now, minor balance tweaks only; test balance and difficulty on the guinea pig. Keep trig light (allowed, not prominent); keep numerical ellipse maths light. Keep later-chapter distractor cards. Swap C2E4 for the crown-alloy reserve item. C2M8: find the bug, no numeric (inverse-sine) part. Earth need not be all "build step": combining two concepts or applying iteratively for a couple of steps is valid; put this in the authoring guide. | BUILT (v19, local) / STANDING | VERA-ASKS-AUTHORING §5.3, plans/VERA-ASKS-ch2-plan.md |
| t13u | 12-11 | Hold the build until the owner's patches arrive. | DONE | — |
| t14u | 12-11 | (1) Professor Mode can skip checkride questions via a button in the Professor Mode top ribbon (not the panel). (2) On the chapter page START CHECKRIDE covered the planets: fix. (3) Checkride intro: introduce Fen with his whole spiel; explain pass rules (altitude, as the run animation uses), fuel and hints. (4) Stem: add good habits (show work on scratch paper, step by step, verify before submitting). (5) Vera/Fen art too small beside the text: pop it to its drawn size on tap / hover / click. | BUILT (v19, local) | VERA-ASKS-AUTHORING §14a |

# 13. Same-day additions (2026-12-12, v20)

Ids below are the owner's turn numbers in the 2026-12-11/12 night session (they restart per session, so they overlap older ids above).

| id | Time | Instruction (paraphrase) | Status | Documented in |
|---|---|---|---|---|
| t15u | 12-12 | **Standing:** if all tests pass, publish, while keeping the previous version as a backup (keep 1–2 backup branches). | STANDING | W §2, STATUS |
| t16u | 12-12 | **Standing:** on a clean publish, don't report backup branches, commit SHAs or archive hashes; report them only if something deviated from the approved flow. **Standing:** in VERA ASKS, do not dumb down the target levels; explicitly flag any question needing heavier mid-high-school maths (logs, quadratics, trig, multi-step algebra), ask when in doubt. | STANDING | V, VERA-ASKS-ch4-plan |
| t17u | 12-12 | Ch IV plan: keep all 30 items (may add more, never trim); powers of 2, 3, 4 are fine (7th-grade level); give C4R5's non-square root in the stem; buoyancy in air is fine ("remember, gases are fluids too"); rename the Ch V card id `lines` → `fieldlines`; clean up stale banners. Concern noted: Ch IV's underlying thermodynamics may be heavy for end of middle school; build the checkride from the story/expositions already made; Moon (and part of Earth) = basic problem-solving workout, Jupiter = analytical like Ch II. | BUILT (v20) | VERA-ASKS-ch4-plan, chapters/ch4/vera-data.js |
| t18u | 12-12 | Bug: a Law card opened from VERA ASKS closed to the Source Code page → must return to the checkride. Briefing: "Good pilots follow checklists:" and "Good pilots ignore distractions…". Small art + one punchy line for every character/setting. Professor Mode **SHOW ANSWER** on the ribbon reusing the answer box. | BUILT (v20) | CHANGES v20 |
| t19u | 12-12 | SHOW ANSWER must never strand you: clean BACK TO QUESTION / NEXT QUESTION. Jupiter gets its own ending (no "next planet is heavier"). Rename **Port → Spaceport Ferrum everywhere**; crew/universe art strip (visual seasoning, not full screen). Gravity-sets-difficulty rocketry pun for the general user. | BUILT (v20) | CHANGES v20 |
| t20u | 12-12 | Patches as Milestone 1, Ch IV VERA ASKS as Milestone 2, publish after both check out. | BUILT (v20) | STATUS |
| t21u | 12-12 | The gravity pun goes at the **top of Vera's intro** ("Pick a planet. Beat its gravity" or such). | BUILT (v20) | vera-asks.js punLine |
| t22u–t23u | 12-12 | Chapter-page VERA ASKS tile: drop "no timer" and the units line; say **"Think from first principles."** | BUILT (v20) | vera-tile.js |

## v21 (2026-12-12 ET)
- **t25u** "Delete Standing Order at top of each Q, we show it on the checkride rules page, is enough, clutters the screen." Done: the per-question STANDING ORDER banner is gone from every question screen (engine renderRun); the Pilot's Checklist stays on the Pre-Flight Briefing and the intro stem stays on the checkride home page. Suites assert the banner is absent on questions and the checklist present on the briefing.
- **t25u** Chapter V plan approved "go with your recos" (P = V·I and I²R as BONUS derivations, ratio-only T ∝ √(LC), C5R5 ~900,000× follow-up and C5J6 3×10¹⁰ kept). Jupiter anchors the difficulty spectrum.
- **t25u** 90-card deck: dumped in as-is to evaluate scroll speed; if cumbersome, next step is per-subject jump buttons or a two-level (chapter → laws) picker. Not built yet; waiting on the owner's look.

## v22 (2026-12-12 ET)
- **Owner rule (12-12):** never write the old outside-the-book long label in UI or copy; "BONUS:" alone is the owner's internal cue for material outside Gamow's book. Done everywhere in v22.
- **Owner rule (12-12):** in VERA ASKS plans and questions, don't lower target difficulty; flag any item needing heavier mid-high-school math (logs, quadratics, trig, multi-step algebra) and ask when in doubt.
- **t30u-t33u** Overnight plan: patch rebuild first (v22), then chapter by chapter in milestones incl. each chapter's checkride; grade 9-10 checkrides for VI-VIII rebalance toward conceptual, with clean numericals. No publish at each step; progressive store backups kept.

## v26 (2026-12-12 ET)
- **t67u** Work the final teaser into the app's intro; whatever else is in the app is good as it is; build, publish, usual workflow. Implemented: teaser replaces the gate's ENGAGE intro, seen/skipped is remembered, hub has WATCH INTRO.
