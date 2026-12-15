import { Routes, Route, Navigate } from "react-router-dom";
import {
  AdminRoute,
  AppLayout,
  DashboardLayout,
  OwnerRoute,
  ProtectedRoute,
} from "./components/layout";

import Home from "./pages/Home";
import Events from "./pages/events/Events";
import EventDetail from "./pages/events/EventDetail";
import MyRegistrations from "./pages/registrations/MyRegistrations";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/auth/Profile";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminRegistrations from "./pages/admin/AdminRegistrations";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import OwnerActivity from "./pages/owner/OwnerActivity";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      {/* Auth screens use their own full-screen layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Public and member shell: top navigation + footer */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="/404" element={<NotFound />} />
      </Route>

      {/* Staff shell: sidebar dashboard */}
      <Route element={<AdminRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/registrations" element={<AdminRegistrations />} />
        </Route>
      </Route>
      <Route element={<OwnerRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/owner" element={<OwnerDashboard />} />
          <Route path="/owner/activity" element={<OwnerActivity />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
