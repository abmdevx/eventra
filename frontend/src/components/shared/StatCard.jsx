import { Card, Skeleton } from "../ui";

/** KPI tile used at the top of management pages. */
export default function StatCard({ label, value, hint, icon, loading = false }) {
  return (
    <Card className="flex items-center gap-4 p-4 sm:p-5">
      {icon && (
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary-ink sm:flex">
          {icon}
        </div>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm text-ink-soft">{label}</p>
        {loading ? (
          <Skeleton className="mt-1.5 h-7 w-14" />
        ) : (
          <p className="font-display text-2xl leading-tight font-bold text-ink tabular-nums">{value}</p>
        )}
        {hint && !loading && <p className="mt-0.5 truncate text-xs text-ink-soft">{hint}</p>}
      </div>
    </Card>
  );
}
