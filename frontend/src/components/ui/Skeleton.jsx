import { cn } from "../../utils/cn";

/** Pulsing placeholder block for loading states. */
export default function Skeleton({ className }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-line/70", className)} />;
}
