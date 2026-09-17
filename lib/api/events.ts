import { apiFetch } from "@/lib/api/client";
import type { Event, EventCategory, EventDetail, RsvpStatus } from "@/types";

export interface EventFilters {
  hotspotId?: number;
  categories?: EventCategory[];
  includePast?: boolean;
}

/** Upcoming events at our known places, soonest first (past events excluded by default). */
export function getEvents(filters: EventFilters = {}): Promise<Event[]> {
  const params = new URLSearchParams();
  if (filters.hotspotId !== undefined) params.set("hotspot_id", String(filters.hotspotId));
  if (filters.includePast) params.set("include_past", "true");
  for (const category of filters.categories ?? []) params.append("categories", category);

  const query = params.toString();
  return apiFetch<Event[]>(`/api/v1/events/${query ? `?${query}` : ""}`);
}

/** Public event detail, including who's interested in / going to it. */
export function getEvent(id: number): Promise<EventDetail> {
  return apiFetch<EventDetail>(`/api/v1/events/${id}`);
}

export function setEventRsvp(
  accessToken: string,
  eventId: number,
  eventStatus: RsvpStatus,
): Promise<EventDetail> {
  return apiFetch<EventDetail>(`/api/v1/events/${eventId}/rsvp`, {
    method: "PUT",
    accessToken,
    body: { status: eventStatus },
  });
}

export function cancelEventRsvp(accessToken: string, eventId: number): Promise<EventDetail> {
  return apiFetch<EventDetail>(`/api/v1/events/${eventId}/rsvp`, {
    method: "DELETE",
    accessToken,
  });
}
