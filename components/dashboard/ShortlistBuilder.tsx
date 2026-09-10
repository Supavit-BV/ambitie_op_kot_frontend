"use client";

import { useMemo, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

import type { Profile } from "@/types";
import { setShortlist } from "@/lib/api/matchmaking";
import ProfileCard from "@/components/profile/ProfileCard";

export default function ShortlistBuilder({
  requestId,
  profiles,
}: {
  requestId: number;
  profiles: Profile[];
}) {
  const { getToken } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return profiles;
    return profiles.filter((profile) =>
      [profile.name, profile.school, profile.skills, profile.availability]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(query)),
    );
  }, [profiles, search]);

  function toggle(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < 3) {
        next.add(id);
      }
      return next;
    });
  }

  async function handleSubmit() {
    if (selected.size !== 3) return;
    setStatus("loading");
    try {
      const token = await getToken();
      if (!token) throw new Error("no token");
      await setShortlist(token, requestId, [...selected]);
      router.refresh();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm text-foreground/60">
        Kies exact 3 kandidaten ({selected.size}/3 geselecteerd).
      </p>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Zoek op naam, school, vaardigheden of beschikbaarheid..."
        className="mb-3 w-full rounded-full border border-foreground/20 bg-background px-4 py-2 text-sm outline-none focus:border-foreground/50"
      />

      <div className="max-h-96 space-y-2 overflow-y-auto">
        {filtered.map((profile) => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            selected={selected.has(profile.id)}
            onToggle={() => toggle(profile.id)}
          />
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-foreground/50">Geen profielen gevonden.</p>
        )}
      </div>

      {status === "error" && (
        <p className="mt-2 text-sm text-red-700">Opslaan mislukt. Probeer opnieuw.</p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={selected.size !== 3 || status === "loading"}
        className="mt-4 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-brand-secondary disabled:opacity-40"
      >
        {status === "loading" ? "Bezig..." : "Shortlist opslaan"}
      </button>
    </div>
  );
}
