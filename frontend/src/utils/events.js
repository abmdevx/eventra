const DAY_MS = 24 * 60 * 60 * 1000;

/** Time-based discovery filters. Events have no category field, so time is the real axis. */
export const TIMEFRAMES = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "week", label: "Next 7 days" },
  { value: "month", label: "Next 30 days" },
  { value: "past", label: "Past" },
];

export function isPastEvent(event, now = new Date()) {
  return new Date(event.date) < now;
}

export function matchesTimeframe(event, timeframe, now = new Date()) {
  const date = new Date(event.date);
  switch (timeframe) {
    case "upcoming":
      return date >= now;
    case "week":
      return date >= now && date - now <= 7 * DAY_MS;
    case "month":
      return date >= now && date - now <= 30 * DAY_MS;
    case "past":
      return date < now;
    default:
      return true;
  }
}

export function matchesSearch(event, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [event.title, event.location].filter(Boolean).join(" ").toLowerCase().includes(needle);
}

/** Upcoming events first (soonest first), then past events (most recent first). */
export function sortForDiscovery(events, now = new Date()) {
  const upcoming = events
    .filter((e) => !isPastEvent(e, now))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const past = events
    .filter((e) => isPastEvent(e, now))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  return [...upcoming, ...past];
}

/** Distinct event locations ordered by how many events happen there. */
export function topLocations(events, limit = 4) {
  const counts = new Map();
  events.forEach((e) => {
    const name = e.location?.trim();
    if (name) counts.set(name, (counts.get(name) || 0) + 1);
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name]) => name);
}

/** past | today | soon (within 7 days) | upcoming */
export function getEventPhase(event, now = new Date()) {
  const date = new Date(event.date);
  if (date < now) return "past";
  if (date.toDateString() === now.toDateString()) return "today";
  if (date - now <= 7 * DAY_MS) return "soon";
  return "upcoming";
}
