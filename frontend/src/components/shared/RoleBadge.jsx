import { Badge } from "../ui";

const TONES = { owner: "navy", admin: "primary", user: "neutral" };

export default function RoleBadge({ role, className }) {
  return (
    <Badge tone={TONES[role] || "neutral"} className={className}>
      {role}
    </Badge>
  );
}
