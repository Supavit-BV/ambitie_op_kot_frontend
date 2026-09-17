import Link from "next/link";

import { EVENT_CATEGORY_LABELS, getEventAccentColor } from "@/lib/events/event-style";
import { formatEventWhen } from "@/lib/events/format-date";
import { HOTSPOT_LABELS } from "@/lib/map/hotspot-style";
import type { Event } from "@/types";

interface EventCardProps {
  event: Event;
}

/** Card themed to the event's hotspot (color from the same palette as the map),
 * clickable through to the event's own detail page. */
export default function EventCard({ event }: EventCardProps) {
  const accentColor = getEventAccentColor(event);

  return (
    <div
      className="overflow-hidden rounded-lg border border-sand bg-white text-sm"
      style={{ borderLeftColor: accentColor, borderLeftWidth: 4 }}
    >
      <Link href={`/events/${event.id}`} className="block p-4 transition-colors hover:bg-sand/20">
        <div
          className="flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: accentColor }}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          {event.hotspot ? HOTSPOT_LABELS[event.hotspot.type] : "Online / extern"}
        </div>

        <div className="mt-1.5 flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-brand/50 uppercase">
              {formatEventWhen(event.starts_at, event.ends_at)}
            </p>
            <h3 className="mt-0.5 font-medium text-brand">{event.title}</h3>
          </div>
          <span className="shrink-0 rounded-full bg-brand-secondary/10 px-2 py-0.5 text-xs text-brand-secondary">
            {EVENT_CATEGORY_LABELS[event.category]}
          </span>
        </div>

        {event.description && <p className="mt-2 text-brand/80">{event.description}</p>}
      </Link>

      {(event.hotspot || event.location || event.url) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-sand/60 px-4 py-2 text-xs text-brand/60">
          {event.hotspot && (
            <Link href={`/hotspots/${event.hotspot.id}`} className="underline hover:text-brand">
              {event.hotspot.name}
            </Link>
          )}
          {event.location && <span>{event.location}</span>}
          {event.url && (
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand"
            >
              Meer info
            </a>
          )}
        </div>
      )}
    </div>
  );
}
