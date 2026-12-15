import { useMemo, useState } from "react";
import { usersApi } from "../api/endpoints";
import { useToast } from "./useToast";
import { useAsyncData } from "./useAsyncData";
import { ACCESS_AREAS } from "../utils/access";

function toDraft(user) {
  return {
    role: user.role === "admin" ? "admin" : "user",
    permissions: Object.fromEntries(
      ACCESS_AREAS.map(({ key }) => [key, user.permissions?.[key] === true])
    ),
  };
}

function sameDraft(a, b) {
  return (
    a.role === b.role && ACCESS_AREAS.every(({ key }) => a.permissions[key] === b.permissions[key])
  );
}

/** Owner-only: promote/demote admins and choose which areas each one can manage. */
export function useAdminAccess() {
  const toast = useToast();
  const [drafts, setDrafts] = useState({});
  const [savingId, setSavingId] = useState("");

  const { data, loading, error, reload } = useAsyncData(async () => {
    const users = (await usersApi.getAll()) || [];
    setDrafts(Object.fromEntries(users.map((u) => [u._id, toDraft(u)])));
    return users;
  }, []);
  const users = useMemo(() => data || [], [data]);

  const updateDraft = (userId, update) =>
    setDrafts((current) => ({ ...current, [userId]: { ...current[userId], ...update } }));

  const togglePermission = (userId, area) => {
    const current = drafts[userId];
    updateDraft(userId, {
      permissions: { ...current.permissions, [area]: !current.permissions[area] },
    });
  };

  /** True when the draft differs from what is saved. */
  const isDirty = (user) => {
    const draft = drafts[user._id];
    return Boolean(draft) && !sameDraft(draft, toDraft(user));
  };

  const save = async (user) => {
    setSavingId(user._id);
    try {
      await usersApi.updateAccess(user._id, drafts[user._id]);
      toast.success(`${user.name}'s access was updated`);
      await reload({ silent: true });
    } catch (err) {
      toast.error(err.message || "Could not update access");
    } finally {
      setSavingId("");
    }
  };

  return { users, drafts, loading, error, updateDraft, togglePermission, isDirty, save, savingId };
}
