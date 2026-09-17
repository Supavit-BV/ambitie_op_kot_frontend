"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";

import type { Hotspot, HotspotTalentShortlist, HotspotType } from "@/types";
import { HOTSPOT_TYPES } from "@/lib/map/hotspot-style";
import SiteHeader from "@/components/map/SiteHeader";
import TypeFilterBar from "@/components/map/TypeFilterBar";
import MapSidebar from "@/components/map/MapSidebar";
import Legend from "@/components/map/Legend";

const HotspotMap = dynamic(() => import("@/components/map/HotspotMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-slate-500">Kaart laden...</div>
  ),
});

function matchesSearch(hotspot: Hotspot, query: string): boolean {
  if (!query) return true;
  return (
    hotspot.name.toLowerCase().includes(query) ||
    (hotspot.address?.toLowerCase().includes(query) ?? false)
  );
}

export default function MapExplorer({
  hotspots,
  talentShortlists,
  tilesUrl,
}: {
  hotspots: Hotspot[];
  talentShortlists: HotspotTalentShortlist[];
  tilesUrl: string;
}) {
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<Set<HotspotType>>(
    () => new Set(HOTSPOT_TYPES),
  );

  const query = search.trim().toLowerCase();

  const countsByType = useMemo(() => {
    const counts = Object.fromEntries(HOTSPOT_TYPES.map((type) => [type, 0])) as Record<
      HotspotType,
      number
    >;
    for (const hotspot of hotspots) {
      if (matchesSearch(hotspot, query)) counts[hotspot.type] += 1;
    }
    return counts;
  }, [hotspots, query]);

  const filtered = useMemo(
    () => hotspots.filter((h) => selectedTypes.has(h.type) && matchesSearch(h, query)),
    [hotspots, selectedTypes, query],
  );

  const filteredShortlists = useMemo(
    () => talentShortlists.filter((entry) => matchesSearch(entry.hotspot, query)),
    [talentShortlists, query],
  );

  function toggleType(type: HotspotType) {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <SiteHeader search={search} onSearchChange={setSearch} />
      <div className="flex min-h-0 flex-1">
        <MapSidebar shortlists={filteredShortlists} totalCount={talentShortlists.length} />
        <div className="relative min-h-0 flex-1">
          <TypeFilterBar selected={selectedTypes} onToggle={toggleType} counts={countsByType} />
          <HotspotMap hotspots={filtered} tilesUrl={tilesUrl} />
          <Legend />
        </div>
      </div>
    </main>
  );
}
