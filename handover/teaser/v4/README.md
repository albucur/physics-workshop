# v4 trailer: pipeline, sources and rebuild (Dec 22-23, 2026, ET)

The **v4 trailer** is the share video of the Build the Suit teaser, updated to the full v34 numbers (including Suit Boosters) and with the amber dialog speaker chips relabelled **BUILDER**. It is **not** the app's intro video: the app still plays the v32 720p teaser (`assets/video/build-the-suit-teaser.mp4`). Put v4 into the app only if Alex asks.

## Final verified file

- [`../video/build-the-suit-teaser-v4.mp4`](../video/build-the-suit-teaser-v4.mp4)
- 2560x1440, 30 fps, 5,359 frames, 178.63 s (2:58.6), 42,469,465 bytes (42.47 MB, under the 50 MB iPad Messages target).
- H.264 High, libx264 preset slow, crf 22, maxrate 2300k, bufsize 4600k, yuv420p (about 1.70 Mb/s video). AAC LC stereo 48 kHz, 192k.
- Loudness -14.1 LUFS integrated. `+faststart` (`ftyp`, `moov`, `free`, `mdat`). Frame 0 is the title card.
- These are exactly the settings of the previous (v3) 2560x1440 master, `../video/build-the-suit-teaser-final-2560x1440.mp4`. Alex asked to keep the same resolution, codec and size settings as the last version.

## What changed from v3

| Where | v3 | v4 |
|---|---|---|
| Amber dialog speaker chips (6 cues: A1, A2, A3, A4, A5, A6, incl. fades) | old learner name | **BUILDER** |
| Title card line (frame 0 to ~5 s) | 8 systems. 26 giants of physics. Stand on their shoulders. | **10 systems. 47 giants of physics.** Stand on their shoulders. |
| Feed pill (act 2) | FEED 02 · 8 SYSTEMS | FEED 02 · **10** SYSTEMS |
| A5 caption + voice (~2:17) | ...across all 8 chapters... | ...across all **10** chapters... |
| A6 caption + voice (~2:29) | All 8 systems green. | All **10** systems green. |
| V8 closing captions + voice (~2:36) | 8 systems, 364 stories, 83 experiments, 135 laws, 26 giants | **10** systems, **439** stories of discovery, **103** experiments, **169** laws decrypted, **47** giants of physics |
| Closing stat cards (top right) | 8 / 364 / 83 / 135 / 26 | **10 / 439 / 103 / 169 / 47** |

The counts are the full v34 totals **including** the Suit Boosters content.

## How v4 was made

1. **Video:** the v3 2560x1440 master was decoded frame by frame; each changed overlay (chip label, caption, stat card, title line, pill) was re-rendered with the same fonts and style, the old overlay was removed by un-blending it from the frame and filling the glyph pixels from neighbours, and the new overlay was composited with the original fade opacity. Frames were written to a near-lossless intermediate (libx264 crf 12, PCM audio).
2. **Audio, first attempt (rejected):** the three new takes were loudness-matched and swapped into the mix, but the old voice had been removed by subtraction from the compressed AAC master, which left the old lines quietly audible underneath at ~2:17, ~2:29 and the closing counts. Alex caught it.
3. **Audio, fix (delivered):** the whole soundtrack was **rebuilt from the clean stems** (music loop with the voice-ducking envelope, opening hum, act/close chimes, stat pings, and the voice clips placed at the `timeline.json` cues), with only A5, A6 and V8 replaced by the new takes, then loudness-normalised to -14 LUFS and limited exactly as the original mix (`sources/work/mix.py`). Verified: no trace of the old lines underneath.
4. **Final encode** from the intermediate with the v3 settings and the clean audio, `+faststart`.

**Rule for any future audio change: never subtract voice-over from the compressed master. Rebuild from the stems.**

## Files

