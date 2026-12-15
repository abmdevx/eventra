import { useMemo, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  CheckCircleIcon,
  ClockIcon,
  ConfirmDialog,
  EmptyState,
  FilterChips,
  SearchInput,
  Select,
  Skeleton,
  TBody,
  THead,
  Table,
  Td,
  Th,
  TicketIcon,
  TrashIcon,
  Tr,
  XCircleIcon,
} from "../../components/ui";
import { StatCard } from "../../components/shared";
import { PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatDateTime } from "../../utils/format";
import { useAdminRegistrations } from "../../hooks/useAdminRegistrations";

const STATUS_FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function AdminRegistrations() {
  useDocumentTitle("Registrations");
  const { registrations, loading, error, canManage, updateStatus, updatingId, remove, deleting } =
    useAdminRegistrations();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const counts = useMemo(() => {
    const by = (s) => registrations.filter((r) => r.status === s).length;
    return { total: registrations.length, confirmed: by("confirmed"), pending: by("pending"), cancelled: by("cancelled") };
  }, [registrations]);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return [...registrations]
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt))
      .filter((r) => {
        if (status !== "all" && r.status !== status) return false;
        if (!needle) return true;
        return [r.user?.name, r.user?.email, r.event?.title, r.status]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(needle);
      });
  }, [registrations, query, status]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const ok = await remove(deleteTarget);
    if (ok) setDeleteTarget(null);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Manage"
        title="Registrations"
        description="Review and manage registration and cancellation activity across all users."
      />

      {canManage && (
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Total" value={counts.total} icon={<TicketIcon width={20} height={20} />} loading={loading} />
          <StatCard label="Confirmed" value={counts.confirmed} icon={<CheckCircleIcon width={20} height={20} />} loading={loading} />
          <StatCard label="Pending" value={counts.pending} icon={<ClockIcon width={20} height={20} />} loading={loading} />
          <StatCard label="Cancelled" value={counts.cancelled} icon={<XCircleIcon width={20} height={20} />} loading={loading} />
        </div>
      )}

      {loading && <Skeleton className="h-72" />}

      {!loading && error && (
        <EmptyState tone="danger" icon={<TicketIcon width={22} height={22} />} title="Something went wrong" description={error} />
      )}

      {!loading && !error && !canManage && (
        <EmptyState
          icon={<TicketIcon width={22} height={22} />}
          title="Registration list access is disabled"
          description="This page requires the Registrations permission. Ask the owner to enable it."
        />
      )}

      {!loading && !error && canManage && registrations.length === 0 && (
        <EmptyState
          icon={<TicketIcon width={22} height={22} />}
          title="No activity yet"
          description="Registration and cancellation activity will appear here."
        />
      )}

      {!loading && !error && canManage && registrations.length > 0 && (
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              label="Search registrations"
              placeholder="Search users or events…"
              value={query}
              onChange={setQuery}
              className="sm:w-80"
            />
            <FilterChips label="Filter by status" items={STATUS_FILTERS} value={status} onChange={setStatus} />
          </div>

          {rows.length === 0 ? (
            <p className="px-4 py-12 text-center text-sm text-ink-soft">
              No matching activity. Try searching by user, email, event or status.
            </p>
          ) : (
            <Table caption="Registrations">
              <THead>
                <tr>
                  <Th>Attendee</Th>
                  <Th>Event</Th>
                  <Th className="hidden lg:table-cell">Last activity</Th>
                  <Th>Status</Th>
                  <Th align="right">
                    <span className="sr-only">Actions</span>
                  </Th>
                </tr>
              </THead>
              <TBody>
                {rows.map((r) => (
                  <Tr key={r._id}>
                    <Td>
                      <div className="flex items-center gap-3">
                        <Avatar name={r.user?.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{r.user?.name || "User removed"}</p>
                          <p className="truncate text-xs text-ink-soft">{r.user?.email || "—"}</p>
                        </div>
                      </div>
                    </Td>
                    <Td className="max-w-[14rem]">
                      <span className="line-clamp-2 text-ink">{r.event?.title || "Event removed"}</span>
                    </Td>
                    <Td className="hidden whitespace-nowrap text-ink-soft lg:table-cell">
                      {formatDateTime(r.updatedAt || r.createdAt)}
                    </Td>
                    <Td>
                      <Select
                        compact
                        aria-label={`Status for ${r.user?.name || "user"}`}
                        value={r.status}
                        disabled={updatingId === r._id}
                        onChange={(e) => updateStatus(r, e.target.value)}
                        wrapperClassName="w-28" className="capitalize"
                      >
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="cancelled">cancelled</option>
                      </Select>
                    </Td>
                    <Td align="right">
                      <Button
                        variant="danger-soft"
                        size="sm"
                        onClick={() => setDeleteTarget(r)}
                        aria-label={`Delete registration for ${r.user?.name || "user"}`}
                      >
                        <TrashIcon width={14} height={14} />
                        <span className="hidden xl:inline">Delete</span>
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </TBody>
            </Table>
          )}
        </Card>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete registration"
        message={`Delete ${deleteTarget?.user?.name || "this user's"} registration for ${deleteTarget?.event?.title || "this event"}?`}
        confirmLabel="Delete registration"
      />
    </div>
  );
}
