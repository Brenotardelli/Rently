import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth/useAuth";

export default function SessionRoute({ guestOnly = false }: { guestOnly?: boolean }) {
  const { state } = useLocation();
  const { user, loading } = useAuth();

  if (loading) return <p className="p-12 text-center" role="status">Checking your session…</p>;
  if (guestOnly && user) return <Navigate to={state?.from === "/favorites" ? "/favorites" : "/dashboard"} replace />;
  if (!guestOnly && !user) return <Navigate to="/signin" replace />;
  return <Outlet />;
}
