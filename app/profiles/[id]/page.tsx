import Link from "next/link";
import { notFound } from "next/navigation";

import { getProfile } from "@/lib/api/profiles";
import { getHotspot } from "@/lib/api/hotspots";
import { HOTSPOT_LABELS } from "@/lib/map/hotspot-style";
import ProfileCard from "@/components/profile/ProfileCard";

export const dynamic = "force-dynamic";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profileId = Number(id);
  if (!Number.isInteger(profileId)) notFound();

  const profile = await getProfile(profileId).catch(() => null);
  if (!profile) notFound();

  const hotspot = profile.hotspot_id
    ? await getHotspot(profile.hotspot_id).catch(() => null)
    : null;

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-6 py-10">
      <Link href="/" className="text-sm text-foreground/60 underline hover:text-foreground">
        ← Terug naar de kaart
      </Link>

      <h1 className="mt-4 text-2xl font-semibold text-foreground">{profile.name}</h1>
      {hotspot && (
        <p className="mt-1 text-foreground/70">
          Actief bij{" "}
          <Link href={`/hotspots/${hotspot.id}`} className="underline hover:text-foreground">
            {hotspot.name}
          </Link>{" "}
          <span className="text-foreground/50">({HOTSPOT_LABELS[hotspot.type]})</span>
        </p>
      )}

      <div className="mt-6">
        <ProfileCard profile={profile} />
      </div>
    </main>
  );
}
