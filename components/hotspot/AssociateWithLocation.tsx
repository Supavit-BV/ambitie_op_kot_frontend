"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

import type { Hotspot, Profile } from "@/types";
import { getMyProfile, upsertMyProfile } from "@/lib/api/profiles";

export default function AssociateWithLocation({ hotspot }: { hotspot: Hotspot }) {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [skills, setSkills] = useState("");
  const [offering, setOffering] = useState("");
  const [availability, setAvailability] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let cancelled = false;

    (async () => {
      const token = await getToken();
      if (!token || cancelled) return;
      const existing = await getMyProfile(token).catch(() => null);
      if (cancelled) return;

      setProfile(existing);
      if (existing) {
        setName(existing.name);
        setSchool(existing.school ?? "");
        setSkills(existing.skills ?? "");
        setOffering(existing.offering ?? "");
        setAvailability(existing.availability ?? "");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, getToken]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("loading");
    try {
      const token = await getToken();
      if (!token) throw new Error("no token");
      const updated = await upsertMyProfile(token, {
        name,
        school: school || undefined,
        skills: skills || undefined,
        offering: offering || undefined,
        availability: availability || undefined,
        avatar_url: profile?.avatar_url ?? undefined,
        hotspot_id: hotspot.id,
      });
      setProfile(updated);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return (
      <div className="rounded-lg border border-sand bg-white p-4 text-sm">
        <p className="text-brand/70">Log in om jezelf te associëren met deze locatie.</p>
        <Link
          href="/sign-in"
          className="mt-3 inline-block rounded-full bg-brand px-4 py-2 text-sm font-medium text-cream"
        >
          Inloggen
        </Link>
      </div>
    );
  }

  if (profile === undefined) {
    return <p className="text-sm text-brand/60">Profiel laden...</p>;
  }

  const alreadyHere = profile?.hotspot_id === hotspot.id;

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-sand bg-white p-4">
      <h2 className="text-sm font-semibold text-brand">
        {alreadyHere
          ? "Je bent gekoppeld aan deze locatie"
          : profile
            ? "Koppel jezelf aan deze locatie"
            : "Maak je profiel aan op deze locatie"}
      </h2>

      <div>
        <label htmlFor="name" className="mb-1 block text-xs font-medium text-brand/70">
          Naam
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-brand outline-none focus:border-brand/50"
        />
      </div>
      <div>
        <label htmlFor="school" className="mb-1 block text-xs font-medium text-brand/70">
          School / opleiding
        </label>
        <input
          id="school"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
          className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-brand outline-none focus:border-brand/50"
        />
      </div>
      <div>
        <label htmlFor="skills" className="mb-1 block text-xs font-medium text-brand/70">
          Vaardigheden
        </label>
        <input
          id="skills"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-brand outline-none focus:border-brand/50"
        />
      </div>
      <div>
        <label htmlFor="offering" className="mb-1 block text-xs font-medium text-brand/70">
          Wat bied je aan?
        </label>
        <input
          id="offering"
          value={offering}
          onChange={(e) => setOffering(e.target.value)}
          className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-brand outline-none focus:border-brand/50"
        />
      </div>
      <div>
        <label htmlFor="availability" className="mb-1 block text-xs font-medium text-brand/70">
          Beschikbaarheid
        </label>
        <input
          id="availability"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm text-brand outline-none focus:border-brand/50"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-700">Er ging iets mis. Probeer opnieuw.</p>
      )}
      {status === "success" && <p className="text-sm text-green-700">Gelukt!</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-brand-secondary disabled:opacity-60"
      >
        {status === "loading" ? "Bezig..." : alreadyHere ? "Bijwerken" : "Associëren"}
      </button>
    </form>
  );
}
