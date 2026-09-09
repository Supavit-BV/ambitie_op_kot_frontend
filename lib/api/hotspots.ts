import { apiFetch } from "@/lib/api/client";
import type { Hotspot } from "@/types";

export function getHotspots(): Promise<Hotspot[]> {
  return apiFetch<Hotspot[]>("/api/v1/hotspots/");
}
