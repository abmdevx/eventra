import { useMemo } from "react";
import { eventsApi } from "../api/endpoints";
import { useAsyncData } from "./useAsyncData";

/** All events from the API. Pass { enabled: false } to skip the request (e.g. when logged out). */
export function useEvents({ enabled = true } = {}) {
  const { data, loading, error, reload } = useAsyncData(
    async () => (await eventsApi.getAll()) || [],
    [],
    { enabled }
  );
  const events = useMemo(() => data || [], [data]);
  return { events, loading, error, reload };
}

/** A single event by id. */
export function useEvent(id) {
  const { data, loading, error, reload } = useAsyncData(() => eventsApi.getById(id), [id]);
  return { event: data, loading, error, reload };
}
