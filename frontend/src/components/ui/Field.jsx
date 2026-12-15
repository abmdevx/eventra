import { cn } from "../../utils/cn";

/**
 * Shared label / hint / error wrapper for form controls.
 * Controls pass the ids so the label and messages are wired up for assistive tech.
 */
export default function Field({ id, label, hint, error, required, className, children }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
          {required && (
            <span className="ml-0.5 text-danger-ink" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-danger-ink">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** Border/ring classes shared by Input, Select and Textarea. */
export function controlClasses(error) {
  return cn(
    "w-full rounded-md border bg-surface px-3 text-sm text-ink shadow-xs",
    "placeholder:text-ink-muted transition-[border-color,box-shadow] duration-150",
    "focus:outline-none focus:ring-4",
    "disabled:cursor-not-allowed disabled:bg-subtle disabled:text-ink-muted",
    "read-only:bg-subtle",
    error
      ? "border-danger focus:border-danger focus:ring-danger/15"
      : "border-line-strong hover:border-ink-faint focus:border-primary focus:ring-accent/25"
  );
}

export function describedBy(id, { error, hint }) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
