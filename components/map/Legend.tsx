import { HOTSPOT_COLORS, HOTSPOT_LABELS, HOTSPOT_TYPES } from "@/lib/map/hotspot-style";

export default function Legend() {
  return (
    <div className="absolute right-4 bottom-4 z-10 rounded-lg bg-cream/95 p-3 text-sm shadow-md">
      <p className="mb-2 font-medium text-brand">Legenda</p>
      <ul className="space-y-1">
        {HOTSPOT_TYPES.map((type) => (
          <li key={type} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: HOTSPOT_COLORS[type] }}
            />
            <span className="text-brand">{HOTSPOT_LABELS[type]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
