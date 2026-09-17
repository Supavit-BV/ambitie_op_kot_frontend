"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

import { cancelEventRsvp, setEventRsvp } from "@/lib/api/events";
import { getMyProfile } from "@/lib/api/profiles";
import type { EventDetail, Profile, RsvpStatus } from "@/types";

interface EventRsvpControlsProps {
  event: EventDetail;
  onUpdate: (event: EventDetail) => void;
}

export default function EventRsvpControls({ event, onUpdate }: EventRsvpControlsProps) {
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [profile, setProfile] = useState<Profile | null | undefined>(undefined);
  const [pending, setPending] = useState<RsvpStatus | "cancel" | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return;
    let cancelled = false;

    (async () => {
      const token = await getToken();
      if (!token || cancelled) return;
      const existing = await getMyProfile(token).catch(() => null);
      if (!cancelled) setProfile(existing);
    })();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, getToken]);

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return (
      <div className="rounded-lg border border-sand bg-white p-4 text-sm">
        <p className="text-brand/70">Log in om aan te geven of je erbij bent.</p>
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
    return <p className="text-sm text-brand/60">Laden...</p>;
  }

  if (profile === null) {
    return (
      <div className="rounded-lg border border-sand bg-white p-4 text-sm">
        <p className="text-brand/70">
          Maak eerst een profiel aan op een locatie om te reageren op events.
        </p>
      </div>
    );
  }

  const myAttendance = event.attendees.find((attendee) => attendee.profile.id === profile.id);

  async function handleRsvp(status: RsvpStatus) {
    setPending(status);
    setError(false);
    try {
      const token = await getToken();
      if (!token) throw new Error("no token");
      onUpdate(await setEventRsvp(token, event.id, status));
    } catch {
      setError(true);
    } finally {
      setPending(null);
    }
  }

  async function handleCancel() {
    setPending("cancel");
    setError(false);
    try {
      const token = await getToken();
      if (!token) throw new Error("no token");
      onUpdate(await cancelEventRsvp(token, event.id));
    } catch {
      setError(true);
    } finally {
      setPending(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleRsvp("interested")}
          disabled={pending !== null}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${
            myAttendance?.status === "interested"
              ? "bg-brand text-cream"
              : "bg-brand/10 text-brand hover:bg-brand/20"
          }`}
        >
          Geïnteresseerd
        </button>
        <button
          type="button"
          onClick={() => handleRsvp("going")}
          disabled={pending !== null}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${
            myAttendance?.status === "going"
              ? "bg-brand text-cream"
              : "bg-brand/10 text-brand hover:bg-brand/20"
          }`}
        >
          Ik ga erheen
        </button>
        {myAttendance && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={pending !== null}
            className="text-xs text-brand/50 underline hover:text-brand"
          >
            Annuleren
          </button>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-700">Er ging iets mis. Probeer opnieuw.</p>}
    </div>
  );
}
