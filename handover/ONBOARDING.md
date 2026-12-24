# ONBOARDING: Build the Suit (Physics Workshop), zero-start handover at v35

**Audience: a brand-new bot with ZERO prior knowledge, working in a different account.** You cannot read the previous bot's chat, memory, computer or persistent store. Everything you need is on GitHub in this repository, `albucur/physics-workshop`: the app on `main`, the older docs in `docs/`, and the copied material in `handover/`. Prepared Wed Dec 23, 2026 (ET). Alex asked for this handover on Dec 23, 2026; updated to **v35** the same evening (Dec 23, 2026, ET), at Alex's request.

**v35 snapshot (Dec 23, 2026, ET):** live build `build v35`, service worker `pw-v35`. v35 adds the Jupiter (`2.53 g`) VERA ASKS tier, unlocked after clearing Earth, and the gold **★ TEST PILOT** badge. What changed since v34 is in section 3; the v35 reference PDFs are in [`pdfs/`](pdfs/); Suno soundtrack notes for the trailer are in [`teaser/README.md`](teaser/README.md#suno-v61-soundtrack-notes).

**Read in this order:**
1. This file (`handover/ONBOARDING.md`), all of it.
2. [`STATUS.md`](../STATUS.md): what is live, pending items, the owner's iPad checklist.
3. [`PATCH-LIST.md`](../PATCH-LIST.md) (known issues) and [`CHANGES.md`](../CHANGES.md) (per-version changes).
4. [`docs/HANDOVER.md`](../docs/HANDOVER.md) (HANDOVER v4, written at v32) for architecture, save model, SOURCE CODE, VERA ASKS, Professor/Demo Mode, art pipeline and history. It is still accurate on how the app works, but it predates v33–v35 and still says "Gerry" and "Avram": where it disagrees with this file, **this file wins** (see section 7).
5. [`docs/HANDOVER-MAP.md`](../docs/HANDOVER-MAP.md) (v32 map of every artifact) plus section 6 below for what the v34 and v35 handovers added.
6. For authoring: [`docs/OWNER-RULES-LEDGER.md`](../docs/OWNER-RULES-LEDGER.md), [`docs/VERA-ASKS-AUTHORING.md`](../docs/VERA-ASKS-AUTHORING.md), `docs/authoring/`.
7. For the trailer: [`handover/teaser/README.md`](teaser/README.md) (including the Suno v6.1 soundtrack notes) and [`handover/teaser/v4/README.md`](teaser/v4/README.md).
8. For review PDFs of the current content: [`handover/pdfs/`](pdfs/) (v35 Checkrides by Planet, and v35 Toys, Field Tests & Suit Boosters; see section 3a).

---

## 1. Who you are working for

- **Owner: Alex.** Always call him **Alex**. Older docs and files say **"Gerry"** or **"Gerry Hendley"**: that is a pen name for Alex, the same person.
- Alex is a **pilot** and sometimes **dictates**, so expect small speech-to-text typos in his messages; read for intent and ask only when it really matters. He studied **engineering** long ago under theory-heavy Eastern Bloc schooling, so he likes correct physics and real explanations.
- He is **not big on guardrails or nannying**: no need to avoid things like flashes when they make sense.
- He welcomes improvements: **always feel free to improve on his lines.**
- He likes **warm, concise updates**, and during long work a **brief status update about every 15 minutes**.
- Always report times in **ET (`America/New_York`)**.
- He approves content and **every publish**.
- **Learner: Avi, 14, a boy.** He was called "Avram" up to v32; older docs, file names (`refs/avram-*.png`, `handover/characters/AVRAM-CANON.md`) and the character canon still use that name. In the app the name is controlled globally by `PW_LEARNER` / `getLearnerName()` / `setLearnerName()` in `assets/js/store.js`, defaulting to **Avi** (stored in `localStorage` key `pw.learner`). Content is written with "Avi"; a different name is swapped in at runtime. In the **v4 trailer**, the amber dialog speaker chip says **BUILDER** (Alex chose this on Dec 22/23, 2026), opposite **VERA** in cyan.

## 2. Non-negotiable canon and standing rules

### Brand
- **Brand-free suit.** No Iron Man, Stark, Marvel, Pepper, Jarvis or arc reactor anywhere. The suit is an **original red-and-silver suit with a smooth, blank red chest plate**: no badge, circle or marks.

### Art
- **Lab art** that shows the learner uses **both** canonical refs: `a1.png` and `a2.png` (= `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`; copies under the short names are in [`handover/refs/`](refs/)). Never redraw his face from a description.
- **Vera** uses `v.jpg` (= `docs/style/characters/vera-model-sheet.jpg`; copy in `handover/refs/v.jpg`). Vera is teen-appropriate, witty and dry, and **smiles rarely** (only in scripted finales). **No bedroom settings.** For Vera-heavy batches, generate an **expanded expression sheet first** and cycle distinct expressions across adjacent panels.
- **Historical-only panels do NOT use the Avi refs** (his face and hair leak onto historical figures); use `refs/ref-hist-pythagoras.jpg`.
- **Zero text, letters or speech bubbles drawn inside art.**
- Workflow: 2x2 sheets at 4:3, "NO labels", crop with `tools/crop_sheet.py` to 576 px wide JPEG q80. Back up every generated art set to persistent storage and to GitHub.

### Pedagogy and UI
- **Story, Toys and Field Tests are 100% calculus-free.** Calculus appears **only in DEEP CODE**. The **LITE vs DEEP CODE** toggle and the math pop-ups stay on all main-suit topics.
- **Field Tests** are one level up from the Toy, not school-like, and have **zero multiple choice**.
- **Toys look like precision lab instruments, not cartoons.**
- **"BONUS" is deleted everywhere.** Material outside the book that used to be marked BONUS is archived as type **`"WILD IDEA"`** (see `archive/records.js`).
- Paraphrase the book only; never dumb down VERA ASKS.

### Layout (standing rule, Dec 22, 2026)
- Prioritize **iPad landscape (1024x768)** and **desktop (1280x800)**. Do not worry too much about portrait mode.

### Video
- Target **under 50 MB** for sharing through iPad Messages, compressed **without losing resolution**.
- **Frame 0 must always be a real title card** (never a blank or black thumbnail), even if shown only a fraction of a second.
- Keep **`+faststart`** (`moov` before `mdat`).
- Keep the exact resolution, codec and size settings of the last approved version when re-rendering (Alex, Dec 22, 2026).

### Workflow, backups and publishing
- **Always split work into milestones, make progress saves, and back up** to the persistent store and to GitHub. Not every version needs to be kept.
- **Never publish to `main` until Alex explicitly authorizes publishing** (he says "publish"). Build and test locally first.
- **Keep all prior GitHub backup branches**: `backup/v31-pre-v32-20261213`, `backup/v32-pre-v33-20261220`, `backup/v33-pre-v34-20261222`, `backup/v34-pre-v35-20261223`. Do not delete or move any of them unless Alex explicitly asks to retire one. (Older docs say "keep only the last one or two backups"; this newer instruction replaces that.)
- **After a clean publish, omit branch names, SHAs and hashes in chat.**
- **No credentials or plaintext passwords anywhere in the repo.** Never print secret values.
- Log every new owner rule in `docs/OWNER-RULES-LEDGER.md` the same day, and keep `STATUS.md` current.

## 3. Current state of the app (v35, live on GitHub Pages)

- **Repo:** https://github.com/albucur/physics-workshop (public; GitHub Pages serves `main`, root folder; `.nojekyll` stays).
- **Live URL:** https://albucur.github.io/physics-workshop/index.html
- **v35 is live**: service worker cache `pw-v35` (`sw.js`), build label `PW_BUILD='build v35'` (`assets/js/admin.js`). v33 was released Dec 20-21, 2026 (Chapters 3.5 and 5.5); v34 was built and published Dec 22, 2026 (ET) in two milestones; **v35 was built and published Dec 23, 2026 (ET)** in three milestones (Jupiter unlock + badge, Jupiter bank, QA suite). The state of `main` just before v35 is kept as `backup/v34-pre-v35-20261223`.
- The **app intro video is still the v32 720p teaser** (`assets/video/build-the-suit-teaser.mp4`, 15.9 MB). It still shows the old "8 systems / 26 giants" wording and the old speaker label. The **v4 trailer** (section 4) is a separate share video and has **not** been put into the app; do that only if Alex asks.

### What v35 added: Jupiter (2.53 g) VERA ASKS tier + gold TEST PILOT badge
- **Jupiter unlocked after Earth.** `assets/js/vera-config.js`: the Jupiter tier (`2.53 g`, draw 3, pass 2) now has `unlock: 'earth'` (it was `perfect:earth` and `locked: true`, "JUPITER · CLASSIFIED"). Earth (`1.00 g`) stays the Suit Part `FLIGHT CERTIFIED` checkride; Jupiter is the extra top tier after it.
- **Gold ★ TEST PILOT badge** (`badge: 'TEST PILOT'`) is awarded when Jupiter is cleared. It shows on the completion screen, the checkride home, the chapter Vera tile, `checkrides.html` and the Workshop hub.
- **50 Core Jupiter items across all 10 Core chapters** (5 per chapter: II, III, 3.5, IV, V, 5.5, VI, VII, VIII, IX), plus 1 Suit Booster bonus item (`C7J1`), so **51 Jupiter items** in total (the count in the v35 Checkrides by Planet PDF). Of the 50 Core items, 12 clever existing synthesis items were kept and 38 were newly written; the old plug-and-chug / `heavy: 1` Jupiter items (8) were dropped.
- **Style of the Jupiter items:** conceptual, synthesis, analogies, combinatorial and creative problems, **0 plug-and-chug**. The math stays at lower high-school level, and any math appears in inline math blocks rather than as the point of the question. Zero calculus. No save migration was needed.
- **QA:** new Playwright suite [`tools/test_v35_jupiter.py`](../tools/test_v35_jupiter.py), **49/49 pass** on desktop 1280x800 and iPad landscape 1024x768.
- **Backup:** `backup/v34-pre-v35-20261223` (the state of `main` before v35). All earlier backup branches are kept.

### What v34 is (still the base of v35): Option A Core Suit + Suit Boosters + 10-System Chapter IX
- **10 Core chapters:** `1, 2, 3, 3.5 (ch10), 4, 5, 5.5 (ch11), 6, 7, 8`, plus **Chapter IX** (`chapters/ch9/`) as the integration capstone.
  - Core finales: VII.6 carries CHAPTER VII COMPLETE; VIII.7 is Core *Full-Suit Diagnostics* (10/10 systems green, SUIT COMPLETE, then Chapter IX); `markComplete()` checks all 10 Core chapters.
  - **Chapter IX, 10-system rebuild:** hub, intro, narration and Vera dialogue updated to ten systems; IX.5 moved into Suit Boosters B3; `INTEGRATED ✓` fires on IX.1-IX.3.
  - **IX.1 (*8 Minutes to Orbit*):** folds 3.5 and 5.5 into the flight stages (staging springs, Reaction Wheel Mk I, Doppler telemetry, Zoom Visor Mk II, Pulse Bank Mk I) and adds 2 new *Kill One Law* breakers, **ANGULAR MOMENTUM** (`fail-spin-tumble.jpg`) and **DOPPLER & OPTICS** (`fail-doppler-optics.jpg`).
  - **IX.2 (*Nature Is the Ultimate Referee*):** rulings 9.6 and 9.7 swapped to Core **3.5.2 Circles need a pull** and **5.5.3 The pitch that shifts**; the moved particle rulings live in B2's Referee tab.
  - **IX.3:** tech tree adds Hooke, du Châtelet, Euler, Kirchhoff and Doppler.
  - **IX.4 ALL-UP TEST:** 6 new cross-chapter 3.5/5.5 questions, balanced across Moon, Mars and Earth.
- **Suit Boosters Experimental Bay** (`boosters/`, 3 files): **B1 *Holes in Nothing*** (from VII.7), **B2 *The Looking-Glass Zoo*** (particle half of VIII.7, plus the Booster Referee tab), **B3 *The Unfinished Blueprints*** (from IX.5). Frontier material beyond serious high school.
- **Hardware switch `CORE SUIT | SUIT + BOOSTERS`** in the Workshop Suit Status bench header (`PW_STORE.getBoosters()` in `assets/js/store.js`). With Boosters on: amber OFF-SPEC LED, Experimental Bay strip, amber schematic hardpoint, and Booster content/badges in Source Code (165 Core cards / 169 with Boosters), Lab Archive, Vera Asks and Toys. `DEEP CODE` stays the independent math-depth switch.
- **Learner name** Avi via `PW_LEARNER` (section 1). **Save migration** v33 → v34 in `store.js` / `save.js`.
- **Toys index:** Booster filtering and amber badges; Core VIII.7 labels updated.

### QA
- Suites live in `tools/`. For v35: `tools/test_v35_jupiter.py` (49/49 at release). For v34: `tools/test_v34_m1.py`, `tools/test_v34_m2.py`, plus `tools/test_m1.py`, `tools/test_m2.py`, `tools/test_m3.py`. All five passed with zero failures on desktop 1280x800 and iPad landscape 1024x768 at the v34 release.
- They start their own local HTTP server on a free port from the repo root, so just run from the repo root:
  ```bash
  pip install playwright          # or use a venv; on the previous computer: /workspace/suit-venv
  python3 tools/test_v35_jupiter.py
  python3 tools/test_v34_m1.py
  python3 tools/test_v34_m2.py
  python3 tools/test_m1.py && python3 tools/test_m2.py && python3 tools/test_m3.py
  ```
  They launch Chrome at `/usr/bin/google-chrome`. To look at the app by hand: `python3 -m http.server 8000`, open http://localhost:8000/. For video seeking use `python3 tools/rangeserver.py`. Some older suites hard-code old paths or build labels; adjust them.
- Older regression suites (`test_v31.py`, `test_v30.py`, `test_ch9.py`, `test_teaser.py`, VERA ASKS suites) are listed in `docs/HANDOVER.md` section 15.

## 3a. v35 reference PDFs (`handover/pdfs/`)

Two review PDFs of the v35 content, made Dec 23, 2026 (ET), are in [`handover/pdfs/`](pdfs/):

| File | What |
|---|---|
| [`pdfs/Build-the-Suit-Checkrides-by-Planet-v35.pdf`](pdfs/Build-the-Suit-Checkrides-by-Planet-v35.pdf) | **All Checkrides by Planet (v35)**: 237 pages, 1.23 MB. **305 VERA ASKS checkride questions** across Preflight Check (37), Moon (79), Mars (70), Earth (68) and Jupiter (51), with a difficulty calibration matrix, formats table and heavy-math quick index. Nested bookmarks: planet tier → chapter → question. |
| [`pdfs/Build-the-Suit-Toys-and-Field-Tests-v35.pdf`](pdfs/Build-the-Suit-Toys-and-Field-Tests-v35.pdf) | **Master Reference: Toys, Field Tests & Suit Boosters (v35)**: 72 pages, 0.45 MB. **107 cards**: 57 Toys and 49 Field Tests (including the Suit Boosters B1–B3) plus the IX.2 Referee Rulings card, with Professor/Demo Mode answers. Nested bookmarks: chapter → Toys / Field Tests → card. |

Rules for these PDFs:
- **Keep Checkrides by Planet and Toys & Field Tests separate.** They are two documents; do not merge them into one PDF (the Toys & Field Tests cover says the checkrides are in the separate Checkrides by Planet PDF).
- **Preserve the nested PDF bookmarks** and the reader-friendly layout (letter size, clear headings, tables that fit the page) when regenerating or updating them.
- Older review PDFs (v28–v29) stay in `handover/review/` for history; the v35 pair above is current.

## 4. v4 trailer guide (`handover/teaser/`)

- **Final verified v4 video:** [`handover/teaser/video/build-the-suit-teaser-v4.mp4`](teaser/video/build-the-suit-teaser-v4.mp4): 2560x1440, 30 fps, 5,359 frames, 2:58.6, **42,469,465 bytes (42.47 MB)**, H.264 High (crf 22, maxrate 2300k), AAC LC stereo 192k, **-14.1 LUFS**, `moov` before `mdat`, frame 0 is the title card.
- **Changes from v3:**
  - Speaker chips on all six amber dialog cues: old learner name → **BUILDER** (including fade-in/out frames).
  - Title card (frame 0): "10 systems. 47 giants of physics. Stand on their shoulders." Feed pill: "FEED 02 · 10 SYSTEMS".
  - Closing stat cards, full v34 totals **including Boosters**: 8 → **10** Systems, 364 → **439** Stories of Discovery, 83 → **103** Experiments, 135 → **169** Laws Decrypted, 26 → **47** Giants of Physics.
  - Spoken lines re-voiced to match (A5 "all 10 chapters", A6 "All 10 systems green", V8 closing stat readout).
- **Audio lesson learned:** the first v4 mix left the old voice quietly bleeding under the three swapped lines, because the old voice was *subtracted* from the compressed AAC master. **Never subtract voice from the compressed master.** The fix rebuilt the soundtrack from the clean stems (music loop, ducking envelope, hum, chimes, stat pings, voice clips) with only the three new takes swapped in. That is what `v4/scripts/build_new.py` does (same algorithm as `handover/teaser/sources/work/mix.py`).
- **Pipeline in the repo:** [`handover/teaser/v4/`](teaser/v4/): `rebuild_v4.sh` (one command, end to end), `scripts/` (frame patching and audio rebuild, paths made relative to the repo), `audio/` (the new takes). Full instructions: [`handover/teaser/v4/README.md`](teaser/v4/README.md).
- Older masters kept: `video/build-the-suit-teaser-final-2560x1440.mp4` (the v3 2560x1440 master that v4 patches) and `video/build-the-suit-teaser-1080p-master.mp4`.
- **Soundtrack (Suno v6.1):** Alex is trying Suno-generated music for the trailer. His account, prompting rules, the Build the Suit v3 finalist candidates, and the clean-stem rule for swapping in a chosen track are in the **Suno v6.1 Soundtrack Notes** section of [`handover/teaser/README.md`](teaser/README.md#suno-v61-soundtrack-notes). No Suno track has replaced the v4 soundtrack yet; do that only when Alex picks one.

## 5. Step-by-step zero-start self-onboarding checklist

1. **Clone** the repo: `git clone https://github.com/albucur/physics-workshop.git /workspace/physics-workshop` (the repo is public, so cloning needs no token).
2. **Read** `handover/ONBOARDING.md` (this file), `STATUS.md` and `PATCH-LIST.md`; then skim `docs/HANDOVER.md` for architecture.
3. **Save to your own durable memory** (if your platform has one) these facts:
   - The owner is Alex; "Gerry" / "Gerry Hendley" in older docs is a pen name for Alex. Call him Alex.
   - Alex is a pilot who sometimes dictates (expect mis-transcriptions); he studied theory-heavy engineering.
   - Alex is not big on guardrails or nannying; always feel free to improve on his lines.
   - Give brief status updates about every 15 minutes during long work; report times in ET.
   - The learner is Avi, 14, a boy (formerly "Avram"); app default via `PW_LEARNER`. Trailer dialog label for him: BUILDER.
   - Brand-free suit: original red-and-silver suit, smooth blank red chest plate.
   - Art rules: both Avi refs for lab art; Vera ref `v.jpg`, smiles rarely, no bedroom settings, expression sheet for Vera-heavy batches; no Avi refs in historical-only panels; zero text in art.
   - Story, Toys, Field Tests calculus-free; calculus only in DEEP CODE; Field Tests zero multiple choice; Toys look like precision instruments; no "BONUS" (archive type "WILD IDEA").
   - Prioritize iPad landscape 1024x768 and desktop 1280x800; portrait is secondary.
   - Videos: under 50 MB without losing resolution; frame 0 is a real title card; `+faststart`.
   - Split work into milestones, make progress saves, back up to the store and GitHub.
   - Never publish to `main` until Alex explicitly authorizes it; keep all four backup branches unless Alex says otherwise; omit branches/SHAs/hashes after a clean publish.
   - Current live build: v35 (v34 Core Suit + Suit Boosters + 10-System Chapter IX, plus the Jupiter 2.53 g VERA ASKS tier and gold TEST PILOT badge).
   - Review PDFs: keep Checkrides by Planet and Toys & Field Tests as separate PDFs, with nested bookmarks.
4. **Secrets (only if you need to push):** ask Alex to add them to your account's secret vault:
   - `GH_PHYSICS_WORKSHOP_TOKEN`: a fine-grained GitHub personal access token with **Contents: Read and write** on `albucur/physics-workshop`.
   - `PW_ADMIN_PASSWORD`: only if Professor/Admin Mode work needs it.
   Use them only by environment variable name, e.g. push with `git push https://x-access-token:${GH_PHYSICS_WORKSHOP_TOKEN}@github.com/albucur/physics-workshop.git main`. **Never commit, print or echo secret values.**
5. **Verify your tools:** `python3`, Playwright + Chrome (`/usr/bin/google-chrome`), `ffmpeg`/`ffprobe`, `git`. Run `python3 tools/test_v35_jupiter.py` and confirm zero failures (49/49 at release). Check the live site returns HTTP 200 and shows `build v35`. Check `git ls-remote --heads origin` shows the four backup branches.
6. **Confirm readiness to Alex** with a short, warm summary: what you read, test results, live build, and that you will not publish without his go-ahead.

## 6. What the v34 and v35 handovers added to `handover/`

| Path | What | Came from (previous bot's computer) |
|---|---|---|
| `handover/ONBOARDING.md` | this file | new |
| `handover/refs/a1.png`, `a2.png` | canonical learner refs (= `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`) | `/workspace/refs-avram/` |
| `handover/refs/v.jpg` | canonical Vera ref (= `docs/style/characters/vera-model-sheet.jpg`) | `/workspace/refs-avram/v.jpg` |
| `handover/refs/README.md` | ref notes | new |
| `handover/review/curriculum-benchmark/curriculum-attached.txt` | curriculum benchmark source text (Dec 16, 2026) | `/workspace/curriculum-attached.txt` |
| `handover/teaser/video/build-the-suit-teaser-v4.mp4` | final verified v4 trailer | `/workspace/teaser/build-the-suit-teaser-v4.mp4` |
| `handover/teaser/v4/` | v4 rebuild pipeline: `rebuild_v4.sh`, `scripts/`, `audio/`, `README.md` | `/workspace/trailer-v4/`, `/workspace/trailer-v4/fix/` |
| `handover/teaser/sources/original-100s/` | generator scripts of the first ~100 s teaser (Dec 11, 2026) | `/workspace/teaser/src/` |

**Added by the v35 handover (Dec 23, 2026, evening ET):**

| Path | What |
|---|---|
| `handover/pdfs/Build-the-Suit-Checkrides-by-Planet-v35.pdf` | v35 Checkrides by Planet (237 pp, 305 questions, nested bookmarks) |
| `handover/pdfs/Build-the-Suit-Toys-and-Field-Tests-v35.pdf` | v35 Toys, Field Tests & Suit Boosters (72 pp, 107 cards, nested bookmarks) |
| `handover/ONBOARDING.md`, `handover/README.md` | updated to v35 (this file) |
| `handover/teaser/README.md` | new Suno v6.1 Soundtrack Notes section |

Everything from the v32 handover is still in place (`plans/`, `review/`, `shared-packs/`, `characters/`, `status-history/`, `milestones/`, `teaser/`).

## 7. Older docs that are partly stale (trust this file instead)

- `README.md` (root) and `docs/HANDOVER.md` / `docs/HANDOVER-MAP.md` are the **v32** handover (Dec 20, 2026). They say "v32 live", "Gerry", "Avram", "BONUS", and "keep only the last one or two backup branches". All superseded as described above.
- `handover/README.md` has been updated to v35 and points here.
- `STATUS.md` top section describes the v35 release.

## 8. Ready-to-paste first-turn prompt for Alex

Paste this into the new bot's chat:

```text
You are taking over my project "Build the Suit" (Physics Workshop), a static web game on GitHub Pages.
Please onboard yourself from zero:
1. Clone https://github.com/albucur/physics-workshop.git into /workspace/physics-workshop.
2. Read handover/ONBOARDING.md fully, then STATUS.md and PATCH-LIST.md (and skim docs/HANDOVER.md for architecture).
3. Save the key facts from ONBOARDING.md section 5 step 3 to your durable memory (I'm Alex; call me Alex).
4. If you will need to push, tell me which vault secrets you need (GH_PHYSICS_WORKSHOP_TOKEN, and PW_ADMIN_PASSWORD only if needed). Never print or commit secret values.
5. Check Playwright, ffmpeg and git, run the v35 QA suite (tools/test_v35_jupiter.py) plus the v34 suites (tools/test_v34_m1.py, tools/test_v34_m2.py), and confirm the live site shows build v35.
6. Reply with a short readiness summary. Don't publish anything to main until I say "publish".
The v4 trailer and its rebuild pipeline are in handover/teaser/ (see handover/teaser/v4/README.md); soundtrack notes are in handover/teaser/README.md. The v35 review PDFs are in handover/pdfs/.
```
