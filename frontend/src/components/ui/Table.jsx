import { cn } from "../../utils/cn";

/** Styled table primitives so every data table in the app looks and behaves the same. */
export function Table({ children, className, caption }) {
  return (
    <div className="relative overflow-x-auto">
      <table className={cn("w-full text-left text-sm", className)}>
        {caption && <caption className="sr-only">{caption}</caption>}
        {children}
      </table>
    </div>
  );
}

export function THead({ children }) {
  return (
    <thead className="border-b border-line bg-subtle text-xs font-semibold tracking-wide text-ink-soft uppercase">
      {children}
    </thead>
  );
}

export function TBody({ children }) {
  return <tbody className="divide-y divide-line">{children}</tbody>;
}

export function Tr({ children, className }) {
  return <tr className={cn("transition-colors hover:bg-subtle/70", className)}>{children}</tr>;
}

export function Th({ children, className, align = "left" }) {
  return (
    <th
      scope="col"
      className={cn("px-4 py-3 font-semibold", align === "right" && "text-right", className)}
    >
      {children}
    </th>
  );
}

export function Td({ children, className, align = "left" }) {
  return (
    <td className={cn("px-4 py-3.5 align-middle", align === "right" && "text-right", className)}>
      {children}
    </td>
  );
}
