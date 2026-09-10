import { apiFetch } from "@/lib/api/client";
import type { Profile } from "@/types";

export interface ProfileFilters {
  school?: string;
  skills?: string;
  badge?: string;
  availability?: string;
  verified?: boolean;
}

export function getProfiles(accessToken: string, filters: ProfileFilters = {}): Promise<Profile[]> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const query = params.toString();
  return apiFetch<Profile[]>(`/api/v1/profiles/${query ? `?${query}` : ""}`, { accessToken });
}
