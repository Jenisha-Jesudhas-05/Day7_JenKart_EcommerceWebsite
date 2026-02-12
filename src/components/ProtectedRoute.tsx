import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user } = useAuth();

  if (!user) {
    // User not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  // User logged in → render children (protected page)
  return <>{children}</>;
};
