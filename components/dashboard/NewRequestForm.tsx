"use client";

import { useState, type FormEvent } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

import { createMatchmakingRequest } from "@/lib/api/matchmaking";
import type { Hotspot } from "@/types";

export default function NewRequestForm({ hotspots }: { hotspots: Hotspot[] }) {
  const { getToken } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [context, setContext] = useState("");
  const [hotspotId, setHotspotId] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!hotspotId) return;
    setStatus("loading");
    try {
      const token = await getToken();
      if (!token) throw new Error("no token");
      await createMatchmakingRequest(token, {
        requester_name: name,
        requester_email: email,
        requester_context: context || undefined,
        hotspot_id: Number(hotspotId),
      });
      setName("");
      setEmail("");
      setContext("");
      setHotspotId("");
      setStatus("idle");
      router.refresh();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-foreground/10 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="requester_name" className="mb-1 block text-sm font-medium">
            Naam aanvrager
          </label>
          <input
            id="requester_name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-sm outline-none focus:border-foreground/50"
          />
        </div>
        <div>
          <label htmlFor="requester_email" className="mb-1 block text-sm font-medium">
            E-mailadres
          </label>
          <input
            id="requester_email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-sm outline-none focus:border-foreground/50"
          />
        </div>
      </div>
      <div>
        <label htmlFor="hotspot_id" className="mb-1 block text-sm font-medium">
          Locatie
        </label>
        <select
          id="hotspot_id"
          required
          value={hotspotId}
          onChange={(e) => setHotspotId(e.target.value)}
          className="w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-sm outline-none focus:border-foreground/50"
        >
          <option value="" disabled>
            Kies een hotspot...
          </option>
          {hotspots.map((hotspot) => (
            <option key={hotspot.id} value={hotspot.id}>
              {hotspot.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="requester_context" className="mb-1 block text-sm font-medium">
          Context / wat zoekt de aanvrager?
        </label>
        <textarea
          id="requester_context"
          rows={2}
          value={context}
          onChange={(e) => setContext(e.target.value)}
          className="w-full rounded-lg border border-foreground/20 bg-background px-3 py-2 text-sm outline-none focus:border-foreground/50"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-700">Aanmaken mislukt. Probeer opnieuw.</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-brand-secondary disabled:opacity-60"
      >
        {status === "loading" ? "Bezig..." : "Aanvraag aanmaken"}
      </button>
    </form>
  );
}
