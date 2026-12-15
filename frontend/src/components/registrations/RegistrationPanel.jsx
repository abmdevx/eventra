import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button, Card, ConfirmDialog, TicketIcon, CheckCircleIcon } from "../ui";
import { StatusBadge } from "../shared";
import { useAuth } from "../../hooks/useAuth";
import { useEventRegistration } from "../../hooks/useEventRegistration";

/** Registration call-to-action for one event: register, see status, or cancel. */
export default function RegistrationPanel({ event, isPast }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const { registration, usedCapacity, register, cancel, busy } = useEventRegistration(event._id);
  const [confirming, setConfirming] = useState(false);

  const filled = usedCapacity !== null && event.capacity > 0 ? Math.min(usedCapacity / event.capacity, 1) : null;

  const handleCancel = async () => {
    await cancel();
    setConfirming(false);
  };

  return (
    <Card className="p-5 lg:sticky lg:top-24">
      <h2 className="font-display text-base font-semibold text-ink">Your registration</h2>

      {registration ? (
        <div className="mt-4 flex items-start gap-3 rounded-md bg-success-soft p-3.5 text-success-ink">
          <CheckCircleIcon width={20} height={20} className="mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="font-semibold">You&rsquo;re registered</p>
            <p className="mt-0.5 text-success-ink/90">Your spot is reserved for this event.</p>
            <StatusBadge status={registration.status} className="mt-2.5 bg-surface" />
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          {isPast ? "This event has already taken place." : "Reserve your spot before capacity runs out."}
        </p>
      )}

      {filled !== null && (
        <div className="mt-5">
          <div className="flex justify-between text-xs text-ink-soft">
            <span>Spots taken</span>
            <span className="tabular-nums">
              {usedCapacity} / {event.capacity}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Spots taken"
            aria-valuemin={0}
            aria-valuemax={event.capacity}
            aria-valuenow={usedCapacity}
            className="mt-1.5 h-2 overflow-hidden rounded-full bg-line"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${filled * 100}%` }} />
          </div>
        </div>
      )}

      <div className="mt-6">
        {!isPast &&
          (isAuthenticated ? (
            registration ? (
              <Button variant="danger-soft" onClick={() => setConfirming(true)} loading={busy} className="w-full">
                Cancel registration
              </Button>
            ) : (
              <Button onClick={register} loading={busy} size="lg" className="w-full">
                <TicketIcon width={18} height={18} />
                Register now
              </Button>
            )
          ) : (
            <Button as={Link} to="/login" state={{ from: location }} size="lg" className="w-full">
              Log in to register
            </Button>
          ))}
      </div>

      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={handleCancel}
        loading={busy}
        title="Cancel registration"
        message={`Cancel your registration for "${event.title}"? This can't be undone.`}
        confirmLabel="Cancel registration"
        cancelLabel="Keep registration"
      />
    </Card>
  );
}
