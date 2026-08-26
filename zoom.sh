#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
P="$(mktemp -d)"; trap 'rm -rf "$P"' EXIT
node "$ROOT/zoom.js"
timeout 25 "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --user-data-dir="$P" --force-device-scale-factor=1 --window-size=760,300 \
  --screenshot="$ROOT/preview/zoom.png" "file://$ROOT/preview/zoom.html" >/dev/null 2>&1 || true
echo "preview/zoom.png"
