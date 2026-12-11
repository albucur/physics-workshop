# STATUS: Build the Suit (Physics Workshop)

Kept by the bot and updated after every step. Last updated: Fri 2026-12-11, 3:01 PM ET.
Repo: `albucur/physics-workshop`. Store root: `/cursor/stores/store-0832725b-2bd6-43a9-94af-bfa3304a39d0/backups/` (short: **store:**).

| Where | Meaning |
|---|---|
| GitHub | branch + path, with the commit that last touched it |
| store | copy in the persistent store (survives box updates) |
| box | working copy on the bot's computer (lost if the computer is updated) |

## 1. Live now

**https://albucur.github.io/physics-workshop/index.html**, `main` = **`6860a4b`** (**build v13** is live: Chapter III complete, III.5 and III.6, plus the same-page `#field` link fix). **v12** was live at `796c4f2` (site) / `fb0a737` (status tip, `backup/main-fb0a737`). **v11** was live at `924ae1f` (site) / `383701d` (status tip, `backup/main-383701d`).

| In the live site | GitHub |
|---|---|
| Chapter I (I.1–I.4), including the new pulley-ship toy in I.2 (3 escalating jobs) | `main` `chapters/ch1/` |
| Chapter II (II.1–II.4), built in `7991869` | `main` `chapters/ch2/` |
| Intro splash (plays every visit, Skip, sound on with mute) | `main` `assets/js/intro.js`, `assets/art/intro/` |
| Save / restore code (PWS1, carries a timestamp) | `main` `assets/js/save.js`, `savepanel.js`, `store.js` |
| Hub tiles (big system icon, small Roman numeral) | `main` `index.html` |
| Professor Mode (admin, build v9) | `main` `assets/js/admin.js`, `admin/` |
| PATCH-LIST.md (13 open items, 2 done) | `main` `PATCH-LIST.md` · store: `build-ch3/PATCH-LIST.md` · box: `/workspace/build-ch3/site/PATCH-LIST.md` |
| Build archive of the live build | store: `build-ch3/site-final.tar.gz` (sha256 `a21251ad…5aac81`) · box: `/workspace/build-ch3/` |

**Backup branches** (the owner keeps every build until he says to prune):

| Branch | Commit | What it is |
|---|---|---|
| `backup/main-50e9af5` | `50e9af5` | the site before Chapter II |
| `backup/main-7991869` | `7991869` | Chapter II, intro and save code, before the pulley fix |
| `backup/main-188b816` | `188b816` | STATUS.md tracker, after the pulley fix and before Professor Mode |
| `backup/main-88cfd10` | `88cfd10` | Professor Mode (build v9), before SOURCE CODE |
| `backup/main-6e8d25b` | `6e8d25b` | SOURCE CODE vault (build v10), before Chapter III.1 |
| `backup/main-383701d` | `383701d` | Chapter III.1 (build v11), before III.2–III.4 |
| `backup/main-fb0a737` | `fb0a737` | Chapter III.2–III.4 (build v12), before III.5–III.6 |
| `book-notes` | `e782ee5` | notes and scripts (not the site); latest: stretch lesson audit |

## 2. Built but not yet checked by the owner

All of these are in the live site, tested only by the bot (headless and desktop). None has been tried on a real iPad.

