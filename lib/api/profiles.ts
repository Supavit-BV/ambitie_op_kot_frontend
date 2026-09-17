import { apiFetch } from "@/lib/api/client";
import type { Profile } from "@/types";

export interface ProfileFilters {
  school?: string;
  skills?: string;
  badge?: string;
  availability?: string;
  verified?: boolean;
}

export interface ProfileUpsertPayload {
  name: string;
  avatar_url?: string | null;
  school?: string | null;
  skills?: string | null;
  offering?: string | null;
  availability?: string | null;
  hotspot_id?: number | null;
}

export function getProfiles(accessToken: string, filters: ProfileFilters = {}): Promise<Profile[]> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const query = params.toString();
  return apiFetch<Profile[]>(`/api/v1/profiles/${query ? `?${query}` : ""}`, { accessToken });
}

/** Public profile detail — no auth required. */
export function getProfile(id: number): Promise<Profile> {
  return apiFetch<Profile>(`/api/v1/profiles/${id}`);
}

export function getMyProfile(accessToken: string): Promise<Profile> {
  return apiFetch<Profile>("/api/v1/profiles/me", { accessToken });
}

export function upsertMyProfile(
  accessToken: string,
  payload: ProfileUpsertPayload,
): Promise<Profile> {
  return apiFetch<Profile>("/api/v1/profiles/me", { method: "PUT", accessToken, body: payload });
}
