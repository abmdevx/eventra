import { Link } from "react-router-dom";
import { Button, EmptyState, Skeleton, ArrowRightIcon, CalendarIcon, LockIcon } from "../ui";
import EventCard from "./EventCard";
import { Container } from "../layout";

function SectionHeading({ action }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-primary-ink uppercase">What&rsquo;s on</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Coming up next</h2>
      </div>
      {action}
    </div>
  );
}

/**
 * Soonest upcoming events from the API. Events are only served to signed-in users,
 * so visitors get a sign-in prompt instead of placeholder content.
 */
export default function UpcomingEvents({ isAuthenticated, events, loading, error }) {
  if (!isAuthenticated) {
    return (
      <Container as="section" className="py-16">
        <SectionHeading />
        <EmptyState
          icon={<LockIcon width={22} height={22} />}
          title="Events are available to members"
          description="Create a free account or log in to see what's coming up and reserve your spot."
          action={
            <>
              <Button as={Link} to="/register">
                Create an account
              </Button>
              <Button as={Link} to="/login" variant="secondary">
                Log in
              </Button>
            </>
          }
        />
      </Container>
    );
  }

  return (
    <Container as="section" className="py-16">
      <SectionHeading
        action={
          events.length > 0 && (
            <Link
              to="/events?when=upcoming"
              className="hidden items-center gap-1.5 text-sm font-semibold text-primary-ink hover:underline sm:inline-flex"
            >
              View all events <ArrowRightIcon width={16} height={16} />
            </Link>
          )
        }
      />

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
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
        />
      )}

      {!loading && !error && events.length === 0 && (
        <EmptyState
          icon={<CalendarIcon width={22} height={22} />}
          title="No upcoming events yet"
          description="Check back soon — new events will show up here."
        />
      )}

      {!loading && !error && events.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </Container>
  );
}
