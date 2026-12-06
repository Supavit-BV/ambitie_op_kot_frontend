#!/usr/bin/env bash
# Downloads a regional PMTiles basemap extract (Gent, BE by default) from the
# public Protomaps daily build, using the `pmtiles` CLI (go-pmtiles).
#
# Usage: ./fetch-tiles.sh [bbox] [output-name]
#   ./fetch-tiles.sh                                  # Gent, default bbox
#   ./fetch-tiles.sh 4.30,50.75,4.45,50.90 brussel     # custom region
set -euo pipefail

BBOX="${1:-3.55,50.95,3.90,51.22}"
NAME="${2:-ghent}"
OUTPUT="$(dirname "$0")/${NAME}.pmtiles"

if ! command -v pmtiles >/dev/null 2>&1; then
  echo "pmtiles CLI not found. Install it from:"
  echo "  https://github.com/protomaps/go-pmtiles/releases"
  exit 1
fi

# The build only keeps a rolling window of recent daily builds, so probe
# backwards from today until one exists.
SOURCE=""
for days_ago in 0 1 2 3 4 5; do
  candidate_date="$(date -u -d "-${days_ago} days" +%Y%m%d 2>/dev/null || date -u -v-"${days_ago}"d +%Y%m%d)"
  candidate="https://build.protomaps.com/${candidate_date}.pmtiles"
  if curl -s -o /dev/null -w "%{http_code}" -I "$candidate" | grep -q "^200$"; then
    SOURCE="$candidate"
    break
  fi
done

if [ -z "$SOURCE" ]; then
  echo "Could not find a recent Protomaps daily build. See https://protomaps.com/downloads for alternatives."
  exit 1
fi

echo "Extracting bbox ${BBOX} from ${SOURCE} into ${OUTPUT}..."
TEMPORARY_DIRECTORY="$(mktemp -d "$(dirname "$OUTPUT")/.tiles.XXXXXXXX")"
trap 'rm -rf "$TEMPORARY_DIRECTORY"' EXIT
pmtiles extract "${SOURCE}" "${TEMPORARY_DIRECTORY}/archive.pmtiles" --bbox="${BBOX}"
pmtiles verify "${TEMPORARY_DIRECTORY}/archive.pmtiles"
mv "${TEMPORARY_DIRECTORY}/archive.pmtiles" "${OUTPUT}"
