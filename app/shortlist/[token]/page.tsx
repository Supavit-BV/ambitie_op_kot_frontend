import { notFound } from "next/navigation";

import { getShortlistByShareToken } from "@/lib/api/matchmaking";
import ProfileCard from "@/components/profile/ProfileCard";

export const dynamic = "force-dynamic";

export default async function PublicShortlistPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const shortlist = await getShortlistByShareToken(token).catch(() => null);
  if (!shortlist) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Jouw shortlist</h1>
      <p className="mt-1 text-foreground/70">
        3 kandidaten die passen bij je aanvraag, samengesteld door Ambitie op Kot.
      </p>

      <div className="mt-6 space-y-3">
        {shortlist.candidates.map((candidate) => (
          <ProfileCard key={candidate.profile.id} profile={candidate.profile} />
        ))}
      </div>
    </main>
  );
}
