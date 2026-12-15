import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import AccessDenied from "./AccessDenied";

export default function OwnerRoute() {
  const { isAuthenticated, isOwner } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;

  if (!isOwner) {
    return (
      <AccessDenied
        title="Owners only"
        description="Only the account owner can manage administrators and audit activity."
      />
    );
  }

  return <Outlet />;
}
