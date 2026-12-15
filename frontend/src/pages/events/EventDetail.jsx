import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  Button,
  CalendarIcon,
  EmptyState,
  MapPinIcon,
  Skeleton,
  UsersIcon,
} from "../../components/ui";
import { DateChip, EventStatusBadge } from "../../components/events";
import { Container } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatDate, formatTime } from "../../utils/format";
import { isPastEvent } from "../../utils/events";
import { RegistrationPanel } from "../../components/registrations";
import { useEvent } from "../../hooks/useEvents";

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3.5 rounded-lg border border-line bg-surface p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary-ink">
        <Icon width={18} height={18} />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium text-ink-soft">{label}</dt>
        <dd className="mt-0.5 text-sm font-semibold text-ink">{children}</dd>
      </div>
    </div>
  );
}

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { event, loading, error } = useEvent(id);
  useDocumentTitle(event?.title);

  if (loading) {
    return (
      <Container className="py-10">
        <Skeleton className="mb-6 h-5 w-32" />
        <Skeleton className="h-44" />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_20rem]">
          <Skeleton className="h-64" />
          <Skeleton className="h-56" />
        </div>
      </Container>
    );
  }

  if (error || !event) {
    return (
      <Container className="py-16">
        <EmptyState
          tone="danger"
          icon={<CalendarIcon width={22} height={22} />}
          title="Event not found"
          description={error || "This event may have been removed."}
          action={
            <Button variant="secondary" onClick={() => navigate("/events")}>
              Back to events
            </Button>
          }
        />
      </Container>
    );
  }

  const past = isPastEvent(event);

  return (
    <div className="animate-fade-in">
      <section className="on-navy bg-navy text-white">
        <Container className="py-8 sm:py-10">
          <Link
            to="/events"
            className="mb-6 inline-flex items-center gap-2 rounded-md text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeftIcon width={16} height={16} />
            All events
          </Link>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <DateChip date={event.date} size="lg" className="bg-white/10 ring-1 ring-white/15" />
            <div className="min-w-0">
              <EventStatusBadge event={event} className="mb-3 border-white/20! bg-white/10! text-white!" />
              <h1 className="font-display text-3xl leading-tight font-bold sm:text-4xl">{event.title}</h1>
            </div>
          </div>
        </Container>
      </section>

      <Container className="grid gap-6 py-8 lg:grid-cols-[1fr_20rem] lg:items-start lg:gap-8 lg:py-10">
        <div className="space-y-8">
          <section aria-labelledby="about-heading">
            <h2 id="about-heading" className="font-display text-lg font-semibold text-ink">
              About this event
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 whitespace-pre-line text-ink-soft">
              {event.description}
            </p>
          </section>

          <dl className="grid gap-3 sm:grid-cols-2">
            <Fact icon={CalendarIcon} label="Date and time">
              {formatDate(event.date)}
              <span className="block font-medium text-ink-soft">{formatTime(event.date)}</span>
            </Fact>
            <Fact icon={MapPinIcon} label="Location">
              {event.location}
            </Fact>
            <Fact icon={UsersIcon} label="Capacity">
              {event.capacity} spots
            </Fact>
          </dl>
        </div>

        <RegistrationPanel event={event} isPast={past} />
      </Container>
    </div>
  );
}
