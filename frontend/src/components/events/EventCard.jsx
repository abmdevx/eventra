import { Link } from "react-router-dom";
import { Card } from "../ui";
import { ArrowRightIcon, CalendarIcon, MapPinIcon, UsersIcon } from "../ui/Icons";
import DateChip from "./DateChip";
import EventStatusBadge from "./EventStatusBadge";
import { formatDate, formatTime } from "../../utils/format";
import { isPastEvent } from "../../utils/events";

/**
 * Event summary card. The whole card is clickable through a stretched link on the title,
 * so there is one accessible link per card rather than nested interactive elements.
 */
export default function EventCard({ event }) {
  const past = isPastEvent(event);

  return (
    <Card
      as="article"
      hover
      className="group relative flex h-full flex-col p-5 has-focus-visible:border-primary has-focus-visible:ring-4 has-focus-visible:ring-accent/25"
    >
      <div className="flex items-start justify-between gap-3">
        <DateChip date={event.date} muted={past} />
        <EventStatusBadge event={event} />
      </div>

      <h3 className="mt-4 line-clamp-2 font-display text-lg leading-snug font-semibold text-ink">
        <Link
          to={`/events/${event._id}`}
          className="outline-none after:absolute after:inset-0 after:content-['']"
        >
          {event.title}
        </Link>
      </h3>

      <dl className="mt-3 mb-5 space-y-2 text-sm text-ink-soft">
        <div className="flex items-center gap-2">
          <dt className="sr-only">Date and time</dt>
          <CalendarIcon width={15} height={15} className="shrink-0 text-ink-muted" />
          <dd className="truncate">
            {formatDate(event.date)} · {formatTime(event.date)}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <dt className="sr-only">Location</dt>
          <MapPinIcon width={15} height={15} className="shrink-0 text-ink-muted" />
          <dd className="truncate">{event.location}</dd>
        </div>
      </dl>

      <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm">
        <span className="inline-flex items-center gap-1.5 text-ink-soft">
          <UsersIcon width={15} height={15} className="text-ink-muted" />
          {event.capacity} spots
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-primary-ink">
          View details
          <ArrowRightIcon
            width={15}
            height={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Card>
  );
}
