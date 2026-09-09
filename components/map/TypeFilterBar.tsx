"use client";

import type { HotspotType } from "@/types";
import { HOTSPOT_COLORS, HOTSPOT_LABELS, HOTSPOT_TYPES } from "@/lib/map/hotspot-style";

interface TypeFilterBarProps {
  selected: Set<HotspotType>;
  onToggle: (type: HotspotType) => void;
  counts: Record<HotspotType, number>;
}

export default function TypeFilterBar({ selected, onToggle, counts }: TypeFilterBarProps) {
  return (
    <div className="absolute top-4 left-1/2 z-10 flex -translate-x-1/2 flex-wrap justify-center gap-2 rounded-full bg-cream/95 p-1.5 shadow-md">
      {HOTSPOT_TYPES.map((type) => {
        const active = selected.has(type);
        return (
          <button
            key={type}
            type="button"
            onClick={() => onToggle(type)}
            aria-pressed={active}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? "bg-brand text-cream" : "text-brand/60 hover:bg-sand/60"
            }`}
          >
            <span
              className="inline-block h-2 w-2 rounded-full ring-1 ring-white/50"
              style={{ backgroundColor: HOTSPOT_COLORS[type] }}
            />
            {HOTSPOT_LABELS[type]}
            <span className={active ? "opacity-70" : "opacity-50"}>{counts[type] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
