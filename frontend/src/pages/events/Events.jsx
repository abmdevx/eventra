import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarIcon, EmptyState, FilterChips, SearchInput, Skeleton, Button } from "../../components/ui";
import { EventCard } from "../../components/events";
import { Container, PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { TIMEFRAMES, matchesSearch, matchesTimeframe, sortForDiscovery } from "../../utils/events";
import { pluralize } from "../../utils/format";
import { useEvents } from "../../hooks/useEvents";

export default function Events() {
  useDocumentTitle("Discover events");
  const { events, loading, error, reload } = useEvents();
  const [params, setParams] = useSearchParams();

  const query = params.get("q") || "";
  const requested = params.get("when");
  const timeframe = TIMEFRAMES.some((t) => t.value === requested) ? requested : "all";

  // Keep filters in the URL so searches are shareable and survive a refresh.
  const setFilter = (key, value, defaultValue) => {
    const next = new URLSearchParams(params);
    if (value && value !== defaultValue) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(
    () =>
      sortForDiscovery(
        events.filter((e) => matchesSearch(e, query) && matchesTimeframe(e, timeframe))
      ),
    [events, query, timeframe]
  );

  const filtersActive = Boolean(query) || timeframe !== "all";

  return (
    <Container className="animate-fade-in py-10">
      <PageHeader
        eyebrow="Events"
        title="Discover events"
        description="Browse what's happening and reserve your spot before capacity runs out."
      />

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput
          label="Search events"
          placeholder="Search by title or location…"
          value={query}
          onChange={(value) => setFilter("q", value, "")}
          className="w-full lg:max-w-sm"
        />
        <FilterChips
          label="Filter by time"
          items={TIMEFRAMES}
          value={timeframe}
          onChange={(value) => setFilter("when", value, "all")}
        />
      </div>

      {!loading && !error && events.length > 0 && (
        <p className="mb-4 text-sm text-ink-soft" aria-live="polite">
          {pluralize(filtered.length, "event")}
          {filtersActive && " match your filters"}
        </p>
      )}

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-56" />
          ))}
        </div>
      )}

      {!loading && error && (
        <EmptyState
          tone="danger"
          icon={<CalendarIcon width={22} height={22} />}
          title="Couldn't load events"
          description={error}
          action={
            <Button variant="secondary" onClick={() => reload()}>
              Try again
            </Button>
          }
        />
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          icon={<CalendarIcon width={22} height={22} />}
          title="No events found"
          description={
            filtersActive
              ? "Try a different search or time range."
              : "Check back later for new events."
          }
          action={
            filtersActive && (
              <Button variant="secondary" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </Button>
            )
          }
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </Container>
  );
}
