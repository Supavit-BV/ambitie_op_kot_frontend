import type { Hotspot } from "@/types";
import { HOTSPOT_COLORS, HOTSPOT_LABELS } from "@/lib/map/hotspot-style";

interface MapSidebarProps {
  hotspots: Hotspot[];
  totalCount: number;
}

export default function MapSidebar({ hotspots, totalCount }: MapSidebarProps) {
  return (
    <aside className="flex min-h-0 w-80 shrink-0 flex-col border-r border-sand bg-cream">
      {/* Vervang deze gradient door een echte (gelicentieerde) stadsfoto van Gent
          zodra die beschikbaar is — bewust geen ongeclearde stockfoto gebruikt. */}
      <div className="flex shrink-0 flex-col justify-end bg-gradient-to-br from-brand-secondary to-brand p-4 text-cream">
        <p className="text-xs tracking-wide text-cream/70 uppercase">Gent</p>
        <h1 className="text-2xl font-semibold">Ontdek Gent</h1>
        <p className="mt-1 text-sm text-cream/80">
          {hotspots.length === totalCount
            ? `${totalCount} hotspots`
            : `${hotspots.length} van ${totalCount} hotspots`}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {hotspots.length === 0 ? (
          <p className="p-3 text-sm text-brand/60">
            Geen hotspots gevonden. Pas je zoekopdracht of filters aan.
          </p>
        ) : (
          <ul className="space-y-2">
            {hotspots.map((hotspot) => (
              <li key={hotspot.id} className="rounded-lg border border-sand bg-cream p-3">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: HOTSPOT_COLORS[hotspot.type] }}
                  />
                  <p className="truncate text-sm font-medium text-brand">{hotspot.name}</p>
                </div>
                <p className="mt-1 text-xs text-brand/60">
                  {HOTSPOT_LABELS[hotspot.type]}
                  {hotspot.address ? ` · ${hotspot.address}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
