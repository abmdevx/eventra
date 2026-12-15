import { useId, useRef } from "react";
import { cn } from "../../utils/cn";

/**
 * Underline tabs with proper tab semantics and arrow-key navigation.
 * items: [{ value, label, count? }]. Panels should set id={`${idPrefix}-panel-${value}`}
 * and aria-labelledby={`${idPrefix}-tab-${value}`}; pass the same idPrefix to both.
 */
export function Tabs({ items, value, onChange, idPrefix, label, className }) {
  const autoPrefix = useId();
  const prefix = idPrefix ?? autoPrefix;
  const refs = useRef({});

  const onKeyDown = (e, index) => {
    let next = null;
    if (e.key === "ArrowRight") next = (index + 1) % items.length;
    if (e.key === "ArrowLeft") next = (index - 1 + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next === null) return;
    e.preventDefault();
    const target = items[next].value;
    onChange(target);
    refs.current[target]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("flex gap-1 overflow-x-auto border-b border-line", className)}
    >
      {items.map((item, index) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            ref={(node) => {
              refs.current[item.value] = node;
            }}
            id={`${prefix}-tab-${item.value}`}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls={`${prefix}-panel-${item.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "-mb-px inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
              selected
                ? "border-accent text-ink"
                : "border-transparent text-ink-soft hover:border-line-strong hover:text-ink"
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums",
                  selected ? "bg-primary-soft text-primary-ink" : "bg-subtle text-ink-soft"
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Pill-style filter group (toggle buttons). items: [{ value, label }]. */
export function FilterChips({ items, value, onChange, label, className }) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "h-8 rounded-full border px-3.5 text-xs font-medium whitespace-nowrap transition-colors",
              active
                ? "border-navy bg-navy text-white"
                : "border-line-strong bg-surface text-ink-soft hover:border-ink-faint hover:text-ink"
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
