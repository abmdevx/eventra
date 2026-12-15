import { useMemo, useState } from "react";
import {
  ActivityIcon,
  Avatar,
  Badge,
  Card,
  EmptyState,
  FilterChips,
  PlusIcon,
  SearchInput,
  ShieldIcon,
  Skeleton,
  TBody,
  THead,
  Table,
  Td,
  Th,
  TrashIcon,
  Tr,
  EditIcon,
} from "../../components/ui";
import { StatCard } from "../../components/shared";
import { PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useAsyncData } from "../../hooks/useAsyncData";
import { usersApi } from "../../api/endpoints";
import { formatDateTime } from "../../utils/format";

const ACTION_TONES = { created: "success", updated: "primary", deleted: "danger" };

const ACTION_FILTERS = [
  { value: "all", label: "All" },
  { value: "created", label: "Created" },
  { value: "updated", label: "Updated" },
  { value: "deleted", label: "Deleted" },
];

export default function OwnerActivity() {
  useDocumentTitle("Admin activity");
  const { data, loading, error } = useAsyncData(async () => (await usersApi.getOwnerActivity()) || [], []);
  const activity = useMemo(() => data || [], [data]);

  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");

  const countOf = (name) => activity.filter((a) => a.action === name).length;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return activity.filter(
      (item) =>
        (action === "all" || item.action === action) &&
        (!needle ||
          [item.actor?.name, item.actor?.email, item.resource, item.details]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(needle))
    );
  }, [activity, query, action]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Owner"
        title="Admin activity"
        description="Every event created, updated or deleted by an administrator."
      />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Total actions" value={activity.length} icon={<ActivityIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Created" value={countOf("created")} icon={<PlusIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Updated" value={countOf("updated")} icon={<EditIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Deleted" value={countOf("deleted")} icon={<TrashIcon width={20} height={20} />} loading={loading} />
      </div>

      {loading && <Skeleton className="h-72" />}

      {!loading && error && (
        <EmptyState tone="danger" icon={<ShieldIcon width={22} height={22} />} title="Something went wrong" description={error} />
      )}

      {!loading && !error && activity.length === 0 && (
        <EmptyState icon={<ShieldIcon width={22} height={22} />} title="No admin activity yet" description="Actions taken by administrators will be logged here." />
      )}

      {!loading && !error && activity.length > 0 && (
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              label="Search activity"
              placeholder="Search admin, resource or details…"
              value={query}
              onChange={setQuery}
              className="sm:w-80"
            />
            <FilterChips label="Filter by action" items={ACTION_FILTERS} value={action} onChange={setAction} />
          </div>

          {visible.length === 0 ? (
            <p className="px-4 py-12 text-center text-sm text-ink-soft">No activity matches your filters.</p>
          ) : (
            <Table caption="Admin activity">
              <THead>
                <tr>
                  <Th>Admin</Th>
                  <Th>Action</Th>
                  <Th className="hidden md:table-cell">Details</Th>
                  <Th className="whitespace-nowrap">Time</Th>
                </tr>
              </THead>
              <TBody>
                {visible.map((item) => (
                  <Tr key={item._id}>
                    <Td>
                      <div className="flex items-center gap-3">
                        <Avatar name={item.actor?.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-ink">{item.actor?.name || "Unknown"}</p>
                          <p className="truncate text-xs text-ink-soft">{item.actor?.email}</p>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <Badge tone={ACTION_TONES[item.action] || "neutral"}>{item.action}</Badge>{" "}
                      <span className="text-ink-soft">{item.resource}</span>
                    </Td>
                    <Td className="hidden max-w-sm text-ink-soft md:table-cell">{item.details}</Td>
                    <Td className="whitespace-nowrap text-ink-soft">{formatDateTime(item.createdAt)}</Td>
                  </Tr>
                ))}
              </TBody>
            </Table>
          )}
        </Card>
      )}
    </div>
  );
}
