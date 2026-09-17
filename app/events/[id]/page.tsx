import Link from "next/link";
import { notFound } from "next/navigation";

import EventDetailView from "@/components/event/EventDetailView";
import SiteHeader from "@/components/map/SiteHeader";
import { getEvent } from "@/lib/api/events";

export const dynamic = "force-dynamic";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const eventId = Number(id);
  if (!Number.isInteger(eventId)) notFound();

  const event = await getEvent(eventId).catch(() => null);
  if (!event) notFound();

  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-6 py-10">
        <Link href="/events" className="text-sm text-foreground/60 underline hover:text-foreground">
          ← Terug naar events
        </Link>

        <div className="mt-4">
          <EventDetailView event={event} />
        </div>
      </div>
    </main>
  );
}
