import { useId } from "react";
import Field, { controlClasses, describedBy } from "./Field";
import { cn } from "../../utils/cn";

export default function Textarea({
  label,
  error,
  hint,
  className,
  wrapperClassName,
  id,
  required,
  ...props
}) {
  const autoId = useId();
  const areaId = id ?? autoId;

  return (
    <Field
      id={areaId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <textarea
        id={areaId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(areaId, { error, hint })}
        className={cn(controlClasses(error), "min-h-24 resize-y py-2.5 leading-6", className)}
        {...props}
      />
    </Field>
  );
}
