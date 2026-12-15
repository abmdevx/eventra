import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Logo } from "../shared";
import Container from "./Container";

const linkClass = "text-sm text-white/70 transition-colors hover:text-white";

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer className="on-navy mt-auto bg-navy text-white">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo className="h-8 w-8" withWordmark tone="dark" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              Discover events, reserve your spot in a click and keep every registration in one place.
            </p>
          </div>
          <nav aria-label="Explore">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/events" className={linkClass}>
                  Discover events
                </Link>
              </li>
              {isAuthenticated && (
                <li>
                  <Link to="/my-registrations" className={linkClass}>
                    My registrations
                  </Link>
                </li>
              )}
            </ul>
          </nav>
          <nav aria-label="Account">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-white/55 uppercase">
              Account
            </h2>
            <ul className="mt-4 space-y-2.5">
              {isAuthenticated ? (
                <li>
                  <Link to="/profile" className={linkClass}>
                    Your profile
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link to="/login" className={linkClass}>
                      Log in
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className={linkClass}>
                      Create an account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/55">
          © {new Date().getFullYear()} Eventra. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
