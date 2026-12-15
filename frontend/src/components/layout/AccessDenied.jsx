import { Link } from "react-router-dom";
import AppLayout from "./AppLayout";
import Container from "./Container";
import { Button, EmptyState, ShieldIcon } from "../ui";

/** Shown inside the normal site shell when a signed-in user opens a page their role can't use. */
export default function AccessDenied({ title, description }) {
  return (
    <AppLayout>
      <Container className="py-16">
        <EmptyState
          icon={<ShieldIcon width={22} height={22} />}
          title={title}
          description={description}
          action={
            <Button as={Link} to="/events" variant="secondary">
              Back to events
            </Button>
          }
        />
      </Container>
    </AppLayout>
  );
}
