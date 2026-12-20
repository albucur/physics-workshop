# HANDOVER MAP: where everything is (v32 zero-start handover, Dec 20, 2026)

Audience: a bot in another account. It can read **GitHub only**. The previous bot's computer (`/workspace/...`) and its persistent store (`/cursor/stores/store-13b0c2c3-487f-4374-bcd2-26c007576d80/backups/`) are **not reachable** for you; they are named here only to explain where things came from. Everything a successor needs from them has been copied into `handover/` on `main`.

"In handover" = included in the `handover/` folder, which is committed on `main` with this handover (approved by Gerry, Dec 20, 2026). The same tree is also in one zip, `build-the-suit-handover-v32.zip`, on the GitHub release handover-v32: https://github.com/albucur/physics-workshop/releases/tag/handover-v32

## 1. GitHub branches of `albucur/physics-workshop` (after the Dec 20, 2026 handover and backup pruning)

| Branch | Tip | What it is | Keep? |
|---|---|---|---|
| `main` | handover commit | Live site v32 (GitHub Pages builds from here) plus the v32 handover (docs and `handover/`); app files unchanged from `f1ea7f5` | yes |
| `book-notes` | `d4b98e5` | Paraphrased book notes `docs/source-notes/ch1..ch8-gamow-notes.md`; script backups `docs/content-scripts/` (SUIT-PLAN, ch2–ch8 scripts, GEO, SOURCE-CODE, INTRO-AND-SAVE, ADMIN-MODE, stretch index); `docs/STATUS.md` mirror (v18 era, Dec 12) | yes |
| `ch9-staging` | `2d43ff4` | Chapter IX art backup: `ch9-preview/` (33 art PNGs, 4 sheets, 3 swatches, `chapter-9-broad-script.md`, `chapter-9-narration-scripts.md`) | yes (art backup) |
| `backup/main-f1ea7f5` | `f1ea7f5` | main just before the v32 handover commit (= v32 as published) | keep (newest backup) |
| `backup/v31-pre-v32-20261213` | `1e9f8de` | main just before v32 (= v31) | keep (second newest backup) |

Retention rule: keep only the previous one or two backups. On Dec 20, 2026, with Gerry's OK, seven older backup branches were pruned: `backup/v30-pre-v31-20261213`, `backup/v29-pre-v30-20261213`, `backup/v28-pre-v29-20261212`, `backup/v27-pre-v28-20261212`, `backup/v26-pre-v27-20261212`, `backup/main-f8bb111` and `backup/main-2f19548`. Every state is still in `main`'s git history. `book-notes` and `ch9-staging` are not backups and stay.

## 2. The app and its docs (on `main`)

| Artifact | GitHub | Notes |
|---|---|---|
| Live site v32 | `main` (root) | https://albucur.github.io/physics-workshop/index.html |
| Handover v4 | `docs/HANDOVER.md` (updated in the handover commit) | was HANDOVER v3 (v18) |
| This map | `docs/HANDOVER-MAP.md` (new in the handover commit) | |
| README | `README.md` (updated in the handover commit) | said v18 |
| STATUS | `STATUS.md` (updated in the handover commit) | before the handover: v32 live, no Dec 15 entries; the Dec 15 entries are now merged in |
| Patch list, changes | `PATCH-LIST.md` (handover note added), `CHANGES.md` | `CHANGES.md` still has stale "awaiting sign-off" labels on v31/v32; `PATCH-LIST.md` explains them in its handover note |
| VERA ASKS authoring guide | `docs/VERA-ASKS-AUTHORING.md` | |
| Owner rules ledger, authoring guides | `docs/OWNER-RULES-LEDGER.md`, `docs/authoring/` | |
| Planning scripts, decision logs | `docs/plans/` | |
| Book notes | `main` ch1; `book-notes` ch1–ch8 | |
| Reference art | `refs/`, `art-sources/`, `docs/style/` | keep |
| Chapter IX art sources | `ch9-staging`:`ch9-preview/` | also in store `backups/ch9-art/` (115 MB incl. a 60 MB tar) |
| Intro teaser (published) | `main`:`assets/video/build-the-suit-teaser.mp4` | v32 encode |
| Tests | `tools/test_*.py` | |

