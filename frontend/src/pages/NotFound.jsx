import { Link } from "react-router-dom";
import { Button, HomeIcon, CalendarIcon } from "../components/ui";
import { Container } from "../components/layout";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useAuth } from "../hooks/useAuth";

export default function NotFound() {
  useDocumentTitle("Page not found");
  const { isAuthenticated } = useAuth();

  return (
    <Container className="flex min-h-[60vh] animate-fade-in flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-navy sm:text-8xl">
        4<span className="text-accent">0</span>4
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">Page not found</h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/">
          <HomeIcon width={16} height={16} />
          Back to home
        </Button>
        {isAuthenticated && (
          <Button as={Link} to="/events" variant="secondary">
            <CalendarIcon width={16} height={16} />
            Browse events
          </Button>
        )}
      </div>
    </Container>
  );
}
