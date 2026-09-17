const DATE_FORMATTER = new Intl.DateTimeFormat("nl-BE", {
  weekday: "short",
  day: "numeric",
  month: "long",
  timeZone: "Europe/Brussels",
});

const TIME_FORMATTER = new Intl.DateTimeFormat("nl-BE", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Brussels",
});

/** e.g. "vr 2 okt · 17:00–19:00" or, spanning days, "wo 14 okt 09:00 – do 15 okt 18:00". */
export function formatEventWhen(startsAt: string, endsAt: string | null): string {
  const start = new Date(startsAt);
  const startDate = DATE_FORMATTER.format(start);
  const startTime = TIME_FORMATTER.format(start);

  if (!endsAt) return `${startDate} · ${startTime}`;

  const end = new Date(endsAt);
  const endDate = DATE_FORMATTER.format(end);
  const endTime = TIME_FORMATTER.format(end);

  if (startDate === endDate) return `${startDate} · ${startTime}–${endTime}`;
  return `${startDate} ${startTime} – ${endDate} ${endTime}`;
}