## 3. Material that lived only on the previous bot's computer or store

| Artifact | Old location (not reachable by you) | On GitHub before the handover | In `handover/` on `main` |
|---|---|---|---|
| STATUS with Dec 15 entries (V.4 asterisks bug; learner-name plan) | box `/workspace/v32-build/STATUS.md`; store `backups/status/STATUS-20261215.md` (identical) | yes, since the handover commit (`main`) | yes: merged into `STATUS.md`; copy at `handover/status-history/STATUS-20261215.md` |
| Interlude work plan v4 (latest, Dec 20) | box `/workspace/review-pack/interlude-chapters/`; store `backups/review-pack/` | yes, since the handover commit (`main`) | yes: `handover/plans/future/` (PDF + docx) |
| Interlude plan (Dec 16) | same | yes, since the handover commit (`main`) | yes: `handover/plans/future/` |
| Interlude work plan v2, v3 (superseded) | same | yes, since the handover commit (`main`) | yes: `handover/plans/future/superseded/` |
| Review sheets v27–v29 (docx/md), checkrides by planet v29, Jupiter questions v29, checkrides/toys/Field Tests v28 | box `/workspace/review-pack/`; store `backups/review-pack/`, `backups/v28-demo-prof/` | yes, since the handover commit (`main`) | yes: `handover/review/` |
| Curriculum benchmark (Dec 16) | box `/workspace/review-pack/curriculum-benchmark/` | yes, since the handover commit (`main`) | yes: `handover/review/curriculum-benchmark/` (docx + pdf + generator). Research downloads (AP PDFs etc., ~25 MB) not included; public sources. |
| Shared packs for Get Home Bot (Avram canon + refs, SOURCE CODE and math pop-ups, toys and Field Tests, Yohan/kids character kit) | box `/workspace/shared/` | yes, since the handover commit (`main`) | yes: `handover/shared-packs/` |
| Avram character canon | box `/workspace/shared/avram-character/AVRAM-CANON.md` | refs in `refs/` | yes: `handover/characters/AVRAM-CANON.md` |
| Teaser build scripts, lines, voice clips | box `/workspace/teaser-build/` (2.8 GB with intermediates) | yes, since the handover commit (`main`) | yes (sources only): `handover/teaser/sources/` |
| Teaser music loop and scripts | box `/workspace/teaser-audio/` (164 MB with WAV intermediates) | yes, since the handover commit (`main`) | yes: `handover/teaser/audio/` (mp3s + scripts) |
| **1080p teaser master** (1920x1080, 20,565,225 bytes) | store `backups/v31-video/build-the-suit-teaser-1080p-master.mp4` (20.6 MB) | no (before the handover) | yes: `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4` |
| **2560x1440 teaser final render** (41,624,768 bytes), the source of all encodes | box `/workspace/teaser-build/build-the-suit-teaser-final.mp4` (41.6 MB) | no (before the handover) | yes: `handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4` |
| Voice audition samples | box `/workspace/voice-samples/` | yes, since the handover commit (`main`) | yes: `handover/teaser/voice-samples/` |
| Milestone archives v19–v29 | store `backups/v19-ch2-vera/` … `backups/v29-ch9-fixes/` (about 425 MB) | the same states are in `main` git history and backup branches | no (size); their SHA-256 values are listed in `handover/milestones/SHA256SUMS-all-milestones.txt`; rebuild any state with `git archive` |
| Milestone archives v30, v31, v32 | store `backups/v30-preflight/`, `v31-video-cleanup/`, `v32-teaser-hq/` | v30/v31 also on backup branches | yes: `handover/milestones/` (overlays + sha256 + manifests) |
| Chapter IX preview screenshots | store `backups/v29-ch9-fixes/shots/` (96 files) | no | no (not needed; regenerable by tests) |
| TTS engines (edge-tts venv, Kokoro models) | box `/workspace/tts-venv`, `/workspace/tts-models` | no | no; install edge-tts with pip |

## 4. GitHub placement (committed, Dec 20, 2026)

