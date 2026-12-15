import { cn } from "../../utils/cn";

/**
 * Eventra brand mark (public/eventra-logo.svg), optionally with the wordmark.
 * tone="dark" is for Deep Navy surfaces (white wordmark).
 */
export default function Logo({ className = "h-9 w-9", withWordmark = false, tone = "light" }) {
  const mark = (
    <img
      src="/eventra-logo.svg"
      alt={withWordmark ? "" : "Eventra"}
      draggable={false}
      className={cn("shrink-0 select-none", className)}
    />
  );

  if (!withWordmark) return mark;

  return (
    <span className="inline-flex items-center gap-2.5">
      {mark}
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          tone === "dark" ? "text-white" : "text-navy"
        )}
      >
        Eventra
      </span>
    </span>
  );
}
