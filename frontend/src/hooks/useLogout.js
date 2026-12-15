import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { useToast } from "./useToast";

/** Returns a handler that logs out, confirms with a toast and returns to the login screen. */
export function useLogout() {
  const { logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  return async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };
}
