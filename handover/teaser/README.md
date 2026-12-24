# Teaser / intro video: sources and masters (handover copy)

> **v34 update (Dec 23, 2026):** the **v4 trailer** is at `video/build-the-suit-teaser-v4.mp4` (2560x1440, 42.47 MB; BUILDER dialog chips; full v34 stats 10 systems / 439 stories / 103 experiments / 169 laws / 47 giants). Its rebuild pipeline is in [`v4/`](v4/README.md) (`rebuild_v4.sh`, scripts, new voice takes). The first ~100 s teaser generator scripts are in `sources/original-100s/`. The learner is now **Avi**; the amber dialog chip in v4 reads **BUILDER**. "Avram" below is the old name. The app intro is still the v32 720p teaser.

Everything here lived only on the previous bot's computer (`/workspace/teaser-build`, `/workspace/teaser-audio`, `/workspace/voice-samples`) or in its persistent store (`backups/v31-video/`). None of it was on GitHub before this handover; it is now on `main` under `handover/teaser/`. The finished, published video is on `main`: `assets/video/build-the-suit-teaser.mp4` (v32, 1280x720, 15,968,160 bytes) with `assets/video/teaser-poster.jpg`.

## Locked specs
- Length about 178.7 s (hard cap under 3 minutes). Starts on a title-card frame.
- Voices (edge-tts): **Vera = en-US-AvaMultilingualNeural, rate +0%, pitch −2 Hz**; **Avram = en-US-AndrewMultilingualNeural, rate +4%, pitch +2 Hz**. Generate per line from `sources/vo/lines.json`; a file under 1 KB counts as a failure; up to 3 retries; up to 6 in parallel.
- Music: `audio/music-loop-full.mp3` (111.1 s loop, approved by Gerry Dec 12, 2026), built by `audio/build.py` from `audio/source.mp3`.
- Published encodes: v26 1920x1080 20.6 MB → v31 1280x720 7.4 MB (~227–333 kb/s, rejected as soft) → **v32 1280x720 ~609 kb/s, 15.9 MB (live)**.

## Contents
| Path | What |
|---|---|
| `sources/vo/lines.json`, `lines.v2.json` | Narration lines, keyed V1…V9, V2a…, A1…A6, each `[speaker, text]` (V = Vera, A = Avram). `lines.v2.json` is the final wording. |
| `sources/vo/*.mp3`, `dur.json` | The rendered voice clips per line (26 mp3) and their durations |
| `sources/work/tts.py` | Generates all lines (Vera at +4%; older) |
| `sources/work/tts2.py` | Regenerates Vera's lines at +0% (the locked setting) |
| `sources/work/voprep*.py` | Trims / converts voice clips |
| `sources/work/timeline.json`, `timeline.py` | Cue times of each line, act chimes, stat flashes, end time |
| `sources/work/rec*.py`, `scout*.py`, `pos36.py`, `st36.py` | Playwright screen recordings of the app's toys and checkride for the teaser |
| `sources/work/render.py` (+ v3, v4) | Frame renderer / compositor of the teaser (captions, stat flashes, panels) |
| `sources/work/mix.py` (+ v3) | Audio mix: voices + music + chimes |
| `sources/work/asr8.py` | Speech-to-text check (faster-whisper) |
| `sources/work/count.py`, `panels.py`, `stats_snippet.py`, `patch*.py`, `fix8.py`, `comp5.py`, `contact.py` | Counts for the finale stats, stat-flash snippets, patches, contact sheets |
| `sources/checkride-intro/` | Gravity-well checkride intro animation (`gravity-well.html`, fonts, helper scripts) |
| `sources/clip-segments/` | Segment lists (`*-segs.json`) and two checkride clips (`act5-hq-v2.mp4`, `act5b.mp4`) |
| `sources/art/`, `sources/sheets/` | Two extra lab images and per-chapter panel contact sheets used in the edit |
| `sources/docs.py`, `edit1.py`, `fix1.py`, `fix2.py`, `shot2.py`, `runall.sh`, `runlist.sh` | v26 doc-insertion and test-run helpers |
| `audio/` | Music loop, seam preview, source track, analysis and loop-building scripts |
| `video/build-the-suit-teaser-1080p-master.mp4` | **1080p master**: 1920x1080 (20,565,225 bytes, 20.6 MB), the v26 published encode, kept in case 720p looks soft on an iPad Pro. Repo path: `handover/teaser/video/build-the-suit-teaser-1080p-master.mp4` |
| `video/build-the-suit-teaser-final-2560x1440.mp4` | **2560x1440 final render**: 2560x1440 (41,624,768 bytes, 41.6 MB), the source of all encodes, including the live 720p one. Repo path: `handover/teaser/video/build-the-suit-teaser-final-2560x1440.mp4` |
| `voice-samples/` | Voice audition samples (Andrew / Ava multilingual, Kokoro alternatives) used to lock the voices |
| `video/build-the-suit-teaser-v4.mp4` | **v4 trailer** (Dec 23, 2026): 2560x1440, 42,469,465 bytes |
| `v4/` | v4 rebuild pipeline and new voice takes (see `v4/README.md`) |
| `sources/original-100s/` | `render.py`, `segs.py`, `hub.py`, `common.py`, `audio.py`, `stills.py` of the first ~100 s teaser (Dec 11, 2026); historical, uses old absolute paths |

