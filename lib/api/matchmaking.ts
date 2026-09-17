import { apiFetch } from "@/lib/api/client";
import type { MatchmakingRequest, MatchmakingRequestDetail, Shortlist } from "@/types";

export function getMatchmakingRequests(accessToken: string): Promise<MatchmakingRequest[]> {
  return apiFetch<MatchmakingRequest[]>("/api/v1/matchmaking/", { accessToken });
}

export function getMatchmakingRequest(
  accessToken: string,
  id: number,
): Promise<MatchmakingRequestDetail> {
  return apiFetch<MatchmakingRequestDetail>(`/api/v1/matchmaking/${id}`, { accessToken });
}

export function createMatchmakingRequest(
  accessToken: string,
  payload: {
    requester_name: string;
    requester_email: string;
    requester_context?: string;
    hotspot_id: number;
  },
): Promise<MatchmakingRequest> {
  return apiFetch<MatchmakingRequest>("/api/v1/matchmaking/", {
    method: "POST",
    accessToken,
    body: payload,
  });
}

export function setShortlist(
  accessToken: string,
  requestId: number,
  profileIds: number[],
): Promise<Shortlist> {
  return apiFetch<Shortlist>(`/api/v1/matchmaking/${requestId}/shortlist`, {
    method: "PUT",
    accessToken,
    body: { profile_ids: profileIds },
  });
}

export function getShortlistByShareToken(shareToken: string): Promise<Shortlist> {
  return apiFetch<Shortlist>(`/api/v1/matchmaking/shortlist/${shareToken}`);
}
