// src/components/ProtectedRoute.tsx
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: ("user" | "author")[]; // if omitted, any logged-in user allowed
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  const location = useLocation();

  // not logged in -> send to login and remember where they came from
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If allowedRoles is provided and user's role is not included -> redirect by role
  if (allowedRoles && !allowedRoles.includes(user.role as "user" | "author")) {
    // If they're an author but the page is user-only, send them to dashboard
    if (user.role === "author") {
      return <Navigate to="/dashboard" replace />;
    }
    // If they're a normal user but trying an author-only page, send to homepage or library
    return <Navigate to="/" replace />;
  }

  // allowed
  return <>{children}</>;
};

export default ProtectedRoute;
