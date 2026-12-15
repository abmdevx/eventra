import {
  ActivityIcon,
  CalendarIcon,
  ShieldIcon,
  TicketIcon,
  UsersIcon,
} from "../ui/Icons";

/** Links shown in the public/user top navigation. */
export function getPrimaryNav({ isAuthenticated }) {
  return [
    { to: "/events", label: "Discover" },
    ...(isAuthenticated ? [{ to: "/my-registrations", label: "My registrations" }] : []),
  ];
}

/**
 * Staff navigation, grouped for the dashboard sidebar. One source of truth for who sees what:
 * admins see an area only when the owner enabled it; the owner sees everything.
 */
export function getStaffNav({ isAdmin, isOwner, can }) {
  const manage = [
    { to: "/admin/events", label: "Events", icon: CalendarIcon, visible: isAdmin && can("events") },
    { to: "/admin/users", label: "Users", icon: UsersIcon, visible: isAdmin && can("users") },
    {
      to: "/admin/registrations",
      label: "Registrations",
      icon: TicketIcon,
      visible: isAdmin && can("registrations"),
    },
  ].filter((item) => item.visible);

  const owner = isOwner
    ? [
        { to: "/owner", label: "Owner dashboard", icon: ShieldIcon, end: true },
        { to: "/owner/activity", label: "Admin activity", icon: ActivityIcon },
      ]
    : [];

  return [
    { label: "Manage", items: manage },
    { label: "Owner", items: owner },
  ].filter((group) => group.items.length > 0);
}

/** Where the "Dashboard" link in the top navigation should go, or null for non-staff. */
export function getStaffHome(auth) {
  if (auth.isOwner) return "/owner";
  return getStaffNav(auth)[0]?.items[0]?.to ?? null;
}
