import { useState } from "react";
import { registrationsApi } from "../api/endpoints";
import { useAuth } from "./useAuth";
import { useToast } from "./useToast";
import { useMyRegistrations } from "./useMyRegistrations";

/**
 * Registration state and actions for one event, for the signed-in user.
 * `registration` is the active (non-cancelled) registration for this event, if any.
 * `usedCapacity` is only known right after registering (the API returns it on create).
 */
export function useEventRegistration(eventId) {
  const { isAuthenticated, user } = useAuth();
  const toast = useToast();
  const mine = useMyRegistrations({ enabled: isAuthenticated });
  const [registering, setRegistering] = useState(false);
  const [usedCapacity, setUsedCapacity] = useState(null);

  const registration = mine.registrations.find(
    (r) => r.event?._id === eventId && r.status !== "cancelled"
  );

  const register = async () => {
    setRegistering(true);
    try {
      const res = await registrationsApi.create({ userId: user._id, eventId });
      setUsedCapacity(res.usedCapacity);
      toast.success("You're registered for this event!");
      await mine.reload({ silent: true });
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setRegistering(false);
    }
  };

  const cancel = async () => {
    if (!registration) return false;
    const ok = await mine.cancel(registration);
    if (ok) setUsedCapacity(null); // the previous count is stale after a cancellation
    return ok;
  };

  return {
    registration,
    usedCapacity,
    register,
    cancel,
    busy: registering || mine.cancelling,
  };
}
