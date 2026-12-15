import Modal from "./Modal";
import Button from "./Button";
import { AlertTriangleIcon } from "./Icons";
import { cn } from "../../utils/cn";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
  danger = true,
}) {
  return (
    <Modal
      open={open}
      onClose={loading ? undefined : onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? "danger" : "primary"}
            size="sm"
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex gap-3">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
            danger ? "bg-danger-soft text-danger-ink" : "bg-primary-soft text-primary-ink"
          )}
        >
          <AlertTriangleIcon width={18} height={18} />
        </span>
        <p className="pt-1.5 text-sm leading-6 text-ink-soft">{message}</p>
      </div>
    </Modal>
  );
}
