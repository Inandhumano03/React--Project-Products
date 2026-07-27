import { Navigate, useLocation } from "react-router-dom";
import type{ ReactNode } from "react";

import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
    children: ReactNode;
}

const ProtectedRoute = ({
    children,
}: ProtectedRouteProps) => {
    const {
        isAuthenticated,
        isLoading,
    } = useAuth();

    const location = useLocation();

    // Wait until AuthContext restores the session
    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-lg font-medium">
                    Loading...
                </p>
            </div>
        );
    }

    // Not authenticated
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location,
                }}
            />
        );
    }

    // Authenticated
    return <>{children}</>;
};

export default ProtectedRoute;