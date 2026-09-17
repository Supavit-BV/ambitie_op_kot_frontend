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

export interface HotspotTalentShortlist {
  hotspot: Hotspot;
  profiles: Profile[];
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
  hotspot_id: number | null;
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
  hotspot: Hotspot | null;
  shortlist: Shortlist | null;
}

export type EventCategory =
  "networking" | "workshop" | "info_session" | "pitch" | "social" | "conference";

export interface Event {
  id: number;
  title: string;
  description: string | null;
  category: EventCategory;
  location: string | null;
  url: string | null;
  starts_at: string;
  ends_at: string | null;
  hotspot: Hotspot | null;
}

export type RsvpStatus = "interested" | "going";

export interface EventAttendee {
  status: RsvpStatus;
  profile: Profile;
}

export interface EventDetail extends Event {
  attendees: EventAttendee[];
}
