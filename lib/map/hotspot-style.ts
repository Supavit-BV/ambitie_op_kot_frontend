import type { HotspotType } from "@/types";

export const HOTSPOT_COLORS: Record<HotspotType, string> = {
  coworking: "#2563eb",
  school: "#7c3aed",
  koffieshop: "#b45309",
  bibliotheek: "#059669",
  faciliteit: "#64748b",
};

export const HOTSPOT_LABELS: Record<HotspotType, string> = {
  coworking: "Coworking",
  school: "School / Campus",
  koffieshop: "Koffieshop",
  bibliotheek: "Bibliotheek",
  faciliteit: "Faciliteit",
};

export const HOTSPOT_TYPES = Object.keys(HOTSPOT_COLORS) as HotspotType[];

/** MapLibre "match" expression mapping a feature's `type` property to its legend color. */
export const HOTSPOT_COLOR_MATCH_EXPRESSION: unknown[] = [
  "match",
  ["get", "type"],
  ...HOTSPOT_TYPES.flatMap((type) => [type, HOTSPOT_COLORS[type]]),
  "#64748b",
];
