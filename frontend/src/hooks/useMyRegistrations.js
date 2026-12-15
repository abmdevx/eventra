import { useMemo, useState } from "react";
import { registrationsApi } from "../api/endpoints";
import { useToast } from "./useToast";
import { useAsyncData } from "./useAsyncData";

/** The signed-in user's registrations, plus a cancel action with toast feedback. */
export function useMyRegistrations({ enabled = true } = {}) {
  const toast = useToast();
  const { data, loading, error, reload } = useAsyncData(
    async () => (await registrationsApi.getMine()) || [],
    [],
    { enabled }
  );
  const [cancelling, setCancelling] = useState(false);
  const registrations = useMemo(() => data || [], [data]);

  const cancel = async (registration) => {
    setCancelling(true);
    try {
      await registrationsApi.update(registration._id, { status: "cancelled" });
      toast.success("Registration cancelled");
      await reload({ silent: true });
      return true;
    } catch (err) {
      toast.error(err.message || "Could not cancel registration");
      return false;
    } finally {
      setCancelling(false);
    }
  };

  return { registrations, loading, error, reload, cancel, cancelling };
}
