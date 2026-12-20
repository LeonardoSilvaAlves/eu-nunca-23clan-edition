#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
magick dist/party-avatars.webp -crop 256x256 +repage "$tmp/tile-%d.png"
for mode in idle celebrate penalty relieved; do
  for f in {0..7}; do
    for i in {0..11}; do
      k=$(( (f+i*3)%8 ))
      case $mode in
        idle) angles=(0 1 2 1 0 -1 -2 -1); sizes=(107 108 110 108 107 106 105 106);;
        celebrate) angles=(-3 -7 -4 0 4 7 3 0); sizes=(104 110 118 114 105 110 118 110);;
        penalty) angles=(0 -7 8 -6 5 -3 2 0); sizes=(109 104 100 102 103 105 107 109);;
        relieved) angles=(0 2 4 3 0 -2 -3 -1); sizes=(106 108 112 114 112 108 106 105);;
      esac
      a=$((angles[k] * (1+i%2))); s=${sizes[k]}
      magick "$tmp/tile-$i.png" -resize "${s}x${s}" -background '#10182c' -rotate "$a" -gravity center -extent 112x112 "$tmp/current-$i.png"
    done
    files=(); for i in {0..11}; do files+=("$tmp/current-$i.png"); done
    magick montage "${files[@]}" -tile 4x3 -geometry 112x112+0+0 -background '#10182c' "$tmp/frame-$f.png"
  done
  delay=15; [[ $mode == idle ]] && delay=23
  magick -delay "$delay" "$tmp"/frame-{0..7}.png -colors 96 -loop 0 -layers Optimize "dist/avatars-$mode.gif"
done
