import { useEffect, useId, useRef } from "react";
import { XIcon } from "./Icons";
import { cn } from "../../utils/cn";

const WIDTHS = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg", xl: "max-w-2xl" };
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({ open, onClose, title, children, footer, size = "md" }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const footerRef = useRef(null);
  // Keep the latest onClose without re-running the focus effect on every parent render.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const panel = panelRef.current;

    // Prefer the first field in the body; fall back to the footer (e.g. "Cancel"), then the panel.
    const initial =
      bodyRef.current?.querySelector(FOCUSABLE) ||
      footerRef.current?.querySelector(FOCUSABLE) ||
      panel;
    initial?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-fade-in bg-navy/60 backdrop-blur-[2px]"
        onClick={() => onCloseRef.current?.()}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative flex max-h-[92vh] w-full animate-fade-in flex-col rounded-t-xl border border-line bg-surface shadow-lg sm:rounded-xl",
          WIDTHS[size]
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
          <h2 id={titleId} className="font-display text-base font-semibold text-ink">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => onCloseRef.current?.()}
            className="-mr-1.5 rounded-md p-1.5 text-ink-muted transition-colors hover:bg-subtle hover:text-ink"
            aria-label="Close dialog"
          >
            <XIcon width={18} height={18} />
          </button>
        </div>
        <div ref={bodyRef} className="overflow-y-auto px-5 py-5">
          {children}
        </div>
        {footer && (
          <div
            ref={footerRef}
            className="flex items-center justify-end gap-2 border-t border-line bg-subtle/60 px-5 py-4 sm:rounded-b-xl"
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
