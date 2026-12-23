#!/usr/bin/env bash
# Rebuild the Build the Suit v4 trailer (2560x1440) from the files in handover/teaser/.
# Usage:  bash handover/teaser/v4/rebuild_v4.sh [output.mp4]
# Needs: python3 + numpy + Pillow, ffmpeg/ffprobe, and the fonts Exo 2 and Orbitron
#        (system path /usr/share/fonts/truetype/sand-box/google/, or the copies in
#        handover/teaser/sources/checkride-intro/fonts/ - see README.md in v4/).
# Steps: 1) level the original voice clips  2) rebuild the music loop
#        3) remix the soundtrack from the clean stems with the 3 new v4 takes
#        4) patch the 2560x1440 master frames (BUILDER chips, new stats, title, pill)
#        5) final H.264/AAC encode with the exact v3 settings, +faststart.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"          # handover/teaser/v4
TEASER="$(dirname "$HERE")"
S="$HERE/scripts"; W="$HERE/work"
OUT="${1:-$W/build-the-suit-teaser-v4-rebuilt.mp4}"
mkdir -p "$W/vo"

echo "[1/5] leveling original voice clips"
cp "$TEASER"/sources/vo/*.mp3 "$TEASER"/sources/vo/dur.json "$W/vo/"
( cd "$W" && python3 "$S/prep.py" )

echo "[2/5] rebuilding music loop (loop_9.wav)"
ffmpeg -v error -y -i "$TEASER/audio/source.mp3" "$W/src.wav"
cp "$TEASER/audio/build.py" "$W/"
( cd "$W" && python3 build.py 9 >/dev/null )

echo "[3/5] clean stem remix with the new v4 takes (A5, A6, V8)"
( cd "$W" && python3 "$S/build_new.py" new )
cp "$W/new_final.wav" "$W/v4_audio_clean.wav"

echo "[4/5] patching video frames -> near-lossless intermediate (crf 12, PCM audio)"
( cd "$W" && python3 "$S/run_v4.py" "$W/v4_intermediate.mkv" )

echo "[5/5] final encode (libx264 preset slow, crf 22, maxrate 2300k, bufsize 4600k; AAC 192k; +faststart)"
ffmpeg -v error -y -i "$W/v4_intermediate.mkv" -map 0:v -map 0:a \
  -c:v libx264 -preset slow -crf 22 -maxrate 2300k -bufsize 4600k -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart "$OUT"

ls -l "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' || true
