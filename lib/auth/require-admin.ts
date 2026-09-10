import { auth, clerkClient } from "@clerk/nextjs/server";

interface AdminCheck {
  isAdmin: boolean;
  accessToken: string | null;
}

/** Server-only: checks whether the current visitor is a signed-in admin, and
 * returns a session token for calling the backend. Auth checks live in the
 * resource itself (Clerk's Core 3 guidance) — call this at the top of every
 * admin page/route. */
export async function requireAdmin(): Promise<AdminCheck> {
  const { userId, getToken } = await auth();
  if (!userId) return { isAdmin: false, accessToken: null };

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const isAdmin = user.publicMetadata?.role === "admin";
  const accessToken = isAdmin ? await getToken() : null;

  return { isAdmin, accessToken };
}
