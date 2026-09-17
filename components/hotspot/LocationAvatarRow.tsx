import Link from "next/link";

import type { Profile } from "@/types";

interface LocationAvatarRowProps {
  hotspotId: number;
  profiles: Profile[];
  accentColor: string;
  /** Minimum number of slots to render — unfilled ones become a locked "unlock" CTA. */
  minSlots?: number;
  size?: "sm" | "md";
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const SIZE_CLASSES: Record<"sm" | "md", string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
};

/**
 * Per-location row of circular avatar "slots" — filled ones show a real
 * profile (bordered in the hotspot's accent color), unfilled ones render as
 * a locked, black CTA slot so a location with open spots visibly looks like
 * something to unlock rather than just empty.
 */
export default function LocationAvatarRow({
  hotspotId,
  profiles,
  accentColor,
  minSlots = 2,
  size = "sm",
}: LocationAvatarRowProps) {
  const lockedCount = Math.max(0, minSlots - profiles.length);
  const dimension = SIZE_CLASSES[size];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {profiles.map((profile) => (
          <Link
            key={profile.id}
            href={`/profiles/${profile.id}`}
            title={profile.name}
            className={`flex ${dimension} shrink-0 items-center justify-center rounded-full border-2 bg-white font-semibold text-brand`}
            style={{ borderColor: accentColor }}
          >
            {getInitials(profile.name)}
          </Link>
        ))}
        {Array.from({ length: lockedCount }).map((_, index) => (
          <Link
            key={`locked-${index}`}
            href={`/hotspots/${hotspotId}`}
            title="Are you our new entrepreneur?"
            className={`flex ${dimension} shrink-0 items-center justify-center rounded-full border-2 border-black bg-black font-semibold text-white`}
          >
            ?
          </Link>
        ))}
      </div>
      {lockedCount > 0 && (
        <p className="mt-1 text-[10px] text-brand/40">Are you our new entrepreneur?</p>
      )}
    </div>
  );
}
