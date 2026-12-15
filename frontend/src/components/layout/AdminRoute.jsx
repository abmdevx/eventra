import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import AccessDenied from "./AccessDenied";

export default function AdminRoute() {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;

  if (!isAdmin) {
    return (
      <AccessDenied
        title="Staff only"
        description="You need an admin or owner account to view this page."
      />
    );
  }

  return <Outlet />;
}
