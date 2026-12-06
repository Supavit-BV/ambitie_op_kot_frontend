import { getHotspots, getTalentShortlists } from "@/lib/api/hotspots";
import MapExplorer from "@/components/map/MapExplorer";
import { Suspense } from "react";

// Hotspot data changes continuously (new profiles/badges) and the backend may
// be unreachable at build time (e.g. host.docker.internal only resolves
// inside a running container) — always render this route per-request.
export const dynamic = "force-dynamic";

const TILES_URL = process.env.NEXT_PUBLIC_MAP_TILES_URL ?? "/tiles/ghent.pmtiles";

export default function Home() {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Suspense
        fallback={
          <main className="flex flex-1 items-center justify-center text-slate-500" role="status">
            Kaart laden...
          </main>
        }
      >
        <HomeMap />
      </Suspense>
    </div>
  );
}

async function HomeMap() {
  const [hotspots, talentShortlists] = await Promise.all([getHotspots(), getTalentShortlists()]);

  return (
    <MapExplorer hotspots={hotspots} talentShortlists={talentShortlists} tilesUrl={TILES_URL} />
  );
}
