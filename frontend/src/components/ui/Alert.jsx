import { cn } from "../../utils/cn";
import { AlertTriangleIcon, CheckCircleIcon, InfoIcon } from "./Icons";

const TONES = {
  error: { box: "border-danger/30 bg-danger-soft text-danger-ink", Icon: AlertTriangleIcon },
  warning: { box: "border-warning/40 bg-warning-soft text-warning-ink", Icon: AlertTriangleIcon },
  info: { box: "border-primary/20 bg-primary-soft text-primary-ink", Icon: InfoIcon },
  success: { box: "border-success/30 bg-success-soft text-success-ink", Icon: CheckCircleIcon },
};

export default function Alert({ tone = "info", children, className }) {
  if (!children) return null;
  const { box, Icon } = TONES[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-sm", box, className)}
    >
      <Icon width={16} height={16} className="mt-0.5 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