| Item | What to test, especially on a real iPad |
|---|---|
| Chapter II (II.1–II.4, toys, Field Tests, archive) | All four files open and finish; toys respond to touch; the II.4 moons toy is hard but fair; images look right; chapter-done banner. Note patch #1: toys use sliders and taps instead of drag-and-dial. |
| Intro | Sound starts on the first tap anywhere; Skip works; mute toggle works and is remembered; plays every visit; the first frame shows the title card. |
| Save and restore | COPY SAVE CODE, paste it on another browser, SHARE…; iPad Safari clipboard permission prompts; a code from an older build still loads; progress survives a reload. |
| Pulley-ship jobs (I.2) | Is Job 3 (one coil, two ships, only 4 then 8 strands works) hard but fair? Strands lock once hauling starts; stars match the hauls used. |
| **Professor Mode (admin)**, live in v9; password changed in v10 (patch #14) | Built and tested headless only. On the hub, press and hold the small build label (bottom) for 3 seconds, enter the password; check on the real iPad that the long-press does not select text or show a callout. Then: banner and Exit; locked tiles tap; sealed archive records open; the CONSOLE save-code viewer decodes a code from the SAVE / RESTORE panel and shows what Avram has done; WRITES stays OFF unless you turn it on. Sources: box `/workspace/build-admin/site`, store `build-admin/`. |
| **SOURCE CODE vault (build-source, v10), not yet live** | Finish a lesson you haven't done: the LAW DECRYPTED hologram shows its laws with one Vera line, FILE IT flies them away. Hub: SOURCE CODE (under Lab Archive): 22 cards for Chapters I and II, locked ones ENCRYPTED; topic chips; tap a card, tap a symbol (or its chip) to see its meaning and unit; on the slope and refraction cards tap **sin** for the MATH TOOL triangle (drag the white handle). Works offline. Script: `content-scripts/SOURCE-CODE.md`. |
| Hub tiles | Icons read well in portrait and landscape, including the locked (dim) ones; tiles still tap easily. |

## 3. Prepared, not built

Chapter scripts are on GitHub `book-notes` under `docs/content-scripts/` (commit `e782ee5` for ch3, ch6, ch7, ch8 after the stretch audit; `c2bb0f4` and earlier for the rest). Store copies are in `store: content-scripts/`. Box copies are in `/workspace/content-scripts/`.

| Chapter | Script | sha256 (store copy) | Images | Generation calls | Prompts extracted? |
|---|---|---|---|---|---|
| III Newton | `ch3-script.md` | `90e24fd2…03d683` | 51 (48 story + 3 archive) | 14 | **Yes**: `tools/prompts-ch3/` in build-ch3 (15 files: H0–H6, L1–L7, sheets.json); H0 Newton model sheet done (`tools/sheets/ch3-H0/`) |
| IV Heat | `ch4-script.md` | `b6d58608…7e715c` | 47 (43 + 4) | 12 | No |
| V Electricity | `ch5-script.md` | `a6817913…e95c34` | 49 (43 + 6) | 14 | No |
| VI Relativity | `ch6-script.md` | `c311449f…31fed08` | 49 (44 + 5) | 14 | No |
| VII Quantum | `ch7-script.md` | `5816a7b3…9d7005` | 67 (60 + 7; includes Geo's 5 kayak panels) | 18 | No |
| VIII Nucleus + finale | `ch8-script.md` | `5073705c…e37e89` | 59 (53 + 6) | 17 | No |

Each chapter's full sha is in the store; the 12-character starts above are unique. Chapter III is blocked (section 4). Chapters IV–VIII wait for Chapter III and for prompt extraction.

| Other prepared item | Where |
|---|---|
| Stretch lessons III.4, III.6, VI.4, VII.2, VII.7, VIII.3, VIII.4 (already inside the chapter scripts) and the audit | `book-notes` `docs/content-scripts/stretch/STRETCH-INDEX.md` @ `e782ee5` · store: `content-scripts/stretch/STRETCH-INDEX.md` (`d58b3aa9…f5a8`) · box: `/workspace/content-scripts/stretch/` |
| SUIT-PLAN.md (14 systems, 43 sub-lessons) | `book-notes` `docs/content-scripts/SUIT-PLAN.md` @ `e9b2d32` · store: `content-scripts/SUIT-PLAN.md` (`b0d5f715…eff61e`) |
| INTRO-AND-SAVE.md (intro and save design) | `book-notes` `docs/content-scripts/INTRO-AND-SAVE.md` @ `b306e80` · store: `content-scripts/INTRO-AND-SAVE.md` (`a8b2a782…a4cb7a`) |
| **Geo bible, model-sheet prompt and kayak facts** | store: `content-scripts/GEO.md` (`5cc71f58…0058e1`) · box: `/workspace/content-scripts/GEO.md` |
| **ADMIN-MODE.md** (build-ready spec; implemented) | store: `content-scripts/ADMIN-MODE.md` (`50a87859…04b5`) · box: `/workspace/content-scripts/ADMIN-MODE.md` |
| Chapter II script (built) | `book-notes` `docs/content-scripts/ch2-script.md` @ `5ef48a2` · store: `content-scripts/ch2-script.md` (`470afbdf…58bb02`) |
| Book notes, Chapters I–VIII (paraphrased) | `book-notes` `docs/source-notes/ch1…ch8-gamow-notes.md` · store: `book-notes/ch2…ch8-gamow-notes.md` (ch1 not in the store) · box: `/workspace/book-notes/` (ch2–ch8) and `/workspace/build-ch3/site/docs/source-notes/` (ch1) |
| Teaser videos and assets | box only: `/workspace/teaser/` (latest cut `build-the-suit-teaser.mp4`, sha `a7fa0650…f483`; smaller `…-small.mp4` under 50 MB) |

### To build (everything scripted, nothing built yet), in this order

1. **Geo model sheet** (`tools/sheets/ch7-H0/geo-model.jpg`, prompt in `GEO.md`) and **regeneration of every Geo panel**: ch7 p17, p18, p33, p34, p47, p50 (6) and ch8 p10, p11, p13, p14, p24, p33, p34, p40, p52 (9), 15 existing prompts changed. **Chapters I and II contain no Geo panels, so no already-built chapter needs regenerating.**
2. **Geo's kayak entrance** in VII.3: new panels k1 to k5 (5 images, sheet K1 + one slot in L10) and the archive record `kayak` (net +1 generation call for ch7, 18 in total).
3. **The Geo glitch effect** in `story.js` (about 300 ms, reduced-motion safe) when chapters VII and VIII are built.
4. **Chapters IV to VIII** (scripted; Chapter III is now built, so next is prompt extraction).
6. **Suit Boosters section**, only if a lesson proves too hard (question 43).

Admin mode is already built (section 2); it is not on this list.

## 4. Blocked

- Nothing blocked. (The Chapter III art block is cleared: all 51 images were made in build-ch3b.)

## 5. Open questions for the owner

Each shows my recommendation. Sources: chapter scripts section 9 (Q numbers), SUIT-PLAN 5.4 (P), INTRO-AND-SAVE 5 (I).

**Chapter II**
1. Second smile for Vera in II.3 at her sincere "Correct"? (ch2 Q1) → Recommend no; keep her smile for the finale.
2. Trial panels p34–p35, "Avram stops joking": keep two panels? (ch2 Q2) → Keep.
3. II.4 moons toy is the hardest so far: keep or tune easier? (ch2 Q3) → Keep; revisit after playtesting (see the bonus-section plan).
4. II.3 Field Test says "something dropped from a plane" for the book's example: OK? (ch2 Q4) → Keep.

**Chapter III**
5. Hub: one chapter slot with 6 pips, or 3 system tiles? (ch3 Q1; P4) → One slot with pips, same as other chapters.
6. Cut STRETCH III.4 and III.6? (ch3 Q2) → No; build them (decided: build the stretch lessons).
7. III.1 rocket mission uses the real rocket equation, labelled BONUS: OK? (ch3 Q3) → Keep, labelled.
8. Mercury cold case links two chapters (editorial link, labelled): OK? (ch3 Q4) → Keep.
9. Vera's first visible excitement is a stamp thump she denies: right size? (ch3 Q5) → Keep.
10. Newton's cat-door joke in the main story, or move it to the Archive? (ch3 Q6) → Keep in the story.

**Chapter IV**
11. IV.4 installs two parts (Acoustic Sensors Mk II + Flow Governor): keep both? (ch4 Q1) → Keep both.
12. "Tiny Demon" mission is designed to fail and auto-completes: OK? (ch4 Q2) → Keep; that is the joke.
13. Joule's toy uses pounds, feet, °F while the Field Test uses SI: keep the mix? (ch4 Q3) → Keep; honours the book, and the Field Test shows the conversion.
14. Spectral lines and star chemistry are BONUS data: OK? (ch4 Q4) → Keep, labelled.
15. Vera's pun "You're going to be shocked." / "No.": keep? (ch4 Q5) → Keep.
16. Hub zone for Chapter IV: keep `waist` or move to `back`? (ch4 Q6) → Move to `back`.

**Chapter V**
17. New `coil` hub icon, or reuse one? (ch5 Q1) → New `coil`.
18. Vera's Faraday line "Nobody gave him a lab. He washed bottles." then "You okay?": right size? (ch5 Q2) → Keep as written.
19. V.4 two-thumb toy (drag plus hold) in landscape: fine, or simplify? (ch5 Q3) → Keep; decide from the iPad playtest.
20. Ampère's "ghosted Napoleon" joke: keep? (ch5 Q4) → Keep.
21. Moon Ping Field Test adds a cable-slowed pulse as BONUS: keep? (ch5 Q5) → Keep, labelled.
22. Two Chapter VI setups planted (radio delay, gravity cold case): keep both? (ch5 Q6) → Keep.

**Chapter VI**
23. VI.4 spacetime STRETCH lesson: build or cut? (ch6 Q1) → Build.
24. Vera's first Ledger entry is four words: enough? (ch6 Q2) → Keep.
25. Atomic-bomb letter as a calm archive record: too heavy? (ch6 Q3) → Keep; it matches plan P12.
26. New `OPEN CASE` archive type: add the chip? (ch6 Q4) → Add it.
27. VI.2 Field Test teases the satellite-clock gravity correction: keep? (ch6 Q5) → Keep.
28. New `clock` hub icon? (ch6 Q6) → Yes.

**Chapter VII**
29. ~~Gamow hologram cameo~~ → **Decided** (see Decided: Geo).
30. Cut STRETCH VII.2 and VII.7? (ch7 Q2) → No; build both.
31. "Avram effect" log separate from the Ledger? (ch7 Q3) → Keep separate.
32. 15 archive records: keep all? (ch7 Q4) → Keep all.
33. Compton record filed as FIELD NOTE FROM GAMOW though Gamow wasn't there: keep the type? (ch7 Q6) → File it as HOLO-RECORD.
34. New `atom` icon and `helmet` zone? (ch7 Q7) → Yes.
35. VII.2 archive record has BONUS extras about Röntgen: keep? (ch7 record note) → Keep, labelled.

**Chapter VIII and finale**
36. Vera's single full smile on p53, the last image: OK? (ch8 Q1) → Yes.
37. Last line "NEXT: you." or "Suit complete."? (ch8 Q2) → "NEXT: you."
38. ~~Gamow in the finale?~~ → **Decided: yes, Geo appears in the finale.**
39. Name Chien-Shiung Wu as BONUS? (ch8 Q4) → Yes, labelled.
40. Final Ledger 15–2, Vera's second point last: OK? (ch8 Q5) → Keep.
41. Cut STRETCH VIII.3 and VIII.4? (ch8 Q6) → No; build both.
42. Separate finale screen? (ch8 Q7) → Yes.

**Whole project**
48. **Admin password.** The password you set (`PW_ADMIN_PASSWORD`) is used only to make a hash at build time; the password itself is never in a file or chat. Because the repo is public, the hash is public: a short or common password could be guessed offline. **Recommend a long passphrase (four or more random words).** To change it, set a new value and I rebuild the hash in one small patch. Please confirm the entry works on your iPad.
43. Final name of the optional bonus section for lessons that prove too hard: "Suit Boosters", "Hyper Features" or "Weapons"? → **Recommend "Suit Boosters"**.
44. A replacement for Avram's cut intro line ("So I just aim where it isn't yet")? Slot a2 is free. → Leave the slot empty unless a better line comes up.
45. Plan questions not yet answered: patch-note numbering "chapter = major version" (P3); Field Tests optional for completion, needed for a 3-star badge (P5); modern "THEN VS NOW" BONUS records (P8); Chapter I Field Tests (P9); Ledger and Avram effect from Chapter II on (P10); one duck per chapter (P11); one calm Hiroshima sentence in the Archive (P12). → Recommend the plan's defaults: yes to each.
46. Intro, later visits: short title card or straight to the hub? (I1) → Short title card.
47. INTRO-AND-SAVE save-location question (I5): not answered, so the default stands (see Decided).

**Decided**
- **Geo (owner, [pt37u]):** the Gamow hologram is named **Geo** on screen and in speaker labels (his real nickname among friends); the narrator and Archive still say "George Gamow" for the real person; Vera calls him "Professor" when dry. **He appears, including in the finale** (no switch-off or Vera fallback; the code flag stays as a dev toggle only).
- **Geo's look:** a lanky, rumpled giant (about 1.9 m), untidy fair hair, crooked mischievous grin, a cartoonist's pen behind one ear; a hologram that glitches when he tells a joke; playful, not an academic in tweed.
- **Geo's entrance is the kayak escape** (his "splash" intro): the 1932 Black Sea attempt, five panels at the start of VII.3, BONUS, NOT IN THE BOOK, plus an archive record `kayak`. Script: `GEO.md`; facts checked against his memoir.
- **Admin mode ("Professor Mode")** approved and built (see sections 2 and 3).
- **SOURCE CODE** (owner [t42u]): a vault of the real laws, one card per law, unlocked by finishing lessons; wrong old laws kept as DEPRECATED cards; equations typeset for real; a hidden "full version" slot for later (label to be renamed). **sin gets its own MATH TOOL pop-up** (owner t43u).
- Vera can smile.
- Lessons are open-selection.
- Toys get judged by playtesting.
- The intro plays every visit with Skip.
- The save code has a timestamp.
- Sound starts on, with mute.
- Avram's intro line is cut.
- Save lives on the hub only (my default; he did not answer).
- Build the stretch lessons.
- **Stretch lessons are required for chapter completion, as scripted** (owner, [t35u]: "Good as scripted").
- **Planned: any lesson that proves too difficult in playtesting moves into an optional bonus section** ("Suit Boosters" is the working name; final name open, question 43).
- Publish to GitHub Pages.
- Keep every build as a backup branch.
- Dirac's year is dropped from VII p51.

## 6. Open patches

Mirrors `PATCH-LIST.md` (v13: store `build-ch3d/site-final.tar.gz` → `site/PATCH-LIST.md`; box: `/workspace/build-ch3b/site/PATCH-LIST.md`). Numbers are the patch-list numbers.

**Bug**
- #3 II.1 toy stars count every attempt; count only committed checks.
- #7 No real-iPad test yet (save copy/paste/share, first-tap sound and mute, toy drags, pulley jobs).

**Polish**
- #1 Chapter II toys use sliders and taps instead of the scripted drag-and-dial controls.
- #4 Intro audio is not cached for offline (plays silent offline).
- #11 Hub tiles: check the big icons on a real iPad, especially locked ones.
- #12 Pulley toy (I.2): playtest Job 3 for hard-but-fair.
- #13 Chapter II Field Test scoring repeats `ft()` on every attempt.
- #15 SOURCE CODE vault and MATH TOOL: check on a real iPad (hologram, symbol taps, sine drag, offline fonts).
- #18 v11–v13 checks on a real iPad (also: hold-to-pump in III.4, band taps in III.5, live bands in III.6): intro from the Home Screen icon, bigger fonts, five tabs in portrait, pop-up scrolling, vault Back.

**Content**
- #2 Chapter II image imperfections (p9, p14, p17, p18, p27, p28).
- #5 "Repulsors" wording still in old docs.
- #6 INTRO-AND-SAVE.md example save codes are out of date (no timestamp).
- #8 Avram's intro line was cut; slot a2 is free.
- #19 III.6 Expert mission (Mystery Lamp) designed by the bot; the script has none. Owner to confirm or replace.
- #16 Chapter III art: minor flaws kept (p8, p40, p41, p32, p48, p5, p12, p13).
- #17 Intro needs more work (owner, 2026-12-11); details to come from the owner.
- #10 Chapter I Field Tests designed but not built.

Done: pulley-ship toy rebuilt; hub tiles with large icons; Professor Mode; **#14 admin password changed (v10)**; SOURCE CODE vault (v10); **v11: fonts one size up (+14%), intro only on fresh load/refresh, SOURCE CODE tab on every lesson, SOURCE CODE pop-ups scroll only where needed, Chapter III art with Vera's full expression range.** Portrait kept (the five tabs fit at 768 px). **v12: III.2 The Apple Question, III.3 Gravity's Receipts, III.4 Pressure Points (STRETCH, with Expert); Ice Rink label overlap fixed. **v13: III.5 and III.6, Chapter III complete (#9 resolved); same-page #field links (hashchange).**

## 7. Rules in force

- Paraphrase the book only; never paste book text.
- No third-party brands or trademarks.
- Plain chest on the suit: no badge, no circle.
- Vera is dry and teen-appropriate, never romantic or sexualised.
- Anything outside Gamow's book is marked "BONUS, NOT IN THE BOOK".
- Lab art passes both canonical Avram refs.
- `refs/` stays in the repo.
- No credentials in files.
- Keep every build as a backup branch; no GitHub push to `main` without the owner's approval.
