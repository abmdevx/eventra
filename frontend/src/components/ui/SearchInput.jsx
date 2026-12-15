import { SearchIcon, XIcon } from "./Icons";
import { cn } from "../../utils/cn";

/** Search box with a leading icon and a clear button. Controlled via value/onChange(value). */
export default function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  label = "Search",
  className,
}) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon
        width={16}
        height={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
      />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-md border border-line-strong bg-surface pl-9 pr-9 text-sm text-ink shadow-xs transition-[border-color,box-shadow] duration-150 placeholder:text-ink-muted hover:border-ink-faint focus:border-primary focus:outline-none focus:ring-4 focus:ring-accent/25 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-sm p-1.5 text-ink-muted transition-colors hover:text-ink"
        >
          <XIcon width={14} height={14} />
        </button>
      )}
    </div>
  );
}
