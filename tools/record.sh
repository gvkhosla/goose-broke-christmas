#!/usr/bin/env bash
# Renders videos/ and the link preview art, frame by frame. Needs node, ffmpeg and agent-browser.
set -euo pipefail
cd "$(dirname "$0")/.."
A="agent-browser --session goose-rec"; mkdir -p videos
take(){
  node tools/serve.mjs & local P=$!; sleep 1
  $A set viewport ${2:-1920} ${3:-1080} >/dev/null 2>&1; $A open "http://127.0.0.1:8791/?lang=en" >/dev/null 2>&1
  { echo "const TAKE='$1';"; cat tools/capture.js; } | $A eval --stdin
  $A errors; kill $P; wait $P 2>/dev/null || true
}
encode(){ # name seconds
  ffmpeg -v error -y -framerate 60 -i fr/f%04d.png -f f32le -ar 48000 -ac 1 -i fr/a.f32 \
    -filter_complex "[1]loudnorm=I=-16:TP=-1.5,afade=t=out:st=$(($2-1)).75:d=0.25[a]" -map 0:v -map "[a]" \
    -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -t "$2" "videos/$1.mp4"
}
take art; cp fr/og.png fr/icon.png .
take card; encode merry-christmas 5
take play; encode goose-mode 10
take phone 1080 1920; encode goose-mode-phone 10
$A close >/dev/null; rm -rf fr
ffmpeg -v error -y -i videos/goose-mode.mp4 -vf "fps=15,scale=768:-1:flags=neighbor,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=none" preview.gif
