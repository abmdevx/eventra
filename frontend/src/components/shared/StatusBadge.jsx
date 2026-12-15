import { Badge } from "../ui";

const TONES = { confirmed: "success", pending: "warning", cancelled: "neutral" };

/** Registration status. Colours map to real states: confirmed / pending / cancelled. */
export default function StatusBadge({ status, className }) {
  return (
    <Badge tone={TONES[status] || "neutral"} dot className={className}>
      {status}
    </Badge>
  );
}
