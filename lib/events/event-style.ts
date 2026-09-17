import { HOTSPOT_COLORS } from "@/lib/map/hotspot-style";
import type { Event, EventCategory } from "@/types";

/** Neutral accent for events without a hotspot (online sessions, off-site meetups). */
const NEUTRAL_ACCENT = "#64748b";

/** Theme an event by the type of place it's hosted at — same palette as the map. */
export function getEventAccentColor(event: Pick<Event, "hotspot">): string {
  return event.hotspot ? HOTSPOT_COLORS[event.hotspot.type] : NEUTRAL_ACCENT;
}

export const EVENT_CATEGORY_LABELS: Record<EventCategory, string> = {
  networking: "Netwerken",
  workshop: "Workshop",
  info_session: "Infosessie",
  pitch: "Pitch",
  social: "Sociaal",
  conference: "Conferentie",
};

export const EVENT_CATEGORIES = Object.keys(EVENT_CATEGORY_LABELS) as EventCategory[];
