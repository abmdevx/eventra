import { cn } from "../../utils/cn";

const VARIANTS = {
  // Ocean Blue — the primary interactive colour
  primary:
    "bg-primary text-white shadow-xs hover:bg-primary-hover active:bg-ocean-800",
  secondary:
    "border border-line-strong bg-surface text-ink shadow-xs hover:border-ink-faint hover:bg-subtle",
  outline: "border border-primary text-primary-ink hover:bg-primary-soft",
  ghost: "text-ink-soft hover:bg-primary-soft hover:text-primary-ink",
  // Destructive: solid for final confirmation, soft for row actions
  danger: "bg-danger-strong text-white shadow-xs hover:bg-danger-ink",
  "danger-soft":
    "border border-danger/30 bg-danger-soft text-danger-ink hover:border-danger/50 hover:bg-danger/15",
  // For use on Deep Navy surfaces only
  accent: "bg-accent text-navy shadow-xs hover:bg-cyan-400 active:bg-cyan-300",
  inverse: "border border-white/25 bg-white/5 text-white hover:bg-white/12",
};

const SIZES = {
  sm: "h-8 gap-1.5 px-3 text-xs",
  md: "h-10 gap-2 px-4 text-sm",
  lg: "h-12 gap-2 px-6 text-base",
  icon: "h-9 w-9",
};

export default function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const isNativeButton = Tag === "button";
  return (
    <Tag
      {...(isNativeButton ? { type: props.type ?? "button", disabled: disabled || loading } : {})}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md font-medium whitespace-nowrap",
        "transition-colors duration-150",
        "disabled:cursor-not-allowed disabled:opacity-55",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current/30 border-t-current"
        />
      )}
      {children}
    </Tag>
  );
}
