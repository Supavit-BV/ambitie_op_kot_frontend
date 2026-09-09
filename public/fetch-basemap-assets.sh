#!/usr/bin/env bash
# Downloads the fonts (glyph PBFs) and sprite images that the Protomaps
# basemap style needs, and self-hosts them under public/fonts and
# public/sprites — same reasoning as public/tiles/fetch-tiles.sh: no
# third-party runtime dependency, one less DNS/TLS round trip per page load.
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"

if [ -d "$DIR/fonts/Noto Sans Regular" ] && [ -f "$DIR/sprites/light.png" ]; then
  echo "Already present in $DIR/fonts and $DIR/sprites — nothing to do."
  exit 0
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "Downloading protomaps/basemaps-assets..."
curl -sL "https://codeload.github.com/protomaps/basemaps-assets/tar.gz/refs/heads/main" -o "$TMP/assets.tar.gz"
tar xzf "$TMP/assets.tar.gz" -C "$TMP"

SRC="$TMP/basemaps-assets-main"

mkdir -p "$DIR/fonts" "$DIR/sprites"
for font in "Noto Sans Regular" "Noto Sans Medium" "Noto Sans Italic"; do
  rm -rf "$DIR/fonts/$font"
  cp -r "$SRC/fonts/$font" "$DIR/fonts/$font"
done
cp "$SRC"/sprites/v4/light.png "$SRC"/sprites/v4/light.json \
   "$SRC"/sprites/v4/light@2x.png "$SRC"/sprites/v4/light@2x.json \
   "$DIR/sprites/"

echo "Done: $DIR/fonts/{Noto Sans Regular,Medium,Italic} and $DIR/sprites/light*"
