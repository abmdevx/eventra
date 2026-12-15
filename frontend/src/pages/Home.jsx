import { useMemo } from "react";
import { useAuth } from "../hooks/useAuth";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { isPastEvent, sortForDiscovery, topLocations } from "../utils/events";
import { useEvents } from "../hooks/useEvents";
import { HeroSection, HowItWorks, UpcomingEvents } from "../components/events";

export default function Home() {
  useDocumentTitle();
  const { isAuthenticated } = useAuth();
  const { events, loading, error } = useEvents({ enabled: isAuthenticated });

  const upcoming = useMemo(
    () => sortForDiscovery(events).filter((event) => !isPastEvent(event)),
    [events]
  );
  const locations = useMemo(() => topLocations(upcoming), [upcoming]);

  return (
    <div className="animate-fade-in">
      <HeroSection
        isAuthenticated={isAuthenticated}
        nextEvent={upcoming[0]}
        locations={locations}
      />
      <UpcomingEvents
        isAuthenticated={isAuthenticated}
        events={upcoming.slice(0, 3)}
        loading={loading}
        error={error}
      />
      <HowItWorks />
    </div>
  );
}
