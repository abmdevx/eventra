import { cn } from "../../utils/cn";
import { getDateParts } from "../../utils/format";

const SIZES = {
  sm: { box: "h-11 w-11", month: "text-[9px]", day: "text-base" },
  md: { box: "h-14 w-14", month: "text-[10px]", day: "text-xl" },
  lg: { box: "h-[4.5rem] w-[4.5rem]", month: "text-xs", day: "text-3xl" },
};

/** Calendar-style date tile. Deep Navy with a cyan month — the app's signature small accent. */
export default function DateChip({ date, size = "md", muted = false, className }) {
  const { month, day } = getDateParts(date);
  const s = SIZES[size];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 flex-col items-center justify-center rounded-md leading-none",
        muted ? "bg-subtle text-ink-soft ring-1 ring-line ring-inset" : "bg-navy text-white",
        s.box,
        className
      )}
    >
      <span className={cn("font-bold tracking-widest", s.month, muted ? "text-ink-muted" : "text-accent")}>
        {month}
      </span>
      <span className={cn("mt-1 font-display font-bold tabular-nums", s.day)}>{day}</span>
    </div>
  );
}
