import { useMemo, useState } from "react";
import { eventsApi, registrationsApi } from "../api/endpoints";
import { useAuth } from "./useAuth";
import { useToast } from "./useToast";
import { useAsyncData } from "./useAsyncData";
import { useEvents } from "./useEvents";

/**
 * Event management: the event list (newest first), delete, and — only when the admin may read
 * registrations — how many active registrations each event has.
 */
export function useAdminEvents() {
  const { can } = useAuth();
  const toast = useToast();
  const canManage = can("events");
  const canSeeRegistrations = can("registrations");

  const { events: allEvents, loading, error, reload } = useEvents();
  const events = useMemo(
    () => [...allEvents].sort((a, b) => new Date(b.date) - new Date(a.date)),
    [allEvents]
  );

  const registrations = useAsyncData(
    async () => (await registrationsApi.getAll()) || [],
    [],
    { enabled: canSeeRegistrations }
  );

  // null when the admin has no registration access (or the request failed): the UI hides the column.
  const registeredByEvent = useMemo(() => {
    if (!canSeeRegistrations || !registrations.data) return null;
    const counts = {};
    registrations.data.forEach((r) => {
      if (r.status !== "cancelled" && r.event?._id) {
        counts[r.event._id] = (counts[r.event._id] || 0) + 1;
      }
    });
    return counts;
  }, [canSeeRegistrations, registrations.data]);

  const [deleting, setDeleting] = useState(false);

  const remove = async (event) => {
    setDeleting(true);
    try {
      await eventsApi.remove(event._id);
      toast.success("Event deleted");
      await reload({ silent: true });
      return true;
    } catch (err) {
      toast.error(err.message || "Could not delete event");
      return false;
    } finally {
      setDeleting(false);
    }
  };

  return { events, loading, error, reload, canManage, registeredByEvent, remove, deleting };
}
