import { useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EditIcon,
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
  UsersIcon,
} from "../../components/ui";
import { RoleBadge, StatCard } from "../../components/shared";
import { PageHeader } from "../../components/layout";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatDate } from "../../utils/format";
import { UserFormModal } from "../../components/admin";
import { useAdminUsers } from "../../hooks/useAdminUsers";

const ROLE_FILTERS = [
  { value: "all", label: "All" },
  { value: "user", label: "Users" },
  { value: "admin", label: "Admins" },
  { value: "owner", label: "Owner" },
];

export default function AdminUsers() {
  useDocumentTitle("Users");
  const {
    users,
    loading,
    error,
    canManage,
    isCurrentUser,
    isManageable,
    createUser,
    updateUser,
    removeUser,
    deleting,
  } = useAdminUsers();

  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const counts = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) => u.role === "admin" || u.role === "owner").length,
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

  const openCreate = () => {
    setEditingUser(null);
    setFormOpen(true);
  };
  const openEdit = (user) => {
    setEditingUser(user);
    setFormOpen(true);
  };

  const handleSubmit = (form) => (editingUser ? updateUser(editingUser, form) : createUser(form));

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const ok = await removeUser(deleteTarget);
    if (ok) setDeleteTarget(null);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        eyebrow="Manage"
        title="Users"
        description="Everyone registered on Eventra."
        actions={
          canManage && (
            <Button onClick={openCreate}>
              <PlusIcon width={16} height={16} />
              Create user
            </Button>
          )
        }
      />

      {canManage && (
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Total accounts" value={counts.total} icon={<UsersIcon width={20} height={20} />} loading={loading} />
          <StatCard label="Regular users" value={counts.regular} icon={<UsersIcon width={20} height={20} />} loading={loading} />
          <StatCard label="Admins & owner" value={counts.admins} icon={<ShieldIcon width={20} height={20} />} loading={loading} />
        </div>
      )}

      {loading && <Skeleton className="h-72" />}

      {!loading && error && (
        <EmptyState tone="danger" icon={<UsersIcon width={22} height={22} />} title="Something went wrong" description={error} />
      )}

      {!loading && !error && !canManage && (
        <EmptyState
          icon={<UsersIcon width={22} height={22} />}
          title="User list access is disabled"
          description="Viewing and managing users requires the Users permission. Ask the owner to enable it."
        />
      )}

      {!loading && !error && canManage && users.length === 0 && (
        <EmptyState icon={<UsersIcon width={22} height={22} />} title="No users found" />
      )}

      {!loading && !error && canManage && users.length > 0 && (
        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput
              label="Search users"
              placeholder="Search by name or email…"
              value={query}
              onChange={setQuery}
              className="sm:w-80"
            />
            <FilterChips label="Filter by role" items={ROLE_FILTERS} value={role} onChange={setRole} />
          </div>

          {visible.length === 0 ? (
            <p className="px-4 py-12 text-center text-sm text-ink-soft">No users match your filters.</p>
          ) : (
            <Table caption="Users">
              <THead>
                <tr>
                  <Th>User</Th>
                  <Th>Role</Th>
                  <Th className="hidden md:table-cell">Joined</Th>
                  <Th align="right">Actions</Th>
                </tr>
              </THead>
              <TBody>
                {visible.map((u) => {
                  const self = isCurrentUser(u);
                  return (
                    <Tr key={u._id}>
                      <Td>
                        <div className="flex items-center gap-3">
                          <Avatar name={u.name} size="sm" />
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 font-medium text-ink">
                              <span className="truncate">{u.name}</span>
                              {self && <Badge tone="success">You</Badge>}
                            </p>
                            <p className="truncate text-xs text-ink-soft">{u.email}</p>
                          </div>
                        </div>
                      </Td>
                      <Td>
                        <RoleBadge role={u.role} />
                      </Td>
                      <Td className="hidden whitespace-nowrap text-ink-soft md:table-cell">{formatDate(u.createdAt)}</Td>
                      <Td align="right">
                        {!isManageable(u) ? (
                          <span className="text-xs text-ink-soft">Protected</span>
                        ) : (
                          <div className="flex justify-end gap-1.5">
                            <Button variant="secondary" size="sm" onClick={() => openEdit(u)} aria-label={`Edit ${u.name}`}>
                              <EditIcon width={14} height={14} />
                              <span className="hidden lg:inline">Edit</span>
                            </Button>
                            <Button
                              variant="danger-soft"
                              size="sm"
                              disabled={self}
                              title={self ? "Admins cannot delete their own account" : undefined}
                              onClick={() => setDeleteTarget(u)}
                              aria-label={`Delete ${u.name}`}
                            >
                              <TrashIcon width={14} height={14} />
                              <span className="hidden lg:inline">Delete</span>
                            </Button>
                          </div>
                        )}
                      </Td>
                    </Tr>
                  );
                })}
              </TBody>
            </Table>
          )}
        </Card>
      )}

      <UserFormModal
        open={formOpen}
        user={editingUser}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete user"
        message={`Delete ${deleteTarget?.name}'s account? Their registrations will also be removed.`}
        confirmLabel="Delete user"
      />
    </div>
  );
}
