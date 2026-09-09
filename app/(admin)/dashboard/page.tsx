import { auth, clerkClient } from "@clerk/nextjs/server";

export default async function AdminDashboardPage() {
  const { userId } = await auth();
  const client = await clerkClient();
  const user = userId ? await client.users.getUser(userId) : null;
  const isAdmin = user?.publicMetadata?.role === "admin";

  if (!isAdmin) {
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

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
      <h1 className="text-2xl font-semibold">Admin dashboard komt hier</h1>
      <p className="text-foreground/70">
        Besloten dashboard voor matchmaking-intake, filters en shortlist-samenstelling. De
        functionaliteit zelf wordt in de feature-fase gebouwd — de toegangscontrole (ingelogd + rol
        admin) staat al.
      </p>
    </main>
  );
}
