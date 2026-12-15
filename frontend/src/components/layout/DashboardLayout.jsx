import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useLogout } from "../../hooks/useLogout";
import { ArrowLeftIcon, Avatar, LogOutIcon, MenuIcon, XIcon } from "../ui";
import { Logo } from "../shared";
import { getStaffNav } from "./navigation";
import { cn } from "../../utils/cn";

const itemClass = ({ isActive }) =>
  cn(
    "relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
    isActive
      ? "bg-white/10 text-white before:absolute before:inset-y-2 before:-left-3 before:w-[3px] before:rounded-r-full before:bg-accent"
      : "text-white/70 hover:bg-white/6 hover:text-white"
  );

/** Staff shell: Deep Navy sidebar on desktop, slide-over drawer on small screens. */
export default function DashboardLayout() {
  const auth = useAuth();
  const { user } = auth;
  const handleLogout = useLogout();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const groups = getStaffNav(auth);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen lg:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <header className="on-navy sticky top-0 z-30 flex h-14 items-center justify-between bg-navy px-4 lg:hidden">
        <Link to="/" aria-label="Eventra home">
          <Logo className="h-7 w-7" withWordmark tone="dark" />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls="dashboard-nav"
          className="-mr-2 rounded-md p-2 text-white/80 hover:bg-white/10 hover:text-white"
        >
          <MenuIcon width={22} height={22} />
        </button>
      </header>

      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 animate-fade-in bg-navy/60 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        id="dashboard-nav"
        className={cn(
          "on-navy fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy text-white transition-[transform,visibility] duration-200",
          "lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full max-lg:invisible"
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link to="/" aria-label="Eventra home">
            <Logo className="h-8 w-8" withWordmark tone="dark" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
            className="-mr-2 rounded-md p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <XIcon width={20} height={20} />
          </button>
        </div>

        <nav aria-label="Dashboard" className="flex-1 space-y-6 overflow-y-auto px-5 py-4">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map(({ to, label, icon: Icon, end }) => (
                  <li key={to}>
                    <NavLink to={to} end={end} className={itemClass}>
                      <Icon width={18} height={18} />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="space-y-3 border-t border-white/10 p-5">
          <Link
            to="/events"
            className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeftIcon width={16} height={16} />
            Back to site
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/profile" className="flex min-w-0 flex-1 items-center gap-3 rounded-md">
              <Avatar name={user?.name} size="sm" tone="dark" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{user?.name}</span>
                <span className="block text-xs text-white/60 capitalize">{user?.role}</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              className="rounded-md p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <LogOutIcon width={18} height={18} />
            </button>
          </div>
        </div>
      </aside>

      <main id="main" className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
