import { Badge } from "../ui";
import { getEventPhase } from "../../utils/events";

const PHASES = {
  past: { tone: "neutral", label: "Past" },
  today: { tone: "success", label: "Today" },
  soon: { tone: "accent", label: "This week" },
  upcoming: { tone: "primary", label: "Upcoming" },
};

export default function EventStatusBadge({ event, className }) {
  const { tone, label } = PHASES[getEventPhase(event)];
  return (
    <Badge tone={tone} dot className={className}>
      {label}
    </Badge>
  );
}
