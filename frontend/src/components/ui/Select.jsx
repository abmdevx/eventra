import { useId } from "react";
import Field, { controlClasses, describedBy } from "./Field";
import { ChevronDownIcon } from "./Icons";
import { cn } from "../../utils/cn";

/** Native select with a custom chevron. `compact` is for inline use inside tables. */
export default function Select({
  label,
  error,
  hint,
  className,
  wrapperClassName,
  id,
  required,
  compact = false,
  children,
  ...props
}) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <Field
      id={selectId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative">
        <select
          id={selectId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(selectId, { error, hint })}
          className={cn(
            controlClasses(error),
            "appearance-none",
            compact ? "h-8 pl-2.5 pr-8 text-xs" : "h-10 pr-9",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDownIcon
          width={compact ? 14 : 16}
          height={compact ? 14 : 16}
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2 text-ink-muted",
            compact ? "right-2" : "right-3"
          )}
        />
      </div>
    </Field>
  );
}
