#!/usr/bin/env bash
# Downloads the fonts (glyph PBFs) and sprite images that the Protomaps
# basemap style needs, and self-hosts them under public/fonts and
# public/sprites — same reasoning as public/tiles/fetch-tiles.sh: no
# third-party runtime dependency, one less DNS/TLS round trip per page load.
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

REVISION="028c18f713baecad011301ff7a69acc39bcc2ae7"
SHA256="57e40e8c512bd8042d0a3a251f19d0d1c8523ad963c666c3c6643bada4dc92d0"
echo "Downloading protomaps/basemaps-assets at $REVISION..."
curl -fsSL "https://codeload.github.com/protomaps/basemaps-assets/tar.gz/$REVISION" -o "$TMP/assets.tar.gz"
node -e 'const fs = require("node:fs"); const crypto = require("node:crypto"); const actual = crypto.createHash("sha256").update(fs.readFileSync(process.argv[1])).digest("hex"); if (actual !== process.argv[2]) { console.error("Basemap asset checksum mismatch"); process.exit(1); }' "$TMP/assets.tar.gz" "$SHA256"
tar xzf "$TMP/assets.tar.gz" -C "$TMP"

SRC="$TMP/basemaps-assets-$REVISION"

mkdir -p "$DIR/fonts" "$DIR/sprites"
for font in "Noto Sans Regular" "Noto Sans Medium" "Noto Sans Italic"; do
  rm -rf "$DIR/fonts/$font"
  cp -r "$SRC/fonts/$font" "$DIR/fonts/$font"
done
cp "$SRC"/sprites/v4/light.png "$SRC"/sprites/v4/light.json \
   "$SRC"/sprites/v4/light@2x.png "$SRC"/sprites/v4/light@2x.json \
   "$DIR/sprites/"

echo "Done: $DIR/fonts/{Noto Sans Regular,Medium,Italic} and $DIR/sprites/light*"
