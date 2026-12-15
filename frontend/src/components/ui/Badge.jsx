import { cn } from "../../utils/cn";

// Text uses the darker "ink" step of each hue so badges stay readable (AA).
const TONES = {
  neutral: "border-line bg-subtle text-ink-soft",
  primary: "border-primary/20 bg-primary-soft text-primary-ink",
  accent: "border-accent/30 bg-accent-soft text-accent-ink",
  navy: "border-navy bg-navy text-white",
  success: "border-success/25 bg-success-soft text-success-ink",
  warning: "border-warning/35 bg-warning-soft text-warning-ink",
  danger: "border-danger/25 bg-danger-soft text-danger-ink",
};

const DOTS = {
  neutral: "bg-ink-faint",
  primary: "bg-primary",
  accent: "bg-accent",
  navy: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

export default function Badge({ tone = "neutral", dot = false, className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize whitespace-nowrap",
        TONES[tone],
        className
      )}
    >
      {dot && <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", DOTS[tone])} />}
      {children}
    </span>
  );
}
