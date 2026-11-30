import { useEffect, useState } from "react";
import { usersApi } from "../../lib/endpoints";
import { useToast } from "../../context/ToastContext";
import { Badge, Button, Card, EmptyState, Spinner, UsersIcon } from "../../components/shared";

// Each area gives an admin full access (read, create, update, delete) to it.
const areas = [
  { key: "events", label: "Events", hint: "Create, edit and delete events" },
  { key: "users", label: "Users", hint: "Create, edit and delete regular users" },
  { key: "registrations", label: "Registrations", hint: "View, update and delete registrations" },
];

function permissionsFor(user) {
  return Object.fromEntries(areas.map(({ key }) => [key, user.permissions?.[key] === true]));
}

export default function OwnerDashboard() {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const data = await usersApi.getAll();
      setUsers(data || []);
      setDrafts(Object.fromEntries((data || []).map((user) => [user._id, {
        role: user.role === "admin" ? "admin" : "user",
        permissions: permissionsFor(user),
      }])));
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const updateDraft = (userId, update) => {
    setDrafts((current) => ({ ...current, [userId]: { ...current[userId], ...update } }));
  };

  const togglePermission = (userId, area) => {
    const current = drafts[userId];
    updateDraft(userId, {
      permissions: { ...current.permissions, [area]: !current.permissions[area] },
    });
  };

  const save = async (user) => {
    const draft = drafts[user._id];
    setSaving(user._id);
    try {
      await usersApi.updateAccess(user._id, draft);
      toast.success(`${user.name}'s access was updated`);
      await load();
    } catch (err) {
      toast.error(err.message || "Could not update access");
    } finally {
      setSaving("");
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-zinc-100 sm:text-3xl">Owner dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500">Choose administrators and pick which areas each one can manage.</p>
      </div>
      {loading && <Spinner full />}
      {!loading && error && <EmptyState icon={<UsersIcon width={22} height={22} />} title="Something went wrong" description={error} />}
      {!loading && !error && (
        <div className="flex flex-col gap-4">
          {users.map((user) => {
            const draft = drafts[user._id];
            const locked = user.role === "owner";
            return (
              <Card key={user._id} className="p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-zinc-100">{user.name}</h2>
                      <Badge tone={user.role === "owner" ? "success" : user.role === "admin" ? "brand" : "neutral"}>{user.role}</Badge>
                    </div>
                    <p className="text-sm text-zinc-500">{user.email}</p>
                  </div>
                  {!locked && (
                    <div className="flex items-center gap-3">
                      <select
                        value={draft.role}
                        onChange={(event) => updateDraft(user._id, { role: event.target.value })}
                        className="rounded-lg border border-surface-border bg-surface-2 px-3 py-2 text-sm text-zinc-200"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      <Button size="sm" onClick={() => save(user)} disabled={saving === user._id}>
                        {saving === user._id ? "Saving..." : "Save access"}
                      </Button>
                    </div>
                  )}
                </div>
                {!locked && draft.role === "admin" && (
                  <div className="mt-5 grid gap-3 border-t border-surface-border pt-4 md:grid-cols-3">
                    {areas.map(({ key, label, hint }) => (
                      <label
                        key={key}
                        className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-surface-border bg-surface-2 p-3"
                      >
                        <input
                          type="checkbox"
                          className="mt-0.5"
                          checked={draft.permissions[key]}
                          onChange={() => togglePermission(user._id, key)}
                        />
                        <span>
                          <span className="block text-sm font-medium text-zinc-200">{label}</span>
                          <span className="block text-xs text-zinc-500">{hint}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
