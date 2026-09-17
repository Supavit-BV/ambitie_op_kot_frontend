import Link from "next/link";

import { requireAdmin } from "@/lib/auth/require-admin";
import { getMatchmakingRequests } from "@/lib/api/matchmaking";
import { getHotspots } from "@/lib/api/hotspots";
import NewRequestForm from "@/components/dashboard/NewRequestForm";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  intake: "Intake",
  in_progress: "Bezig",
  completed: "Afgerond",
};

export default async function AdminDashboardPage() {
  const { isAdmin, accessToken } = await requireAdmin();

  if (!isAdmin || !accessToken) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
        <h1 className="text-2xl font-semibold">Geen toegang</h1>
        <p className="text-foreground/70">
          Dit dashboard is enkel voor beheerders. Vraag een beheerder om de rol <code>admin</code>{" "}
          aan je account toe te kennen.
        </p>
      </main>
    );
  }

  const [requests, hotspots] = await Promise.all([
    getMatchmakingRequests(accessToken),
    getHotspots(),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-foreground">Matchmaking-dashboard</h1>
      <p className="mt-1 text-foreground/70">
        Beheer aanvragen en stel shortlists van exact 3 kandidaten samen.
      </p>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-medium text-foreground">Nieuwe aanvraag</h2>
        <NewRequestForm hotspots={hotspots} />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-lg font-medium text-foreground">Aanvragen</h2>
        {requests.length === 0 ? (
          <p className="text-foreground/60">Nog geen aanvragen.</p>
        ) : (
          <ul className="divide-y divide-foreground/10 rounded-lg border border-foreground/10">
            {requests.map((request) => (
              <li key={request.id}>
                <Link
                  href={`/dashboard/requests/${request.id}`}
                  className="flex items-center justify-between px-4 py-3 hover:bg-foreground/5"
                >
                  <div>
                    <p className="font-medium text-foreground">{request.requester_name}</p>
                    <p className="text-sm text-foreground/60">{request.requester_email}</p>
                  </div>
                  <span className="rounded-full bg-foreground/10 px-3 py-1 text-xs text-foreground">
                    {STATUS_LABELS[request.status] ?? request.status}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
