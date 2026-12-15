import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  CalendarIcon,
  ConfirmDialog,
  EditIcon,
  EmptyState,
  FilterChips,
  Modal,
  PlusIcon,
  SearchInput,
  Skeleton,
  TBody,
  THead,
  Table,
  Td,
  Th,
  TicketIcon,
  TrashIcon,
  Tr,
  UsersIcon,
} from "../../components/ui";
import { StatCard } from "../../components/shared";
import { EventStatusBadge } from "../../components/events";
import { PageHeader } from "../../components/layout";
import { useToast } from "../../hooks/useToast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatDate, formatTime } from "../../utils/format";
import { isPastEvent, matchesSearch } from "../../utils/events";
import { EventForm } from "../../components/admin";
import { useAdminEvents } from "../../hooks/useAdminEvents";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
];

export default function AdminEvents() {
  useDocumentTitle("Manage events");
  const toast = useToast();
  const { events, loading, error, reload, canManage, registeredByEvent, remove, deleting } =
    useAdminEvents();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const stats = useMemo(() => {
    const upcoming = events.filter((e) => !isPastEvent(e));
    return {
      total: events.length,
      upcoming: upcoming.length,
      past: events.length - upcoming.length,
      capacity: upcoming.reduce((sum, e) => sum + (e.capacity || 0), 0),
      registrations: registeredByEvent
        ? Object.values(registeredByEvent).reduce((sum, n) => sum + n, 0)
        : null,
    };
  }, [events, registeredByEvent]);

  const visible = useMemo(
    () =>
      events.filter(
        (e) =>
          matchesSearch(e, query) &&
          (filter === "all" || (filter === "past") === isPastEvent(e))
      ),
    [events, query, filter]
  );

  const openCreate = () => {
    setEditingEvent(null);
    setFormOpen(true);
  };
  const openEdit = (event) => {
    setEditingEvent(event);
    setFormOpen(true);
  };

  const handleSaved = () => {
    setFormOpen(false);
    toast.success(editingEvent ? "Event updated" : "Event created");
    reload({ silent: true });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const ok = await remove(deleteTarget);
    if (ok) setDeleteTarget(null);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Manage"
        title="Events"
        description="Create, edit and remove events."
        actions={
          canManage && (
            <Button onClick={openCreate}>
              <PlusIcon width={16} height={16} />
              New event
            </Button>
          )
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total events" value={stats.total} icon={<CalendarIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Upcoming" value={stats.upcoming} hint={`${stats.past} past`} icon={<CalendarIcon width={20} height={20} />} loading={loading} />
        {stats.registrations !== null ? (
          <StatCard label="Active registrations" value={stats.registrations} icon={<TicketIcon width={20} height={20} />} loading={loading} />
        ) : (
          <StatCard label="Past events" value={stats.past} icon={<CalendarIcon width={20} height={20} />} loading={loading} />
        )}
        <StatCard label="Upcoming capacity" value={stats.capacity} hint="across upcoming events" icon={<UsersIcon width={20} height={20} />} loading={loading} />
      </div>

      {loading && <Skeleton className="h-72" />}

      {!loading && error && (
        <EmptyState
          tone="danger"
          icon={<CalendarIcon width={22} height={22} />}
          title="Something went wrong"
          description={error}
          action={
            <Button variant="secondary" onClick={() => reload()}>
              Try again
            </Button>
          }
        />
      )}

      {!loading && !error && events.length === 0 && (
        <EmptyState
          icon={<CalendarIcon width={22} height={22} />}
          title="No events yet"
          description={canManage ? "Create your first event to get started." : "No events are available yet."}
          action={canManage ? <Button onClick={openCreate}>New event</Button> : null}
        />
      )}

      {!loading && !error && events.length > 0 && (
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              label="Search events"
              placeholder="Search by title or location…"
              value={query}
              onChange={setQuery}
              className="sm:w-80"
            />
            <FilterChips label="Filter events" items={FILTERS} value={filter} onChange={setFilter} />
          </div>

          {visible.length === 0 ? (
            <p className="px-4 py-12 text-center text-sm text-ink-soft">No events match your filters.</p>
          ) : (
            <Table caption="Events">
              <THead>
                <tr>
                  <Th>Event</Th>
                  <Th className="hidden md:table-cell">Date &amp; time</Th>
                  <Th className="hidden sm:table-cell">{registeredByEvent ? "Registered" : "Capacity"}</Th>
                  <Th className="hidden lg:table-cell">Status</Th>
                  <Th align="right">Actions</Th>
                </tr>
              </THead>
              <TBody>
                {visible.map((event) => {
                  const registered = registeredByEvent?.[event._id] ?? 0;
                  const ratio = event.capacity > 0 ? Math.min(registered / event.capacity, 1) : 0;
                  return (
                    <Tr key={event._id}>
                      <Td className="max-w-xs">
                        <p className="truncate font-medium text-ink">{event.title}</p>
                        <p className="truncate text-xs text-ink-soft">{event.location}</p>
                        <p className="mt-0.5 text-xs text-ink-soft md:hidden">{formatDate(event.date)}</p>
                      </Td>
                      <Td className="hidden whitespace-nowrap md:table-cell">
                        <p className="text-ink">{formatDate(event.date)}</p>
                        <p className="text-xs text-ink-soft">{formatTime(event.date)}</p>
                      </Td>
                      <Td className="hidden sm:table-cell">
                        {registeredByEvent ? (
                          <div className="w-28">
                            <p className="text-xs text-ink tabular-nums">
                              {registered} / {event.capacity}
                            </p>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${ratio * 100}%` }} />
                            </div>
                          </div>
                        ) : (
                          <span className="tabular-nums text-ink">{event.capacity}</span>
                        )}
                      </Td>
                      <Td className="hidden lg:table-cell">
                        <EventStatusBadge event={event} />
                      </Td>
                      <Td align="right">
                        <div className="flex justify-end gap-1.5">
                          <Button as={Link} to={`/events/${event._id}`} variant="ghost" size="sm">
                            View
                          </Button>
                          {canManage && (
                            <>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => openEdit(event)}
                                aria-label={`Edit ${event.title}`}
                              >
                                <EditIcon width={14} height={14} />
                                <span className="hidden xl:inline">Edit</span>
                              </Button>
                              <Button
                                variant="danger-soft"
                                size="sm"
                                onClick={() => setDeleteTarget(event)}
                                aria-label={`Delete ${event.title}`}
                              >
                                <TrashIcon width={14} height={14} />
                                <span className="hidden xl:inline">Delete</span>
                              </Button>
                            </>
                          )}
                        </div>
                      </Td>
                    </Tr>
                  );
                })}
              </TBody>
            </Table>
          )}
        </Card>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingEvent ? "Edit event" : "New event"}
        size="lg"
      >
        <EventForm event={editingEvent} onSaved={handleSaved} onCancel={() => setFormOpen(false)} />
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete event"
        message={`Delete "${deleteTarget?.title}"? All registrations for this event will remain linked to a removed event.`}
        confirmLabel="Delete event"
      />
    </div>
  );
}
