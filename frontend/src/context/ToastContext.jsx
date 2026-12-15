import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangleIcon, CheckCircleIcon, InfoIcon, XIcon } from "../components/ui/Icons";
import { cn } from "../utils/cn";

export const ToastContext = createContext(null);

let idCounter = 0;

const TONES = {
  success: { box: "border-success/30", icon: "text-success", Icon: CheckCircleIcon },
  error: { box: "border-danger/40", icon: "text-danger-strong", Icon: AlertTriangleIcon },
  info: { box: "border-line-strong", icon: "text-primary", Icon: InfoIcon },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    clearTimeout(timers.current[id]);
    delete timers.current[id];
  }, []);

  const push = useCallback(
    (message, { type = "info", duration = 4000 } = {}) => {
      const id = ++idCounter;
      setToasts((prev) => [...prev, { id, message, type }]);
      timers.current[id] = setTimeout(() => dismiss(id), duration);
      return id;
    },
    [dismiss]
  );

  // Clear any pending timers if the provider unmounts.
  useEffect(() => {
    const pending = timers.current;
    return () => Object.values(pending).forEach(clearTimeout);
  }, []);

  // Stable reference so consumers can safely list `toast` in hook dependencies.
  const toast = useMemo(
    () => ({
      success: (msg, opts) => push(msg, { ...opts, type: "success" }),
      error: (msg, opts) => push(msg, { ...opts, type: "error" }),
      info: (msg, opts) => push(msg, { ...opts, type: "info" }),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-end gap-2 p-4 sm:inset-x-auto sm:right-0 sm:w-full sm:max-w-sm"
      >
        {toasts.map((t) => {
          const { box, icon, Icon } = TONES[t.type] || TONES.info;
          return (
            <div
              key={t.id}
              role={t.type === "error" ? "alert" : "status"}
              className={cn(
                "pointer-events-auto flex w-full animate-fade-in items-start gap-3 rounded-lg border bg-surface py-3 pr-2 pl-4 text-sm text-ink shadow-lg",
                box
              )}
            >
              <Icon width={18} height={18} className={cn("mt-0.5 shrink-0", icon)} />
              <p className="min-w-0 flex-1 leading-6">{t.message}</p>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
              >
                <XIcon width={14} height={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
