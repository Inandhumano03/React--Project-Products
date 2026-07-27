import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

interface RoleGuardProps {
    children: ReactNode;
    allowedRoles: number[];
}

const RoleGuard = ({
    children,
    allowedRoles,
}: RoleGuardProps) => {

    const {
        user,
        isAuthenticated,
    } = useAuth();

    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    // Backend returns roleId directly
    const userRoleId = Number(user.roleId);

    console.log("User:", user);
    console.log("Role ID:", userRoleId);
    console.log("Allowed Roles:", allowedRoles);

    if (!allowedRoles.includes(userRoleId)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
};

export default RoleGuard;