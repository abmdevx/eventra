import { Avatar, Badge, Button, Card, CheckIcon, Select } from "../ui";
import { RoleBadge } from "../shared";
import { ACCESS_AREAS } from "../../utils/access";
import { cn } from "../../utils/cn";

/** One account: role selector and, for admins, the areas they may manage. */
export default function AccessCard({ user, draft, dirty, saving, onRole, onToggle, onSave }) {
  const locked = user.role === "owner";

  return (
    <Card className="p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3.5">
          <Avatar name={user.name} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate font-semibold text-ink">{user.name}</h2>
              <RoleBadge role={user.role} />
              {dirty && <Badge tone="warning">Unsaved changes</Badge>}
            </div>
            <p className="truncate text-sm text-ink-soft">{user.email}</p>
          </div>
        </div>

        {!locked && draft && (
          <div className="flex items-center gap-3">
            <Select
              aria-label={`Role for ${user.name}`}
              value={draft.role}
              onChange={(event) => onRole(event.target.value)}
              wrapperClassName="w-32"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </Select>
            <Button onClick={onSave} loading={saving} disabled={!dirty}>
              Save access
            </Button>
          </div>
        )}
      </div>

      {!locked && draft?.role === "admin" && (
        <fieldset className="mt-5 border-t border-line pt-4">
          <legend className="sr-only">Areas {user.name} can manage</legend>
          <div className="grid gap-3 md:grid-cols-3">
            {ACCESS_AREAS.map(({ key, label, hint }) => (
              <label
                key={key}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors",
                  "has-focus-visible:ring-4 has-focus-visible:ring-accent/25",
                  draft.permissions[key]
                    ? "border-primary bg-primary-soft"
                    : "border-line-strong bg-surface hover:border-ink-faint"
                )}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={draft.permissions[key]}
                  onChange={() => onToggle(key)}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors",
                    draft.permissions[key]
                      ? "border-primary bg-primary text-white"
                      : "border-line-strong bg-surface text-transparent"
                  )}
                >
                  <CheckIcon width={14} height={14} strokeWidth={2.5} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">{label}</span>
                  <span className="block text-xs text-ink-soft">{hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </Card>
  );
}
