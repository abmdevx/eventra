import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useLogout } from "../../hooks/useLogout";
import { Avatar, Button, LogOutIcon, MenuIcon, XIcon } from "../ui";
import { Logo } from "../shared";
import { getPrimaryNav, getStaffHome } from "./navigation";
import { cn } from "../../utils/cn";

const desktopLink = ({ isActive }) =>
  cn(
    "relative inline-flex h-16 items-center px-3.5 text-sm font-medium transition-colors",
    isActive
      ? "text-ink after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent"
      : "text-ink-soft hover:text-ink"
  );

const mobileLink = ({ isActive }) =>
  cn(
    "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
    isActive ? "bg-primary-soft text-primary-ink" : "text-ink-soft hover:bg-subtle hover:text-ink"
  );

export default function Navbar() {
  const auth = useAuth();
  const { isAuthenticated, user } = auth;
  const handleLogout = useLogout();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const staffHome = isAuthenticated ? getStaffHome(auth) : null;
  const links = [
    ...getPrimaryNav(auth),
    ...(staffHome ? [{ to: staffHome, label: "Dashboard" }] : []),
  ];

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" aria-label="Eventra home" className="rounded-md">
            <Logo className="h-8 w-8" withWordmark />
          </Link>
          <nav aria-label="Primary" className="hidden items-center md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={desktopLink}>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2.5 rounded-md py-1 pr-3 pl-1 text-sm font-medium transition-colors hover:bg-subtle",
                    isActive ? "bg-subtle text-ink" : "text-ink-soft"
                  )
                }
              >
                <Avatar name={user?.name} size="sm" />
                <span className="max-w-32 truncate">{user?.name}</span>
              </NavLink>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOutIcon width={16} height={16} />
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={NavLink} to="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button as={NavLink} to="/register" size="sm">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-ink-soft transition-colors hover:bg-subtle hover:text-ink md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <XIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="animate-fade-in border-t border-line bg-surface px-4 py-3 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={mobileLink}>
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <NavLink to="/profile" className={mobileLink}>
                  Profile
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-danger-ink transition-colors hover:bg-danger-soft"
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button as={NavLink} to="/login" variant="secondary">
                  Log in
                </Button>
                <Button as={NavLink} to="/register">
                  Get started
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
