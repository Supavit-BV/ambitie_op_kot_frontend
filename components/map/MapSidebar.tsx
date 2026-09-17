import Link from "next/link";

import type { HotspotTalentShortlist } from "@/types";
import { HOTSPOT_COLORS, HOTSPOT_LABELS } from "@/lib/map/hotspot-style";
import LocationAvatarRow from "@/components/hotspot/LocationAvatarRow";

interface MapSidebarProps {
  shortlists: HotspotTalentShortlist[];
  totalCount: number;
}

export default function MapSidebar({ shortlists, totalCount }: MapSidebarProps) {
  const peopleCount = shortlists.reduce((sum, entry) => sum + entry.profiles.length, 0);

  // Locations with people first (most profiles first), so the talent itself
  // is what you see without scrolling past dozens of empty campuses.
  const sorted = [...shortlists].sort((a, b) => {
    if (a.profiles.length !== b.profiles.length) return b.profiles.length - a.profiles.length;
    return a.hotspot.name.localeCompare(b.hotspot.name);
  });

  return (
    <aside className="flex min-h-0 w-96 shrink-0 flex-col border-r border-sand bg-cream">
      {/* Vervang deze gradient door een echte (gelicentieerde) stadsfoto van Gent
          zodra die beschikbaar is — bewust geen ongeclearde stockfoto gebruikt. */}
      <div className="flex shrink-0 flex-col justify-end bg-gradient-to-br from-brand-secondary to-brand p-4 text-cream">
        <p className="text-xs tracking-wide text-cream/70 uppercase">Gent</p>
        <h1 className="text-2xl font-semibold">Talent Shortlist</h1>
        <p className="mt-1 text-sm text-cream/80">
          {peopleCount} profielen ·{" "}
          {shortlists.length === totalCount
            ? `${totalCount} locaties`
            : `${shortlists.length} van ${totalCount} locaties`}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {sorted.length === 0 ? (
          <p className="p-3 text-sm text-brand/60">
            Geen locaties gevonden. Pas je zoekopdracht aan.
          </p>
        ) : (
          <ul className="space-y-2">
            {sorted.map(({ hotspot, profiles }) => (
              <li key={hotspot.id} className="rounded-lg border border-sand bg-cream p-3">
                <Link href={`/hotspots/${hotspot.id}`} className="block hover:opacity-80">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: HOTSPOT_COLORS[hotspot.type] }}
                    />
                    <p className="truncate text-sm font-medium text-brand">{hotspot.name}</p>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="shrink-0 rounded-full bg-sand px-2 py-0.5 text-[10px] font-medium tracking-wide text-brand/70 uppercase">
                      {HOTSPOT_LABELS[hotspot.type]}
                    </span>
                    {hotspot.address && (
                      <span className="truncate text-xs text-brand/50">{hotspot.address}</span>
                    )}
                  </div>
                </Link>

                <div className="mt-3">
                  <LocationAvatarRow
                    hotspotId={hotspot.id}
                    profiles={profiles}
                    accentColor={HOTSPOT_COLORS[hotspot.type]}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
