"use client";

import { useState } from "react";

import type { Shortlist } from "@/types";
import ProfileCard from "@/components/profile/ProfileCard";

export default function ShortlistView({ shortlist }: { shortlist: Shortlist }) {
  const [copied, setCopied] = useState(false);
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/shortlist/${shortlist.share_token}`
      : `/shortlist/${shortlist.share_token}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — the link is still visible to copy manually
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-foreground/10 p-3">
        <input
          readOnly
          value={shareUrl}
          className="flex-1 bg-transparent text-sm text-foreground/70 outline-none"
        />
        <button
          type="button"
          onClick={copyLink}
          className="shrink-0 rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background"
        >
          {copied ? "Gekopieerd!" : "Kopieer link"}
        </button>
      </div>

      <div className="space-y-2">
        {shortlist.candidates.map((candidate) => (
          <ProfileCard key={candidate.profile.id} profile={candidate.profile} />
        ))}
      </div>
    </div>
  );
}
