import Link from "next/link";
import { notFound } from "next/navigation";

import { getHotspot, getTalentShortlistForHotspot } from "@/lib/api/hotspots";
import { getEvents } from "@/lib/api/events";
import { HOTSPOT_COLORS, HOTSPOT_LABELS } from "@/lib/map/hotspot-style";
import ProfileCard from "@/components/profile/ProfileCard";
import EventCard from "@/components/event/EventCard";
import AssociateWithLocation from "@/components/hotspot/AssociateWithLocation";
import LocationAvatarRow from "@/components/hotspot/LocationAvatarRow";

export const dynamic = "force-dynamic";

export default async function HotspotPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const hotspotId = Number(id);
  if (!Number.isInteger(hotspotId)) notFound();

  const hotspot = await getHotspot(hotspotId).catch(() => null);
  if (!hotspot) notFound();

  const [profiles, events] = await Promise.all([
    getTalentShortlistForHotspot(hotspotId),
    getEvents({ hotspotId }),
  ]);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-6 py-10">
      <Link href="/" className="text-sm text-foreground/60 underline hover:text-foreground">
        ← Terug naar de kaart
      </Link>

      <p className="mt-4 text-xs font-medium tracking-wide text-foreground/50 uppercase">
        {HOTSPOT_LABELS[hotspot.type]}
      </p>
      <h1 className="text-2xl font-semibold text-foreground">{hotspot.name}</h1>
      {hotspot.address && <p className="mt-1 text-foreground/70">{hotspot.address}</p>}
      {hotspot.opening_hours && <p className="text-foreground/60">{hotspot.opening_hours}</p>}
      {hotspot.benefits && <p className="text-foreground/60">{hotspot.benefits}</p>}
      {hotspot.website && (
        <a
          href={hotspot.website}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block text-foreground/70 underline hover:text-foreground"
        >
          Website
        </a>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-medium text-foreground">
          {profiles.length > 0 ? "Actief op deze locatie" : "Nog niemand actief op deze locatie"}
        </h2>
        <LocationAvatarRow
          hotspotId={hotspot.id}
          profiles={profiles}
          accentColor={HOTSPOT_COLORS[hotspot.type]}
          size="md"
        />
        {profiles.length > 0 && (
          <div className="mt-4 space-y-2">
            {profiles.map((profile) => (
              <Link key={profile.id} href={`/profiles/${profile.id}`} className="block">
                <ProfileCard profile={profile} />
              </Link>
            ))}
          </div>
        )}
      </section>

      {events.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-medium text-foreground">Aankomende events</h2>
          <div className="space-y-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-medium text-foreground">Associeer jezelf</h2>
        <AssociateWithLocation hotspot={hotspot} />
      </section>
    </main>
  );
}
