import { GRAYSCALE, layers as basemapLayers } from "@protomaps/basemaps";
import type { StyleSpecification } from "maplibre-gl";

const ATTRIBUTION =
  '© <a href="https://openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors, ' +
  '© <a href="https://protomaps.com" target="_blank">Protomaps</a>';

/** Builds a MapLibre style backed by a self-hosted PMTiles basemap archive. */
export function buildBasemapStyle(tilesUrl: string): StyleSpecification {
  return {
    version: 8,
    // Self-hosted (public/fonts, public/sprites — see
    // public/fetch-basemap-assets.sh) instead of protomaps.github.io: one
    // less third-party DNS/TLS round trip per page load. Matches the "Noto
    // Sans Regular/Medium/Italic" font stack most basemap layers use.
    // Place-name labels additionally reference a hardcoded "Open Sans
    // Regular,Arial Unicode MS Regular" combined stack for wide script
    // coverage that isn't hosted here; those fall back to locally rendered
    // glyphs (a MapLibre built-in fallback, not a broken map).
    glyphs: "/fonts/{fontstack}/{range}.pbf",
    // @protomaps/basemaps v5.7's sprite icon names (park, forest,
    // generic_shield-*) only match the "v4" spritesheet, not "v3". MapLibre
    // requires the sprite URL to be absolute (unlike glyphs); this function
    // only ever runs client-side (dynamically imported, ssr:false), so
    // `window` is safe to use here.
    sprite: `${window.location.origin}/sprites/light`,
    sources: {
      protomaps: {
        type: "vector",
        url: `pmtiles://${tilesUrl}`,
        attribution: ATTRIBUTION,
      },
    },
    layers: basemapLayers("protomaps", GRAYSCALE, { lang: "nl" }),
  };
}