Gerry approved the handover on Dec 20, 2026 and decided its placement:

- **Everything is on `main`** in one docs-and-`handover/` commit: the updated `README.md`, `docs/HANDOVER.md` (v4), the new `docs/HANDOVER-MAP.md`, `STATUS.md`, `PATCH-LIST.md`, and the whole `handover/` folder.
- **Video masters on `main`**, at:
  - `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4`: the **1080p master** (1920x1080, 20,565,225 bytes).
  - `handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4`: the **2560x1440 final render** (41,624,768 bytes), the source of all encodes.
  - Raw download: `https://raw.githubusercontent.com/albucur/physics-workshop/main/handover/teaser/video/<file>`.
- The milestone overlays (about 23 MB) are on `main` too, in `handover/milestones/`.
- No app file changed; the live site still serves v32.
- **One zip** of the whole package, `build-the-suit-handover-v32.zip` (repo tree at the handover commit, no `.git`), is attached to the GitHub release **handover-v32**: https://github.com/albucur/physics-workshop/releases/tag/handover-v32 . It is about 260 MB, over GitHub's 100 MB per-file limit, so it is a release asset and not committed in the repo.
- Material for the sister apps is left out of this handover, by Gerry's decision. The kids character kit is included (`handover/shared-packs/yohan-character/`).

## 5. `handover/` inventory (on `main`)

