import type { Profile } from "@/types";

interface ProfileCardProps {
  profile: Profile;
  selected?: boolean;
  onToggle?: () => void;
}

/**
 * Reusable profile summary card — used in the admin shortlist builder now,
 * and intended for the map popup once public profile pages exist (see
 * PROJECT_BRIEF.md NFR "Herbruikbaarheid").
 */
export default function ProfileCard({ profile, selected, onToggle }: ProfileCardProps) {
  const isInteractive = onToggle !== undefined;

  return (
    <div
      onClick={onToggle}
      className={`rounded-lg border p-3 text-sm transition-colors ${
        isInteractive ? "cursor-pointer" : ""
      } ${selected ? "border-brand bg-brand/5" : "border-sand bg-white"}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-medium text-brand">
            {profile.name}
            {profile.verified && (
              <span className="ml-1.5 rounded-full bg-brand/10 px-1.5 py-0.5 text-xs font-normal text-brand">
                Geverifieerd
              </span>
            )}
          </p>
          {profile.school && <p className="text-xs text-brand/60">{profile.school}</p>}
        </div>
        {isInteractive && (
          <input type="checkbox" checked={selected} readOnly className="mt-1 h-4 w-4" />
        )}
      </div>

      {profile.skills && <p className="mt-2 text-brand/80">{profile.skills}</p>}
      {profile.offering && <p className="mt-1 text-brand/60 italic">{profile.offering}</p>}
      {profile.availability && (
        <p className="mt-1 text-xs text-brand/50">Beschikbaarheid: {profile.availability}</p>
      )}

      {profile.badges.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {profile.badges.map((badge) => (
            <span
              key={badge.id}
              className="rounded-full bg-brand-secondary/10 px-2 py-0.5 text-xs text-brand-secondary"
            >
              {badge.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
