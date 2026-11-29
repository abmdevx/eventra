/**
 * Eventra brand mark — the "E" ticket icon served from /public/eventra-logo.svg.
 * The SVG already carries its own rounded-square shape and red gradient,
 * so no background wrapper is needed.
 *
 * size: any Tailwind size classes, e.g. "h-9 w-9"
 */
export default function Logo({ className = "h-9 w-9", glow = true, alt = "Eventra logo" }) {
  return (
    <img
      src="/eventra-logo.svg"
      alt={alt}
      draggable={false}
      className={[
        "shrink-0 select-none",
        glow ? "drop-shadow-[0_4px_14px_rgba(220,38,38,0.35)]" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