## Caveats
- Scripts use the previous computer's absolute paths (`/workspace/teaser-build/...`, `/workspace/physics-workshop/...`, `/workspace/tts-venv/bin/edge-tts`). Adjust them. Install edge-tts (`pip install edge-tts`), ffmpeg, numpy, Pillow, Playwright.
- Not included (large intermediate renders, reproducible): raw frame folders (`clips/` 559 MB, `verify/` 130 MB), working site copies, old 2560x1440 backups (v2–v4, ~40 MB each), WAV intermediates. They remain only on the previous bot's computer.
- Future changes noted, not planned: teaser captions/speech for chapters 3.5 / 5.5 ("eight chapters", flashed counts); a name-free narration if a generic learner is introduced.

## Suno v6.1 Soundtrack Notes

Added in the v35 handover (Dec 23, 2026, ET). Alex is trying Suno-generated music as a possible soundtrack for the trailer.

### Account
- Alex's **Suno Pro** account (`albucur`), model **v6.1**. The plan allows **20 downloads per month**: **never download a track until Alex picks a finalist.** Share the Suno song links instead.

### Prompting rules Alex established
- Keep tracks **`Instrumental`**: in Advanced mode, leave **Lyrics empty**.
- Give a **broad composer/film style cue**, e.g. *"in the style of Hans Zimmer"*, grandiose, soaring, superhero. Suno auto-replaces artist names, but Alex wants the name included anyway to steer the mood.
- Give **only scene timings + moods/visuals** and let Suno pick its own instruments. **Do not micromanage instruments.**
- Keep prompts **under ~920 characters**, so Suno's replacement never hits the **1,000-character Styles cap**.
- Set **More options -> Duration -> Custom** about **10–15 s longer** than the target runtime.

### Build the Suit v3 soundtrack: finalist candidates
Generated with Custom Duration **3:15**; 0 downloads used. Alex called them *"pretty close"*.
- Take 1 (3:15): https://suno.com/song/c8412acf-cc3c-4507-9c28-a35f9b833b28
- Take 2 (3:08): https://suno.com/song/f687071e-2d43-4c2b-b514-f63c7c1172b7

Neither has been chosen or put into the trailer yet; wait for Alex.

### Swapping in a chosen Suno track
- When swapping a chosen Suno track into the v4 trailer, **always rebuild from the clean VO/SFX stems** (`handover/teaser/sources/`, plus the v4 pipeline in `v4/`), **never by subtracting VO from a compressed master** (see the audio lesson in section 4 of `../ONBOARDING.md` and `v4/README.md`).
- Keep the v4 output specs: **2560x1440, 30 fps, under 50 MB, `+faststart`, -14 LUFS, frame 0 is the title card.**