| Path | What |
|---|---|
| `rebuild_v4.sh` | One-command end-to-end rebuild of the v4 trailer from the repo files. Output defaults to `work/build-the-suit-teaser-v4-rebuilt.mp4`. |
| `scripts/run_v4.py` | Driver: decodes the v3 master, calls `process()` per frame, writes the crf 12 intermediate with the clean audio. |
| `scripts/render_v4.py` | Per-frame logic: which overlay to replace at which frame, fade opacities, stat timing for old vs new V8. |
| `scripts/chiprep.py`, `chiprep2.py` | Amber chip label replacement (old name → BUILDER); `chiprep2.relabel2` is the one used (handles fades). |
| `scripts/captions.py`, `caprep.py`, `capop.py` | Caption/chip renderer (Exo 2 text, Orbitron chip), caption removal and replacement, including the BUILDER chip on A5/A6. |
| `scripts/statlayer.py`, `statrep.py` | Stat card renderer (glow, scanlines, flicker) and stat replacement helpers. |
| `scripts/titlerep.py` | Title-card line replacement. |
| `scripts/pillrep.py` | "FEED 02" pill replacement. |
| `scripts/prep.py` | Levels the original voice mp3s (`../sources/vo/*.mp3`) to trimmed 48 kHz mono WAVs at -16 LUFS. |
| `scripts/build_new.py` | **Clean stem remix.** `python3 build_new.py new` builds the v4 soundtrack with the three new takes; `python3 build_new.py orig` rebuilds the original v3 soundtrack (useful as a reference). Writes `<mode>_final.wav`. |
| `scripts/rebuild.py` | Earlier stem rebuild of the original mix (reference). |
| `scripts/diag.py` | Diagnostic used to prove the old-voice bleed (least-squares fit of old vs new voice in each window). Expects its working files in the current folder. |
| `scripts/asr_lines.py`, `asr_full.py` | Speech-to-text checks (faster-whisper) of the new takes and the final audio. |
| `audio/new_A5.wav`, `new_A6.wav`, `new_V8.wav` | The three new voice takes as first rendered (48 kHz mono, un-levelled). |
| `audio/new_A5_leveled.wav`, `new_A6_leveled.wav`, `new_V8_leveled.wav` | The same takes after trimming and loudness levelling; **these are the ones the delivered mix uses** (`build_new.py` reads them). |
| `audio/A5_ten.mp3`, `A6_ten_b.mp3`, `V8_439.mp3` | The edge-tts mp3 sources of the new takes. |

Other inputs, already in `handover/teaser/`:
- `video/build-the-suit-teaser-final-2560x1440.mp4`: the v3 master that gets patched (identical to the previous bot's `master-2560x1440.mp4`).
- `sources/work/timeline.json`: cue times, chimes, stat times, end time. `sources/vo/dur.json`: clip durations.
- `sources/vo/*.mp3`: the original voice clips. `audio/source.mp3` + `audio/build.py`: music source and loop builder (`build.py 9` → `loop_9.wav`).
- `sources/work/mix.py`: the original mix algorithm that `build_new.py` reproduces.
- `sources/checkride-intro/fonts/`: Exo 2 and Orbitron fonts.

## Rebuild from scratch

```bash
git clone https://github.com/albucur/physics-workshop.git && cd physics-workshop
pip install numpy pillow            # faster-whisper only if you want the ASR checks
bash handover/teaser/v4/rebuild_v4.sh            # writes handover/teaser/v4/work/build-the-suit-teaser-v4-rebuilt.mp4
```

- `work/` is scratch space (leveled WAVs, loop, intermediate ~190 MB). Do not commit it. Delete it when done.
- The frame pass takes several minutes (5,359 frames at 2560x1440).
- The scripts read fonts from `/usr/share/fonts/truetype/sand-box/google/Exo 2/Exo2-VariableFont_wght.ttf` and `/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf`. If your computer lacks them, install the fonts or edit those paths to point at `handover/teaser/sources/checkride-intro/fonts/`.
- The scripts in `scripts/` are the previous bot's scripts with only the hard-coded paths changed to paths relative to the repo (a 5-line header defines `HERE`, `TEASER`, `VO`, `NEWDIR`). Logic is unchanged.
- **Verification done for this handover (Dec 23, 2026, ET):** `rebuild_v4.sh` was run from this repo copy.
  - The clean stem remix `new_final.wav` came out **byte-identical** to the mix used in the delivered v4.
  - The patched near-lossless intermediate video stream came out **byte-identical** to the original v4 intermediate.
  - The final encode is 2560x1440, 30 fps, 5,359 frames, 42,417,617 bytes, -14.1 LUFS, `moov` before `mdat`. It is not byte-identical to the delivered file (x264 and AAC output varies slightly between runs and with the audio length), but it is visually the same: frame 0 is pixel-identical, and the audio matches the delivered clean mix (difference only at AAC noise level). The **delivered** `../video/build-the-suit-teaser-v4.mp4` remains the reference file to share.

## Re-edit checklist (for a new version, e.g. v5)

1. Change the text/numbers in `scripts/render_v4.py` (`NEW_*` constants) and in the chip scripts if the label changes.
2. New voice lines: generate with edge-tts using the locked voices (**Vera = en-US-AvaMultilingualNeural, rate +0%, pitch -2 Hz**; **Builder/learner = en-US-AndrewMultilingualNeural, rate +4%, pitch +2 Hz**), level them like `prep.py`, put them in `audio/`, and point `NEW` in `build_new.py` at them.
3. Rebuild audio from the stems (`build_new.py`), never by subtraction.
4. Encode with the same settings (`rebuild_v4.sh` step 5). Check: frame 0 title card, `moov` before `mdat`, under 50 MB, about -14 LUFS, no old voice underneath the changed lines, resolution unchanged.
5. Keep the previous version as a backup.

## Not included (large intermediates, reproducible)

Frame dumps, `*.npy` / `*.f32` arrays, full-length WAV mixes (`master.wav`, `clean_audio.wav`, ...), contact sheets, test frames (`z_*.jpg`, `cap_*.png`, ...), the crf 12 intermediate `v4_intermediate.mkv` (188 MB), partial encodes, and the rejected bleed version. They stayed on the previous bot's computer.
