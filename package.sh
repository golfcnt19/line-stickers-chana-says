#!/usr/bin/env bash
# Build a ZIP in the layout LINE Creators Market accepts for bulk upload:
# main.png, tab.png, 01.png .. 08.png  (no subfolder, no extra files)
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NAME="$(basename "$ROOT")"
STAGE="$(mktemp -d)"; trap 'rm -rf "$STAGE"' EXIT

cp "$ROOT/build/main.png" "$STAGE/main.png"
cp "$ROOT/build/tab.png"  "$STAGE/tab.png"
i=1
for f in "$ROOT"/build/[0-9]*.png; do
  printf -v n '%02d' "$i"
  cp "$f" "$STAGE/$n.png"
  i=$((i + 1))
done

OUT="$ROOT/$NAME.zip"
rm -f "$OUT"
(cd "$STAGE" && zip -q -X "$OUT" main.png tab.png [0-9][0-9].png)
echo "$OUT"
unzip -Z1 "$OUT"
