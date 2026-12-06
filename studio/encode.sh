#!/usr/bin/env bash
# Encode the rendered frames with the synthesized score.
#   studio/encode.sh <scene> <fps> <out.mp4>
set -euo pipefail
SCENE="${1:-raenest-reel}"
FPS="${2:-60}"
OUT="${3:-renders/${SCENE}.mp4}"
FRAMES="renders/${SCENE}-frames"
SCORE="renders/raenest-score-14.wav"

[ -d "$FRAMES" ] || { echo "no frames at $FRAMES" >&2; exit 1; }
[ -f "$SCORE" ]  || { echo "no score at $SCORE (run: node studio/score.mjs)" >&2; exit 1; }

# H.264 / yuv420p / CRF 16, AAC 192k. -shortest trims the score to picture.
ffmpeg -y -loglevel error -stats \
  -framerate "$FPS" -i "$FRAMES/f%05d.png" \
  -i "$SCORE" \
  -map 0:v -map 1:a \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart -shortest \
  "$OUT"
echo "wrote $OUT"
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=nw=1 "$OUT"
