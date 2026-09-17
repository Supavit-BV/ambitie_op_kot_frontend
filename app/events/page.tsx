import Link from "next/link";

import SiteHeader from "@/components/map/SiteHeader";
import EventCard from "@/components/event/EventCard";
import { getEvents } from "@/lib/api/events";
import { EVENT_CATEGORIES, EVENT_CATEGORY_LABELS } from "@/lib/events/event-style";
import type { EventCategory } from "@/types";

// Events change continuously and the backend may be unreachable at build
// time — always render this route per-request (same reasoning as app/page.tsx).
export const dynamic = "force-dynamic";

function isEventCategory(value: string): value is EventCategory {
  return (EVENT_CATEGORIES as string[]).includes(value);
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = category && isEventCategory(category) ? category : undefined;

  const events = await getEvents({ categories: activeCategory ? [activeCategory] : undefined });

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-6 py-10">
        <h1 className="text-2xl font-semibold text-foreground">Events</h1>
        <p className="mt-1 text-foreground/70">Aankomende events op onze bekende locaties.</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href="/events"
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              !activeCategory ? "bg-brand text-cream" : "bg-brand/10 text-brand hover:bg-brand/20"
            }`}
          >
            Alles
          </Link>
          {EVENT_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/events?category=${cat}`}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-brand text-cream"
                  : "bg-brand/10 text-brand hover:bg-brand/20"
              }`}
            >
              {EVENT_CATEGORY_LABELS[cat]}
            </Link>
          ))}
        </div>

        {events.length === 0 ? (
          <p className="mt-8 text-foreground/60">Geen aankomende events gevonden.</p>
        ) : (
          <div className="mt-6 space-y-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
