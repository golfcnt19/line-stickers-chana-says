#!/usr/bin/env bash
# Contact sheet of every rendered sticker on a chat-like background.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP="$(mktemp -d)"; P="$(mktemp -d)"; trap 'rm -rf "$TMP" "$P"' EXIT
mkdir -p "$ROOT/preview"
{
  echo '<!doctype html><meta charset="utf-8"><style>
  body{margin:0;background:#8DA5C4}
  .grid{display:grid;grid-template-columns:repeat(4,370px);gap:8px;padding:8px}
  .c{background:linear-gradient(45deg,#ddd 25%,transparent 25%,transparent 75%,#ddd 75%),
     linear-gradient(45deg,#ddd 25%,#fff 25%,#fff 75%,#ddd 75%);
     background-size:20px 20px;background-position:0 0,10px 10px}
  img{display:block}</style><div class="grid">'
  for f in "$ROOT"/build/[0-9]*.png "$ROOT"/build/main.png "$ROOT"/build/tab.png; do
    echo "<div class=\"c\"><img src=\"file://$f\"></div>"
  done
  echo '</div>'
} > "$TMP/sheet.html"
timeout 25 "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --user-data-dir="$P" --force-device-scale-factor=1 --window-size=1520,1030 \
  --screenshot="$ROOT/preview/sheet.png" "file://$TMP/sheet.html" >/dev/null 2>&1 || true
echo "preview/sheet.png"
