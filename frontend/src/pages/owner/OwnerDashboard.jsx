import { useMemo, useState } from "react";
import {
  Button,
  EmptyState,
  FilterChips,
  SearchInput,
  ShieldIcon,
  Skeleton,
  UsersIcon,
} from "../../components/ui";
import { StatCard } from "../../components/shared";
import { PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { AccessCard } from "../../components/owner";
import { useAdminAccess } from "../../hooks/useAdminAccess";

const ROLE_FILTERS = [
  { value: "all", label: "All" },
  { value: "admin", label: "Admins" },
  { value: "user", label: "Users" },
];

export default function OwnerDashboard() {
  useDocumentTitle("Owner dashboard");
  const { users, drafts, loading, error, updateDraft, togglePermission, isDirty, save, savingId } =
    useAdminAccess();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");

  const counts = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) => u.role === "admin").length,
      regular: users.filter((u) => u.role === "user").length,
    }),
    [users]
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return users.filter(
      (u) =>
        (role === "all" || u.role === role) &&
        (!needle || `${u.name} ${u.email}`.toLowerCase().includes(needle))
    );
  }, [users, query, role]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Owner"
        title="Owner dashboard"
        description="Choose administrators and pick which areas each one can manage."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatCard label="Total accounts" value={counts.total} icon={<UsersIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Administrators" value={counts.admins} icon={<ShieldIcon width={20} height={20} />} loading={loading} />
        <StatCard label="Regular users" value={counts.regular} icon={<UsersIcon width={20} height={20} />} loading={loading} />
      </div>

      {loading && (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      )}

      {!loading && error && (
        <EmptyState tone="danger" icon={<UsersIcon width={22} height={22} />} title="Something went wrong" description={error} />
      )}

      {!loading && !error && (
        <>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              label="Search accounts"
              placeholder="Search by name or email…"
              value={query}
              onChange={setQuery}
              className="sm:w-80"
            />
            <FilterChips label="Filter by role" items={ROLE_FILTERS} value={role} onChange={setRole} />
          </div>

          {visible.length === 0 ? (
            <EmptyState
              icon={<UsersIcon width={22} height={22} />}
              title="No accounts match"
              description="Try a different search or role filter."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery("");
                    setRole("all");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="space-y-4">
              {visible.map((user) => (
                <AccessCard
                  key={user._id}
                  user={user}
                  draft={drafts[user._id]}
                  dirty={isDirty(user)}
                  saving={savingId === user._id}
                  onRole={(value) => updateDraft(user._id, { role: value })}
                  onToggle={(area) => togglePermission(user._id, area)}
                  onSave={() => save(user)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
