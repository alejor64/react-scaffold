import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/store/useAuth";
import { ROUTES } from "@/lib/config/routes";

export default function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location.pathname }} replace />;
  }

  return <Outlet />;
}
