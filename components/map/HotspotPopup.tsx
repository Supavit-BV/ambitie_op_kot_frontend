import Link from "next/link";

import type { Hotspot } from "@/types";
import { HOTSPOT_LABELS } from "@/lib/map/hotspot-style";

export default function HotspotPopup({ hotspot }: { hotspot: Hotspot }) {
  return (
    <div className="min-w-48 max-w-64 space-y-1 p-1 text-sm text-brand">
      <p className="text-xs font-medium tracking-wide text-brand/60 uppercase">
        {HOTSPOT_LABELS[hotspot.type]}
      </p>
      <h3 className="text-base font-semibold">{hotspot.name}</h3>
      {hotspot.address && <p>{hotspot.address}</p>}
      {hotspot.opening_hours && <p className="text-brand/70">{hotspot.opening_hours}</p>}
      {hotspot.benefits && <p className="text-brand/70">{hotspot.benefits}</p>}
      <div className="flex items-center gap-3 pt-1">
        <Link
          href={`/hotspots/${hotspot.id}`}
          className="inline-block font-medium text-brand-secondary underline"
        >
          Bekijk locatie
        </Link>
        {hotspot.website && (
          <a
            href={hotspot.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-brand-secondary underline"
          >
            Website
          </a>
        )}
      </div>
    </div>
  );
}
