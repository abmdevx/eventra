import { useState } from "react";
import { registrationsApi } from "../api/endpoints";
import { useAuth } from "./useAuth";
import { useToast } from "./useToast";
import { useAsyncData } from "./useAsyncData";

/** Registration management across all users: list, change status, delete. */
export function useAdminRegistrations() {
  const { can } = useAuth();
  const toast = useToast();
  const canManage = can("registrations");

  const { data, setData, loading, error } = useAsyncData(
    async () => (await registrationsApi.getAll()) || [],
    [canManage],
    { enabled: canManage }
  );
  const registrations = data || [];
  const [deleting, setDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState("");

  const updateStatus = async (registration, status) => {
    setUpdatingId(registration._id);
    try {
      const updated = await registrationsApi.update(registration._id, { status });
      setData((current) =>
        (current || []).map((item) => (item._id === registration._id ? { ...item, ...updated } : item))
      );
      toast.success("Registration updated");
    } catch (err) {
      toast.error(err.message || "Could not update registration");
    } finally {
      setUpdatingId("");
    }
  };

  const remove = async (registration) => {
    setDeleting(true);
    try {
      await registrationsApi.remove(registration._id);
      setData((current) => (current || []).filter((item) => item._id !== registration._id));
      toast.success("Registration deleted");
      return true;
    } catch (err) {
      toast.error(err.message || "Could not delete registration");
      return false;
    } finally {
      setDeleting(false);
    }
  };

  return { registrations, loading, error, canManage, updateStatus, updatingId, remove, deleting };
}
