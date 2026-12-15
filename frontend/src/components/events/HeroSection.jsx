import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Input, SearchIcon, ArrowRightIcon, CalendarIcon, MapPinIcon } from "../ui";
import { Container } from "../layout";
import { formatDate } from "../../utils/format";

const QUICK_FILTERS = [
  { when: "week", label: "Next 7 days" },
  { when: "month", label: "Next 30 days" },
  { when: "upcoming", label: "All upcoming" },
  { when: "past", label: "Past events" },
];

const chipClass =
  "inline-flex h-8 items-center rounded-full border border-line-strong bg-surface px-3.5 text-xs font-medium text-ink-soft transition-colors hover:border-primary hover:text-primary-ink";

/** Navy landing hero: headline and calls to action on the left, a search/explore panel on the right. */
export default function HeroSection({ isAuthenticated, nextEvent, locations }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/events?q=${encodeURIComponent(q)}` : "/events");
  };

  return (
    <section className="on-navy relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,#fff_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            Event discovery &amp; registration
          </p>
          <h1 className="mt-5 max-w-xl font-display text-4xl leading-[1.1] font-extrabold sm:text-5xl">
            Find the events worth <span className="text-accent">showing up for.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
            Browse what&rsquo;s on, reserve your spot in a click and keep every registration in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as={Link} to="/events" variant="accent" size="lg">
              Browse events
              <ArrowRightIcon width={18} height={18} />
            </Button>
            {isAuthenticated ? (
              <Button as={Link} to="/my-registrations" variant="inverse" size="lg">
                My registrations
              </Button>
            ) : (
              <Button as={Link} to="/register" variant="inverse" size="lg">
                Create an account
              </Button>
            )}
          </div>

          {nextEvent && (
            <Link
              to={`/events/${nextEvent._id}`}
              className="mt-10 flex max-w-md items-center gap-3 rounded-lg border border-white/12 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10 text-accent">
                <CalendarIcon width={18} height={18} />
              </span>
              <span className="min-w-0 text-sm">
                <span className="block text-xs text-white/60">Next up</span>
                <span className="block truncate font-medium">{nextEvent.title}</span>
                <span className="block text-xs text-white/70">{formatDate(nextEvent.date)}</span>
              </span>
              <ArrowRightIcon width={16} height={16} className="ml-auto shrink-0 text-white/60" />
            </Link>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-surface p-6 text-ink shadow-lg sm:p-7">
          <h2 className="font-display text-lg font-semibold">Find an event</h2>
          <p className="mt-1 text-sm text-ink-soft">Search by title or location.</p>
          <form onSubmit={onSearch} className="mt-4 flex gap-2">
            <Input
              aria-label="Search events"
              icon={SearchIcon}
              placeholder="e.g. conference, Lahore"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              wrapperClassName="flex-1"
            />
            <Button type="submit">Search</Button>
          </form>

          <div className="mt-6">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-ink-soft uppercase">
              Browse by time
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_FILTERS.map(({ when, label }) => (
                <Link key={when} to={`/events?when=${when}`} className={chipClass}>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {locations.length > 0 && (
            <div className="mt-6">
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-ink-soft uppercase">
                Popular locations
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {locations.map((name) => (
                  <Link key={name} to={`/events?q=${encodeURIComponent(name)}`} className={chipClass}>
                    <MapPinIcon width={13} height={13} className="mr-1.5 text-ink-muted" />
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
