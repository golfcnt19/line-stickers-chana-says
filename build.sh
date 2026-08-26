#!/usr/bin/env bash
# Render svg/*.svg -> build/*.png at LINE Creators Market spec (transparent PNG).
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || { echo "Chrome not found at $CHROME"; exit 1; }

TMP="$(mktemp -d)"; PROFILE="$(mktemp -d)"
trap 'rm -rf "$TMP" "$PROFILE"' EXIT

node "$ROOT/gen.js"
mkdir -p "$ROOT/build"

render() {                       # render <svg> <w> <h> <outfile>
  local svg="$1" w="$2" h="$3" out="$4"
  local base; base="$(basename "$svg" .svg)"
  local html="$TMP/$base.html"
  { echo '<!doctype html><meta charset="utf-8">'
    echo '<style>html,body{margin:0;padding:0;background:transparent}svg{display:block}</style>'
    cat "$svg"
  } > "$html"
  rm -f "$out"
  # Chrome writes the screenshot but then refuses to exit on macOS -> cap it with timeout.
  timeout 25 "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --no-first-run --no-default-browser-check \
    --user-data-dir="$PROFILE/$base" --default-background-color=00000000 \
    --force-device-scale-factor=1 --window-size="$w,$h" \
    --screenshot="$out" "file://$html" >/dev/null 2>&1 || true
}

# render everything in parallel; each Chrome instance gets its own profile dir
for svg in "$ROOT"/svg/[0-9]*.svg; do
  render "$svg" 370 320 "$ROOT/build/$(basename "$svg" .svg).png" &
done
render "$ROOT/svg/main.svg" 240 240 "$ROOT/build/main.png" &
render "$ROOT/svg/tab.svg"   96  74 "$ROOT/build/tab.png" &
wait

echo
printf '%-22s %-11s %-7s %-6s %s\n' FILE SIZE_PX BYTES ALPHA SPEC
ok=1
for png in "$ROOT"/build/*.png; do
  n="$(basename "$png")"
  case "$n" in _*) continue ;; esac
  w=$(sips -g pixelWidth  "$png" | awk '/pixelWidth/{print $2}')
  h=$(sips -g pixelHeight "$png" | awk '/pixelHeight/{print $2}')
  a=$(sips -g hasAlpha    "$png" | awk '/hasAlpha/{print $2}')
  b=$(stat -f%z "$png")
  case "$n" in
    main.png) lim_w=240; lim_h=240; max=1048576 ;;
    tab.png)  lim_w=96;  lim_h=74;  max=1048576 ;;
    *)        lim_w=370; lim_h=320; max=1048576 ;;
  esac
  verdict=OK
  [ "$w" -le "$lim_w" ] && [ "$h" -le "$lim_h" ] || verdict="BAD-SIZE"
  [ $((w % 2)) -eq 0 ] && [ $((h % 2)) -eq 0 ] || verdict="BAD-ODD"
  [ "$b" -le "$max" ] || verdict="BAD-BYTES"
  [ "$a" = "yes" ] || verdict="BAD-ALPHA"
  [ "$verdict" = OK ] || ok=0
  printf '%-22s %-11s %-7s %-6s %s\n' "$n" "${w}x${h}" "$b" "$a" "$verdict"
done
echo
[ "$ok" = 1 ] && echo "ทุกไฟล์ผ่านสเปก LINE" || { echo "มีไฟล์ไม่ผ่านสเปก"; exit 1; }
