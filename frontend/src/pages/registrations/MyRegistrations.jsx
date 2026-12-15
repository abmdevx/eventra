import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  CalendarIcon,
  ConfirmDialog,
  EmptyState,
  Skeleton,
  Tabs,
  TicketIcon,
} from "../../components/ui";
import { Container, PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { ActivityRow, RegistrationRow } from "../../components/registrations";
import { useMyRegistrations } from "../../hooks/useMyRegistrations";

export default function MyRegistrations() {
  useDocumentTitle("My registrations");
  const { registrations, loading, error, reload, cancel, cancelling } = useMyRegistrations();
  const [activeTab, setActiveTab] = useState("registrations");
  const [cancelTarget, setCancelTarget] = useState(null);

  const current = registrations.filter((r) => r.status !== "cancelled");
  const activity = [...registrations].sort(
    (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)
  );

  const handleCancel = async () => {
    if (!cancelTarget) return;
    const ok = await cancel(cancelTarget);
    if (ok) setCancelTarget(null);
  };

  const list = activeTab === "registrations" ? current : activity;

  return (
    <Container className="animate-fade-in py-10">
      <PageHeader
        eyebrow="Your events"
        title="My registrations"
        description="Everything you've registered for, in one place."
      />

      <Tabs
        idPrefix="reg"
        label="Registration views"
        value={activeTab}
        onChange={setActiveTab}
        className="mb-6"
        items={[
          { value: "registrations", label: "Registrations", count: loading ? undefined : current.length },
          { value: "activity", label: "Activity", count: loading ? undefined : activity.length },
        ]}
      />

      <div role="tabpanel" id={`reg-panel-${activeTab}`} aria-labelledby={`reg-tab-${activeTab}`}>
        {loading && (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
        )}

        {!loading && error && (
          <EmptyState
            tone="danger"
            icon={<TicketIcon width={22} height={22} />}
            title="Something went wrong"
            description={error}
            action={
              <Button variant="secondary" onClick={() => reload()}>
                Try again
              </Button>
            }
          />
        )}

        {!loading && !error && list.length === 0 && (
          activeTab === "registrations" ? (
            <EmptyState
              icon={<TicketIcon width={22} height={22} />}
              title="No registrations yet"
              description="Browse upcoming events and reserve your spot."
              action={
                <Button as={Link} to="/events">
                  Browse events
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={<CalendarIcon width={22} height={22} />}
              title="No activity yet"
              description="Your registrations and cancellations will appear here."
            />
          )
        )}

        {!loading && !error && list.length > 0 && (
          <div className="space-y-3">
            {list.map((registration) =>
              activeTab === "registrations" ? (
                <RegistrationRow
                  key={registration._id}
                  registration={registration}
                  onCancel={setCancelTarget}
                />
              ) : (
                <ActivityRow key={registration._id} registration={registration} />
              )
            )}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        loading={cancelling}
        title="Cancel registration"
        message={`Cancel your registration for "${cancelTarget?.event?.title}"? This can't be undone.`}
        confirmLabel="Cancel registration"
        cancelLabel="Keep registration"
      />
    </Container>
  );
}
