import { useId, useState } from "react";
import Field, { controlClasses, describedBy } from "./Field";
import { EyeIcon, EyeOffIcon } from "./Icons";
import { cn } from "../../utils/cn";

export default function Input({
  label,
  error,
  hint,
  icon: LeadingIcon,
  className,
  wrapperClassName,
  id,
  type = "text",
  required,
  ...props
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [revealed, setRevealed] = useState(false);
  const isPassword = type === "password";

  return (
    <Field
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative">
        {LeadingIcon && (
          <LeadingIcon
            width={16}
            height={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
          />
        )}
        <input
          id={inputId}
          type={isPassword && revealed ? "text" : type}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, { error, hint })}
          className={cn(
            controlClasses(error),
            "h-10",
            LeadingIcon && "pl-9",
            isPassword && "pr-10",
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            aria-label={revealed ? "Hide password" : "Show password"}
            aria-pressed={revealed}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-sm p-1.5 text-ink-muted transition-colors hover:text-ink"
          >
            {revealed ? <EyeOffIcon width={16} height={16} /> : <EyeIcon width={16} height={16} />}
          </button>
        )}
      </div>
    </Field>
  );
}
