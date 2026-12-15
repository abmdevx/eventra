import { cn } from "../../utils/cn";

export default function Card({ className, children, hover = false, as: Tag = "div", ...props }) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-line bg-surface shadow-xs",
        hover &&
          "transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/** Title block for a Card section: title, optional description, optional right-aligned action. */
export function CardHeader({ title, description, action, className }) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h2 className="font-display text-base font-semibold text-ink">{title}</h2>
        {description && <p className="mt-1 text-sm text-ink-soft">{description}</p>}
      </div>
      {action}
    </div>
  );
}
