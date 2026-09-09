import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

// Turbopack (Next.js's dev/build bundler) turns
// `new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url)` into a
// hashed asset without emitting the worker's `maplibre-gl-shared.mjs` sibling,
// so the worker fails on its first import and the map never requests a tile.
// Serving both files from public/ and pointing setWorkerUrl() at them avoids
// the bundler entirely. See lib/map/pmtiles-protocol.ts.
const dist = path.join(
  path.dirname(createRequire(import.meta.url).resolve("maplibre-gl/package.json")),
  "dist",
);
const dest = path.join(process.cwd(), "public", "maplibre");

mkdirSync(dest, { recursive: true });
for (const file of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"]) {
  copyFileSync(path.join(dist, file), path.join(dest, file));
}
