import { notFound } from "next/navigation";
import Link from "next/link";

import { requireAdmin } from "@/lib/auth/require-admin";
import { getMatchmakingRequest } from "@/lib/api/matchmaking";
import { getProfiles } from "@/lib/api/profiles";
import ShortlistBuilder from "@/components/dashboard/ShortlistBuilder";
import ShortlistView from "@/components/dashboard/ShortlistView";

export const dynamic = "force-dynamic";

export default async function MatchmakingRequestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { isAdmin, accessToken } = await requireAdmin();

  if (!isAdmin || !accessToken) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <h1 className="text-2xl font-semibold">Geen toegang</h1>
        <p className="text-foreground/70">Dit dashboard is enkel voor beheerders.</p>
      </main>
    );
  }

  const requestId = Number(id);
  if (Number.isNaN(requestId)) notFound();

  const [request, profiles] = await Promise.all([
    getMatchmakingRequest(accessToken, requestId),
    getProfiles(accessToken),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-6 py-10">
      <Link href="/dashboard" className="text-sm text-foreground/60 hover:text-foreground">
        ← Terug naar alle aanvragen
      </Link>

      <h1 className="mt-2 text-2xl font-semibold text-foreground">{request.requester_name}</h1>
      <p className="text-foreground/60">{request.requester_email}</p>
      {request.requester_context && (
        <p className="mt-2 text-foreground/80">{request.requester_context}</p>
      )}

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-medium text-foreground">Shortlist</h2>
        {request.shortlist ? (
          <ShortlistView shortlist={request.shortlist} />
        ) : (
          <ShortlistBuilder requestId={requestId} profiles={profiles} />
        )}
      </section>
    </main>
  );
}
