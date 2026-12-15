import { useState } from "react";
import { usersApi } from "../api/endpoints";
import { useAuth } from "./useAuth";
import { useToast } from "./useToast";
import { useAsyncData } from "./useAsyncData";

/**
 * User management. Admins may only manage regular users (and edit themselves);
 * the owner manages everyone. Create/update throw on failure so the form can show the message.
 */
export function useAdminUsers() {
  const { user: currentUser, can } = useAuth();
  const toast = useToast();
  const canManage = can("users");

  const { data, loading, error, reload } = useAsyncData(
    async () => (await usersApi.getAll()) || [],
    [canManage],
    { enabled: canManage }
  );
  const users = data || [];
  const [deleting, setDeleting] = useState(false);

  const isCurrentUser = (u) => String(u._id) === String(currentUser?._id);
  const isManageable = (u) => currentUser?.role === "owner" || u.role === "user" || isCurrentUser(u);

  const createUser = async (form) => {
    await usersApi.createManaged(form);
    toast.success("User created");
    await reload({ silent: true });
  };

  const updateUser = async (target, { name, email }) => {
    await usersApi.update(target._id, { name, email });
    toast.success("User updated");
    await reload({ silent: true });
  };

  const removeUser = async (target) => {
    setDeleting(true);
    try {
      await usersApi.remove(target._id);
      toast.success("User deleted");
      await reload({ silent: true });
      return true;
    } catch (err) {
      toast.error(err.message || "Could not delete user");
      return false;
    } finally {
      setDeleting(false);
    }
  };

  return {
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
  };
}
