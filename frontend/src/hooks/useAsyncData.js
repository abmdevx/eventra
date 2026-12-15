import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Load data with loading / error state and a reload function.
 *
 *   const { data, loading, error, reload } = useAsyncData(() => eventsApi.getAll(), []);
 *
 * - `deps` re-runs the fetch when they change (like useEffect deps).
 * - `enabled: false` skips fetching (e.g. while logged out or without permission).
 * - `reload({ silent: true })` refreshes without flipping back to the loading state.
 * - Responses from superseded or unmounted requests are ignored.
 */
export function useAsyncData(fetcher, deps = [], { enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState("");

  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;
  const requestId = useRef(0);

  const load = useCallback(async ({ silent = false } = {}) => {
    const id = ++requestId.current;
    if (!silent) setLoading(true);
    setError("");
    try {
      const result = await fetcherRef.current();
      if (id === requestId.current) setData(result);
      return result;
    } catch (err) {
      if (id === requestId.current) setError(err.message || "Something went wrong");
      return undefined;
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }
    load();
    return () => {
      requestId.current += 1;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, load, ...deps]);

  return { data, setData, loading, error, reload: load };
}
