import { addProtocol, setWorkerUrl } from "maplibre-gl";
import { Protocol } from "pmtiles";

let registered = false;

/** Registers the `pmtiles://` protocol with maplibre-gl. Safe to call multiple times. */
export function ensurePmtilesProtocol(): void {
  if (registered) return;
  // Required under Turbopack (Next.js's bundler): it doesn't emit the worker's
  // maplibre-gl-shared.mjs sibling next to a bundler-resolved worker URL, so the
  // worker fails silently and vector tiles never load. See
  // scripts/copy-maplibre-worker.mjs, which copies both files into public/.
  setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
  const protocol = new Protocol();
  addProtocol("pmtiles", protocol.tile);
  registered = true;
}
