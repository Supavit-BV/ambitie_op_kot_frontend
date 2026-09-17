import { apiFetch } from "@/lib/api/client";
import type { Hotspot, HotspotTalentShortlist, Profile } from "@/types";

export function getHotspots(): Promise<Hotspot[]> {
  return apiFetch<Hotspot[]>("/api/v1/hotspots/");
}

export function getHotspot(id: number): Promise<Hotspot> {
  return apiFetch<Hotspot>(`/api/v1/hotspots/${id}`);
}

/** Per-location "top talent" preview, one entry per hotspot (all types by default). */
export function getTalentShortlists(): Promise<HotspotTalentShortlist[]> {
  return apiFetch<HotspotTalentShortlist[]>("/api/v1/hotspots/talent-shortlist");
}

/** Same preview, narrowed to a single hotspot — e.g. for that hotspot's own page. */
export async function getTalentShortlistForHotspot(hotspotId: number): Promise<Profile[]> {
  const [entry] = await apiFetch<HotspotTalentShortlist[]>(
    `/api/v1/hotspots/talent-shortlist?hotspot_id=${hotspotId}`,
  );
  return entry?.profiles ?? [];
}
