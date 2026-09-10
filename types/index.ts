export type UserRole = "public" | "user" | "admin";

export type HotspotType = "coworking" | "school" | "koffieshop" | "bibliotheek" | "faciliteit";

export interface Hotspot {
  id: number;
  name: string;
  type: HotspotType;
  latitude: number;
  longitude: number;
  address: string | null;
  opening_hours: string | null;
  website: string | null;
  benefits: string | null;
}

export interface Badge {
  id: number;
  label: string;
  awarded_by: string;
  awarded_at: string;
}

export interface Profile {
  id: number;
  name: string;
  avatar_url: string | null;
  school: string | null;
  skills: string | null;
  offering: string | null;
  availability: string | null;
  hotspot_id: number | null;
  verified: boolean;
  badges: Badge[];
  created_at: string;
}

export type MatchmakingStatus = "intake" | "in_progress" | "completed";

export interface MatchmakingRequest {
  id: number;
  requester_name: string;
  requester_email: string;
  requester_context: string | null;
  filters: Record<string, unknown>;
  status: MatchmakingStatus;
  created_at: string;
}

export interface ShortlistCandidate {
  position: number;
  profile: Profile;
}

export interface Shortlist {
  id: number;
  matchmaking_request_id: number;
  share_token: string;
  created_by: string;
  created_at: string;
  candidates: ShortlistCandidate[];
}

export interface MatchmakingRequestDetail extends MatchmakingRequest {
  shortlist: Shortlist | null;
}
