#!/bin/sh
# Serve only the files that would be published (no private folders), on port 8001.
set -e
cd "$(dirname "$0")/.."
OUT="${TMPDIR:-/tmp}/kompre-publik"
rm -rf "$OUT" && mkdir -p "$OUT"
cp -R index.html version.json js data img "$OUT/"
rm -rf "$OUT/data-private"
cd "$OUT" && exec python3 -m http.server 8001