| Path | Size |
| handover/README.md | 1.8 KB |
| handover/characters/AVRAM-CANON.md | 1.6 KB |
| handover/milestones/SHA256SUMS-all-milestones.txt | 1.4 KB |
| handover/milestones/v30-preflight/site-v30-overlay.manifest.txt | 0.5 KB |
| handover/milestones/v30-preflight/site-v30-overlay.tar.gz | 225.2 KB |
| handover/milestones/v30-preflight/site-v30-overlay.tar.gz.sha256 | 0.1 KB |
| handover/milestones/v31-video-cleanup/site-v31-overlay.manifest.txt | 0.4 KB |
| handover/milestones/v31-video-cleanup/site-v31-overlay.tar.gz | 7.07 MB |
| handover/milestones/v31-video-cleanup/site-v31-overlay.tar.gz.sha256 | 0.1 KB |
| handover/milestones/v32-teaser-hq/site-v32-overlay.manifest.txt | 0.4 KB |
| handover/milestones/v32-teaser-hq/site-v32-overlay.tar.gz | 15.19 MB |
| handover/milestones/v32-teaser-hq/site-v32-overlay.tar.gz.sha256 | 0.1 KB |
| handover/plans/future/README.md | 1.4 KB |
| handover/plans/future/build-the-suit-interlude-chapters-plan.docx | 42.0 KB |
| handover/plans/future/build-the-suit-interlude-chapters-plan.pdf | 140.6 KB |
| handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.docx | 2.47 MB |
| handover/plans/future/build-the-suit-interlude-chapters-work-plan-v4.pdf | 1.02 MB |
| handover/plans/future/make_plan.py | 14.5 KB |
| handover/plans/future/make_plan_v4.py | 29.1 KB |
| handover/plans/future/superseded/build-the-suit-interlude-chapters-work-plan-v2.docx | 2.54 MB |
| handover/plans/future/superseded/build-the-suit-interlude-chapters-work-plan-v2.pdf | 1.21 MB |
| handover/plans/future/superseded/build-the-suit-interlude-chapters-work-plan-v3.docx | 2.47 MB |
| handover/plans/future/superseded/build-the-suit-interlude-chapters-work-plan-v3.pdf | 1.11 MB |
| handover/review/build-the-suit-checkrides-by-planet-v29.pdf | 864.6 KB |
| handover/review/build-the-suit-checkrides-toys-fieldtests-v28.pdf | 1018.3 KB |
| handover/review/build-the-suit-jupiter-questions-v29.pdf | 232.1 KB |
| handover/review/build-the-suit-review-v27.md | 9.3 KB |
| handover/review/build-the-suit-review-v28.md | 11.1 KB |
| handover/review/build-the-suit-review-v29.docx | 48.6 KB |
| handover/review/build-the-suit-review-v29.md | 16.8 KB |
| handover/review/curriculum-benchmark/build-the-suit-curriculum-benchmark.docx | 41.4 KB |
| handover/review/curriculum-benchmark/build-the-suit-curriculum-benchmark.pdf | 144.7 KB |
| handover/review/curriculum-benchmark/make_benchmark.py | 14.1 KB |
| handover/review/md2docx_v29.py | 10.0 KB |
| handover/shared-packs/avram-character/AVRAM-CANON.md | 1.6 KB |
| handover/shared-packs/avram-character/avram-arena-drums.png | 1.19 MB |
| handover/shared-packs/avram-character/avram-bunk-stretch.png | 161.1 KB |
| handover/shared-packs/avram-character/avram-lab-model-sheet.jpg | 93.8 KB |
| handover/shared-packs/avram-character/avram-ref-earlier-supporting.png | 161.2 KB |
| handover/shared-packs/avram-character/ref-swatch-suit.jpg | 230.6 KB |
| handover/shared-packs/source-code-and-math-popups/MATH-POPUPS.md | 16.2 KB |
| handover/shared-packs/source-code-and-math-popups/SOURCE-CODE-CARDS.md | 14.8 KB |
| handover/shared-packs/source-code-and-math-popups/code/sctab.js | 7.7 KB |
| handover/shared-packs/source-code-and-math-popups/code/source-vault-index.html | 6.5 KB |
| handover/shared-packs/source-code-and-math-popups/code/sourcecode-data.js | 116.0 KB |
| handover/shared-packs/source-code-and-math-popups/code/sourcecode.js | 37.5 KB |
| handover/shared-packs/source-code-and-math-popups/samples/01-vault-lite.png | 1.44 MB |
| handover/shared-packs/source-code-and-math-popups/samples/02-vault-deep-code.png | 1.44 MB |
| handover/shared-packs/source-code-and-math-popups/samples/03-card-detail.png | 592.0 KB |
| handover/shared-packs/source-code-and-math-popups/samples/04-math-tool-sin.png | 487.2 KB |
| handover/shared-packs/source-code-and-math-popups/samples/05-math-tool-ln.png | 536.4 KB |
| handover/shared-packs/source-code-and-math-popups/samples/06-math-tool-vec.png | 587.0 KB |
| handover/shared-packs/source-code-and-math-popups/samples/07-math-tool-ellipse.png | 598.6 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/01-vault-lite.jpg | 108.1 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/02-vault-deep-code.jpg | 106.6 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/03-card-detail.jpg | 105.8 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/04-math-tool-sin.jpg | 76.8 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/05-math-tool-ln.jpg | 88.2 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/06-math-tool-vec.jpg | 98.2 KB |
| handover/shared-packs/source-code-and-math-popups/samples/small/07-math-tool-ellipse.jpg | 99.5 KB |
| handover/shared-packs/toys-and-field-tests/TOYS-AND-FIELD-TESTS.md | 10.5 KB |
| handover/shared-packs/toys-and-field-tests/code/ch5/ch5lib.js | 4.0 KB |
| handover/shared-packs/toys-and-field-tests/code/ch5/f4/field.js | 4.1 KB |
| handover/shared-packs/toys-and-field-tests/code/ch5/f4/index.html | 6.1 KB |
| handover/shared-packs/toys-and-field-tests/code/ch5/f4/toys.js | 10.9 KB |
| handover/shared-packs/toys-and-field-tests/code/store.js | 2.3 KB |
| handover/shared-packs/toys-and-field-tests/samples/01-lever-I2.png | 481.3 KB |
| handover/shared-packs/toys-and-field-tests/samples/02-newtons-mountain-III2.png | 968.7 KB |
| handover/shared-packs/toys-and-field-tests/samples/03-ghost-mass-FT-III2.png | 756.2 KB |
| handover/shared-packs/toys-and-field-tests/samples/04-motor-rhythm-V3.png | 666.9 KB |
| handover/shared-packs/toys-and-field-tests/samples/05-shake-magnet-V4.png | 796.6 KB |
| handover/shared-packs/toys-and-field-tests/samples/06-pitch-audit-FT-IV3.png | 521.2 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/01-lever-I2.jpg | 95.0 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/02-newtons-mountain-III2.jpg | 55.4 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/03-ghost-mass-FT-III2.jpg | 50.8 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/04-motor-rhythm-V3.jpg | 57.5 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/05-shake-magnet-V4.jpg | 78.1 KB |
| handover/shared-packs/toys-and-field-tests/samples/small/06-pitch-audit-FT-IV3.jpg | 80.0 KB |
| handover/shared-packs/toys-and-field-tests/shoot.py | 4.2 KB |
| handover/shared-packs/yohan-character/canon.zip | 9.62 MB |
| handover/shared-packs/yohan-character/kids-character-kit/INSTALL.txt | 0.6 KB |
| handover/shared-packs/yohan-character/kids-character-kit/SKILL.md | 3.3 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/README.md | 4.9 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/canonical/avram-arena-drums.png | 1.19 MB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/canonical/avram-bunk-stretch.png | 161.1 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/canonical/avram-ref-earlier-supporting.png | 161.2 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/variations/avram-bunk-relaxed.png | 849.7 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/variations/avram-closeup-smile.png | 882.4 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/variations/avram-kit-practice.png | 917.7 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/avram/variations/avram-standing-sticks.png | 772.9 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/both/avram-yohan-canonical-bunkbed.jpg | 322.2 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/canonical/STYLE_LOCK-hurricane.md | 1.1 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/canonical/yohan-hockey.png | 486.1 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/canonical/yohan-laughing.png | 302.1 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/canonical/yohan-ski-fav.png | 233.4 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/variations/yohan-bunk-guitar.png | 887.1 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/variations/yohan-closeup-navy.png | 767.8 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/variations/yohan-standing-guitar.png | 898.9 KB |
| handover/shared-packs/yohan-character/kids-character-kit/refs/yohan/variations/yohan-strat-front.png | 991.1 KB |
| handover/status-history/STATUS-20261215.md | 62.2 KB |
| handover/status-history/STATUS-v32-build-local-with-dec15-entries.md | 62.2 KB |
| handover/teaser/README.md | 4.2 KB |
| handover/teaser/audio/align.py | 1.8 KB |
| handover/teaser/audio/analyze.py | 1.7 KB |
| handover/teaser/audio/analyze2.py | 1.4 KB |
| handover/teaser/audio/analyze3.py | 1.1 KB |
| handover/teaser/audio/analyze4.py | 1.6 KB |
| handover/teaser/audio/analyze5.py | 1.3 KB |
| handover/teaser/audio/analyze6.py | 1.7 KB |
| handover/teaser/audio/bars.py | 1.3 KB |
| handover/teaser/audio/build.py | 1.8 KB |
| handover/teaser/audio/cand.py | 1.1 KB |
| handover/teaser/audio/grid.py | 1.2 KB |
| handover/teaser/audio/harm.py | 0.6 KB |
| handover/teaser/audio/music-loop-full.mp3 | 2.54 MB |
| handover/teaser/audio/music-seam-preview.mp3 | 470.2 KB |
| handover/teaser/audio/search.py | 2.4 KB |
| handover/teaser/audio/sim.py | 1.7 KB |
| handover/teaser/audio/source.mp3 | 469.9 KB |
| handover/teaser/audio/verify.py | 1.8 KB |
| handover/teaser/sources/art/lab-extra-1.png | 1.32 MB |
| handover/teaser/sources/art/lab-extra-2.png | 1.32 MB |
| handover/teaser/sources/checkride-intro/fonts/Exo2-VariableFont_wght.ttf | 296.2 KB |
| handover/teaser/sources/checkride-intro/fonts/Michroma-Regular.ttf | 61.5 KB |
| handover/teaser/sources/checkride-intro/fonts/Orbitron-VariableFont_wght.ttf | 37.6 KB |
| handover/teaser/sources/checkride-intro/frames.py | 0.6 KB |
| handover/teaser/sources/checkride-intro/gravity-well.html | 29.8 KB |
| handover/teaser/sources/checkride-intro/gravity-well.v1-backup.html | 29.5 KB |
| handover/teaser/sources/checkride-intro/s43.py | 0.4 KB |
| handover/teaser/sources/checkride-intro/snap.py | 0.8 KB |
| handover/teaser/sources/clip-segments/act3-segs.json | 0.7 KB |
| handover/teaser/sources/clip-segments/act3new-segs.json | 0.6 KB |
| handover/teaser/sources/clip-segments/act4-segs.json | 0.4 KB |
| handover/teaser/sources/clip-segments/act5-hq-v2.mp4 | 9.41 MB |
| handover/teaser/sources/clip-segments/act5b-segs.json | 0.3 KB |
| handover/teaser/sources/clip-segments/act5b.mp4 | 1.13 MB |
| handover/teaser/sources/clip-segments/ch3f6-segs.json | 0.2 KB |
| handover/teaser/sources/docs.py | 5.0 KB |
| handover/teaser/sources/edit1.py | 3.4 KB |
| handover/teaser/sources/fix1.py | 1.1 KB |
| handover/teaser/sources/fix2.py | 1.7 KB |
| handover/teaser/sources/runall.sh | 0.3 KB |
| handover/teaser/sources/runlist.sh | 0.4 KB |
| handover/teaser/sources/sheets/cands.jpg | 444.8 KB |
| handover/teaser/sources/sheets/ch1.jpg | 280.8 KB |
| handover/teaser/sources/sheets/ch2.jpg | 275.7 KB |
| handover/teaser/sources/sheets/ch3.jpg | 258.9 KB |
| handover/teaser/sources/sheets/ch4.jpg | 236.3 KB |
| handover/teaser/sources/sheets/ch5.jpg | 250.4 KB |
| handover/teaser/sources/sheets/ch6.jpg | 241.6 KB |
| handover/teaser/sources/sheets/ch7.jpg | 416.0 KB |
| handover/teaser/sources/sheets/ch8.jpg | 370.0 KB |
| handover/teaser/sources/shot2.py | 1.3 KB |
| handover/teaser/sources/vo/A1.mp3 | 17.7 KB |
| handover/teaser/sources/vo/A2.mp3 | 42.2 KB |
| handover/teaser/sources/vo/A3.mp3 | 20.2 KB |
| handover/teaser/sources/vo/A4.mp3 | 14.3 KB |
| handover/teaser/sources/vo/A5.mp3 | 35.4 KB |
| handover/teaser/sources/vo/A6.mp3 | 18.7 KB |
| handover/teaser/sources/vo/V1.mp3 | 41.8 KB |
| handover/teaser/sources/vo/V2.mp3 | 76.9 KB |
| handover/teaser/sources/vo/V2a.mp3 | 20.8 KB |
| handover/teaser/sources/vo/V2b.mp3 | 23.9 KB |
| handover/teaser/sources/vo/V2c.mp3 | 43.6 KB |
| handover/teaser/sources/vo/V3.mp3 | 50.6 KB |
| handover/teaser/sources/vo/V4a.mp3 | 15.2 KB |
| handover/teaser/sources/vo/V4b.mp3 | 13.8 KB |
| handover/teaser/sources/vo/V4c.mp3 | 13.8 KB |
| handover/teaser/sources/vo/V4d.mp3 | 15.0 KB |
| handover/teaser/sources/vo/V4e.mp3 | 12.8 KB |
| handover/teaser/sources/vo/V4f.mp3 | 14.8 KB |
| handover/teaser/sources/vo/V5.mp3 | 45.7 KB |
| handover/teaser/sources/vo/V6a.mp3 | 43.2 KB |
| handover/teaser/sources/vo/V6b.mp3 | 11.0 KB |
| handover/teaser/sources/vo/V6c.mp3 | 11.0 KB |
| handover/teaser/sources/vo/V6d.mp3 | 19.5 KB |
| handover/teaser/sources/vo/V7.mp3 | 38.0 KB |
| handover/teaser/sources/vo/V8.mp3 | 86.5 KB |
| handover/teaser/sources/vo/V9.mp3 | 29.5 KB |
| handover/teaser/sources/vo/dur.json | 0.3 KB |
| handover/teaser/sources/vo/lines.json | 2.2 KB |
| handover/teaser/sources/vo/lines.v2.json | 2.2 KB |
| handover/teaser/sources/work/asr8.py | 0.5 KB |
| handover/teaser/sources/work/comp5.py | 1.4 KB |
| handover/teaser/sources/work/contact.py | 3.9 KB |
| handover/teaser/sources/work/count.py | 0.5 KB |
| handover/teaser/sources/work/fix8.py | 0.5 KB |
| handover/teaser/sources/work/mix.py | 3.3 KB |
| handover/teaser/sources/work/mix.v3.py | 3.0 KB |
| handover/teaser/sources/work/panels.py | 0.6 KB |
| handover/teaser/sources/work/patch8.py | 2.1 KB |
| handover/teaser/sources/work/patch_stats.py | 1.4 KB |
| handover/teaser/sources/work/ping_snippet.py | 0.3 KB |
| handover/teaser/sources/work/pos36.py | 1.1 KB |
| handover/teaser/sources/work/rec.py | 9.1 KB |
| handover/teaser/sources/work/rec36.py | 4.7 KB |
| handover/teaser/sources/work/rec4.py | 9.1 KB |
| handover/teaser/sources/work/rec5b.py | 3.0 KB |
| handover/teaser/sources/work/rec6.py | 2.6 KB |
| handover/teaser/sources/work/render.py | 21.2 KB |
| handover/teaser/sources/work/render.v3.py | 18.0 KB |
| handover/teaser/sources/work/render.v4.py | 20.2 KB |
| handover/teaser/sources/work/scout.py | 0.9 KB |
| handover/teaser/sources/work/scout2.py | 2.1 KB |
| handover/teaser/sources/work/scout36.py | 1.3 KB |
| handover/teaser/sources/work/scout6.py | 1.4 KB |
| handover/teaser/sources/work/st36.py | 1.0 KB |
| handover/teaser/sources/work/stats_snippet.py | 2.0 KB |
| handover/teaser/sources/work/timeline.json | 1.0 KB |
| handover/teaser/sources/work/timeline.py | 0.4 KB |
| handover/teaser/sources/work/tts.py | 0.7 KB |
| handover/teaser/sources/work/tts2.py | 0.7 KB |
| handover/teaser/sources/work/v8phrases.json | 0.1 KB |
| handover/teaser/sources/work/voprep.py | 1.2 KB |
| handover/teaser/sources/work/voprep2.py | 1.3 KB |
| handover/teaser/sources/work/voprep_all.py | 1.2 KB |
| handover/teaser/video/build-the-suit-teaser-1080p-master.mp4 | 19.61 MB |
| handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4 | 39.70 MB |
| handover/teaser/voice-samples/01-andrew-multilingual-base.mp3 | 86.6 KB |
| handover/teaser/voice-samples/02-andrew-multilingual-teen.mp3 | 80.5 KB |
| handover/teaser/voice-samples/03-kokoro-am_puck.mp3 | 76.8 KB |
| handover/teaser/voice-samples/04-kokoro-am_michael.mp3 | 85.8 KB |
| handover/teaser/voice-samples/07-vera-ava-multilingual-tuned.mp3 | 51.3 KB |
| handover/teaser/voice-samples/08-vera-ava-multilingual-base.mp3 | 48.4 KB |
| handover/teaser/voice-samples/09-vera-ava-multi-0pct-m2hz.mp3 | 50.9 KB |
| handover/teaser/voice-samples/10-vera-ava-multi-p4pct-m2hz.mp3 | 47.7 KB |
| handover/teaser/voice-samples/11-vera-and-avram-p4pct-side-by-side.mp3 | 270.7 KB |
| handover/teaser/voice-samples/extras/05-kokoro-am_eric.mp3 | 68.2 KB |
| handover/teaser/voice-samples/extras/06-kokoro-am_fenrir.mp3 | 77.2 KB |
| **handover/ total (229 files)** | **149.07 MB** |
