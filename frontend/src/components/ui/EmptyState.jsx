import { cn } from "../../utils/cn";

/** Empty, error and "no access" states. tone="danger" is used for load failures. */
export default function EmptyState({ icon, title, description, action, tone = "default", className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-line-strong bg-surface/60 px-6 py-14 text-center",
        className
      )}
    >
      {icon && (
        <div
          className={cn(
            "mb-4 flex h-12 w-12 items-center justify-center rounded-full",
            tone === "danger" ? "bg-danger-soft text-danger-ink" : "bg-primary-soft text-primary-ink"
          )}
        >
          {icon}
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm text-ink-soft">{description}</p>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}
