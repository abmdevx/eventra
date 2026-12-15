import { Link } from "react-router-dom";
import { Button, Card, CalendarIcon, MapPinIcon } from "../ui";
import { StatusBadge } from "../shared";
import { DateChip } from "../events";
import { formatDate, formatDateTime, formatTime } from "../../utils/format";

/** One registration in the "My registrations" list. */
export function RegistrationRow({ registration, onCancel }) {
  const { event } = registration;
  return (
    <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      {event ? <DateChip date={event.date} /> : <div className="h-14 w-14 shrink-0 rounded-md bg-subtle" />}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h3 className="font-display text-base font-semibold text-ink">
            {event?.title || "Event removed"}
          </h3>
          <StatusBadge status={registration.status} />
        </div>
        {event && (
          <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon width={14} height={14} className="text-ink-muted" />
              {formatDate(event.date)} · {formatTime(event.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon width={14} height={14} className="text-ink-muted" />
              {event.location}
            </span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        {event && (
          <Button as={Link} to={`/events/${event._id}`} variant="secondary" size="sm">
            View event
          </Button>
        )}
        {registration.status !== "cancelled" && (
          <Button variant="danger-soft" size="sm" onClick={() => onCancel(registration)}>
            Cancel
          </Button>
        )}
      </div>
    </Card>
  );
}

/** One entry in the activity timeline. */
export function ActivityRow({ registration }) {
  const title = registration.event?.title || "Event removed";
  const text =
    registration.status === "cancelled"
      ? `Cancelled registration for “${title}”`
      : registration.status === "pending"
        ? `Registration pending for “${title}”`
        : `Registered for “${title}”`;

  return (
    <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-sm font-medium text-ink">{text}</p>
          <StatusBadge status={registration.status} />
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          {formatDateTime(registration.updatedAt || registration.createdAt)}
        </p>
      </div>
      {registration.event && (
        <Button as={Link} to={`/events/${registration.event._id}`} variant="secondary" size="sm">
          View event
        </Button>
      )}
    </Card>
  );
}
