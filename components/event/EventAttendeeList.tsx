import Link from "next/link";

import type { EventAttendee } from "@/types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

interface AttendeeRowProps {
  attendees: EventAttendee[];
  accentColor: string;
}

function AttendeeRow({ attendees, accentColor }: AttendeeRowProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {attendees.map(({ profile }) => (
        <Link
          key={profile.id}
          href={`/profiles/${profile.id}`}
          className="flex items-center gap-2 rounded-full border bg-white py-1 pr-3 pl-1 text-xs text-brand"
          style={{ borderColor: accentColor }}
        >
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
            style={{ backgroundColor: accentColor }}
          >
            {getInitials(profile.name)}
          </span>
          {profile.name}
        </Link>
      ))}
    </div>
  );
}

interface EventAttendeeListProps {
  attendees: EventAttendee[];
  accentColor: string;
}

export default function EventAttendeeList({ attendees, accentColor }: EventAttendeeListProps) {
  if (attendees.length === 0) {
    return <p className="text-sm text-brand/60">Nog niemand heeft gereageerd op dit event.</p>;
  }

  const going = attendees.filter((attendee) => attendee.status === "going");
  const interested = attendees.filter((attendee) => attendee.status === "interested");

  return (
    <div className="space-y-4">
      {going.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-brand/50 uppercase">
            Gaat ({going.length})
          </p>
          <AttendeeRow attendees={going} accentColor={accentColor} />
        </div>
      )}
      {interested.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-brand/50 uppercase">
            Geïnteresseerd ({interested.length})
          </p>
          <AttendeeRow attendees={interested} accentColor={accentColor} />
        </div>
      )}
    </div>
  );
}
