"use client";

import { useState } from "react";
import Link from "next/link";

import EventAttendeeList from "@/components/event/EventAttendeeList";
import EventRsvpControls from "@/components/event/EventRsvpControls";
import { EVENT_CATEGORY_LABELS, getEventAccentColor } from "@/lib/events/event-style";
import { formatEventWhen } from "@/lib/events/format-date";
import { HOTSPOT_LABELS } from "@/lib/map/hotspot-style";
import type { EventDetail } from "@/types";

export default function EventDetailView({ event: initialEvent }: { event: EventDetail }) {
  const [event, setEvent] = useState(initialEvent);
  const accentColor = getEventAccentColor(event);

  return (
    <>
      <div
        className="rounded-lg border border-sand bg-white p-5"
        style={{ borderTopColor: accentColor, borderTopWidth: 4 }}
      >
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

        <div className="mt-2 flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-brand/50 uppercase">
              {formatEventWhen(event.starts_at, event.ends_at)}
            </p>
            <h1 className="mt-0.5 text-2xl font-semibold text-brand">{event.title}</h1>
          </div>
          <span className="shrink-0 rounded-full bg-brand-secondary/10 px-2 py-0.5 text-xs text-brand-secondary">
            {EVENT_CATEGORY_LABELS[event.category]}
          </span>
        </div>

        {event.description && <p className="mt-3 text-brand/80">{event.description}</p>}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-brand/60">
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
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-medium text-foreground">Wie gaat er naartoe?</h2>
        <EventAttendeeList attendees={event.attendees} accentColor={accentColor} />
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-medium text-foreground">Doe je mee?</h2>
        <EventRsvpControls event={event} onUpdate={setEvent} />
      </section>
    </>
  );
}
