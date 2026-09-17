import { getHotspots, getTalentShortlists } from "@/lib/api/hotspots";
import MapExplorer from "@/components/map/MapExplorer";

// Hotspot data changes continuously (new profiles/badges) and the backend may
// be unreachable at build time (e.g. host.docker.internal only resolves
// inside a running container) — always render this route per-request.
export const dynamic = "force-dynamic";

const TILES_URL = process.env.NEXT_PUBLIC_MAP_TILES_URL ?? "/tiles/ghent.pmtiles";

export default async function Home() {
  const [hotspots, talentShortlists] = await Promise.all([getHotspots(), getTalentShortlists()]);

  return <MapExplorer hotspots={hotspots} talentShortlists={talentShortlists} tilesUrl={TILES_URL} />;
}
