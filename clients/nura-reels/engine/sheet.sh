#!/bin/sh
# engine/sheet.sh <reel> <columns> <t1,t2,...>  -> out/<reel>-sheet.jpg (contact sheet for review; SAMPLES=4 for a quick 3D look)
cd "$(dirname "$0")/.." || exit 1
o=$(echo "$1" | tr @ -) # a version like name@5-tage writes to out/name-5-tage
rm -f "out/$o"/still-*.jpg
node engine/render.mjs "$1" --still "$3" --samples "${SAMPLES:-}" || exit 1
ffmpeg -y -loglevel error -pattern_type glob -i "out/$o/still-*.jpg" -vf "scale=${W:-300}:-1,tile=$2x$(( ($(ls "out/$o"/still-*.jpg | wc -l) + $2 - 1) / $2 )):padding=8" -frames:v 1 "out/$o-sheet.jpg"
