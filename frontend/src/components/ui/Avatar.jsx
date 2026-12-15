import { cn } from "../../utils/cn";
import { getInitials } from "../../utils/format";

const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-xl",
};

/** Initials avatar. tone="dark" is for use on Deep Navy surfaces. */
export default function Avatar({ name, size = "md", tone = "light", className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none",
        tone === "dark" ? "bg-white/12 text-white" : "bg-primary-soft text-primary-ink",
        SIZES[size],
        className
      )}
    >
      {getInitials(name)}
    </span>
  );
}
