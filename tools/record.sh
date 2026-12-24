#!/usr/bin/env bash
# Renders merry-christmas-x.mp4 frame by frame. Needs node, ffmpeg and agent-browser.
cd "$(dirname "$0")/.."
node tools/serve.mjs & P=$!; sleep 1; A="agent-browser --session xmas-rec"
$A set viewport 1920 1080 >/dev/null; $A set media no-preference >/dev/null 2>&1; $A open http://127.0.0.1:8791/ >/dev/null 2>&1; $A eval "0" >/dev/null
$A eval --stdin < tools/capture.js; $A errors; $A close; kill $P; ls fr | wc -l
ffmpeg -v error -y -framerate 60 -i fr/f%04d.png -f f32le -ar 48000 -ac 1 -i fr/a.f32 -filter_complex "[1]loudnorm=I=-16:TP=-1.5,afade=t=out:st=4.75:d=0.25[a]" -map 0:v -map "[a]" -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -t 5 merry-christmas-x.mp4
